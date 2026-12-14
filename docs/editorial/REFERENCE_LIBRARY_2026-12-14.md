# External Reference Library & Derived Editorial Principles

**Version:** `2.1.0`  
**Compiled:** 2026-12-14  
**Changelog:**  
- `v2.1.0 (2026-12-14)`: Added **Category 6: Interactive Explainers & Music Craft Pedagogy** (Ableton Learning Music `1.17`, Bartosz Ciechanowski `1.18`, Josh W. Comeau `1.19`, Nicky Case `1.20`) to guide interactive labs and `Music Academy`.
- `v2.0.0 (2026-12-14)`: Grouped into the 5 canonical categories (AI Labs, Educational Organizations, Product Companies, Founder Essays, Successful Communities) and added Vercel Next.js Learn (`1.13`), Paul Graham *Write Simply* (`1.14`), fast.ai Discourse Forums (`1.15`), and Hugging Face Hub Pull Requests & Discussions (`1.16`).
- `v1.0.0 (2026-12-14)`: Initial 12 primary benchmark organizations and 10 derived Starlight editorial principles.

**Status:** Versioned, evidence-backed editorial & pedagogy benchmark for Starlight Intelligence, Starlight Intelligence Academy, FrankX, GenCreator, VibeClubs, Agentic Income, Anime Legends, and Arcanea.  
**Rule:** Study mechanisms and structure. Do not imitate another organization's signature metaphors or house voice.

---

## Index by Organization Type

| Category | Benchmark Sources Included | Core Structural Mechanism |
|---|---|---|
| **1. AI Labs** | Anthropic Engineering (`1.1`), OpenAI Academy (`1.2`), Google DeepMind (`1.3`), Hugging Face Learn (`1.4`) | Dated living corrections, role-first doors, problem-first headlines, runnable multi-framework sandboxes |
| **2. Educational Organizations** | DeepLearning.AI (`1.5`), fast.ai (`1.6`), Reforge Artifacts (`1.7`) | Zero-friction scoped labs, whole-game top-down coding, practitioner work-product artifacts |
| **3. Product Companies** | Linear Method (`1.9`), Stripe Press & Docs (`1.10`), Vercel Next.js Learn (`1.13`) | Anti-jargon clarity, human+machine dual ergonomics (`/llms.txt`), build-one-app progressive chapters |
| **4. Founder Essays** | Y Combinator Startup School (`1.8`), Every (`1.11`), Paul Graham (`1.14`) | Direct plain English, signed first-person tool tests, stripping pretense to transmit ideas cleanly |
| **5. Successful Communities** | The Creative Independent (`1.12`), fast.ai Forums (`1.15`), Hugging Face Hub Discussions (`1.16`) | Process-first creator respect, searchable Discourse moderation norms, artifact-attached PR/discussion threads |
| **6. Interactive Explainers & Music Craft** | Ableton Learning Music (`1.17`), Bartosz Ciechanowski (`1.18`), Josh W. Comeau (`1.19`), Nicky Case (`1.20`) | Play-first step grids, layer-by-layer mechanical sandboxes, slider-driven intuition, explorable game-theory simulations |

---

## 1. Benchmark Organizations (20 Primary Sources Retrieved 2026-12-14)

### 1.1 Anthropic Engineering
- **Exact URLs:**
  - `https://www.anthropic.com/research/building-effective-agents`
  - `https://www.anthropic.com/engineering/managed-agents`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Production engineers and engineering leads deciding how to structure LLM workflows, tool definitions, and long-running agent harnesses.
- **Editorial & educational principles demonstrated:**
  - **Living corrections over static dogma:** The Dec 2024 article opens with an explicit dated banner explaining that harnesses go stale as models improve and pointing forward to the Apr 2026 Managed Agents architecture.
  - **Sharp operational taxonomy:** Draws a plain distinction between *workflows* (code orchestrates models) and *agents* (models choose their own control flow and tools), instead of marketing everything as "autonomous intelligence."
  - **Start-simple bias:** Explicitly advises developers to solve problems with single calls or deterministic chains before adding agent loops or opaque frameworks.
- **Why it works:** The prose names failure modes engineers have actually hit (context anxiety, unclear tool error strings) and treats tool definitions (Agent-Computer Interface) with the seriousness of API design.
- **What transfers to Starlight:** Date-stamp living advice, retire obsolete scaffolds openly when models advance, and name architectural trade-offs (latency and cost vs autonomy) in the first two paragraphs.
- **What NOT to copy:** Anthropic's research-report distance where warm community dialogue or hands-on beginner scaffolding is needed.

### 1.2 OpenAI Academy
- **Exact URL:** `https://academy.openai.com/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Segmented tracks for knowledge workers, software builders, organizational leaders, educators, and vertical peer groups (newsrooms, nonprofits, small business).
- **Editorial & educational principles demonstrated:**
  - **Clear door routing by role and goal:** Four top-level cards answer "what do you want to get done?" (`Apply AI at Work`, `Build with AI`, `Lead AI Adoption`, `Teach and learn with AI`) in ordinary language.
  - **Scoped time budgets:** Courses state honest durations (`30-90 minutes`) and pair self-paced lessons with topic clubs and live events.
  - **Competency verification without bloat:** Randomized assessment checks (`80%` threshold across randomized question banks) earn verifiable credentials.
- **Why it works:** A non-technical teacher and a Codex developer never feel forced through the same syllabus or spoken to in the same register.
- **What transfers to Starlight:** Role-based entry doors written in plain task verbs, honest duration labels, and mixing self-paced study with domain clubs.
- **What NOT to copy:** Generic quiz-bank assessments for architectural skills that require real code execution, or vendor lock-in around one model family.

### 1.3 Google DeepMind
- **Exact URL:** `https://deepmind.google/blog/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Researchers, scientists, developers, and curious technical readers following breakthroughs across models and applied science.
- **Editorial & educational principles demonstrated:**
  - **Outcome-first headlines:** Headlines state the physical or scientific bottleneck solved (*"Easing power grid congestion"*, *"Mapping the internal wiring of the cell"*), not abstract hype.
  - **Clean domain tagging:** Every dispatch carries a single clean category (`Models`, `Research`, `Science`) linking technical papers, datasets, and practitioner skills (`Mass Spec Skills`).
  - **Calm authoritative tone:** Complex research is translated into concrete scientific questions without dumbing down the method.
- **Why it works:** Readers immediately understand what changed in reality and can inspect the underlying dataset, benchmark, or paper.
- **What transfers to Starlight:** Problem-first titles on `Signals` and `Field Notes`, single category labels, and direct links from announcements to reproducible artifacts.
- **What NOT to copy:** Institutional lab press distance in peer builder discussions.

### 1.4 Hugging Face Learn (AI Agents Course & LLM Course)
- **Exact URL:** `https://huggingface.co/learn/agents-course/en/unit0/introduction`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Developers and learners going from agent fundamentals through runnable frameworks (`smolagents`, `LlamaIndex`, `LangGraph`) to a benchmarked capstone.
- **Editorial & educational principles demonstrated:**
  - **Frictionless Unit 0 onboarding:** Explains syllabus, certification vs self-audit choice, environment setup, and community Discord in plain bullets before any heavy theory.
  - **Multi-framework honesty:** Teaches core concepts (`Thought -> Action -> Observation`) first, then walks through three competing frameworks side by side.
  - **Objective capstone benchmark:** Graduates evaluate working agents against GAIA tasks in runnable Spaces rather than writing reflection paragraphs.
- **Why it works:** Learners get oriented in five minutes, choose their own depth commitment, and measure real output against public tasks.
- **What transfers to Starlight:** Separate onboarding orientation (`Unit 0`), self-audit vs credential paths, runnable sandboxes, and cross-tool portability across Claude Code, Codex, OpenCode, and Gemini.
- **What NOT to copy:** Heavy emoji markers in headings and noisy Discord-scale chat flow inside structured critique cohorts.

### 1.5 DeepLearning.AI Short Courses
- **Exact URL:** `https://www.deeplearning.ai/courses`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Practicing engineers and data scientists looking to pick up a single scoped capability in one sitting.
- **Editorial & educational principles demonstrated:**
  - **Zero-setup browser workspaces:** Pre-wired helper utilities let learners execute and modify meaningful agent code within minutes.
  - **Exact duration and prerequisites:** Course cards publish exact runtimes (`1h16m`, `1h32m`) and difficulty tags (`Intermediate`), respecting practitioner schedules.
  - **Focused one-problem syllabi:** Instead of giant catch-all courses, each short course targets one craft problem (e.g., loop engineering, evaluator calibration).
- **Why it works:** Removing environment-setup friction preserves mental energy for the actual engineering judgment being taught.
- **What transfers to Starlight:** Keep guided project units tightly scoped (45-90 minutes) with working `starter/`, `solution/`, and `test/` folders so learners reach live feedback immediately.
- **What NOT to copy:** Over-scaffolded fill-in-the-blank notebooks where learners hit Shift+Enter without ever handling an unguided failure mode.

### 1.6 fast.ai (Practical Deep Learning for Coders)
- **Exact URL:** `https://course.fast.ai/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Coders without advanced math backgrounds who want to build real models immediately and understand underlying mechanics iteratively.
- **Editorial & educational principles demonstrated:**
  - **Top-down "whole game" pedagogy:** Students train and deploy a working classifier in Lesson 1, then peel back abstraction layers across Parts 1 and 2 down to backpropagation from scratch.
  - **Human, plainspoken teacher voice:** Warm, candid prose free of academic gatekeeping.
  - **Open correction loops:** Every lesson page links directly to a GitHub issue tracker (`Report an issue`) so students help debug material alongside the instructors.
- **Why it works:** Seeing a working system on day one builds curiosity and intuition that make later low-level math and systems engineering meaningful.
- **What transfers to Starlight:** Never trap beginners or creators in abstract taxonomy before they build one real thing; invite reader bug reports visibly inside every lesson.
- **What NOT to copy:** Assuming all enterprise architects want consumer-introductory notebooks when they need security boundary specs and governance checklists.

### 1.7 Reforge Artifacts
- **Exact URL:** `https://www.reforge.com/artifacts`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Product managers, growth practitioners, and technical leaders learning from real workplace deliverables.
- **Editorial & educational principles demonstrated:**
  - **Artifacts over generic frameworks:** Shows real PRDs, prioritization matrices, and AI workflow specs authored by named practitioners at named companies.
  - **Contextual attribution:** Every artifact identifies the operator, role, and company constraint under which the document worked.
  - **Peer commentary around work products:** Community discussion attaches directly to concrete tables, funnels, and trade-offs.
- **Why it works:** Seeing how a real operator structured a messy problem beats reading ten bullet points of abstract advice.
- **What transfers to Starlight:** Shared clinic threads and `Field Notes` should center real anonymized diffs, failure logs, and architectural worksheets rather than generic status updates.
- **What NOT to copy:** Heavy SaaS enterprise paywall language or corporate jargon.

### 1.8 Y Combinator Startup School
- **Exact URL:** `https://www.startupschool.org/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Early-stage founders turning side projects or prototypes into companies with real users.
- **Editorial & educational principles demonstrated:**
  - **Blunt plain English:** Direct titles (*"How to Plan your MVP"*, *"How to Get Users and Grow"*) written like founders talking in a small room.
  - **Lightweight weekly cadence:** Tracks real weekly progress metrics rather than complex community point systems.
  - **Structured peer matching:** Co-founder matching surfaces requirements, skills, and location clearly without gamified badges.
- **Why it works:** Builders recognize grounded operator experience immediately and distrust slick corporate copywriting.
- **What transfers to Starlight:** Plain direct titles, optional weekly builder check-ins tied to actual shipped work, and opt-in peer matching based on real skills and current projects.
- **What NOT to copy:** Startup-growth extremism applied blindly to artistic creators or quiet researchers.

### 1.9 Linear Method
- **Exact URL:** `https://linear.app/method`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Product engineers and design-driven software teams building tools with steady momentum.
- **Editorial & educational principles demonstrated:**
  - **Aim for Clarity (Anti-Jargon Mandate):** Explicitly forbids invented taxonomy inside tools and writing ("call projects projects").
  - **Concise numbered essays:** Short, declarative principles organized cleanly around `Direction` and `Building`.
  - **Creator respect:** Treats engineers and designers as craftspeople who need clarity and speed, not bloated reporting bureaucracy.
- **Why it works:** Every word earns its seat on the page; typography and structure mirror the precision of the product.
- **What transfers to Starlight:** Delete internal Starlight plumbing terms (`Entry Lens`, `Creation Cell`, `Min_i` formulas) from community front doors; call things what humans call them.
- **What NOT to copy:** Sparse minimalist austerity on warm community spaces like `Introductions` or `VibeClubs`.

### 1.10 Stripe Press & Stripe Docs
- **Exact URLs:** `https://stripe.press/` and `https://docs.stripe.com/get-started`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Curious builders reading deep historical/technical books (Stripe Press) and developers integrating financial APIs safely (`docs.stripe.com`, including `/api/idempotent_requests`).
- **Editorial & educational principles demonstrated:**
  - **Honest colophon & editorial care:** Stripe Press names its exact craft decisions and treats technical history with literary seriousness.
  - **Machine + human dual ergonomics:** `stripe.press` exposes `/llms.txt` and `/catalog.json` cleanly while keeping the human storefront uncluttered.
  - **Task-oriented API pedagogy:** `docs.stripe.com` separates reading prose, navigation, and live multi-language code examples cleanly, explaining subtle mechanics like idempotency keys with concrete failure scenarios.
- **Why it works:** Readers feel respected both aesthetically and technically; nothing looks rushed or automated.
- **What transfers to Starlight:** Expose `/llms.txt` and JSON feeds for agent tooling separately from human prose, explain failure-recovery primitives with Stripe-Docs clarity, and pair crisp explanatory SVG diagrams and typography with the code.
- **What NOT to copy:** Publishing-house formality inside rapid experimentation workshops.

### 1.11 Every
- **Exact URL:** `https://every.to/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Builders, writers, founders, and operators experimenting daily with AI workflows, personal software, and organizational adaptation.
- **Editorial & educational principles demonstrated:**
  - **First-person testing with sharp caveats:** Columns like *Vibe Check* test real releases immediately (*"GPT-6.3 Astra Is Good. That's Still Not Enough"*) with concrete nuance instead of hype.
  - **Specific human hooks:** Opens with what someone actually built or struggled with (*"Let's Think Bigger About Personal Software: Build Your Own DAW"*).
  - **Named authorship:** Real writers with distinct viewpoints sign real testing logs.
- **Why it works:** Readers sense a human behind the keyboard who actually ran the software and encountered the edge cases.
- **What transfers to Starlight:** Run `Signals` and `Field Notes` like signed first-hand engineering notebooks ("I tested X on Y real workflow and here is where it broke"), never press-release summaries.
- **What NOT to copy:** Daily newsletter cadence pressure when depth or verification takes longer.

### 1.12 The Creative Independent
- **Exact URL:** `https://thecreativeindependent.com/about/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Working musicians, writers, visual artists, and independent creators navigating process, creative block, money, and longevity.
- **Editorial & educational principles demonstrated:**
  - **Process over promotion:** Explicitly avoids PR talking points to focus on practical craft, creative anxiety, financing, and daily routines.
  - **Warm, human restraint:** Uses gentle recurring imagery (the spiral and the snail) with dry affection rather than corporate brand posturing.
  - **Generous utility:** Every guide ends with grounded tools and habits from practicing peers.
- **Why it works:** Creators open up honestly when the room treats creative work as real labor and craft rather than "content generation velocity."
- **What transfers to Starlight:** Model `Introductions`, `Music Academy`, `GenCreator`, and `Author/Faculty` spaces after TCI's calm respect for real craft and creative struggles.
- **What NOT to copy:** Anti-technical minimalism where software engineers explicitly came to read schemas and code.

### 1.13 Vercel / Next.js Learn *(Added in v2.0.0)*
- **Exact URL:** `https://nextjs.org/learn`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Web developers progressing from React foundations to shipping a full-stack Next.js App Router dashboard with Postgres, streaming, Server Actions, and authentication.
- **Editorial & educational principles demonstrated:**
  - **One coherent capstone build:** Sixteen short, sequential chapters expand the same real application step by step rather than building disconnected toy widgets.
  - **Clean prerequisite split:** Separates optional *React Foundations* fundamentals from the main App Router track so experienced engineers skip straight to routing and streaming.
  - **Inline verification checkpoints:** Keeps quick knowledge checks adjacent to the files learners just edited.
- **Why it works:** Learners understand *why* caching, error boundaries, and auth gates exist because they watch their own dashboard break or slow down before fixing it.
- **What transfers to Starlight:** Build Flagship Academy tracks around one progressively upgraded codebase (`starter/` -> tested solution -> live route) with optional prerequisite primers separated cleanly outside the main path.
- **What NOT to copy:** Assuming every educational domain maps linearly to a multi-week full-stack SaaS build.

### 1.14 Paul Graham Essays (*"Write Simply"*, `2021`) *(Added in v2.0.0)*
- **Exact URL:** `https://paulgraham.com/` (essay *"Write Simply"*, March 2021)
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Founders, programmers, and writers deciding how to express complex ideas cleanly on the open web.
- **Editorial & educational principles demonstrated:**
  - **Idea transmission over lexical signaling:** Every word the reader spends decoding pompous syntax or decorative vocabulary steals attention from the actual idea.
  - **Simple prose exposes hollow claims:** Stripping ornate framing forces weak arguments into plain sight where the author has to repair them or cut them.
  - **Global readability by default:** Clear everyday English serves international builders whose conceptual grasp far exceeds ornate idioms.
- **Why it works:** Experienced readers equate direct, unpretentious phrasing with clarity of thought and distrust inflated vocabulary as masking weak evidence.
- **What transfers to Starlight:** Enforce plain sentence structure as an intellectual standard, especially on technical notes and commercial guides for global learners.
- **What NOT to copy:** Stripping narrative atmosphere where deliberate storytelling is the product (such as Arcanea or Anime Legends creative doors).

### 1.15 fast.ai Course Forums *(Added in v2.0.0)*
- **Exact URL:** `https://forums.fast.ai/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Practical learners debugging installations, GPU memory limits, and project experiments alongside peers and course staff.
- **Editorial & educational principles demonstrated:**
  - **Search-before-ask culture:** Directs newcomers to check existing reproducible troubleshooting threads before spawning duplicate questions.
  - **Quiet Discourse flagging over public flame wars:** Instructs members not to argue with derailers in thread but to flag for moderator triage.
  - **Course-unit synchronization:** Organizes discussions around exact lesson numbers and working notebooks rather than vague channel names.
- **Why it works:** High-signal engineering forums survive growth only when repeatable debugging threads accumulate searchable solutions instead of scrolling away in chat.
- **What transfers to Starlight:** Anchor Circle technical discussion rooms cleanly to flagship modules and field guides, keeping long-form troubleshooting threads separate from social chat rooms.
- **What NOT to copy:** Requiring strict forum search choreography inside welcoming member-introduction lounges.

### 1.16 Hugging Face Hub Pull Requests & Discussions *(Added in v2.0.0)*
- **Exact URL:** `https://huggingface.co/docs/hub/repositories-pull-requests-discussions`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Model builders, dataset maintainers, and community contributors proposing concrete improvements directly inside repository tabs.
- **Editorial & educational principles demonstrated:**
  - **Unified artifact + conversation tab:** Pull Requests and Discussions sit side by side on the exact model, dataset, or demo repository they reference rather than in disconnected chat silos.
  - **Zero-fork low-friction contribution:** Removes heavy ceremony when fixing model card gaps, missing licenses, or evaluation caveats.
  - **Programmatic + visual parity:** Every discussion or PR state is inspectable both in UI and cleanly scripted via `huggingface_hub`.
- **Why it works:** Community contribution stays grounded in inspectable files (configs, model cards, benchmarks) instead of abstract debate.
- **What transfers to Starlight:** Attach Academy clinics, prompt reviews, and skills audits directly to concrete repository artifacts, PR SHAs, and reproducible diffs.
- **What NOT to copy:** Exposing raw commit diffs inside beginner or creator rooms without plain-language orientation.

### 1.17 Ableton Learning Music *(Added in v2.1.0)*
- **Exact URL:** `https://learningmusic.ableton.com/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Beginners and practicing creators learning rhythm, pitch, scales, chords, basslines, melodies, and arrangement in a browser with zero DAW setup.
- **Editorial & educational principles demonstrated:**
  - **Ears-on sound before theory terms:** Learners trigger beat grids and pitched patterns immediately, then learn vocabulary like backbeats, triads, and modes only after hearing the contrast.
  - **Sequential building-block chapters:** Moves from *Get Started* -> *Beats* -> *Notes and Scales* -> *Chords* -> *Basslines* -> *Melodies* -> *Song Structure* -> open *Playground*.
  - **Famous track studies inside lessons:** Anchors intervals and grooves in recognizable songs before inviting free experimentation.
- **Why it works:** Zero hardware barrier and instant auditory feedback replace dry conservatory notation drills with creative flow inside 60 seconds.
- **What transfers to Starlight:** Core pedagogical blueprint for `Music Academy` and `audio-music-lab-production`: pair every concept with playable stem pairs or rhythmic comparisons before abstract theory.
- **What NOT to copy:** Copying proprietary Ableton synth UI textures instead of clean Starlight/GenCreator audio studio components.

### 1.18 Bartosz Ciechanowski (*Interactive Engineering Essays*) *(Added in v2.1.0)*
- **Exact URL:** `https://ciechanow.ski/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** Curious builders and engineers seeking deep first-principles intuition for complex physical and mathematical systems (Mechanical Watch, Airfoil, Bicycle, GPS).
- **Editorial & educational principles demonstrated:**
  - **Layer-by-layer progressive disassembly:** Begins with a plain visual system, lets the reader drag sliders and toggle forces directly inline with prose, and builds up complexity step by step.
  - **Prose coupled tightly to visual geometry:** Never dumps a wall of formulas detached from the diagram; the reader manipulates the component described in that exact paragraph.
- **Why it works:** Interactive physical causality turns invisible timing, pressure, or signal bugs into concrete spatial intuition.
- **What transfers to Starlight:** Use inspectable state-transition visuals and stepped breakdowns (`learning-creative-director`) wherever concurrency, timeouts, or agent loops create mental-model confusion.
- **What NOT to copy:** Heavy custom WebGL/physics engine engineering on routine weekly blog posts where static crisp SVG diagrams teach cleanly in a fraction of the build budget.

### 1.19 Josh W. Comeau (*Interactive CSS & React Guides*) *(Added in v2.1.0)*
- **Exact URL:** `https://www.joshwcomeau.com/css/interactive-guide-to-css-transitions/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** JavaScript developers building front-end interfaces who want intuitive mastery over layout algorithms, timing functions (`cubic-bezier`, `linear()`), and accessible motion.
- **Editorial & educational principles demonstrated:**
  - **Live parameter playgrounds embedded inside prose:** Readers tweak timing curves, frame rates, and CSS properties directly in-page to build intuition before memorizing API syntax.
  - **Warm, encouraging practitioner register:** Candidly explains why CSS defaults trip up JS programmers, never shaming learners while keeping technical accuracy sharp (including `prefers-reduced-motion`).
- **Why it works:** Bridges mental gaps between imperative code logic and declarative/visual rules without talking down to experienced developers.
- **What transfers to Starlight:** Model Academy UI/frontend guides and `socratic-learner-coach` explanations after Comeau's blend of warm developer empathy, editable micro-experiments, and accessibility defaults.
- **What NOT to copy:** Over-ornamented playful widgets inside institutional governance (`Operator`) documentation.

### 1.20 Nicky Case (*Explorable Explanations*) *(Added in v2.1.0)*
- **Exact URL:** `https://ncase.me/`
- **Retrieval date:** 2026-12-14
- **Intended audience & purpose:** General learners exploring game theory, systems dynamics, trust networks, and feedback loops through short participatory simulations (*The Evolution of Trust*, *Parable of the Polygons*).
- **Editorial & educational principles demonstrated:**
  - **Play-first hypothesis testing:** Lets readers adjust rules (mistake probability, incentives, cooperation vs defection) and watch emergent community behavior play out in seconds.
  - **Open, remixable spirit:** Public-domain simulations built to spark shared discussion and curiosity rather than passive lecturing.
- **Why it works:** Seeing a system misbehave under changed incentives convinces a learner far faster than reading five pages warning against that failure mode.
- **What transfers to Starlight:** Teach community design, agent coordination loops, and tool safety gates by letting students trigger edge cases (`starter/` failure runs, simulation sandboxes) before explaining rules.
- **What NOT to copy:** Cartoon narrative metaphors inside sober security/compliance checklists.

---

## 2. Ten Original Principles Derived for Starlight

1. **Name real things before naming systems.** Call a discussion thread a thread, a project a project, and a weekend sprint a sprint. Expose internal architecture only where the reader needs architecture.
2. **Start with a recognizable human problem within 80 words.** Lead with a timed-out job, a messy inbox, an unfinished track, or a real decision rather than cosmic or institutional throat-clearing.
3. **Earn every technical abstraction after concrete pain.** Follow fast.ai and Frank's `Field Notes`: show the real broken edge case first, let the learner feel the constraint, then introduce the boundary or pattern that fixes it.
4. **Separate teaching formats by job, not ideology.** A 5-minute `Signal`, a 90-minute guided lab, a Friday peer clinic, and an invited author seminar require different rhythms. Never cram social threads into formal lab rubrics.
5. **Pair every non-trivial claim with an inspectable anchor.** Link the primary source, date the version-sensitive observation, show the failing command, or mark the idea explicitly as an unverified hypothesis without legalese bloat.
6. **Sign real practitioner judgment; never simulate consensus.** Readers trust one candid first-hand report ("here is where two models disagreed on six edits") far more than ten generic bullet points of consensus hype.
7. **Eliminate mechanical AI syntax triggers before publishing.** Ban `not X, it is Y` crutches, excessive em dashes, forced triads, dramatic one-line fragments, empty intensifiers (`seamless`, `transformative`, `world-class`), and fake engagement-bait closing questions.
8. **Respect the reader's clock and path.** State prerequisites, honest runtimes, and whether an activity is read-only audit, guided code, or peer critique right at the top.
9. **Build machines and prose on adjacent lanes.** Serve clean JSON and `/llms.txt` contracts for agent tools; serve clear, unhurried writing and explanatory SVG diagrams for humans. Neither should make the other unreadable.
10. **Invite honest criticism and show open revisions.** Like `fast.ai`'s lesson issue links and Anthropic's dated update banners, treat lessons and posts as living craft that readers help sharpen.
