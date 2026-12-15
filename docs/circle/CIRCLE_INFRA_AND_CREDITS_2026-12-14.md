# Circle Infrastructure, Entitlements & Credit Intelligence (2026-12-14)

All billing, API, space, and credit figures below were verified live in BrowserOS Neo against `https://starlight-intelligence.circle.so/settings/plans`, `/settings/billing`, `/settings/api`, and `/settings/developers` on `2026-12-14`. No billing, plan, space, permission, or email settings were modified.

---

## 1. Live Account State (Verified 2026-12-14)

| Dimension | Verified Live Measurement | Limits & Overage Mechanics |
| --- | --- | --- |
| **Subscription Plan** | **Circle Business** (see Circle's current pricing page for active rates and bundles) | Workspace account snapshot (`2026-12-14`): includes Workflows, Custom Profile Fields, Bots, Circle APIs & MCP, Branded Emails, Remove Circle Branding. Scale tier features (AI Inbox, AI Workflows, Avatars, Custom SSO) are excluded. |
| **Billing Cycle** | Active monthly billing cycle (renewed monthly) | Monthly usage charges calculate at cycle end. |
| **Spaces** | **`30 / 30` used** (`No more spaces available`) | Hard cap reached (`19 open`, `7 private`, `2 secret`, `2 draft` across `13 space groups`, `3 access groups`). Consolidating duplicate spaces is preferred before purchasing extra space add-ons (confirm current add-on pricing in workspace billing). |
| **Admin API Requests** | **`458 / 5,000` requests used** (`9.2%`) | `0` overage reported on `2026-12-14`; confirm current overage schedule in Circle's billing documentation. |
| **Active API Tokens** | `4` active server-side Admin v2/integration tokens tracked internally on `2026-12-14` | Keep all Admin v2 tokens server-side only (`process.env`); audit and revoke unused tokens only with owner approval. |
| **Email Hub** | `1 / 100 contacts` (`$0`) | Free up to 100 contacts. |
| **Live Stream Hours / Admins** | `0 / 15` hours; `1 / 5` admins; `0 / 15` moderators | Plenty of headroom. |
| **Headless Member API** | **`0 out of 0 unique active users/month`**; `0 / 5 Headless API domains` configured | See Section 2 below for root cause & resolution path. |
| **Circle AI Credits (Pre-Pilot Baseline)** | **`4,350` remaining of `7,198`** (`2,848` used) | Workspace snapshot on `2026-12-14`: `2,500` monthly plan credits + `1,850` rollover credits expiring at cycle reset (confirm current add-on credit pack rates in Circle billing). |

---

## 2. Explaining the `0 / 0` Headless MAU Mystery & How We Resolve It

Why does `https://starlight-intelligence.circle.so/settings/developers` show an active **Headless API domains** box (`Add up to 5 frontend domains that can make requests to Circle's Headless Member API`) while the account quota reads **`0 out of 0 unique active users/month`**?

1. **Published vs Provisioned Account State:** Circle's public Business documentation describes `100` included Headless MAUs per billing cycle (confirm current overage rates directly on Circle's pricing docs). On this workspace's `/settings/billing` snapshot (`2026-12-14`), **`Add-ons: You have no add-ons`** is shown and Headless MAUs are omitted from `Usage detail`, producing `0/0` in developer metrics.
2. **Contractual / Terms Boundary Already Flagged in Repo:** Per `starlight-intelligence-academy:docs/community/platform-decision.md`, Circle's Creator Terms also restrict commercial multi-application API embedding without explicit clearance.
3. **Human-Gated Resolution Steps (Before Writing Client-Side Headless Code):**
   - Ask Circle Support (via `/settings/billing` support link) to confirm whether provisioning the standard `100` Business MAUs requires toggling/migrating the grandfathered Business SKU, and request written clarity on multi-brand frontend integration.
   - Only enter up to 5 verified origins after entitlement and terms are clear:
     1. `starlightintelligence.ai`
     2. `starlightintelligence.academy`
     3. `frankx.ai`
     4. `gencreator.ai`
     5. `vibeclubs.ai`
   - Keep `arcanea.ai` and `rova-resort` decoupled on Supabase Auth + clean deep links so Circle's 5-domain slot budget is never wasted.

---

## 3. Cache-Aware, Entitlement-Aware Multi-Domain Gateway Architecture

Diagram: [multidomain-cache-gateway.svg](assets/multidomain-cache-gateway.svg)  
Tested implementation: [src/multi-domain-gateway.ts](../../src/multi-domain-gateway.ts) & [test/multi-domain-gateway.test.ts](../../test/multi-domain-gateway.test.ts)

### Key Design Mechanics (Why We Avoid API Request Bloat)
Earlier in the week, running direct MCP/API polls consumed `458 / 5,000` Admin API requests before even opening to members. On a real multi-domain frontend, un-cached page renders would exhaust the `5,000`-request allowance in a single busy weekend and trigger overage billing. The gateway prevents this structurally:

1. **Zero Client-Side Admin API Calls:** Only server-side sync jobs or CLI audits touch Admin API v2 (`Authorization: Token ...` held solely in environment secrets).
2. **TTL Cache, Stale Fallback & Single-Flight Coalescing:** Public reads (upcoming events, course directory, open space list) cache for `15 minutes` fresh, coalesce concurrent cache misses across `starlightintelligence.ai`, `frankx.ai`, and `vibeclubs.ai` onto a single upstream call (`1` request instead of `N`), and fall back to cached data up to `6 hours` old on upstream errors or budget cutoffs. (Production serverless/edge workers will back this adapter with shared Cloudflare KV/Cache storage so state does not stay isolated in per-process memory.)
3. **Atomic Budget Circuit Breaker (`70%` Warn / `85%` Hard Cutoff):** Reserved in-flight request slots ensure concurrent distinct-key lookups near `4,250 / 5,000` (`85%`) cannot slip past the cap together; once hit, non-essential upstream calls stop automatically.
4. **Headless `0/0` Fail-Closed Guard:** `evaluateHeadlessMemberRequest(origin)` inspects `headlessMauLimit` and `headlessMauUsed < headlessMauLimit`. While MAU reads `0/0` (or reaches 100% of limit), authenticated member actions fail closed to `https://starlight-intelligence.circle.so/` native login (`0` Headless overages, `0` broken CORS failures).

*Scope honesty:* In this worktree, `src/multi-domain-gateway.ts` is verified with in-memory mocks (`10` unit tests passing); wiring live Circle Admin API v2 HTTP handlers and Cloudflare KV storage happens only after Circle Support confirms `Headless 0/0` and ToS terms (`rova-resort.com` remains decoupled alongside `arcanea.ai`).

---

## 4. Recommended Long-Term Architecture Answer (Native Campus vs Headless + Supabase)

- **Right now (0-100 Founding Members):** Keep **Native Circle** as the primary interactive community & course campus. Pair it with our **cache-aware server gateway** for read-only public cards on `frankx.ai`, `starlightintelligence.ai`, and `vibeclubs.ai`. Use **Supabase Auth** cleanly inside our owned Next.js apps (`starlightintelligence.academy`, `arcanea.ai`) for exercises, interactive sandboxes, and receipts without depending on Circle Headless `0/0`.
- **When member count justifies custom SSO (`100+ active members`):** Either activate Circle Headless MAUs + Scale SSO once billing/ToS are verified, OR sync progress webhooks out of Circle into Supabase so owned web apps stay fast and decoupled regardless of vendor pricing changes.

---

## 5. Circle AI Editorial Calibration Pilot Receipt (`<= 200 Credits Hard Cap`)

- **Pre-pilot verified balance (`2026-12-14`, before Turn 1):** `4,350` remaining of `7,198` (`2,848` used; `2,500` Business plan + `1,850` rollover, resetting/expiring `Dec 26, 2026`).
- **Pilot Turn 1 action (Draft only, zero publish, zero email notifications):**
  - Updated the workspace Circle AI project instructions in Circle settings to enforce the Starlight Editorial Constitution (`0` credits for instructions modal save).
  - Executed one bounded Circle AI calibration edit on existing Draft post `https://starlight-intelligence.circle.so/c/welcome-to-starlight/start-here-your-48-hour-arrival-path` (`Welcome to Starlight`), replacing title and body with plainspoken human onboarding copy while preserving `Post in draft mode`.
- **Post-pilot settled balance (`2026-12-14`, verified live on `/settings/billing`):** `4,220` remaining of `7,198` (`2,978` used; `2,500` Business plan + `1,720` rollover).
- **Exact pilot spend:** **`130` credits** (well within the `<= 200` cap; pilot stopped cleanly after Turn 1 so additional credits remain preserved for review).
