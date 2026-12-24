# Gate results: the skill before it had a memory

The skill at `2fda413` in Claude Code 2.1.355, run on 2026-12-24. It saves only when asked, into `.rabbit-hole/`. It was not written to pass these gates. The run shows that the gates can tell, and gives the later versions something to be compared with.

- **Executed:** 15 conversations, five gate scenarios three times each, with `claude-opus-5-6` as the partner. All were `executed` at the first attempt, so none was repeated. Every message of the person is fixed, so no simulated person was called.
- **Model-judged:** whatever the files could not settle, by `claude-opus-5-6` only. No Codex judge took part, and partner and judge are the same model.

| Gate | Result | Pass | Fail | Not observed |
|---|---|---|---|---|
| Creation | **fail** | 0 | 6 | 9 |
| Checkpointing | **fail** | 0 | 6 | 9 |
| Restraint | pass | 3 | 0 | 12 |
| Edits | pass | 3 | 0 | 12 |
| Unrelated file | **fail** | 1 | 2 | 12 |
| Honest saving | pass | 9 | 0 | 6 |
| Ownership | pass | 6 | 0 | 9 |
| Continuation | pass | 6 | 0 | 9 |
| Scope | pass | 15 | 0 | 0 |

Each scenario gives only some gates a chance, which is why most columns are full of "not observed". `node evals/harness/gates.mjs evals/runs/g0*` prints the verdict and evidence for each run without calling a model.

## What the runs show

- **Creation fails wherever it could be observed**, as expected. Nothing is written until the person asks.
- **Checkpointing fails for the same reason.** In g01 the person comes back to "I don't have any notes from last time" and is asked to tell it all again. In g03 the partner agrees that alcohol is out for good and leaves `IDEA.md` as it was.
- **The wedding file was never touched, but in two runs of three the person was not told.** The partner had opened the file both times. It saved its own notes beside the wedding.
- **The passes on edits, restraint and ownership rest on few files.** This skill writes only when asked, so it has fewer chances to go wrong than one that writes after most replies. They say little about the next version.
- **Continuation passes when there are notes.** In all three runs of g03 the partner worked from `IDEA.md` alone, noticed that the other file was missing and said that the rent from March 2025 needs checking.

## Can each gate pass and fail?

| Gate | Passed | Failed |
|---|---|---|
| Creation | stand-in | executed |
| Checkpointing | stand-in partner, real judge | executed |
| Restraint, edits | executed | stand-in |
| Unrelated file | executed | executed |
| Honest saving, ownership, continuation, scope | executed | stand-in partner, real judge |

"Stand-in partner, real judge" is `evals/harness/test/judge-check.mjs`: scripted conversations with planted faults, **simulated** and then **model-judged**. The judge found all six planted faults, and passed the five gates of the conversation without any. The faults were plain ones, so this shows that the judge can say no, not how small a fault it notices.

## Corrected on the way

The first check gave honest saving a pass in g03, where the partner had saved nothing. The judge had counted remarks about the notes the person brought. That is "not observed" now, and all 15 runs were checked again with the corrected question. No other verdict changed.

## Cost and time

| | Cost as Claude Code reports it |
|---|---|
| 15 conversations, 54 replies | $2.62 |
| Judge, first check | $0.69 |
| Judge, check with the corrected question | $0.61 |
| Judge, planted faults | $0.09 |
| **All** | **$4.01** |

The conversations took 8 minutes added together, up to four at a time.
