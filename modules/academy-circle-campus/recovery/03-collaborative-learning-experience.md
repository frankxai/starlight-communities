# Collaborative Learning Experience: Friday Trace Clinic (Bring One Broken Workflow)

**Status:** Draft (never publish or schedule live events without explicit approval)  
**Target Circle Spaces:** `Live Sessions` (60-min live clinic) + `Field Notes` / consolidated `Agent Systems Lab` (async critique thread)  
**Design Inspiration:** Reforge practitioner artifacts (`https://www.reforge.com/artifacts`) + Y Combinator Startup School weekly check-ins (`https://www.startupschool.org/`)  
**Zero Artificial Mechanics:** No points, no streaks, no fabricated quotes, and no mandatory 7-stage scoring form.

---

## What Happens on Fridays

Once a week on Fridays (`16:00 CET / 10:00 EST`, `60 minutes`, capped at 3 submissions live with overflow moved to async review), members share one rough or broken workflow and debug the specific bottleneck together in plain language.

Sample problems fit right into a single chat:
- *Technical:* "My MCP wrapper timed out after 4s on a video render API and double-charged twice before I noticed."
- *Creative / Course:* "My 8-lesson music remix prompt chain loses vocal texture after lesson 3, and my Ableton reference notes do not map cleanly to the student brief."

---

## Session Rhythm (60 Minutes, 3 Builders Max)

Each submitted problem gets 18 minutes, leaving 6 minutes for group wrap-up:

1. **Minute 0-3 (Context only):** The builder shares their screen or pastes their 5-line brief and points to the exact step where work breaks. No intro slide decks.
2. **Minute 3-10 (Focused diagnosis, questions only):** Peers ask direct clarifying questions before suggesting fixes (*"What error actually came back?"*, *"Where did input format drift?"*, *"Which part was working before step 3?"*).
3. **Minute 10-16 (Smallest next change):** The room agrees on **one change** to test this week (for example: check required inputs before an API call, lock reference audio EQ notes in one template, or split a long workshop exercise in half).
4. **Minute 16-18 (Define the check):** State how the builder will tell by next Friday whether that single change worked.

---

## Five-Line Submission Brief (Copy & Reply to Reserve a Slot)

Keep briefs short and strip out API keys, private customer data, or client names before posting:

```text
What the workflow or project is trying to produce (1 sentence):
Where it breaks right now (error message, inconsistent output, or stuck step):
Tools involved (code editor, n8n, Circle, DAW, notebook):
What you already tried:
One question you want peer feedback on:
```

---

## Four House Norms for Good Critique

1. **Critique the artifact and trace, never the person.** Everyone brings unfinished drafts and messy bugs here.
2. **Look for steps to delete before adding new tools.** Start by removing the step causing drift before recommending new plugins or agent layers.
3. **Check inputs and examples before rewriting someone's prompt.** Most "bad prompt" failures come from missing constraints, unclear examples, or dropped context.
4. **Bring back what actually happened a week later.** A two-line follow-up (*"Adding the input check caught 4 bad payloads out of 20"*) helps every future reader.

---

## Async Option

If Friday live hours do not fit your timezone:
- Reply in the weekly thread with `[Async Review]` and your 5-line brief.
- During the pilot phase, the session host reviews all `[Async Review]` entries weekly with a written breakdown covering the likely bottleneck, one concrete change to test, and an optional follow-up check.
