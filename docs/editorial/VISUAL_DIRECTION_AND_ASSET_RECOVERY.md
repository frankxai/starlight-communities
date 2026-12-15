# Educational Visual Direction & Asset Recovery Map (2026-12-14)

Every visual in a course, onboarding page, or community space should clarify an idea or ground the room. Never drop abstract decorative gradients or recycled sci-fi artwork where a real diagram, code screenshot, or working workbook helps the learner understand what happens next.

---

## 1. Visual Selection Rules (Which Asset Fits Which Problem)

| Learning Need | Required Visual Type | Do NOT Substitute |
| --- | --- | --- |
| **State transitions, retries, API boundaries** | Clean vector SVG architecture diagram with exact request/failure labels | Abstract neon "AI brain" imagery |
| **Multi-domain sync & caching flow** | Annotated system diagram naming actual limits (`5,000 req/mo`, `0/0 MAU`) | Color swatches without structure |
| **Software workflow debugging** | Terminal command screenshot, test failure log, or side-by-side code diff | Stock laptop photos |
| **Lesson opener / studio atmosphere** | Restrained editorial illustration or actual workbench photograph (`Stripe Press` printmaking aesthetic) | Glowing purple holograms or space dust |
| **Creative / music edition courses** | Real before/after audio waveform, stem layout screenshot, or 3-frame character continuity strip | Ungrounded abstract concept art |
| **In-person VibeClub salons & sprints** | Real venue photography (once events happen) or warm architectural illustration clearly labeled as preview | Fake crowd composites or fabricated member photos |

---

## 2. Existing High-Value Visual Assets Recovered Across the Estate

### A. Ready in `starlight-intelligence-academy/public/` (`origin/main` @ `946b76f`)
1. **Six Curriculum Architecture SVGs (`public/images/curriculum/`):**
   - `01-twelve-week-curriculum-spine.svg`
   - `02-trust-boundary-firewall-anatomy.svg`
   - `03-context-budget-and-compaction.svg`
   - `04-deterministic-eval-admission-gate.svg`
   - `05-worked-example-fading-and-transfer.svg`
   - `06-multi-icp-ecosystem-bridge.svg`
2. **System Anatomy Plate:** `public/assets/system-anatomy/system-anatomy-Codex-2026-10-31-v1.svg` (plus `.vis.provenance.json`).
3. **Academy Journey & Field Notes Art:**
   - `public/assets/academy/academy-collective{,-mobile}.webp`
   - `public/assets/academy-journey/v1/01..24-*.webp`
   - `public/assets/field-notes/v1/01..07-*.webp`
   - `public/assets/academy-living-future/11-accountable-memory.png`, `learning-pavilion.png`, `20-common-horizon.png`
4. **Cinematic Motion Loops (`public/assets/academy-motion/v1/`):** 10 `.mp4` + 10 `.webp` poster pairs with provenance sidecars. Keep muted/ambient motion optional and honor `prefers-reduced-motion`.

### B. `visual-intelligence` Index & Gaps (`origin/main` @ `8e657f1`)
- Indexed DAM tracks **8,393 local assets** (including **3,379 approved assets** across `starlight`, `sis`, `starlight-technology`).
- **Known gaps identified for follow-up:** `vis.config.json` currently lists `frankx.ai`, `starlightintelligence.ai`, `arcanea.ai`, `ai-architect-academy`, `gencreator.ai`, and `agenticincome.ai`, while missing `starlight-intelligence-academy`, `starlight-communities`, and `vibeclubs`. Register those three domains in `visual-intelligence` before bulk banner exports.

---

## 3. New Visual Assets Produced in This Recovery Pass

1. **Tool Boundary & Timeout Recovery SVG Diagram**  
   Path: [tool-boundary-timeout-recovery.svg](file:///C:/Users/frank/starlight/worktrees/starlight-intelligence-academy-quality-recovery/curricula/flagship-reliable-tool-agents/assets/tool-boundary-timeout-recovery.svg)  
   *Job:* Traces an ambiguous 4-second timeout from Schema Guard through Idempotency Ledger and read-only `checkStatus` into `COMPLETED` replay, `NOT_FOUND` safe single retry, or `PENDING_HUMAN_REVIEW`.

2. **Multi-Domain Cache & Entitlement Gateway SVG Diagram**  
   Path: [multidomain-cache-gateway.svg](file:///C:/Users/frank/starlight/worktrees/starlight-communities-quality-recovery/docs/circle/assets/multidomain-cache-gateway.svg)  
   *Job:* Maps the 5 Circle Headless domains, native Circle fallback, `0/0 MAU` fail-closed guard, SWR cache coalescing, and `85%` (`4,250 / 5,000 req`) Admin API circuit breaker.

3. **Flagship Studio Desk Editorial Illustration (Nano Banana, Native Image Generator)**  
   Path: [flagship-tool-recovery-hero.jpg](file:///C:/Users/frank/starlight/worktrees/starlight-intelligence-academy-quality-recovery/curricula/flagship-reliable-tool-agents/assets/flagship-tool-recovery-hero.jpg)  
   *Job:* Anchors the Flagship Module hero without sci-fi clichés: matte charcoal stone & oak desk, paper architectural sketches, real state boxes on a brushed aluminum laptop, ceramic lamp.
