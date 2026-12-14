import { z } from "zod";

export const GATEWAY_SCHEMA_VERSION = "starlight.multi_domain_gateway.v1" as const;

export const ALLOWED_HEADLESS_DOMAINS = [
  "starlightintelligence.ai",
  "starlightintelligence.academy",
  "frankx.ai",
  "gencreator.ai",
  "vibeclubs.ai"
] as const;

export const DECOUPLED_BRAND_DOMAINS = ["arcanea.ai", "rova-resort.com"] as const;

export const CircleEntitlementSnapshotSchema = z.object({
  planName: z.string().min(1),
  monthlyPriceUsd: z.number().nonnegative(),
  billingPeriodStart: z.string().min(1),
  billingPeriodEnd: z.string().min(1),
  spacesUsed: z.number().int().nonnegative(),
  spacesLimit: z.number().int().positive(),
  adminApiUsed: z.number().int().nonnegative(),
  adminApiLimit: z.number().int().positive(),
  headlessMauUsed: z.number().int().nonnegative(),
  headlessMauLimit: z.number().int().nonnegative(),
  headlessDomainsConfigured: z.number().int().nonnegative(),
  headlessDomainsLimit: z.number().int().nonnegative(),
  aiCreditsRemaining: z.number().int().nonnegative(),
  aiCreditsTotalPool: z.number().int().nonnegative()
});

export type CircleEntitlementSnapshot = z.infer<typeof CircleEntitlementSnapshotSchema>;

export const VerifiedCircleEntitlement20261214: CircleEntitlementSnapshot = {
  planName: "Circle Business",
  monthlyPriceUsd: 219,
  billingPeriodStart: "2026-11-26",
  billingPeriodEnd: "2026-12-26",
  spacesUsed: 30,
  spacesLimit: 30,
  adminApiUsed: 458,
  adminApiLimit: 5000,
  headlessMauUsed: 0,
  headlessMauLimit: 0,
  headlessDomainsConfigured: 0,
  headlessDomainsLimit: 5,
  aiCreditsRemaining: 4220,
  aiCreditsTotalPool: 7198
};

export type GatewayAccessMode =
  | "cache_hit"
  | "stale_fallback"
  | "upstream_admin_sync"
  | "native_redirect"
  | "blocked_origin"
  | "blocked_entitlement"
  | "blocked_budget";

export interface GatewayPolicyConfig {
  freshTtlMs: number;
  staleMaxAgeMs: number;
  adminWarnRatio: number;
  adminHardCutoffRatio: number;
  allowedDomains: readonly string[];
}

export const DEFAULT_GATEWAY_POLICY: GatewayPolicyConfig = {
  freshTtlMs: 15 * 60 * 1000,
  staleMaxAgeMs: 6 * 60 * 60 * 1000,
  adminWarnRatio: 0.7,
  adminHardCutoffRatio: 0.85,
  allowedDomains: ALLOWED_HEADLESS_DOMAINS
};

export interface CacheEntry<T> {
  key: string;
  value: T;
  fetchedAtMs: number;
}

export interface UpstreamFetchResult<T> {
  data: T;
  adminRequestsConsumed?: number;
}

export interface GatewayQueryResult<T> {
  ok: boolean;
  mode: GatewayAccessMode;
  originDomain: string;
  resourceKey: string;
  data: T | null;
  warnings: string[];
  adminApiRemaining: number;
  headlessEligible: boolean;
  nativeFallbackUrl?: string;
}

export class GatewayDomainError extends Error {
  readonly code: "ORIGIN_NOT_ALLOWLISTED" | "HEADLESS_QUOTA_ZERO" | "ADMIN_BUDGET_EXHAUSTED";
  constructor(
    code: "ORIGIN_NOT_ALLOWLISTED" | "HEADLESS_QUOTA_ZERO" | "ADMIN_BUDGET_EXHAUSTED",
    message: string
  ) {
    super(`[${code}] ${message}`);
    this.name = "GatewayDomainError";
    this.code = code;
  }
}

export function normalizeOriginHostname(origin: string): string {
  const trimmed = origin.trim().toLowerCase();
  if (!trimmed) return "";
  try {
    const withProtocol = trimmed.includes("://") ? trimmed : `https://${trimmed}`;
    return new URL(withProtocol).hostname.replace(/^www\./, "");
  } catch {
    return trimmed.replace(/^www\./, "");
  }
}

export class MultiDomainCommunityGateway {
  private readonly policy: GatewayPolicyConfig;
  private entitlement: CircleEntitlementSnapshot;
  private readonly cache = new Map<string, CacheEntry<unknown>>();
  private readonly inFlight = new Map<string, Promise<UpstreamFetchResult<unknown>>>();
  private reservedInFlightSlots = 0;
  private readonly now: () => number;

  constructor(
    entitlement: CircleEntitlementSnapshot = VerifiedCircleEntitlement20261214,
    policy: Partial<GatewayPolicyConfig> = {},
    now: () => number = () => Date.now()
  ) {
    this.entitlement = CircleEntitlementSnapshotSchema.parse(entitlement);
    this.policy = { ...DEFAULT_GATEWAY_POLICY, ...policy };
    this.now = now;
  }

  getEntitlement(): CircleEntitlementSnapshot {
    return { ...this.entitlement };
  }

  private isHeadlessAvailable(): boolean {
    return (
      this.entitlement.headlessMauLimit > 0 &&
      this.entitlement.headlessMauUsed < this.entitlement.headlessMauLimit
    );
  }

  isAllowedDomain(origin: string): boolean {
    const hostname = normalizeOriginHostname(origin);
    return this.policy.allowedDomains.includes(hostname);
  }

  seedCache<T>(resourceKey: string, value: T, fetchedAtMs: number = this.now()): void {
    this.cache.set(resourceKey, { key: resourceKey, value, fetchedAtMs });
  }

  evaluateHeadlessMemberRequest(origin: string): {
    allowed: boolean;
    mode: "headless_ready" | "native_redirect" | "blocked_origin";
    reason: string;
    fallbackUrl: string;
  } {
    const hostname = normalizeOriginHostname(origin);
    if (!this.isAllowedDomain(hostname)) {
      return {
        allowed: false,
        mode: "blocked_origin",
        reason: `Domain '${hostname || origin}' is outside the 5-domain Circle Headless allowlist.`,
        fallbackUrl: "https://starlight-intelligence.circle.so/"
      };
    }

    if (this.entitlement.headlessMauLimit <= 0) {
      return {
        allowed: false,
        mode: "native_redirect",
        reason:
          "Circle Headless Member API allowance is 0/0 unique active users/month on the verified billing state. Redirect to native Circle campus until MAU entitlement and vendor terms are activated.",
        fallbackUrl: "https://starlight-intelligence.circle.so/c/welcome-to-starlight"
      };
    }

    if (this.entitlement.headlessMauUsed >= this.entitlement.headlessMauLimit) {
      return {
        allowed: false,
        mode: "native_redirect",
        reason: `Headless MAU cap reached (${this.entitlement.headlessMauUsed}/${this.entitlement.headlessMauLimit}); failing closed to avoid unexpected $0.50/MAU overages.`,
        fallbackUrl: "https://starlight-intelligence.circle.so/"
      };
    }

    return {
      allowed: true,
      mode: "headless_ready",
      reason: "Domain allowlisted and Headless MAU quota available.",
      fallbackUrl: "https://starlight-intelligence.circle.so/"
    };
  }

  private collectBudgetWarnings(): string[] {
    const ratio = this.entitlement.adminApiUsed / this.entitlement.adminApiLimit;
    if (ratio >= this.policy.adminWarnRatio) {
      return [
        `Admin API budget warning: ${this.entitlement.adminApiUsed}/${this.entitlement.adminApiLimit} used (${Math.round(ratio * 100)}%).`
      ];
    }
    return [];
  }

  async readPublicProjection<T>(
    origin: string,
    resourceKey: string,
    upstreamFetcher: () => Promise<UpstreamFetchResult<T>>,
    nativeFallbackUrl = "https://starlight-intelligence.circle.so/"
  ): Promise<GatewayQueryResult<T>> {
    const hostname = normalizeOriginHostname(origin);
    const remainingBefore = Math.max(0, this.entitlement.adminApiLimit - this.entitlement.adminApiUsed);
    const headlessEligible = this.isHeadlessAvailable();

    if (!this.isAllowedDomain(hostname)) {
      return {
        ok: false,
        mode: "blocked_origin",
        originDomain: hostname,
        resourceKey,
        data: null,
        warnings: [`Origin '${hostname || origin}' is not permitted to query the Circle gateway.`],
        adminApiRemaining: remainingBefore,
        headlessEligible,
        nativeFallbackUrl
      };
    }

    const currentMs = this.now();
    const cached = this.cache.get(resourceKey) as CacheEntry<T> | undefined;
    const ageMs = cached ? currentMs - cached.fetchedAtMs : Number.POSITIVE_INFINITY;

    if (cached && ageMs <= this.policy.freshTtlMs) {
      return {
        ok: true,
        mode: "cache_hit",
        originDomain: hostname,
        resourceKey,
        data: cached.value,
        warnings: this.collectBudgetWarnings(),
        adminApiRemaining: remainingBefore,
        headlessEligible
      };
    }

    let pending = this.inFlight.get(resourceKey) as Promise<UpstreamFetchResult<T>> | undefined;
    const isOwner = !pending;

    if (isOwner) {
      // Reserve 1 slot atomically against the 85% monthly cutoff before awaiting upstream I/O
      const projectedRatio =
        (this.entitlement.adminApiUsed + this.reservedInFlightSlots) / this.entitlement.adminApiLimit;
      if (projectedRatio >= this.policy.adminHardCutoffRatio) {
        const warnings = [
          ...this.collectBudgetWarnings(),
          cached && ageMs <= this.policy.staleMaxAgeMs
            ? "Admin API cutoff reached (85%); serving stale cached projection without calling upstream."
            : "Admin API cutoff reached (85%) with no valid stale cache entry; failing closed to protect monthly request allowance."
        ];
        if (cached && ageMs <= this.policy.staleMaxAgeMs) {
          return {
            ok: true,
            mode: "stale_fallback",
            originDomain: hostname,
            resourceKey,
            data: cached.value,
            warnings,
            adminApiRemaining: remainingBefore,
            headlessEligible
          };
        }
        return {
          ok: false,
          mode: "blocked_budget",
          originDomain: hostname,
          resourceKey,
          data: null,
          warnings,
          adminApiRemaining: remainingBefore,
          headlessEligible,
          nativeFallbackUrl
        };
      }

      this.reservedInFlightSlots += 1;
      pending = upstreamFetcher()
        .then((res) => {
          const consumed = res.adminRequestsConsumed ?? 1;
          this.entitlement = {
            ...this.entitlement,
            adminApiUsed: this.entitlement.adminApiUsed + consumed
          };
          this.cache.set(resourceKey, {
            key: resourceKey,
            value: res.data,
            fetchedAtMs: this.now()
          });
          return res;
        })
        .finally(() => {
          this.reservedInFlightSlots = Math.max(0, this.reservedInFlightSlots - 1);
          this.inFlight.delete(resourceKey);
        });
      this.inFlight.set(resourceKey, pending);
    }

    try {
      const result = await pending!;
      const remainingAfter = Math.max(0, this.entitlement.adminApiLimit - this.entitlement.adminApiUsed);
      return {
        ok: true,
        mode: isOwner ? "upstream_admin_sync" : "cache_hit",
        originDomain: hostname,
        resourceKey,
        data: result.data,
        warnings: this.collectBudgetWarnings(),
        adminApiRemaining: remainingAfter,
        headlessEligible
      };
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      const remainingAfter = Math.max(0, this.entitlement.adminApiLimit - this.entitlement.adminApiUsed);
      if (cached && ageMs <= this.policy.staleMaxAgeMs) {
        return {
          ok: true,
          mode: "stale_fallback",
          originDomain: hostname,
          resourceKey,
          data: cached.value,
          warnings: [
            ...this.collectBudgetWarnings(),
            `Upstream fetch failed (${errMsg}); served stale cache.`
          ],
          adminApiRemaining: remainingAfter,
          headlessEligible
        };
      }
      return {
        ok: false,
        mode: "native_redirect",
        originDomain: hostname,
        resourceKey,
        data: null,
        warnings: [
          ...this.collectBudgetWarnings(),
          `Upstream fetch failed (${errMsg}); redirect to native Circle.`
        ],
        adminApiRemaining: remainingAfter,
        headlessEligible,
        nativeFallbackUrl
      };
    }
  }
}
