import { describe, expect, it, vi } from "vitest";
import {
  MultiDomainCommunityGateway,
  VerifiedCircleEntitlement20261214,
  normalizeOriginHostname
} from "../src/multi-domain-gateway.js";

describe("MultiDomainCommunityGateway", () => {
  it("normalizes domain names cleanly across URLs and www prefixes", () => {
    expect(normalizeOriginHostname("https://www.FrankX.AI/courses")).toBe("frankx.ai");
    expect(normalizeOriginHostname("starlightintelligence.academy")).toBe("starlightintelligence.academy");
  });

  it("blocks Headless Member API calls while verified billing MAU quota is 0/0", () => {
    const gateway = new MultiDomainCommunityGateway(VerifiedCircleEntitlement20261214);
    const decision = gateway.evaluateHeadlessMemberRequest("https://starlightintelligence.ai");
    expect(decision.allowed).toBe(false);
    expect(decision.mode).toBe("native_redirect");
    expect(decision.reason).toContain("0/0");
  });

  it("marks headlessEligible false when MAU quota is exhausted (used === limit)", async () => {
    const gateway = new MultiDomainCommunityGateway({
      ...VerifiedCircleEntitlement20261214,
      headlessMauUsed: 100,
      headlessMauLimit: 100
    });
    const decision = gateway.evaluateHeadlessMemberRequest("https://frankx.ai");
    expect(decision.allowed).toBe(false);
    expect(decision.mode).toBe("native_redirect");

    gateway.seedCache("spaces:public", ["Welcome"]);
    const read = await gateway.readPublicProjection("https://frankx.ai", "spaces:public", async () => ({
      data: ["Welcome"]
    }));
    expect(read.headlessEligible).toBe(false);
  });

  it("blocks domains outside the 5-domain allowlist in both Headless and readPublicProjection", async () => {
    const gateway = new MultiDomainCommunityGateway({
      ...VerifiedCircleEntitlement20261214,
      headlessMauLimit: 100
    });
    const decision = gateway.evaluateHeadlessMemberRequest("https://arcanea.ai");
    expect(decision.allowed).toBe(false);
    expect(decision.mode).toBe("blocked_origin");

    const fetcher = vi.fn(async () => ({ data: { secret: true } }));
    const res = await gateway.readPublicProjection("https://arcanea.ai", "spaces:public", fetcher);
    expect(fetcher).not.toHaveBeenCalled();
    expect(res.ok).toBe(false);
    expect(res.mode).toBe("blocked_origin");
  });

  it("coalesces concurrent misses into a single upstream Admin API call and hits fresh cache afterwards", async () => {
    let clock = 1_000_000;
    const gateway = new MultiDomainCommunityGateway(
      VerifiedCircleEntitlement20261214,
      { freshTtlMs: 60_000 },
      () => clock
    );

    const fetcher = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      return { data: { spaces: ["Welcome to Starlight", "Field Notes"] }, adminRequestsConsumed: 1 };
    });

    const [a, b, c] = await Promise.all([
      gateway.readPublicProjection("https://starlightintelligence.ai", "spaces:public", fetcher),
      gateway.readPublicProjection("https://frankx.ai", "spaces:public", fetcher),
      gateway.readPublicProjection("https://vibeclubs.ai", "spaces:public", fetcher)
    ]);

    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(a.ok && b.ok && c.ok).toBe(true);
    expect(gateway.getEntitlement().adminApiUsed).toBe(VerifiedCircleEntitlement20261214.adminApiUsed + 1);

    clock += 10_000;
    const d = await gateway.readPublicProjection("https://gencreator.ai", "spaces:public", fetcher);
    expect(d.mode).toBe("cache_hit");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("emits 70% budget warning immediately when a fetch crosses the threshold", async () => {
    const gateway = new MultiDomainCommunityGateway({
      ...VerifiedCircleEntitlement20261214,
      adminApiUsed: 3499,
      adminApiLimit: 5000
    });

    const res = await gateway.readPublicProjection("https://starlightintelligence.ai", "events:new", async () => ({
      data: [{ id: "ams-1" }],
      adminRequestsConsumed: 2
    }));

    expect(res.ok).toBe(true);
    expect(res.warnings.some((w) => w.includes("70%"))).toBe(true);
  });

  it("reserves in-flight budget slots atomically so concurrent distinct keys cannot breach 85% cutoff", async () => {
    const gateway = new MultiDomainCommunityGateway({
      ...VerifiedCircleEntitlement20261214,
      adminApiUsed: 4249,
      adminApiLimit: 5000
    });

    const fetcher = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 15));
      return { data: { ok: true }, adminRequestsConsumed: 1 };
    });

    const [r1, r2] = await Promise.all([
      gateway.readPublicProjection("https://frankx.ai", "key:one", fetcher),
      gateway.readPublicProjection("https://vibeclubs.ai", "key:two", fetcher)
    ]);

    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(r1.ok).toBe(true);
    expect(r2.ok).toBe(false);
    expect(r2.mode).toBe("blocked_budget");
  });

  it("enforces 85% monthly Admin API cutoff and falls back to stale cache without hitting upstream", async () => {
    let clock = 2_000_000;
    const gateway = new MultiDomainCommunityGateway(
      {
        ...VerifiedCircleEntitlement20261214,
        adminApiUsed: 4300,
        adminApiLimit: 5000
      },
      { freshTtlMs: 1_000, staleMaxAgeMs: 600_000 },
      () => clock
    );

    gateway.seedCache("events:upcoming", [{ id: "amsterdam-jan", title: "Amsterdam Meetup" }], clock - 30_000);
    const fetcher = vi.fn(async () => ({ data: [{ id: "should-not-run" }] }));

    const result = await gateway.readPublicProjection("https://vibeclubs.ai", "events:upcoming", fetcher);
    expect(fetcher).not.toHaveBeenCalled();
    expect(result.ok).toBe(true);
    expect(result.mode).toBe("stale_fallback");
    expect(result.warnings.some((w) => w.includes("cutoff"))).toBe(true);
  });

  it("falls back cleanly to stale cache or native_redirect on upstream error and cleans up inFlight lock", async () => {
    let clock = 3_000_000;
    const gateway = new MultiDomainCommunityGateway(
      VerifiedCircleEntitlement20261214,
      { freshTtlMs: 1_000, staleMaxAgeMs: 600_000 },
      () => clock
    );

    gateway.seedCache("courses:summary", [{ slug: "flagship-01" }], clock - 20_000);
    const staleOnErr = await gateway.readPublicProjection(
      "https://starlightintelligence.academy",
      "courses:summary",
      async () => {
        throw new Error("Circle 502");
      }
    );
    expect(staleOnErr.ok).toBe(true);
    expect(staleOnErr.mode).toBe("stale_fallback");

    // Uncached key upstream failure -> native_redirect, and subsequent retry must NOT reuse rejected promise
    const errRes = await gateway.readPublicProjection("https://frankx.ai", "uncached:key", async () => {
      throw new Error("Temporary network error");
    });
    expect(errRes.ok).toBe(false);
    expect(errRes.mode).toBe("native_redirect");

    const recovered = await gateway.readPublicProjection("https://frankx.ai", "uncached:key", async () => ({
      data: { recovered: true }
    }));
    expect(recovered.ok).toBe(true);
    expect(recovered.mode).toBe("upstream_admin_sync");
  });

  it("fails closed when Admin API cutoff is exceeded and no stale cache exists", async () => {
    const gateway = new MultiDomainCommunityGateway({
      ...VerifiedCircleEntitlement20261214,
      adminApiUsed: 4500,
      adminApiLimit: 5000
    });

    const fetcher = vi.fn(async () => ({ data: { ok: true } }));
    const result = await gateway.readPublicProjection("https://starlightintelligence.academy", "catalog:v1", fetcher);
    expect(fetcher).not.toHaveBeenCalled();
    expect(result.ok).toBe(false);
    expect(result.mode).toBe("blocked_budget");
    expect(result.nativeFallbackUrl).toContain("circle.so");
  });
});
