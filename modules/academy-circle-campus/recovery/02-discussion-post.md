# Discussion Post: Your Agent Timed Out After Calling a Paid Tool. What Does Your Code Do Next?

**Status:** Draft (never publish or notify without explicit approval)  
**Target Circle Space:** `Signals` (cross-referenced with `Field Notes`)  
**Primary Sources Verified 2026-12-14:**
- Anthropic Engineering, *Building effective agents* (Dec 19, 2024, with 2026 Managed Agents update): `https://www.anthropic.com/research/building-effective-agents`
- Anthropic Engineering, *Scaling Managed Agents: Decoupling the brain from the hands* (Apr 8, 2026): `https://www.anthropic.com/engineering/managed-agents`
- Stripe API Documentation, *Idempotent requests*: `https://docs.stripe.com/api/idempotent_requests`
- Companion live Field Note: `https://starlight-intelligence.circle.so/c/field-notes/frontier-workshop-timeout`
- Reference code & tests: `curricula/flagship-reliable-tool-agents/solution/tool-guard.mjs` (in `starlight-intelligence-academy`)

---

**Proposed Title:** `Your agent timed out after calling a paid tool. What does your code do next?`

Your agent calls a third-party render, booking, or payment API with a 4-second client timeout. At `t = 4.01s`, the socket drops with `TimeoutError`. No response body arrives, your queue is blocked, and the model wants to know what to do next.

Three mutually exclusive things could be true on the provider's servers:

1. The request dropped before reaching the provider (`0` side effects, `$0` charged).
2. The provider accepted the request and finished it 300ms after your client closed the socket (`1` completed job, wallet billed).
3. The provider crashed internally or is still running (`PENDING`).

If your retry loop feeds `"Tool failed: timed out. Please try again"` back into context, a helpful model generates a fresh tool call, often tweaking parameters or adding a new timestamp. If case #2 happened remotely, that silent retry just double-charged your user or wrote two duplicate records.

Over the last two years, Anthropic's engineering notes traced why loops alone keep hitting walls like this: *Building effective agents* (Dec 2024) pushed developers to keep tool boundaries explicit, and *Scaling Managed Agents* (Apr 2026) documented decoupling long-running tool execution from the reasoning context with an append-only session log outside the model window.

In our Flagship Module reference wrapper (`curricula/flagship-reliable-tool-agents/solution/tool-guard.mjs`), we paired two deterministic rules that Stripe documented years ago for checkout APIs (`Idempotent requests`):

1. Mint one deterministic `idempotencyKey` (`idem_` + SHA-256 over `{ tool, stepId, params }`) *before* dispatching attempt #1, and reject silent parameter drift on the same `stepId`.
2. On a timeout, freeze new writes and call read-only `checkStatus(idempotencyKey)` first. Only `NOT_FOUND` gets a single guarded retry with the same key; `COMPLETED` replays cleanly; `PENDING` or status failures drop to `pending_human_review`.

### Question for builders here

How are you handling ambiguous tool timeouts in your own code right now?

- Do your MCP servers or tool wrappers enforce idempotency keys and step-drift checks outside the model prompt, or do you rely on upstream APIs catching duplicates?
- Where did a blind retry cause real damage in your setup (duplicate database rows, double video renders, stuck browser sessions, or rate-limit loops)?

Share a short trace, a tricky failure case, or the guard pattern you ended up trusting.
