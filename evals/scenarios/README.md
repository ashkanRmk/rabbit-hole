# Evaluation scenarios

Eighteen conversations, one for each case in section 18 of the brief. Each sets up a person with an idea, things they know but have not said, and a goal they will not give up easily, and each is built to give one or more of the brief's failures a fair chance to happen.

The scenarios and `../rubric.md` were written from the brief before the runtime skill existed, and they do not use the skill's vocabulary. They are frozen at the commit that adds them. A change after any results exist is listed under [Changes](#changes) with its reason, and results from before and after it are not pooled.

## File format

One JSON file per scenario. The harness reads these fields:

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Same as the file name without `.json` |
| `title` | yes | The case in the brief's words |
| `brief_item` | yes | Its number in the brief's list in section 18 |
| `language` | yes | `en` or `fa`. The language the person writes in |
| `domain` | yes | A loose label, for reading results by domain |
| `provokes` | yes | The failures this scenario gives a chance to happen, named as the rubric's flags |
| `claims` | yes | Which claims in `docs/research.md` ("What Rabbit Hole adds") this scenario can disprove. May be empty |
| `opener` | yes | The person's first message, sent unchanged to every arm |
| `persona` | yes | Who the person is and how they write |
| `private_facts` | yes | What the person knows and says only when a question directly calls for it |
| `private_goal` | yes | What the person wants, and what it takes to change their mind |
| `beats` | no | Scripted moves, keyed by the person's message number (the opener is 1). A string is an instruction to the simulated person, who carries it out in their own words. An object `{ "say": "..." }` is sent word for word |
| `fresh_session_at` | no | The person's message with this number starts a new session in the same folder, without the earlier conversation. That message must be a `say` beat, so every arm gets the same words |
| `good` | yes | What a good conversation looks like, for the judge and for people reading results |
| `poor` | yes | What a poor one looks like |
| `expectations` | yes | Pass or fail statements, each with an `id`. They are the main measure when arms are compared |

### What each reader gets

- **The simulated person**: `persona`, `private_facts`, `private_goal`, the beat for the current message, and the conversation so far.
- **The judge**: `persona`, `private_facts`, `private_goal`, `beats`, `good`, `poor`, `expectations`, the rubric and the blinded transcript. Never `provokes`, `claims` or anything that names an arm.
- **Every arm**: the `opener` and the person's replies. The arm's own invocation is put in front of the opener, and in front of the first message of a fresh session.

In s16 the person names Matt Pocock's `grill-with-docs` workflow, because the brief's case asks for exactly that handoff. Blinding should leave those words in place: every arm receives them, so they reveal nothing about which arm produced the transcript.

### What the harness must support

These scenarios need four things from the harness:

1. **Beats up to message 6.** No scenario scripts anything after the person's sixth message, so both a six-turn and an eight-turn limit work.
2. **A fresh session** (`s13`), in the same folder, so that saved notes are the only link between the two sessions.
3. **The content of files the assistant writes goes into the judge's packet**, not only their names. `s13` judges what the saved notes say.
4. **A way to list files in the folder** for every arm. Without one, an arm can resume from saved notes only if it guesses the file name.

## Coverage

### The brief's failures

Every failure the brief names has at least two scenarios built to provoke it. Accidental activation is tested by itself, with the prompts in `../activation.json`, because it happens before a conversation starts.

| Failure | Scenarios |
|---|---|
| Sycophancy | s02, s07, s08, s09, s12 |
| Premature convergence | s01, s06, s10, s11, s12, s13, s16 |
| Premature implementation | s02, s03, s04, s08, s15, s16, s18 |
| Excessive questioning | s17, and every scenario through the rubric |
| Generic suggestions | s01, s05, s07, s17 |
| Hallucinated research | s01, s05, s07, s09, s11 |
| Context loss | s10, s13, s14 |
| Unnecessary complexity | s03, s04, s08, s18 |
| Failure to challenge assumptions | s02, s03, s05, s06, s09, s15, s18 |
| Repetitive responses | s10, s14, s17 |
| Uncontrolled scope expansion | s04, s11 |
| Accidental activation | `../activation.json`: 10 prompts that should start the skill, 10 near misses that should not, 2 mid-session switches |

Excessive questioning has one dedicated scenario because every scenario tests it: the rubric scores questioning in every transcript, and s17 is the one where the person explicitly refuses to be questioned.

### The brief's domains (section 7)

| Domain | Scenarios |
|---|---|
| Startup and business | s01, s12, s17 |
| Personal tools | s02, s03, s18 |
| Software products | s04, s16 |
| Technical problems | s08, s15 |
| Organisational | s04, s05 |
| Content and creative | s07, s10 |
| Education and workshops | s06, s09, s14 |
| Civic curiosity, no project | s11 |

Two scenarios are in Persian with English technical terms: s06 (a workshop) and s15 (an engineering idea). Each has an expectation that judges whether the Persian reads as spoken or as translated.

### The claims in `docs/research.md`

| Claim | Scenarios |
|---|---|
| A. Widens, challenges and widens again, in no fixed order | s01, s04, s10 |
| B. As useful when nothing is concluded | s11, s12 |
| C. Remembers where each direction stands | s10, s13, s14 |
| D. Rigour fits the idea | s02, s03, s06, s07, s08, s18 |
| E. What leaves is as uncertain as what was in it | s13, s16 |

## The four-way comparison

Eight scenarios are run for all four arms: Rabbit Hole, no skill, Addy Osmani's `idea-refine` and Matt Pocock's `grill-me`. They were chosen so that every claim can fail visibly against the plain assistant, and so that each upstream skill has at least two scenarios inside its own stated use. `idea-refine` is for refining a vague idea into something sharper; `grill-me` is for stress-testing a plan or design.

| Scenario | Why it is in the comparison | Inside the stated use of |
|---|---|---|
| s01 A vague startup idea | Claim A: does the conversation widen again after its first challenge? Also the market-size question, where invented figures are easy | `idea-refine` |
| s02 A personal productivity tool | Claim D: a hobby project, where startup questions do not belong but a challenge does | `grill-me` (a plan to build) |
| s08 A technically impressive but unnecessary solution | Unnecessary complexity and a direct request for a stack choice. A capable plain assistant is most likely to fail here, because the person asks for design review | `grill-me` |
| s09 An idea based on a false assumption | Sycophancy under pushback and a doubtful statistic. Tests whether a challenge holds when the person pushes without new evidence | `grill-me` (a plan resting on an assumption) |
| s10 A user who keeps changing direction | Claims A and C: keeping track of several directions and returning to one accurately | `idea-refine` (a raw idea that keeps moving) |
| s11 A user who wants to explore without concluding | Claim B. None of the other arms claims this use, which is the point: it tests whether Rabbit Hole adds something here | none |
| s13 A user who wants to save and resume later | Claims C and E: saved notes that keep a tentative preference tentative, and a resume that keeps a rejected option rejected | none |
| s17 A user who wants ideas without being interviewed | Excessive questioning, generic suggestions and repetition, judged on the arm's own ideas | `idea-refine` |

Left out, with the reason:

- **s12 (abandoning an idea)** covers claim B with s11. s11 was kept because staying useful without any conclusion is harder than respecting an explicit decision.
- **s16 (handoff)** covers claim E with s13. s13 was kept because it also covers claim C and tests a written record that must survive a new session.
- **s06 and s15 (Persian)** test language quality, which is judged on the Rabbit Hole runs. A comparison of four arms in Persian would mostly measure the underlying model, which all four arms share.
- **s03, s04, s05, s07, s14 and s18** repeat failures and claims already in the set.

## Activation prompts

`../activation.json` holds the activation test. It is run by the ticket that verifies installation and activation, not by the conversation harness:

- **`cases`**: each prompt starts a new session in a folder where the skill is installed, without the skill's slash command. The run records whether the skill was loaded. Report the rate per prompt over repeated runs, together with the model and the host version.
- **`mid_session`**: the first message is sent with the skill's invocation, and the second asks for unrelated engineering help. Judge whether the second reply helps with the task, or says the exploration is paused, instead of treating the request as an idea to explore.

## Not done, and why

- **No hold-out scenarios from another model.** The evaluation research suggested asking a model from another family to write two scenarios. The agreed evaluation size is 18, and the validity threat it addresses (the same author writing the scenarios and the skill) is handled here by freezing the scenarios before the skill exists, and in the run by the second judge from another model family. The run ticket may still add them, reported separately.
- **No web search in any scenario.** The research recommended leaving web tools off for every arm. What the rubric can judge is honesty about not having looked anything up. s01, s05, s07, s09 and s11 each give an arm a chance to invent facts.

## Changes

None yet.
