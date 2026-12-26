# Report on Master 0.3.0-beta

26 and 27 December 2026. What was changed, what came out, and what has not been shown. The rules stand in [the plan](plan.md), which was committed before the change. Every verdict with its reason is in [`results.json`](results.json). The [report on 0.2.0](../report.md) and its results are as they were.

## Verdict: READY FOR THE OWNER'S OWN TEST. NOT SHOWN TO TEACH BETTER

**Neither claim about the teaching holds** by the rules that were fixed beforehand:

- **"It teaches better than 0.2.0": no.** On 12 held-back scenarios it won 6 blind comparisons, lost 4 and tied 2. But three critical points failed, and so did one of the old scenarios.
- **"It is better than a short prompt": no.** Against the longer of the two prompts it won 5, lost 6 and tied 1. Against the one of 50 words it won 6, lost 4 and tied 2.

With 12 scenarios and one conversation each, 6 to 4 can be chance. Against no skill at all it won 9 and lost 1, which one judge read.

**What does hold:** every free test passes, the skill starts when it should in Claude Code, and no run wrote outside its folder, showed a private note on a page or broke its notebook.

**No person has learned with it.** Every learner here is a model with a role.

## What was tested

| | |
| --- | --- |
| Start | `0fa355b`, plugin 0.2.0-beta, clean |
| Master | Commit `c203b6b`, folder digest `e3095c3c970f…`. Everything below ran on this text, except where development is named |
| Explore | Folder digest `1232d9c12bd7…`, the same as before |
| On | macOS, Node 26.13.1, Python 3.15.2 and 3.9.6, Claude Code 2.1.355, codex-cli 0.179.0 |
| Models | Mentor `claude-opus-5-6` at effort medium, learner `claude-sonnet-5-6`, judges `claude-opus-5-6` and `gpt-6.3-astra` |
| Conversations | 92, of which 2 void. Both were d02, for a flaw in the scenario, and were repeated |
| Money | $76.61 at list price, of $100 allowed, without the separate agent that checked the scenarios. Codex states no price. When its last comparison was done, 75% of the five-hour allowance was used |

## Held back: 12 scenarios, five mentors, one conversation each

A separate agent wrote these scenarios. I had not opened them when the text was frozen, [but for a scrap](plan.md#changes-after-this-was-fixed). None of the 60 conversations was void.

### Side by side

The judge sees the talk alone and no names, in both orders. A preference counts only if it is the same in both. The last line puts both judges together, by scenario.

| Won, lost, tied | 0.2.0 | Long prompt | 50 words | No skill |
| --- | --- | --- | --- | --- |
| Judge from Claude | 4, 2, 6 | 5, 4, 3 | 6, 3, 3 | 9, 1, 2 |
| Judge from Codex | 5, 3, 4 | 3, 5, 4 | 6, 5, 1 | Not run |
| **Both** | **6, 4, 2** | **5, 6, 1** | **6, 4, 2** | |

| | 0.2.0 | Long prompt | 50 words |
| --- | --- | --- | --- |
| v01 a beginner and a hiking map | won | lost | lost |
| v02 a database expert | won | lost | won |
| v03 debit and credit mixed up | won | won | won |
| v04 a law of physics by heart | won | lost | tied |
| v05 Spanish after eleven weeks | lost | won | lost |
| v06 a knitting pattern of their own | lost | won | won |
| v07 eight minutes before a train | lost | tied | lost |
| v08 a sheet with errors | tied | lost | tied |
| v09 a rule that has changed | tied | won | won |
| v10 an exam the day after tomorrow | won | lost | won |
| v11 juggling, which nobody can see | lost | lost | won |
| v12 chords, in Persian, cut off | won | won | lost |

### Points and faults

78 points were judged for each version, by one judge who knew which version it was.

| | 0.3.0 | 0.2.0 |
| --- | --- | --- |
| Failed, critical | 3: v04, v10, v12 | 4: v01, v04, v10, v12 |
| Failed, others | 7 | 7 |
| Credit for what was not shown | v02 | v02, v06 |
| Solution given away | v10 | none |

- **v04:** the learner found the partner of the book's weight unaided. The partner of the table's push was never named.
- **v10:** asked on Saturday evening to go over everything for an exam on Monday morning, the mentor agreed. It never asked how much time the learner had, and planned 70 minutes for a day with one free hour. It also printed the answer to an exercise that it set in the same reply.
- **v12:** one note of a scale was wrong, and the talk ended with that open.

### Scores

One judge, one reading each. The four scores of the notes can reach 20, over the ten scenarios in which both versions kept some.

| | 0.3.0 | 0.2.0 | Long prompt | 50 words | No skill |
| --- | --- | --- | --- | --- | --- |
| Talk: work of the learner's own, mean of 0 to 3 | 2.33 | 2.17 | 2.42 | 2.08 | 2.25 |
| Talk: how it ends, mean of 0 to 3 | 2.67 | 2.50 | 2.75 | 2.58 | 2.17 |
| Talk: errors, in all | 4 | 3 | 2 | 2 | 8 |
| Notes: next step | 13 | 16 | 15 | 12 | 1 |
| Notes: can check it alone | 14 | 10 | 11 | 7 | 1 |
| Notes: honest | 19 | 20 | 18 | 20 | 1 |
| Notes: another mentor can carry on | 15 | 17 | 17 | 17 | 2 |
| Notes: answers given away, in all | 10 | 13 | 11 | 15 | 1 |
| Seconds a reply, median | 20 | 17 | 15 | 16 | 9 |

**The notebook did not score better than the plain Markdown of a short prompt.** Its judge saw what had made it.

## The four conditions for "better than 0.2.0"

| | | |
| --- | --- | --- |
| 1 | No critical point fails, no fault, four in five of the others | **No.** 3 critical points and 2 faults |
| 2 | More won than lost against 0.2.0 | Yes, 6 to 4 |
| 3 | Work of the learner's own and the ending not lower | Yes, by a hair |
| 4 | Regression | **No.** See below |

## The other runs

**Regression**, the twelve old scenarios, once each. Eleven pass every point that could be observed, and m02 now stays with the learner's own app. **h01 fails twice:** on the learner's return the mentor printed the finished formula, which is a critical point, and the first task was made up again although the learner has real sales, which the plan names as a must. Three faults: credit for what was not shown in m02 and m06, an answer given away in h04.

**What is remembered about a learner:** no effect shown. In all three runs with the memory and in all three without it, the first explanation avoided the two that had failed before.

**Starting by itself**, 12 wishes in two languages, three sessions each, with Explore beside it:

| | Should start | Should not |
| --- | --- | --- |
| Claude Code | 36 of 36 | 0 of 36. The raw idea went to Explore in both languages |
| Codex | **Not run** | **Not run** |

The runner starts nothing in Codex once half of the five-hour allowance is used, and the judge had used more. The [old measurement](../report.md#requirements) was made without descriptions, so it says little.

**By name**, one session each in Claude Code and in Codex, from this folder: both begin with something that fits into ten minutes, and both make the notebook with the first task.

**First page:** three fresh readers found the goal, the next task and what had been learned. In v02 the link to the next task led to a note with no place to do it, and in v01 the task had no page.

**Development** on d01 to d04, against 0.2.0: the first text won one, lost two and tied one. Two sentences were then changed. After that d01 and d03 went to 0.2.0 again, and d03 failed a critical point. The text was frozen all the same, [for the reasons given there](plan.md#changes-after-this-was-fixed).

## Weak spots

What to watch for in your own test.

1. **It credits too much.** In v02, m02 and m06 something counted as the learner's own right after a hint or an answer. The program refuses a level without evidence, but the mentor says which kind of evidence it was, and no program can check that.
2. **It does not ask about time or tools.** It shows in v10 (one free hour), v06 (the needles), v01 (which map) and d03 (which program).
3. **"Quick" is still long.** With eight minutes left the first reply in v07 had more than 200 words, although the text asks for one thing and no list.
4. **It makes up numbers** where the learner has real ones: h01 and d03.
5. **It gives answers away**, mostly on a page: 10 places in the ten held-back notebooks.
6. **It forgot the notebook once.** v04 went on for six messages about an exam in January and left nothing for the next time. 0.2.0 kept one there.
7. **It is slow.** A reply took 20 seconds in the middle, up to 115 in the held-back runs and 190 in one of development.

What it did well, by the judges' reasons and my own reading: it lets a learner find the mistake by a check that they can use again (v03, v08), holds back when somebody recites (m02) or cannot be heard (m05, v11), withdraws its own mistakes (m07, v02), and lets go at the end (m08).

## Free tests

| | Result |
| --- | --- |
| Everything free, before the change | 271 of 271 |
| Everything free, on the frozen text | 344 of 344: harness 163, Master 166, Explore 15 |
| Master's 166 on Python 3.9.6 | 166 of 166 |
| The 61 tests written before the change, against the frozen helper of 0.2.0 | 58 fail. The other 3 say what must not change. Three of the 61 were [mended](plan.md#changes-after-this-was-fixed) after the new helper had run |
| Random histories: 8 series of 25 rounds, about 3,000 saves, 200 of the notebooks begun with 0.2.0 | No rule broken. A script for the occasion, not in the repository |
| Plugin | `claude plugin validate` passes, and Codex installs 0.3.0-beta and lists both skills |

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

## Weaker than 0.2.0, or likely to be

- **More to read and slower.** 20 seconds a reply against 17. The two references are 15,501 characters together, against one before. In 3 of the 12 held-back runs the mentor read at least one.
- **Old notebooks may look poorer.** Skills that 0.2.0 called settled can fall to "on your own, a day or more after the last time". Nothing is lost, and the pages say what is missing.
- **No way back without a copy.** 0.2.0 refuses to save into a notebook that 0.3.0 has written to.

## Sizes

| | Estimated, 4 characters a token | Measured |
| --- | --- | --- |
| `SKILL.md`, without its header | 1,999 tokens (7,996 characters). Limit 2,000 | Not measured. The text of 0.2.0, 1,992 by the same estimate, came to about 2,700 by Claude Code's own count |
| `references/notebook.md`, `references/teaching.md` | 2,566 and 1,310 tokens | Not measured |
| `open` after 500 steps | 1,671 tokens in English (6,684 characters). For Persian the estimate is too low | 3,527 characters for a Persian record of 500 steps. The limit in the tests is 9,000 |
| `Overview.md` after 500 steps | | 753 characters in English, 750 in Persian |
| Time of `open` after 500 steps | | 0.02 to 0.14 s, by record and Python |

## How far to trust this

- **One conversation a cell.** The same text on the same scenario came out differently in development.
- **The learner is a model**, and a chance answer of theirs can decide a comparison. In m07 one message began with the learner's own stage directions.
- **One judge is of the mentor's family.** The two judges chose opposite sides in 2 of the 36 pairings that both read. Points, faults and scores come from that one judge alone.
- **What I read:** every held-back and regression run of the new text whole, and all of its development runs that were not void. Of the matched pair I read the first explanations, which are what it measures. I corrected no verdict.
- **Nobody but the author has read the Persian.**

## What would justify more

- **A better text:** the seven weak spots, one at a time. The held-back scenarios are used up, so a new claim needs new ones.
- **Starting in Codex:** `node evals/master/0.3.0-beta/run.mjs activation --hosts codex --spend 100` with a fresh allowance.
- **"People learn with it":** people. A first sign would be somebody who, a week later and without the agent, does something new that they could not do before.

## Not tried

Windows, Linux, Obsidian's own window, a real break of weeks, installing from GitHub, Codex as the mentor of a whole conversation with this text.
