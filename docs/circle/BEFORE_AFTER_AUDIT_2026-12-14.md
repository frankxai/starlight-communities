# Circle Content & Structure: Before-and-After Audit (2026-12-14)

This audit examines the actual live posts, draft posts, space list, and onboarding flow currently inside `starlight-intelligence.circle.so`, compares them against Frank Riemer's existing `Field Notes` writing and the external benchmarks in [REFERENCE_LIBRARY_2026-12-14.md](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/docs/editorial/REFERENCE_LIBRARY_2026-12-14.md), and provides direct rewrites.

Nothing in this audit fabricates members, engagement metrics, or outcomes. All quotes below are verbatim excerpts inspected live on `2026-12-14`.

---

## 1. Structural Audit of Spaces (`30 / 30` Cap Reached)

**Verified live state (`https://starlight-intelligence.circle.so/settings/billing` & sidebar navigation):**
- Total spaces: `30 / 30` (hard Business plan cap reached; zero room to open new spaces without consolidating).
- Visibility distribution: `19 open`, `7 private`, `2 secret`, `2 draft` across `13 space groups` and `3 access groups` (`0` external members assigned yet; `22` routing tags exist).
- Sidebar navigation currently exposes 16 spaces directly at top level, including empty or overlapping rooms (`Introductions` vs `Members`, `Welcome to Starlight` vs `The System Map`, `Observatory` vs `Council Chamber` + `Dream 100`, `Active Missions` vs `Run Receipts` + `Operator OS`), while `Music Academy` (`2887850`, currently draft-only) is missing from the main sidebar despite welcome tracks pointing new creators there.
- `Council Chamber` is configured as a Chat space, which rejects long-form post workflows.

### Structural Diagnosis
1. **19 open spaces for 0 members makes a quiet room look fragmented.** Every benchmark community that scales cleanly (`fast.ai`, Hugging Face Discord/Learn, Startup School) opens with 3 to 5 clear public rooms and gates specialized working rooms cleanly by interest or cohort.
2. **Duplicate purpose across adjacent spaces.** `The System Map`, `Observatory`, `Honor Wall`, and `Run Receipts` were forced to justify separate rooms even when members have zero shared context yet.

### Proposed Keep-and-Gate Multi-Academy Architecture (Human-Gated; No Circle Edits Executed)
Do NOT delete purposeful rooms (`Observatory`, `Lab Partners`, `Council Chamber`, `Operator OS`, `Dream 100`). Flip specialist rooms from `Open` to **Secret (Access-Group gated)** so every group has its own dedicated **Academy Course + working spaces** (`17` used + `13` free reserve slots for invited Mindvalley author/professor Academies inside the `30/30` cap — see [multi-academy-access-groups.svg](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/docs/circle/assets/multi-academy-access-groups.svg) and [FRANK_1CLICK_APPROVAL_SHEET_2026-12-14.md](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/docs/circle/FRANK_1CLICK_APPROVAL_SHEET_2026-12-14.md)):

- **Public Open Lobby (`4` Open spaces):** `Welcome to Starlight`, `Introductions`, `Field Notes`, `Live Sessions`.
- **5 Secret Access Groups (`13` Slots, each paired with an Academy):**
  - `AG 1 (AI Builders & Architects)`: `Starlight Intelligence Academy` + `Signals` + `Agent Systems Lab`
  - `AG 2 (Workflow Operators)`: `Operator OS` + `Active Missions` + `Run Receipts`
  - `AG 3 (Music & GenCreators)`: `Music Academy` + `Creator Studio / Take Critique`
  - `AG 4 (Invited Authors & Faculty)`: `Lab Partners` + `Author Co-Creation Sandbox Course`
  - `AG 5 (Founding Council & Salons)`: `Observatory` + `Council Chamber` + `Dream 100`
- **Archive empty/duplicate placeholders only (`13` Reserve Slots Reclaimed):** `Members` duplicate tab, standalone `The System Map`, empty `Honor Wall`, and unused test stubs — opening `13` dedicated Academy slots at `$0` extra spend while disabling top-nav `Leaderboard`.

---

## 2. Content Comparison: What Actually Works vs What Failed

The sharpest proof of what is wrong in our `2026-12-13/14` AI-generated drafts lives inside Circle itself right now. Compare **Frank's live `Field Notes`** with the **AI-generated drafts**:

### Baseline Standard Already on Circle (`Field Notes` Live Posts)
From `https://starlight-intelligence.circle.so/c/field-notes/frontier-workshop-timeout`:
> "When an agent times out, should you try again? Imagine the last thing you saw was 'Submitting render'. The screen goes blank. Your colleague is about to press Run a second time. You have ten seconds to decide what to tell them. **Ask for evidence of the first attempt.** A missing response leaves the outcome unknown. It tells you nothing about whether the provider accepted the job."

**Why it works:**
- Concrete scene in the first 35 words.
- Ordinary words (`colleague`, `press Run`, `ten seconds`, `screen goes blank`).
- Makes the reader think before lecturing them.
- Zero AI clichés, zero abstract nouns posing as substance.

---

## 3. Verbatim Before-and-After Audit of Existing Drafts

### Audit Case A: Welcome Onboarding (`start-here-your-48-hour-arrival-path`)
- **Verbatim Before excerpt (`2026-12-14` live draft):**
  > "Welcome. You don't need to understand the whole constellation before you begin. Bring one real piece of work, curiosity, and a little patience for the first attempt. ## Choose your entry lens ... **Enterprise Systems Architect** — shape dependable systems, boundaries, and governance. **Production AI Builder** ... **Technical GenCreator** ... **Structured Workflow Operator** ... These are lenses, not permanent labels."
- **Specific Failures Diagnosed:**
  1. **Slop opener & cosmic cliché:** `"understand the whole constellation"` tells a practical visitor nothing about what this community actually does in week one.
  2. **Leaked internal jargon (`Entry Lens`, `Structured Workflow Operator`):** Normal builders, students, and musicians do not call themselves an "Enterprise Systems Architect" or pick an "entry lens." Linear's anti-jargon rule applies directly here: call roles and paths by ordinary names.
  3. **Forced jargon tags before human connection:** Asks people to classify themselves into internal Starlight product categories before telling them what happens in a live room or showing one useful example.
  4. **Em-dash prose repetition:** Uses em dashes in every bullet definition.
- **After Direction (implemented in [01-onboarding-experience.md](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/modules/academy-circle-campus/recovery/01-onboarding-experience.md)):**
  - Plain welcome explaining what members actually do here (share working builds, debug real agent and creative workflows together, learn from short hands-on labs, meet monthly in Amsterdam).
  - Four relatable, plain-English tracks (`I write code and build AI tools`, `I automate workflows at work`, `I make music, visuals, or media`, `I teach or study a subject`) with concrete first clicks and zero fake urgency.

### Audit Case B: Introductions (`introduce-your-crew-your-first-real-build`)
- **Verbatim Before excerpt (`2026-12-14` live draft):**
  > "Copy the four lines below and add a phrase to each: `Entry Lens: / Primary Harness: / What I'm Building This Month: / Consent for 3-5 Person Creation Cell matching: yes/no:`"
- **Specific Failures Diagnosed:**
  1. **Robotic intake form posing as hospitality:** Asking a brand-new member to paste `"Consent for 3-5 Person Creation Cell matching: yes/no:"` feels like filling out an internal CRM ticket.
  2. **Assumes `Primary Harness` vocabulary:** Beginners, students, and Mindvalley/music creators have no idea what "Primary Harness" means and will quietly leave without posting.
- **After Direction (implemented inside [01-onboarding-experience.md](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/modules/academy-circle-campus/recovery/01-onboarding-experience.md)):**
  - Simple 3-question human prompt: who you are, what you want to finish or figure out this month, and which tools you already use. Optional note if you would like a small study partner group later.

### Audit Case C: Signals Discussion Post (`signal-dispatch-001-separating-frontier-shifts-from-ai-noise`)
- **Verbatim Before excerpt (`2026-12-14` live draft):**
  > "**Example dispatch:** 1. **What Changed** — Anthropic announced general availability of tool use, describing how Claude can use defined tools to perform tasks and work with data. The useful question is what a small, inspectable tool interaction looks like in practice—not whether the announcement alone proves a broader capability claim."
- **Specific Failures Diagnosed:**
  1. **Stale 2024 news published in Dec 2026:** Anthropic tool-use GA was May 2024. Treating it as Dispatch 001 in December 2026 destroys credibility immediately with working AI engineers.
  2. **Passive meta-language + contrast crutch:** `"not whether the announcement alone proves a broader capability claim"` paired with em-dash pauses reads like an AI essay grading itself.
  3. **Zero real skin in the game:** Does not show actual code, a real failure, or a genuine engineering disagreement worth discussing.
- **After Direction (implemented in [02-discussion-post.md](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/modules/academy-circle-campus/recovery/02-discussion-post.md)):**
  - Grounded in Anthropic's Dec 2024 -> Apr 2026 evolution (`building-effective-agents` to `managed-agents`), examining one specific production headache: **what your agent harness does after a paid tool call times out at 4 seconds**. Shares concrete code choices and invites engineers to compare recovery strategies.

### Audit Case D: Author & Faculty Co-Creation (`author-faculty-co-creation-turn-your-method-into-an-executable-mind-os`)
- **Verbatim Before excerpt (`2026-12-14` live draft):**
  > "For invited Mindvalley authors, university professors, and lab partners with a method worth making teachable: we are exploring ways to turn its reasoning into an interactive learning experience... The proposed partnership principles are **100% author IP ownership** and **zero external model training on partner materials**. These are intended terms—not verified contractual or technical guarantees. They require explicit agreement and implementation before any materials are handled under those protections."
- **Specific Failures Diagnosed:**
  1. **Defensive legal paralysis killing warmth:** Dropping `"not verified contractual or technical guarantees"` in paragraph two makes an invited professor feel like they are reading a liability disclaimer instead of a colleague's invitation. Honest boundaries belong in plain language ("When we partner, we sign a formal IP agreement stating two rules up front..."), without sounding terrified of your own sentence.
  2. **Forced lab formula (`Turn your method into an executable Mind OS` + `15-min unaided attempt` + `min_i >= 80`):** A storytelling professor, breathwork instructor, or music producer does not want their craft flattened into `"non-compensable red gates (min_i >= 80)"` in an opening conversation.
- **After Rewrite (Ready for Frank Review):**
  > "**Draft Rewrite:** If you teach a craft, body of research, or studio method, we are collaborating with a small group of instructors to turn one flagship lesson or studio checklist into a hands-on online session (for an engineering example of our format, see the 90-minute timeout-recovery lab). Two boundaries sit at the start of every partnership agreement we sign: you keep 100% ownership of your material, and we never train external models on your work. We start with a short call about where students usually get stuck in week one and prototype one session together."

### Audit Case E: Active Missions & Honor Wall (`mission-01-...` & `builder-standing-...`)
- **Verbatim Before failures:**
  - `Honor Wall` turns peer recognition into bureaucracy (`Builder Standing`, `Zero XP, Zero Streaks` contrast formula in the title itself).
  - `Mission 01` forces every learner regardless of domain into the exact 7-stage enterprise engineering template + `min_i >= 80` scoring grid.
- **After Direction:**
  - Replace gamified/anti-gamified branding with an actual repeatable collaborative clinic ([03-collaborative-learning-experience.md](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/modules/academy-circle-campus/recovery/03-collaborative-learning-experience.md)), modeled after Reforge Artifacts and YC office hours: bring one broken workflow, share five lines of context, get specific feedback in 20 minutes.

---

## 4. Summary Table of Space Descriptions (Before -> Proposed After)

| Space | Current / Draft Framing | Proposed Human Description |
| --- | --- | --- |
| **Welcome to Starlight** | "48-Hour Arrival Path + Choose your Entry Lens" | "Start here. Meet the community, pick a track that fits what you are working on, and find this week's live sessions." |
| **Introductions** | "Introduce Your Crew + Primary Harness + Creation Cell Consent" | "Say hello, share what you are building or learning this month, and see who else works in your craft." |
| **Signals** | "Separating frontier shifts from AI noise + 15-Min Verification" | "Dated updates from AI research, tools, and production systems, written by members who tested what changed." |
| **Field Notes** | Already strong (`Frontier Workshop` series by Frank) | "Step-by-step build logs, debugging teardowns, and worked examples from real projects." |
| **Lab Partners** | "Executable Mind OS + contractual disclaimer" | "For invited teachers, authors, and researchers testing interactive workshop formats with full IP ownership." |
