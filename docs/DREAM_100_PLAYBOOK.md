# Frontier Ecosystem & Peer Dream 100 Playbook

**Updated:** 26 December 2026  
**Standard:** Artifact-first reciprocity, peer engineering register, zero cold-DM fluff.

## Purpose

Earlier drafts of this playbook listed generic outreach templates aimed at unreachable celebrity executives. That approach wastes founder focus and damages brand credibility.

Starlight grows through **verifiable artifacts, open benchmarks, and peer collaboration** across four real groups of builders and educators who actively ship, teach, and review agent systems every week.

---

## 1. The Four Real Peer & Ecosystem Tiers (25 Named Seats Per Tier = 100)

### Tier A: AI Lab DevRel, Docs & SDK Maintainers (25 seats)
- **Who:** Engineers and developer educators maintaining Claude Code, MCP specification & reference servers, OpenAI Codex & Cookbook, Google Gemini SDK, Cloudflare Agents (`agents` SDK / Workers for Platforms), and Vercel AI SDK.
- **What we study daily:** Release notes, breaking schema changes, context-engineering patterns, evaluation harnesses, and new protocol primitives (`Streamable HTTP + OAuth`, `MCP Apps`, `x402`).
- **How we engage:** File reproducible upstream bug reports with minimal failing fixtures, publish clean open-source adapters (`starlight-kernel`, `@frankxai/mcp-doctor`, `packages/ax`), and cite their primary engineering docs accurately in our Operating Guides.

### Tier B: Applied Evals & Multi-Agent Practitioners (25 seats)
- **Who:** Independent practitioners and open-source authors teaching error analysis, trace inspection, deterministic guardrails, and multi-agent git workflows (such as Simon Willison, Hamel Husain, Eugene Yan, Latent Space contributors, and `promptfoo` maintainers).
- **What we study weekly:** Failure taxonomies, binary pass/fail judge designs, cost-per-task benchmarks, and real post-mortems where agent pipelines broke in production.
- **How we engage:** Publish our own measured failure datasets (such as the 1,466-PR self-merge audit and the 9 offline Node 24 failure replays in Multi-Agent Ops) so peers can run and critique our numbers directly.

### Tier C: Design Engineers & Developer-Commerce Leaders (25 seats)
- **Who:** Design engineers and product-led software teams setting the visual and tactile bar (Emil Kowalski, Rauno Freiberg, Linear, Polar, Raycast, Framer, Stripe Press).
- **What we study weekly:** Micro-interaction timing, mobile-native web physics (`100dvh`, safe-area insets, reduced-motion fallbacks), sentence-case editorial restraint, and transparent fee/pricing displays.
- **How we engage:** Apply their published component principles cleanly, credit open-source foundations under their exact licenses, and share measured before/after UI and Agent-Experience (`AX`) audits.

### Tier D: High-Activation Cohort Educators & Marketplace Operators (25 seats)
- **Who:** Course creators, Circle campus stewards, and Whop/Notion Marketplace operators running high first-week learner activation and durable self-service digital product lines.
- **What we study weekly:** First-week onboarding quests, peer review rubrics, embedded Whop App retention mechanics, free-guide-to-paid-kit conversion paths, and 30% affiliate partner enablement.
- **How we engage:** Invite selected domain authors and technical educators into Circle's `Lab Partners` sandbox (`AG 4`) to co-run a bounded 60-minute build clinic backed by a runnable starter kit.

---

## 2. Weekly Absorption & Reciprocity Workflow

1. **Daily Frontier Intake (`06:30 UTC`):**
   - **Automated CLI (lives in control-plane repo `frankxai/starlight-estate`):** When running on an estate workstation with `starlight-estate` checked out (Node 24+), run:
     ```bash
     node C:/Users/frank/starlight/tools/frontier-intel-absorb.mjs --live
     ```
     (reads `ops/frontier-intel/sources.json` and writes `ops/frontier-intel/digests/frontier-absorption-YYYY-MM-DD.{json,md}`).
   - **Manual standalone fallback (inside `starlight-communities` without `starlight-estate`):** Inspect the six primary engineering changelogs directly (`https://www.anthropic.com/engineering`, `https://modelcontextprotocol.io/specification/draft/changelog`, `https://platform.openai.com/docs/changelog`, `https://ai.google.dev/gemini-api/docs/changelog`, `https://developers.cloudflare.com/agents/`, and `https://vercel.com/changelog`), record any newly shipped primitive or deprecated pattern with its primary URL and read date, and log peer notes matching `docs/DREAM_100_CRM_SCHEMA.json`.
2. **Artifact First, Message Second:**
   - Never send a message saying *"Let's compare notes"* or *"Our vision aligns."*
   - Build or verify something useful first: a reproducible benchmark, an upstream PR fix, a cited case study, or a clean integration test.
3. **Curriculum & Product Embed (Every Friday):**
   - Fold verified lab updates into the 3 free Whop Harness Operating Guides (`Claude Code`, `ChatGPT & Codex`, `Gemini & Antigravity`) and the Circle `Field Notes` dispatch.
4. **Human Gate on Outbound Messages:**
   - Agents research, build the reciprocal artifact, and log structured notes conforming to `docs/DREAM_100_CRM_SCHEMA.json`.
   - Every external DM, email, or guest invitation waits for Frank's personal review and send.

---

## 3. Hard Quality Rules for Outreach & Citations

- **Never fabricate endorsement:** Using an author's method (Bob Moesta's four forces, April Dunford's positioning, Emil Kowalski's sheet physics, or Anthropic's context engineering) is a technical citation, never a partnership claim.
- **Zero template variables in drafts:** Any draft containing `[X]`, `[Insert Trend]`, or generic praise fails review immediately.
- **Specific evidence only:** Name the exact commit, paper section, changelog date, or failure case you ran on your own machine.
