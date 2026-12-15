# Starlight Editorial Constitution & Multi-Brand Voice Profiles

**Effective date:** 2026-12-14  
**Authority reconciliation:** Combines and supersedes conflicting rules across:
- `starlight-design-intelligence` (`origin/main:editorial/shared-editorial-standard.md`, `origin/main:editorial/language-policy.json`, `brand-packs/{sis,frankx,gencreator,arcanea,agentic-income,vibeclubs}`, and `3d6fc8fd` Starlight Voice proposal)
- `Starlight-Intelligence-System/CREATOR.md` and `.starlight/voice/context.md`
- `claude-code-config/skills/humanizer/SKILL.md` (v3.1.0, 26 anti-slop patterns)
- `starlight-design-intelligence/scripts/verify_anti_slop.py`

*Note on source audit:* No standalone `musashi` editorial skill exists in the estate repositories; *The Book of Five Rings* is cited only as a bibliography source in `book-publishing/SKILL.md`. All editorial enforcement is therefore anchored cleanly on the verified standards above plus the external benchmark principles in [REFERENCE_LIBRARY_2026-12-14.md](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/docs/editorial/REFERENCE_LIBRARY_2026-12-14.md).

---

## 1. Contradictions Resolved

Audit of the live files uncovered four specific conflicts across existing docs and skills. The rules below govern all work from `2026-12-14` forward:

| Conflict Found | Previous Drift | Constitutional Resolution |
| --- | --- | --- |
| **Starlight Voice warmth vs older institutional soberness** | Older `851a11be` (`GEMINI.md` editorial pin) and `CREATIVE-ESTATE.md` enforced `"sober, calm, no playful"`, whereas `CREATOR.md` and `3d6fc8fd` mandated `"curious, confident, warm, playful"` with Queen `"lightly mischievous"`. | **Two-register rule (`origin/main:brand-packs/sis/COPY.md`):** Public Starlight invitations, stories, and community copy are **curious, confident, warm, and human**. Controls, permissions, prices, timeouts, costs, and recovery copy remain **exact and restrained**. |
| **Legacy `acos-frankx/skills/frankx-brand` (Nov 2025) vs `brand-packs/frankx/`** | Old `frankx-brand` mandated `"Soul + Systems"`, `"Sacred Geometry"`, `"Aurora Gradients"`, and words like `"elevate"` / `"transform"`, directly contradicting `brand-packs/frankx/COPY.md` and `acos-frankx/skills/brand-rules/SKILL.md`. | **Canonical `brand-packs/frankx/` wins.** FrankX copy is founder-to-founder, practical, observation-led, and grounded in real artifacts. Spirituality/aurora/transform hype is retired. |
| **Arcanea canon bleeding into Starlight (`SIS/skills/vision/voice-anti-slop.md`)** | Legacy `voice-anti-slop.md` required Starlight comms to embed Arcanea `"10-Gate Resonance"` and `"High-Status Vocabulary"` (`Substrate`, `Primitive`, `Invariant`), clashing with `CREATOR.md` and FrankX's Builder-Taxonomy Test. | **Strict domain quarantine.** Arcanea literary terms (`Luminor`, `The Drift`, `Ten Gates`, `Forge`) stay inside Arcanea products and stories. Starlight and Academy prose uses plain English and ordinary software terms. |
| **Self-violations of em-dash and staccato-fragment rules inside brand packs** | Older examples in `frankx/COPY.md`, `sis/NARRATIVE.md`, and `.starlight/voice/context.md` contained em dashes and 3-part staccato slogans (`"Research you can inspect. Decisions you can defend. Work you can keep."`), triggering `verify_anti_slop.py` and `humanizer`. | **Hard formatting discipline.** Zero em dashes (`—`) or double hyphens (`--`) in authored web, community, and lesson prose (use commas, parentheses, colons, or split sentences). Ban 3-beat marketing fragment slogans. |

---

## 2. Hard Mechanical & Anti-Slop Gates

All prose destined for Circle, Academy courses, landing pages, or public docs MUST pass BOTH human read-aloud check and `verify_anti_slop.py --strict`:

1. **Banned rhetorical contrast frames:** Never use *"Not X, but Y"*, *"This isn't X, it's Y"*, *"X, not Y"* slogans, *"not just X"*, or *"more than just X"* as rhetorical seasoning. Use literal negation only when distinguishing a real operational rule.
2. **Banned AI vocabulary & marketing filler:** Never use *seamless, unleash, empower, elevate, transform (without measurable object), next-gen, revolutionary, supercharge, cutting-edge, game-changer, state-of-the-art, world-class, best-in-class, delve, tapestry, testament, pivotal, interplay, intricate, showcase, myriad, plethora, robust (figurative), quiet/quietly (dramatic).*
3. **Banned punctuation & rhythm tics:** Zero em dashes in prose, zero dramatic single-line fragments stacked as emphasis, zero 3-sentence parallel marketing slogans, zero exclamation-point chains, zero all-caps multi-word banners in body copy.
4. **Zero meta-writing or synthetic engagement hooks:** Ban *"Let's dive in"*, *"Here's the thing"*, *"What are you building?"* tacked blindly to the end of announcements, and legal disclaimer paragraphs inside community invitations. Put scope and readiness facts simply in normal English.
5. **Builder-Taxonomy & Name-Swap Tests (`brand-packs/frankx/COPY.md`):**
   - Delete words like `ecosystem`, `substrate`, `frontier`, `sovereign`, `intelligence`, `architecture`. If the sentence collapses, you had taxonomy where a real observation belonged.
   - Swap the brand name with another company. If the paragraph still reads fine, rewrite it around one concrete choice, trace, or artifact unique to this room.
6. **Code-to-Prose 1:1 Verification Gate:** Any lesson, doc, or post citing exported function names, trace tags, ledger states, or CLI commands must match the actual runnable files byte for byte across `starter/`, `solution/`, and `test/` before publishing.

---

## 3. Contextual Justification Gate for Restricted Words

Seven words frequently trigger artificial prestige when dropped loosely. None is banned outright; each requires concrete scope on the page where it appears:

| Word | Rejected Generic Use | Required Justification to Use | Plain Alternative When Unjustified |
| --- | --- | --- | --- |
| **sovereign** | *"Build a sovereign AI life."* | Only when naming specific local ownership boundaries: user-held files, open weights, local state, or independent keys vs hosted lock-in. | *owned, local-first, portable, self-hosted* |
| **frontier** | *"Join our frontier community."* | Only when referring to a named frontier model release, unstandardized capability boundary, or verified `Frontier Workshop` title. | *new, untested, recent, demanding* |
| **architecture** | *"A unified intelligence architecture."* | Only when describing concrete system components, interfaces, data flow, retries, schemas, or boundaries shown in a diagram or file. | *setup, layout, structure, design* |
| **intelligence** | *"Unlock collective intelligence."* | Only when naming the product (`Starlight Intelligence`), a benchmarked system output, or documented synthesis behavior. | *judgment, research, analysis, notes* |
| **operator** | *"Become an autonomous operator."* | Only when naming the person accountable for approvals, runbooks, error recovery, and spend limits (`Operator OS` role). | *builder, engineer, maker, maintainer* |
| **council** | *"Summon the superintelligent council."* | Only for the defined multi-perspective decision ritual (`The Council` access tier or documented multi-reviewer check). | *peer group, reviewers, advisors, members* |
| **sanctuary** | *"Your digital AI sanctuary."* | Only for a real physical retreat or quiet offline environment (e.g., an in-person workshop retreat such as `Rova Resort 2027`). | *workspace, room, gathering, studio* |

---

## 4. Brand-Specific Editorial Profiles

### 4.1 Starlight Intelligence (`starlightintelligence.ai`)
- **Readers:** AI architects, technical founders, engineers, and product leaders wiring agents into real work.
- **Voice:** Curious, confident, warm, systemic. Plainspoken clarity about what software owns vs what humans decide.
- **Native vocabulary:** agent owner, memory boundary, trace, evaluation, approval gate, handoff, recovery, cost.
- **Guardrail:** Keep controls, costs, permissions, and failure paths literal. Queen may have light wit, never fake traction or fantasy claims.

### 4.2 Starlight Intelligence Academy (`starlightintelligence.academy` / Circle Courses)
- **Readers:** Students, switching developers, workflow builders, creators, and experienced engineers leveling up into reliable agent systems.
- **Voice:** Encouraging, rigorous, concrete, teacher-to-practitioner (inspired by `fast.ai` and `DeepLearning.AI`). Never condescending; never pretentious.
- **Native vocabulary:** prerequisite, worked example, failure mode, test case, rubric, first attempt, transfer.
- **Guardrail:** Adapt the teaching format to the lesson's goal. State expected duration, prerequisites, and completion proof upfront.

### 4.3 FrankX (`frankx.ai`)
- **Readers:** Builders, creators, and enterprise architects following Frank Riemer's personal field notes, tutorials, music, and systems.
- **Voice:** Alert, candid, practical, personal without guru posturing. Reads like one experienced builder sharing notes after testing something thoroughly.
- **Native vocabulary:** field notes, workflow, lesson learned, build log, working repo, checklist.
- **Guardrail:** Use first-person ("I") only for experiences, experiments, and judgments Frank actually verified. No spiritual wellness filler or SaaS buzzwords.

### 4.4 GenCreator (`gencreator.ai` & Music Academy)
- **Readers:** Musicians, filmmakers, writers, and creative directors building cohesive media editions with AI tools.
- **Voice:** Visual, rhythmic, practical, playful (inspired by `The Creative Independent` + working studio notes).
- **Native vocabulary:** scene, frame, stem, edition, prompt sheet, palette, cut, sound, revision.
- **Guardrail:** Focus on creative judgment, consistency, and finish quality. Never equate prompt volume with finished art.

### 4.5 VibeClubs (`vibeclubs.ai` / Amsterdam Salons & Sprints)
- **Readers:** Local and traveling builders gathering for live weekend sprints, music-and-code evenings, and Rova gatherings.
- **Voice:** Social, welcoming, direct, clear on logistics (time, place, what to bring, what happens at the door).
- **Native vocabulary:** session, room, sprint, table, demo, host, weekend, playlist.
- **Guardrail:** Zero corporate networking jargon. Make first-timers feel invited into real making within seconds.

### 4.6 Agentic Income (`agenticincome.ai`)
- **Readers:** Independent consultants, engineers, and studio founders building inspectable paid products and repeatable services.
- **Voice:** Sober, transparent, grounded in unit economics, schemas, and delivery contracts.
- **Native vocabulary:** unit cost, offer scope, margin, template, validator, receipt, scope boundary.
- **Guardrail:** Strict zero income promises, zero fake scarcity timers, explicit separation between software value and inference cost.

### 4.7 Arcanea (`arcanea.ai`)
- **Readers:** Worldbuilders, storytellers, game creators, and artists inside the Arcanea universe.
- **Voice:** Literary, atmospheric, evocative invitation paired with clear interactive actions.
- **Native vocabulary:** `Luminor`, `Ten Gates`, `The Drift`, `Forge`, `CANON_LOCKED`.
- **Guardrail:** Mythic tone must never hide prices, navigation buttons, or next steps. Strictly quarantined from Starlight, Academy, FrankX, and Agentic Income copy.

---

## 5. Audience-Specific Writing Standards

| Audience | What They Value First | Avoid Writing | Concrete Move |
| --- | --- | --- | --- |
| **Students & Beginners** | A quick working win and plain language explaining why a step matters. | Gatekeeping acronyms or 10-prerequisite reading walls. | Show one working small example (`fast.ai` top-down) before unpacking architecture. |
| **Working Creators & Musicians** | Respect for taste, creative control, and realistic workflow time. | Software-engineering dogma or "10x content factory" hype. | Talk about sound, framing, revision, and how to keep creative control over tools. |
| **Production Builders & Software Devs** | Exact payloads, error modes, failure handling, tests, and runnable repos. | Hand-wavy diagrams without schema or timeout/retry truth. | Lead with a concrete failure scenario, show failing code, then show the tested fix. |
| **Enterprise Architects** | Clear trust boundaries, permission isolation, auditability, and cost ceilings. | Consumer novelty demos or unverified SLA/compliance claims. | Specify what runs in read-only vs write mode, who approves side effects, and exact request budgets. |
| **Founders & Investors** | Real unit economics, retention evidence, bottleneck honesty, and clean governance. | Visionary manifestos or synthetic traction numbers. | Show what shipped, verified costs/limits, open risks, and the specific hypothesis being tested. |
| **Invited Authors & Professors** | IP protection, editorial control, and straightforward student outcomes. | Intimidating platform jargon or buried commercial caveats. | State IP ownership and revenue split terms plainly in two crisp paragraphs and propose a small concrete pilot. |

---

## 6. Approved vs Rejected Examples (Ten Grounded Rewrites)

1. **Welcome Opening**
   - *Rejected:* "Welcome. You don't need to understand the whole constellation before you begin. Choose your entry lens below."
   - *Approved:* "Welcome to Starlight. This community brings together people building practical AI workflows, reliable agent code, and creative media tools. Pick the first step below that matches what you are working on this week."
2. **Role Selection**
   - *Rejected:* "Structured Workflow Operator: turn repeatable work into a clear, inspectable workflow inside the Operator OS spine."
   - *Approved:* "Automating team or personal workflows: start with one messy recurring task and turn it into a checklist or script you trust."
3. **Discussion Prompt / Signals**
   - *Rejected:* "Frontier Dispatch 001: Separating frontier shifts from AI noise. Anthropic announced general availability of tool use..."
   - *Approved:* "Your agent timed out after calling a paid tool. What does your code do next? Here is how a 4-second timeout double-billed our test queue, and the reconciliation check we added."
4. **Faculty / Author Outreach**
   - *Rejected:* "Turn your method into an executable Mind OS. Proposed partnership principles are 100% IP... These are intended terms, not verified contractual guarantees."
   - *Approved:* "If you teach a repeatable craft or methodology, we help turn a core module into an interactive workshop. You keep 100% of your course IP and we never train external models on your material. Tell us what you teach and what kind of learner struggles most with step one."
5. **Introductions Prompt**
   - *Rejected:* "Introduce your crew and submit your Entry Lens, Primary Harness, and Creation Cell consent."
   - *Approved:* "Say hello below. Tell us your name, the project you are tinkering with this month, and which tool or editor you spend most of your week in."
6. **Lesson Opening**
   - *Rejected:* "Agentic systems aren't just prompts; they're resilient cognitive architectures operating at the frontier of intelligence."
   - *Approved:* "When an LLM calls an external API, network errors stop being cheap typos and start costing real money or corrupting state. In this lesson, you will build a wrapper that handles timeouts without double-charging."
7. **Status & Readiness**
   - *Rejected:* "Sovereign multi-domain headless federation ready across five constellation domains."
   - *Approved:* "Five site domains are allowlisted in Developer Settings, while our current Circle plan shows 0/0 Headless MAUs. Until Circle activates that quota, external sites read cached public summaries instead of live member tokens."
8. **Community Critique Norms**
   - *Rejected:* "Honor Wall: Builder Standing Proof Over Noise — Zero XP, Zero Streaks!"
   - *Approved:* "How we review work here: bring one real diff, failed run, or rough draft, state what you wanted it to do, and let peers point to where it broke."
9. **In-Person Event Invitation**
   - *Rejected:* "Join our Amsterdam Sanctuary VibeClub convergence to elevate creative energy."
   - *Approved:* "We meet in Amsterdam once a month to demo work in progress over coffee, debug sticky agent prompts together, and meet people building nearby."
10. **CTA Ending**
    - *Rejected:* "What frontier signal would you dispatch next into our ecosystem?"
    - *Approved:* "How are you handling partial tool failures in your own stack right now? Share the pattern or edge case that tripped you up."
