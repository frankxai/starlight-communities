# Circle Infrastructure, Entitlements & Credit Intelligence (2026-12-14)

All billing, API, space, and credit figures below were verified live in BrowserOS Neo against `https://starlight-intelligence.circle.so/settings/plans`, `/settings/billing`, `/settings/api`, and `/settings/developers` on `2026-12-14`. No billing, plan, space, permission, or email settings were modified.

---

## 1. Live Account State (Verified 2026-12-14)

| Dimension | Verified Live Measurement | Limits & Overage Mechanics |
| --- | --- | --- |
| **Subscription Plan** | **Circle Business** (`$219/mo` list; next invoice shows `$109.50` due `Dec 26, 2026` with active discount) | Includes Workflows, Custom Profile Fields, Bots, Circle APIs & MCP, Branded Emails, Remove Circle Branding. Does NOT include Scale AI Inbox/AI Workflows/Avatars/Custom SSO (`$499/mo` or `$419/mo` annual). |
| **Billing Cycle** | `Nov 26, 2026` to `Dec 26, 2026` | Monthly charges calculated at cycle end. |
| **Spaces** | **`30 / 30` used** (`No more spaces available`) | Hard cap reached (`19 open`, `7 private`, `2 secret`, `2 draft` across `13 space groups`, `3 access groups`). Extra spaces cost `$20 / 10 spaces` only if not consolidated; consolidating duplicates is preferred first. |
| **Admin API Requests** | **`458 / 5,000` requests used** (`9.2%`) | `$0.00` current overage. Overages billed at `$5 per 1,000 requests`. |
| **Active API Tokens** | `4` active on `settings/api`: `MCP: ChatGPT` (Admin v2, Dec 14), `MCP: Claude Code (circle-mcp)` (Admin v2, Dec 14), `MCP: Codex` (Admin v2, Nov 22), `Zapier` (Never used). | Keep all Admin v2 tokens server-side only. Revoke unused `Zapier` token only with Frank approval. |
| **Email Hub** | `1 / 100 contacts` (`$0`) | Free up to 100 contacts. |
| **Live Stream Hours / Admins** | `0 / 15` hours; `1 / 5` admins; `0 / 15` moderators | Plenty of headroom. |
| **Headless Member API** | **`0 out of 0 unique active users/month`**; `0 / 5 Headless API domains` configured | See Section 2 below for root cause & resolution path. |
| **Circle AI Credits (Pre-Pilot Baseline)** | **`4,350` remaining of `7,198`** (`2,848` used) | Breakdown verified on `/settings/billing`: **`2,500` Business plan credits** (reset in 12 days on `Dec 26, 2026`) + **`1,850` rollover credits** (`2,500` pool rolled over, expires in 12 days on `Dec 26, 2026`). Add-on packs run `~$10 / 1,000` extra credits; unused monthly credits expire at reset. |

---

## 2. Explaining the `0 / 0` Headless MAU Mystery & How We Resolve It

Why does `https://starlight-intelligence.circle.so/settings/developers` show an active **Headless API domains** box (`Add up to 5 frontend domains that can make requests to Circle's Headless Member API`) while the account quota reads **`0 out of 0 unique active users/month`**?

1. **Published vs Provisioned Account State:** Circle's public Business pricing specifies `100` included Headless MAUs (with `$0.50/MAU` overage, counting unique authenticated members interacting via Headless endpoints each cycle while excluding token refresh/revoke). However, on `/settings/billing`, this specific grandfathered/discounted `$219/mo` Business subscription lists **`Add-ons: You have no add-ons`** and omits Headless MAUs from `Usage detail`, producing `0/0` in developer metrics.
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

Diagram: [multidomain-cache-gateway.svg](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/docs/circle/assets/multidomain-cache-gateway.svg)  
Tested implementation: [src/multi-domain-gateway.ts](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/src/multi-domain-gateway.ts) & [test/multi-domain-gateway.test.ts](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/test/multi-domain-gateway.test.ts)

### Key Design Mechanics (Why We Avoid API Request Bloat)
Earlier in the week, running direct MCP/API polls consumed `458 / 5,000` Admin API requests before even opening to members. On a real multi-domain frontend, un-cached page renders would blow through `5,000` requests in a single busy weekend and trigger `$5 / 1,000` overages. The gateway prevents this structurally:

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
  - Updated existing Circle AI project instructions (`https://starlight-intelligence.circle.so/ai/projects/cbe7b7c3-0136-417c-a40c-1a93d9abea4e`) to enforce the Starlight Editorial Constitution (`0` credits for instructions modal save).
  - Executed one bounded Circle AI calibration edit on existing Draft post `https://starlight-intelligence.circle.so/c/welcome-to-starlight/start-here-your-48-hour-arrival-path` (`Welcome to Starlight`), replacing title and body with plainspoken human onboarding copy while preserving `Post in draft mode`.
- **Post-pilot settled balance (`2026-12-14`, verified live on `/settings/billing`):** `4,220` remaining of `7,198` (`2,978` used; `2,500` Business plan + `1,720` rollover).
- **Exact pilot spend:** **`130` credits** (well within the `<= 200` cap; pilot stopped cleanly after Turn 1 so additional credits remain preserved for review).
