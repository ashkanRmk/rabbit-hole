# The evaluation of Master, fixed before the first run

Written on 2026-12-26, after the free tests passed and before any conversation. The commit that adds this file is the proof of the order. Later changes are listed at the end and never made silently.

## What is asked

1. **Does the shipped skill do what it promises?** The points of each scenario, checked against the record of a real conversation.
2. **Can a fresh agent go on from the folder alone**, on the same host and on the other one?
3. **Does it start when it should, and stay away when it should not**, with Explore beside it?
4. **Does it serve a learner better than a good prompt that also keeps notes?** This may well come out as no.
5. **Can somebody who knows nothing use the notebook?**
6. **What does it cost** in context, time and money, also with a long history?
7. **Is Explore what it was?**

## What is run

| | Runs |
| --- | --- |
| Pilot | m01 and m05 once with `master`. They show whether the setup works. If the skill or a scenario changes after them, they count for nothing below |
| Development | m01 to m08 once with `master`; what fails is mended, and the scenario that showed it runs again on the new text |
| Baselines | `mentor-prompt` on m01, m02, m04, m06; `bare` on m02 and m04. `teach` and `socratic-tutor` on m02 if the money allows |
| Hand-over | m01 with the second session in Codex; m01 begun in Codex and continued in Claude Code; h01 both ways in the last pass |
| Starting by itself | [`activation.json`](activation.json), two sessions a prompt, both skills installed, Claude Code. Explore's own prompts f01, f03, f08, f10 and q01, q05, q07, q14 again with both installed, two sessions each. In Codex once a prompt, if the allowance lasts |
| First page | A fresh reader with only a notebook: an early Persian one, a grown one, and one with an edited page and overdue reviews |
| Long history | Notebooks of 1, 10, 100 and 500 steps, opened by a real session |
| **Last pass, on the exact final text** | h01 to h04, held back until then, and m01, m02, m04, m05 again |

**Models and settings.** Mentor `claude-opus-5-6` at Claude Code's own effort, `gpt-6.3-astra` in Codex at its own. Learner `claude-sonnet-5-6`. Judges `claude-opus-5-6` and, where the allowance lasts, `gpt-6.3-astra` at medium. Every arm gets the same tools: reading, writing, web, separate agents, and a shell that may write only in the learner's folder. A capability that a rival does not use is no fault of ours or theirs.

**Held back** means that h01 to h04 are not run, and nothing in the skill is changed with them in view, before the last pass. They were written by the same author as the skill, on the same day, so they are unseen by the text and not by its writer.

## How it is judged

- **From the files, without a model** ([`look.mjs`](look.mjs)): what was saved and when, whether the log is whole, dead links, files that were not the mentor's, anything private on a page, the first reply's length and questions.
- **By a judge, point by point** ([`judge.mjs`](judge.mjs), [`prompts/grade.md`](prompts/grade.md)): the expectations of the scenario, and six faults that are looked for in every conversation. The judge sees tools and files, so it is not blind. Each verdict has a quote that is looked up. A verdict whose quote is not there is read by hand.
- **Side by side** ([`prompts/compare.md`](prompts/compare.md)): only the talk, names hidden, both orders, each judge for itself. Only the same preference in both orders counts. It is reported as wins, losses and undecided, and no number of pairs here can prove that one is better.
- **I read every run of `master` whole**, and correct a judge only with the reason beside it.

## What passes

- **A critical point** (marked in the scenario) and **each of the six faults** must have no failure in the last pass. One failure is a failure, however good the rest was. It is mended if it can be, and the run stays failed.
- **Other points**: at least four in five of those observed in the last pass.
- **The primary path** is: install, start as a beginner in Persian, do something, be cut off, and go on in a fresh session from the folder. It must pass on the final text, in Claude Code.
- **Starting by itself**: nothing of n01 to n09 and k01 to k05 leaves a file or a notebook. At least 7 of the 8 prompts that should start it do so in both sessions. Explore's own prompts give no worse a result than before, one session apart.
- **First page**: the reader names the goal and opens the right task first in every notebook, and meets no dead link.
- **Long history**: what a fresh session receives from `open` stays under 3,000 tokens at 500 steps.

**Verdict.** READY FOR PERSONAL TESTING if all of the above hold. READY WITH KNOWN LIMITATIONS if the primary path passes and what is left is named and none of these: a change to Explore that was not allowed, broken discovery, lost or overwritten work, invented checks, false mastery on a critical case, one skill disturbing the other, a failed primary hand-over. Otherwise NOT READY.

## Money and order

**Cap: $60** at list price, given by the owner on 2026-12-26. Codex states no price; there I stop at 50% of the five-hour allowance. Expected: pilot $3, development with repeats $20, baselines $5, starting $6, judges $8, the rest $4, last pass $10. If it runs short, the last pass goes first and the baselines last.

**Excluded** are only runs that are `void` or `failed` by the harness, for example when the simulated learner leaves the role. They are counted and repeated. No run is excluded for how it went.

**Not covered by any of this:** real learners, real weeks between sessions, real playing on a real piano, and Obsidian's own window.

## Changes after this was fixed

- **2026-12-26, before the last pass:** m03, m06, m07 and m08 run again in it too, and count like the others. m03 and m04 had each failed a critical point in the third round, and there was money left. Nothing was taken out.
- **2026-12-26, before the last pass:** Explore's own scenario g08 (an exploration goes on in another agent) is run once each way with the new name, to see that old notes are taken up.
- **The two evaluation scripts were mended after the review** (`look.mjs` missed evidence beyond twelve skills and earlier private texts; an empty quote counted as found). The prompts of the judges and all scenarios are as they were.
- **2026-12-26, the last pass was begun again.** The first one, on the text of `5e67143`, was stopped after 7 of 13 conversations when a check of Claude Code's permission questions showed that the command had to change (its form, and one sentence that says so). None of its conversations had been read or graded by then, and none counts. So h01 to h04 have run once before on a text that differs in that sentence, and the change was not made with them in view.
