# SOP: Circle Campus, Proof Academies & Frontier Absorption Loop

**Updated:** 26 December 2026  
**Scope:** `starlight-intelligence.circle.so`, `starlightintelligence.academy`, `aiarchitectacademy.com`, `arcanea.academy`, and `frankx.ai/orchestrator-lab`.

---

## 1. Canonical Provisioning SSOT vs. Staged `17/30` Keep-and-Gate Proposal

> **Governance & Migration Status (`skills/circle-platform/SKILL.md`):**
> - **Active dry-run provisioning SSOT:** `modules/academy-circle-campus/campus-topology.json` (`mapped_campus_spaces: 6`, `status: "draft_staged_human_gated"`, protecting Circle draft IDs `37119809` and `37119811`) remains the live machine-readable contract until Frank approves Pack A in `docs/circle/FRANK_1CLICK_APPROVAL_SHEET_2026-12-14.md`.
> - **Migration rule:** Operators must **not** mutate Circle spaces directly from prose. Once Frank approves Pack A (`starlight-communities#23` / `starlight-intelligence-academy#86`), update `modules/academy-circle-campus/campus-topology.json` first, run dry-run validation, and only then apply the Access Group visibility transitions.

### Staged Pack A Target: `17/30` Keep-and-Gate Circle Topology (`$0` Plan Upgrade)

Circle's Business plan caps total spaces and courses at `30`. Keeping 19 rooms open simultaneously before external cohort density creates a noisy sidebar. Pack A keeps every purposeful room, gates specialist tracks behind 5 Secret Access Groups, and reclaims 13 reserve slots (`4` Open Lobby + `13` Gated Slots = **`17/30` active**, **`13` reserve slots free**):

#### A. Public Open Lobby (`4` Spaces Visible to Every Member)
1. `Welcome to Starlight` (Posts, **Open**) — arrival post, 4-track orientation, and Week-1 First Artifact challenge (`FIRST_WEEK_AI_LAB_LESSONS.md`); maps from `campus-topology.json` slug `start-here-orientation`.
2. `Introductions` (Posts, **Open**) — structured 3-question builder intro (*Building · Stack · 7-Day Artifact*).
3. `Field Notes` (Posts, **Open**) — weekly frontier AI lab & debugging dispatches; maps from `worked-run-trace-exchange`.
4. `Live Sessions` (Posts/Events, **Open**) — monthly salons, open showcases, and weekly clinic schedule; maps from `alumni-builders-office-hours`.

#### B. Five Entitlement-Gated Secret Access Groups (`13` Slots Total)
| Access Group | Routing Tag(s) | Dedicated Academy Course (`1` Slot) | Working Room(s) Unlocked | Total Slots | Reconciled `campus-topology.json` Slugs |
| --- | --- | --- | --- | ---: | --- |
| **AG 1: AI Builders & Architects** | `lens:production-builder`, `lens:enterprise-architect` | `Starlight Intelligence Academy` | `Signals` + `Agent Systems Lab` | `3` | `architecture-critique-arena`, `weekly-red-gate-lab-clinic` |
| **AG 2: Workflow Operators** | `lens:workflow-operator` | `Operator OS` (`2878900`) | `Active Missions` + `Run Receipts` | `3` | `worked-run-trace-exchange` |
| **AG 3: Music & GenCreators** | `lens:technical-creator` | `Music Academy` (`2887850`) | `Creator Studio / Take Critique` | `2` | `gencreator-studio-showcase` |
| **AG 4: Invited Authors & Faculty** | `role:author-faculty`, `role:lab-partner` | `Author Co-Creation Sandbox Course` | `Lab Partners` | `2` | *(new faculty co-creation lane)* |
| **AG 5: Founding Council & Salons** | `cohort:founding-100` | *(cross-track access via tag)* | `Observatory` + `Council Chamber` + `Dream 100` | `3` | `alumni-builders-office-hours` |

- **Slot arithmetic check:** `4` Open Lobby spaces + (`3 + 3 + 2 + 2 + 3 = 13`) Secret Access Group courses/rooms = **`17` active slots** out of `30`, leaving **`13` reserve slots** free for invited authors and future verticals without upgrading from `$219/mo` Business to `$499/mo` Scale.
- **Reclaimed empty/duplicate placeholders (`13` slots):** Archive only redundant `Members` duplicate (already in top nav), standalone `The System Map` card (covered in `Welcome to Starlight`), empty `Honor Wall`, and untitled test stubs, and disable top-nav `Leaderboard`.

---

## 2. Daily Frontier Intake & Weekly Creation Cell Rhythm

Passive chat rooms decay; structured creation cells compound:

- **Daily Frontier Intake (`06:30 UTC`):**
  - **Automated path (when paired with a `frankxai/starlight-estate` checkout):** Run `node C:/Users/frank/starlight/tools/frontier-intel-absorb.mjs --live` to fetch official changelogs from Anthropic, OpenAI, Google DeepMind, Cloudflare, Vercel, and the MCP specification into `ops/frontier-intel/digests/frontier-absorption-YYYY-MM-DD.md`.
  - **Standalone fallback (inside `starlight-communities` only):** Review the 6 primary engineering feeds directly (`anthropic.com/engineering`, `modelcontextprotocol.io/specification/draft/changelog`, `platform.openai.com/docs/changelog`, `ai.google.dev/gemini-api/docs/changelog`, `developers.cloudflare.com/agents/`, `vercel.com/changelog`) and log verified primitives with exact URLs and read dates before drafting the Monday post.
- **Monday (`09:00 CET`):** Weekly Frontier `Field Note` + Creation Quest staged in Draft mode (human-reviewed before publish).
- **Wednesday:** Midweek checkpoint — members post raw failure traces or blocker diffs (`<= 15` lines) in their Access Group lab.
- **Friday (`18:00 CET`):** 5-line Creation Cell Receipt due (*Built · Verified · What broke · Open gap · Next 7-day commitment*).
- **Primary KPI:** **7-Day First-Artifact Activation Rate** (share of new members posting a real verified artifact or run receipt within 7 days; target goal `>= 60%`).

---

## 3. Unified Proof-Academy Ascension Spine

Every educational surface teaches by running real checks on the learner's own machine:

1. **Free Entry Proof Labs (`EUR 0`):**
   - `aiarchitectacademy.com` — CLI Socratic labs inside Claude Code (`/academy`).
   - `starlightintelligence.academy` — browser-local workflow triage & `/academy/reliable-tool-agents` fault-injection lab.
   - `arcanea.academy` — browser-local 5-field World Proof deterministic contradiction lab.
2. **Self-Service Whop Operating Guides & Playbooks (`EUR 0` -> `$29-EUR 149`):**
   - Free Harness Operating Guides (`Claude Code`, `ChatGPT & Codex`, `Gemini & Antigravity`) -> paid Replay Kits & Workbenches -> Whop OAuth / entitlement tag mapping into Circle AG 1–3 (`lens:production-builder`, `lens:workflow-operator`, `lens:technical-creator`).
3. **High-Trust Live Cohorts & Year-Long Room (`cohort:founding-100` / AG 5):**
   - **The Founding Year (`EUR 1,000`, 25 places, opens 27 Jan 2027)** -> 11 live evenings + 24 letters + Circle founding room.
   - **The Orchestrator Lab (`EUR 1,490`, 10 places, 1 Feb – 12 Mar 2027)** -> 6-week sprint, includes the Founding Year.
   - **Founding Partner (`EUR 10,000`, 3 companies)** -> 50% on sign, 50% after the workflow runs two weeks on real company work.
