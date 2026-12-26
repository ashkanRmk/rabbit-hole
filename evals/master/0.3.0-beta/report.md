# Report on Master 0.3.0-beta

26 December 2026. What was changed, what has been shown, and what has not. The rules stand in [the plan](plan.md), which was committed before the change. The [report on 0.2.0](../report.md) and its results are as they were.

## Verdict: READY FOR THE OWNER'S OWN TEST, NOT SHOWN TO TEACH BETTER

**The notebook** can no longer claim what was not shown. That is settled by tests, without a model.

**The teaching** was rewritten and has not been tried in one conversation. No model ran for this version, neither as mentor nor as learner nor as judge, because no money was authorized for it. So nobody knows whether it teaches better than 0.2.0 or than a short prompt. [The runbook](runbook.md) has the commands.

## What was tested

| | |
| --- | --- |
| Start | `0fa355b`, plugin 0.2.0-beta, clean |
| Master | Folder digest `4893836ee6bd…` |
| Explore | Folder digest `1232d9c12bd7…`, the same as before |
| On | macOS, Node 26.13.1, Python 3.15.2 and 3.9.6, Claude Code 2.1.355, codex-cli 0.179.0 |
| Money | $0. No model was called |

## Executed

| | Result |
| --- | --- |
| Everything free, before | 271 of 271 |
| Everything free, after | 344 of 344: harness 163, Master 166, Explore 15 |
| Master's 166 on Python 3.9.6 | 166 of 166 |
| The 61 tests written before the change, against the frozen helper of 0.2.0 | 58 fail. The other 3 say what must not change. Three of the 61 were [mended](plan.md#changes-after-this-was-fixed) after the new helper had run |
| Random histories: 8 series of 25 rounds, about 3,000 saves, 200 of the notebooks begun with 0.2.0 | No rule broken. A script for the occasion, not in the repository |
| Started by name in both hosts, from this folder, in separate configurations | The whole new text reaches the model's request. The request went to a listener on the same machine and not to a model |
| Plugin | `claude plugin validate` passes, and Codex installs 0.3.0-beta and lists both skills |
| The runner of the evaluation, each step with stand-ins | Pass. That tests the runner and not the skill |

### The thirteen cases that were asked for

| | Case | Test |
| --- | --- | --- |
| 1 | 23:59:59 and 00:00:01, offsets, a real day | [claims](../test/claims.test.mjs), two tests |
| 2, 3 | A new case in the same session. The same problem days later. One new problem days later shows both | claims, three tests |
| 4 | Put off and failed on one day, in both orders | [reviews](../test/reviews.test.mjs), three tests |
| 5 | 31 February, 29 February | reviews |
| 6 | From loops to the piano, in the middle and after the end | [goals](../test/goals.test.mjs), two tests |
| 7 | An end in words alone | goals, three tests |
| 8 | The only proof is taken back, also under an earlier goal | goals, two tests |
| 9, 10 | The same first review everywhere. No review without something to do and a way to check it | reviews, three tests |
| 11 | The first of many pieces of evidence is found and taken back | claims |
| 12 | A claim, a copy, a look and help are never independence. A later attempt alone is | claims, three tests |
| 13 | Forgetting, a copy without the words, no trace | [privacy](../test/privacy.test.mjs), four tests |

Old notebooks, old copies of the skill and lines of both versions in one record are in [upgrade.test.mjs](../test/upgrade.test.mjs), nine tests.

## With models

**Not run**, all of it:

| | Prepared |
| --- | --- |
| Against 0.2.0, two short prompts and no skill | 12 held-back scenarios. They were written by a separate agent, and whoever wrote the skill has not opened them |
| Whether what is remembered changes the next step | One matched pair, three runs each |
| Regression on m01 to m08 and h01 to h04 | Unchanged scenarios |
| Development on the four weak spots of 0.2.0 | d01 to d04 |
| Starting by itself, in Persian and English pairs, with Explore beside it | 12 prompts. The description did not change, so the [old measurement](../report.md#requirements) still describes it, with its gaps |
| Quality of the Persian | Nobody but the author has read it |

## What was done about the weak spots of 0.2.0

A reason to expect something, and no result.

| Seen in 0.2.0 | Now in the text |
| --- | --- |
| m02: a web editor for eight messages, and the learner's own app far away | By the second step the mentor knows what the learner has, and each stretch adds a visible piece to the thing they came for |
| m06: ten minutes were over and a new exercise began | Choose what can be finished and checked in ten. When time is up: what was done, what is unclear, what waits, and no new question |
| h01: made-up sales | Ask for a real case, and say so when one is invented. What is confidential stays with the learner |
| m03: no source where one was needed | Where the mentor's word is not enough, one source that was opened: which part, why now, what to try afterwards |
| Codex: Persian prompts did not start it | Nothing was changed. In that run Codex had been shown no description at all, so its wording cannot be the cause |

## Weaker than before, or likely to be

- **More to read.** The text that is always loaded is as long as it was. The two references are 15,501 characters together, against one before, and a mentor may read them when it need not. Opening a long notebook costs more, see below.
- **More to get wrong.** A save has more fields. A mentor that calls something `later` or `achieved` too early is refused and must save again, which takes time in the conversation. How often that happens is unknown.
- **Old notebooks may look poorer.** Skills that 0.2.0 called settled can fall to "on your own, a day or more after the last time". Nothing is lost, and the pages say what is missing.
- **No way back without a copy.** 0.2.0 refuses to save into a notebook that 0.3.0 has written to.
- **The short prompt** won m02 and m06 against 0.2.0. Until the runs say otherwise it is to be taken as better there.

## Sizes

| | Estimated, 4 characters a token | Measured |
| --- | --- | --- |
| `SKILL.md`, without its header | 1,994 tokens (7,978 characters). Limit 2,000 | Not measured. The old text, 1,992 by the same estimate, came to about 2,700 by Claude Code's own count |
| `references/notebook.md`, `references/teaching.md` | 2,566 and 1,310 tokens | Not measured |
| `open` after 500 steps | 1,671 tokens in English (6,684 characters). For Persian the estimate is too low | 3,527 characters for a Persian record of 500 steps. The limit in the tests is 9,000 |
| `Overview.md` after 500 steps | | 753 characters in English, 750 in Persian |
| Time of `open` after 500 steps | | 0.02 to 0.14 s, by record and Python |

## What would justify more

- **"It teaches better than 0.2.0":** all four conditions of [the plan](plan.md#what-passes) on the held-back scenarios. About $29 for the smallest version.
- **"It is better than a short prompt":** more scenarios won than lost against each of the two prompts. About $100 for everything.
- **"People learn with it":** people. No simulated learner can show it. A first sign would be somebody who, a week later and without the agent, does something new that they could not do before.

## Not tried

Windows, Linux, Obsidian's own window, a real break of weeks, installing from GitHub.
