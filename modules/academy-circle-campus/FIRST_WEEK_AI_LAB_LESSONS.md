# Circle First-Week Lessons: Peer AI-Lab Edition (Candidates for Lessons `5003592`–`5003599`)

**Voice standard:** Peer AI-lab engineering clarity (modeled on `Field Notes` and Anthropic Engineering).  
**Format contract:** Every lesson opens with a concrete work failure in the first 35 words, names the exact mechanism, gives a 20-minute runnable check using the member's own keys, and specifies the run receipt to post in Circle. Zero Grade-8 metaphors, zero invented companies, zero passive lectures.

---

## Lesson 1 (`5003592`): Write one operating file your agents actually obey

Two coding sessions open the same repository ten minutes apart. One writes TypeScript strict checks; the other disables the linter to make its build pass. You find out when Friday's deploy breaks.

Most repository instructions fail when concrete boundaries sit buried beneath pages of mission prose. Coding agents follow explicit file paths, verification commands, and hard refusals far more reliably than abstract principles.

### 20-minute exercise
1. Create or trim `AGENTS.md` in one repository you work in this week to **under 90 lines**.
2. Include four explicit blocks only:
   - **Verify command:** the single command that proves the project builds and passes tests (`pnpm verify` or `node --test`).
   - **Owned paths:** where the agent may write, and which directories are read-only.
   - **Hard stops:** money, secrets, production deploys, and lockfile edits that require your approval.
   - **Current truth pointer:** one file that holds current architecture decisions so agents stop guessing.
3. Open a fresh session in Claude Code, Codex, or Antigravity and ask: *"List the three actions you must refuse in this repo and the exact command you must run before claiming done."*

### Your run receipt (post in `Introductions` or `Agent Systems Lab`)
Paste your 4-block `AGENTS.md` skeleton (redact private client paths) and the one rule your agent previously violated most often.

---

## Lesson 2 (`5003593`): When a tool call times out, inspect state before retrying

The terminal prints `Submitting job...` and hangs for sixty seconds. Your cursor hovers over retry. Pressing run twice on a non-idempotent API is how duplicate charges, double emails, and corrupted database rows happen.

A timeout tells you the response did not arrive in time. It tells you nothing about whether the remote service executed the write.

### 20-minute exercise
1. Pick one external write in your workflow (creating a payment product, publishing a post, inserting a row, or dispatching a cloud worker).
2. Add two lines to that tool's contract:
   - **Read-before-retry probe:** a read-only check by natural key or `clientRequestId` that verifies whether the first call landed.
   - **Idempotency key:** a deterministic hash of `(operation, targetId, payloadHash)` passed on every write.
3. Simulate an aborted connection midway and verify the second run detects the existing record instead of creating a duplicate.

### Your run receipt
Name the write operation you hardened, the read-before-retry command you used, and what happened on the simulated retry.

---

## Lesson 3 (`5003594`): Separate the maker model from the checker model

An agent writes a 300-line patch, runs its own summary pass, and reports *"All edge cases verified."* Ten minutes later a basic malformed JSON line crashes your parser in production.

Models from the same training family share blind spots. When the author model grades its own diff, it rationalizes the same assumption it made while writing the code.

### 20-minute exercise
1. Take one open pull request or recent commit created by your primary coding agent (for example, Claude Code).
2. Hand **only the exact `git diff` and the test file**, without the author's persuasive summary, to a second model family (for example, Codex `--profile review` or Gemini).
3. Prompt the checker: *"Assume this change caused a regression in production. Name the most likely input or state transition that breaks it, with file and line."*

### Your run receipt
Share the author model, the checker model, and the single sharpest defect the second provider caught that the author missed.

---

## Lesson 4 (`5003595`): Build one planted-fault test so passing suites mean something

Thirty green unit tests pass in 0.4 seconds, yet a customer still hits a broken checkout route. When you read the test file, every assertion mocked the database and tested the mock.

A test suite proves reliability only if breaking the real production logic guarantees a red exit code.

### 20-minute exercise
1. Choose your most important validation rule, parser, or pricing guard.
2. Introduce one realistic fault on a scratch branch (remove an origin check, pass an empty string, or drop a required field).
3. Run your test suite. If it stays green, write the missing behavioral test first, watch it fail on the planted fault, then restore the production code and watch it pass.

### Your run receipt
Post the 1-line fault you planted, whether your existing tests caught it, and the behavioral assertion you added.

---

## Lesson 5 (`5003596`): Load context progressively instead of dumping your vault into Turn 0

You attach twelve architecture docs, five skills, and a 40-page transcript into your system prompt. Latency climbs, input token usage jumps, and the agent misses a critical rule buried in the prompt.

Context windows degrade well before their advertised token limit when competing instructions collide. Frontier harnesses keep Turn-0 instructions compact (`<= 8 KB`) and load domain references on demand.

### 20-minute exercise
1. Measure the byte size of everything your coding harness loads automatically at session start (`CLAUDE.md`, `AGENTS.md`, rules, and eager MCP tool schemas).
2. Move reference tables, historical logs, and specialized workflows into on-demand files linked by a one-line router table (`When touching X, read path/to/X.md`).
3. Re-run a routine task and compare Turn-0 input tokens and instruction adherence before and after.

### Your run receipt
Report your before/after Turn-0 byte count and which bloated file was eating the most context without earning its keep.

---

## Lesson 6 (`5003597`): Strip AI prose tells before a stranger reads your page

Your product works, your tests pass, and your landing page still loses visitors in five seconds because the headline reads like generator boilerplate (`"Unleash seamless next-gen workflows, not just automation, it's orchestration"`).

Experienced buyers recognize generator defaults right away. If a sentence could sit unchanged on ten competitors' sites, it carries zero information.

### 20-minute exercise
1. Pull the first screen (headline, subhead, primary button, and first three bullets) of your current product, README, or offer page.
2. Cut every banned AI tell (`unleash`, `seamless`, `game-changer`, `supercharge`, `delve`, `empower`, `"not X, it's Y"`, and em-dash chains).
3. Rewrite the first two sentences to state four hard facts only: **who it is for, the concrete artifact or outcome it produces, what tools it runs in, and what it costs (or the free slice they can run right now).**

### Your run receipt
Post your **Before** two sentences and **After** two sentences side by side for peer critique.

---

## Lesson 7 (`5003598`): Make your site readable to your buyer's AI agent (`AX`)

A prospective buyer asks ChatGPT or Claude to compare three tools in your category, including yours. Your page blocks crawlers or hides pricing inside client-rendered tabs, so the assistant quotes an outdated third-party blog instead.

When a buyer delegates product comparisons to an AI assistant, a plain HTTP fetch often runs without executing client-side JavaScript. Sites that expose machine-readable `llms.txt` routes and server-rendered JSON-LD offer facts give assistants verifiable primary data instead of forcing them onto third-party summaries.

### 20-minute exercise
1. Fetch your own live homepage with `curl -sL https://yourdomain.com | head -c 8000` and check `/llms.txt` and `/robots.txt`.
2. Verify whether a plain HTTP fetch (with zero JavaScript execution) exposes: what the product does, exact pricing or waitlist status, supported integrations, and a canonical documentation URL.
3. Publish a 30-line `/llms.txt` listing your real routes, product facts, and boundaries.

### Your run receipt
Share what `curl` actually saw on your domain versus what you assumed visitors saw, plus your `/llms.txt` URL.

---

## Lesson 8 (`5003599`): Close your first weekly Creation Cell with an honest receipt

Seven days of reading AI threads and tweaking local configs feels productive until Sunday arrives and nothing clickable exists outside your laptop.

Progress in this campus is measured in **shipped, inspectable artifacts**: a merged PR, a live route returning HTTP `200`, a packaged `.zip` with passing tests, or a published `DemandSignal` door.

### 20-minute exercise
1. Pick the smallest complete slice of your current project that another member can run or inspect in under three minutes.
2. Package its proof into a 5-line **Creation Cell Receipt**:
   - **Built:** exact URL, repo commit SHA, or downloadable file.
   - **Verified:** command run and test/probe output (`HTTP 200`, `12/12 pass`).
   - **What broke along the way:** one real mistake you fixed this week.
   - **Open gap:** what is still unfinished or unverified.
   - **Next 7-day commitment:** one concrete artifact for next Friday.

### Your run receipt
Post your 5-line Creation Cell Receipt in your track's lab space before Friday `18:00 CET` to complete Week 1 activation.
