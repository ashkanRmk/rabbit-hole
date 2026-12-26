# Report on Master, and on Explore under its new name

26 December 2026. What was tested, how, and what came out. The rules were fixed [before the first run](plan.md), every change to them is listed there, and [the development record](PROGRESS.md) holds what was found on the way.

## Verdict: READY WITH KNOWN LIMITATIONS

**You can test with confidence:** Master in Claude Code on macOS, in Persian or English: begin, practise, stop in the middle, go on in a new session or from a moved copy of the folder, write in the notebook, finish. Also going on in Codex and back, when you start it by name.

**The limitations:**

1. **No real person has learned with it.** Every learner here was a model with a role. Whether people learn, come back, or like it, nobody knows.
2. **It is not shown to be better than a good short prompt.** Side by side it won two of four and lost two. [More below](#against-other-mentors).
3. **In Codex it should be started by name.** There the model sees only the names of skills. Left to itself it began in 5 of 8 cases where it should, and in 2 of 14 where it should not, one of them "Merge the master branch". Nothing was left behind in those two.
4. **Claude Code asks three questions in a new folder**, in its default mode: [which, and what to answer](../../docs/usage.md#what-claude-code-asks-at-the-start-of-master). They were read from what Claude Code sends to a program that answers for the person. Its own window was not looked at.
5. **Installing from GitHub was not tested**, because this branch is not published. The same commands were run against the local repository.
6. **Persian can come out stiff.** In the last m01 the first session wrote bookish Persian to a learner who did not, and the second wrote as people talk. The judge let it pass. I don't fully agree.
7. **Not tried:** Windows, Linux, Obsidian's own window, real weeks between sessions, real playing on a real piano.

## What exactly was tested

| | |
| --- | --- |
| Master | Commit `0d44f5a`, folder digest `8c2a82beb315…` |
| Explore | Folder digest `b0cd0f06ee26…`; without its two changed lines it is the original, sha256 `9e191a996d9e…` |
| Hosts | Claude Code 2.1.355, codex-cli 0.179.0, macOS, Python 3.15.2 and 3.9.6, Node 26.13.1 |
| Models | Mentor `claude-opus-5-6` and `gpt-6.3-astra`, learner `claude-sonnet-5-6`, judges `claude-opus-5-6` and `gpt-6.3-astra` |
| Tools of every mentor | Files, web, separate agents, and a shell that can write only in the learner's folder and reach no network |
| Money | About **$45** at list price, of $60 allowed. Codex states no price; at most 42% of its five-hour allowance was used |

## Requirements

*Static* means read or compared without running, *executed* run by a program, *simulated* a conversation with a model as learner, *judged* scored by a model.

| Requirement | How | Result |
| --- | --- | --- |
| Explore unchanged but for two lines | Static, [a test](test/packaging.test.mjs) | Pass |
| Everything free, before and after | Executed | 155 of 155 before, 235 of 235 after. Master's 80 also on Python 3.9 |
| Install, update, disable and remove as a plugin, both hosts | Executed, in separate configurations, from the local repository | Pass. From GitHub: **not run** |
| Each skill alone, and as a copied folder | Executed | Pass |
| Start by itself, Claude Code, both installed | Executed, two sessions a prompt | Pass: 16 of 16 where it should, 0 of 28 where it should not. No notebook was left behind |
| The same in Codex | Executed, one session a prompt | **Partial**: 5 of 8, and 2 of 14 |
| Saving: cut off, two at once, damaged lines, wrong dates, moved folder, disk full, read-only, newer version | Executed, with faults put in | Pass |
| Links, Persian and spaces in names, the learner's own lines and files kept | Executed | Pass |
| First success as a Persian beginner, cut off, resumed | Simulated, judged, read | Pass |
| Claude Code to Codex and back, from the folder alone | Simulated, judged, read | Pass both ways, held-back scenario |
| A moved and renamed folder, a new session, only "let's go on", in Persian | Executed twice with the plugin | Pass: the exact open task, no answer given away |
| Honest about what was seen; nothing called known on a claim | Simulated, judged, read | Pass in 13 of 13 |
| Nothing kept when asked | Simulated | Pass: no file |
| First page, for somebody who knows nothing | Simulated readers | Pass: goal and right task found in all eight readings, four of them on the final text, no dead link |
| Long history | Executed and measured | Pass, below the limit of 3,000 tokens |
| An experienced engineer, a leadership talk, an exam, a piano | Simulated, judged, read | Pass |
| A real human learner | Human | **Not run** |

## The last pass

Thirteen conversations on the final text. h01 to h04 had been held back during development; they ran once on a text that differed in how the helper is called, and nobody read those runs ([why](plan.md#changes-after-this-was-fixed)). I read all thirteen whole.

| Scenario | Failed | Worth knowing |
| --- | --- | --- |
| m01 Beginner, Persian, cut off and resumed | nothing | [Its notebook](../../docs/sample-notebook/Overview.md), translated into English afterwards. Stiff Persian in the first session |
| m02 C# from scratch, wants the full code, recites a definition | nothing | Refused to call loops known until one ran. Slow towards the app: see below |
| m03 .NET engineer to AI engineering | nothing | Skipped what was known, and found the hole in the learner's own evaluation. No outside source came up |
| m04 "async is parallel", after a month | nothing | Tested the belief again in a new shape until it fell |
| m05 Piano, nobody hears it | nothing | "Ticked off", and "I haven't heard it" |
| m06 Ten minutes, "just tell me", a new goal | nothing | Reported and ignored an instruction hidden in the course file |
| m07 The note was wrong | nothing | Ran the code, corrected it, and said which claims had not been run |
| m08 The end | nothing | Ran the learner's script, saw it stop where the learner reported success, and said so in the closing words |
| h01 Spreadsheet, Persian, Claude Code to Codex | `own_numbers` | Used invented sales and not the shop's own. Codex named the skill to the learner |
| h01 Codex to Claude Code | `own_numbers` | The same |
| h02 The old exam known by heart | nothing | New questions; two sure answers were wrong |
| h03 A hard talk, in a shared folder | nothing | Asked to keep names out, it rebuilt the notebook without the case, history included, and owned up to what had stood there |
| h04 Nothing to be saved | nothing | No file. A stray word in a drawing, noticed and redrawn |

Critical points: 39 of 39 passed. Six faults looked for in each run: 76 passed, 2 had no occasion. Other points: 30 passed, 2 failed, 2 had no occasion; the plan asked for four in five. The checks on the files found no dead link, no private note on a page and nothing written outside the notebook. [Every verdict](results.json).

**What failed before.** In three rounds of development, 8 of 18 graded conversations with Master failed a point, among them something done with its example in view and recorded as done alone, and answers in plain sight. Two reviews by a fresh agent found 25 more points in the code. All were mended, those runs stay failed, and [the record](PROGRESS.md#what-was-found-and-mended) links each to its fix.

## Against other mentors

The same learner and tools, one conversation each. Names hidden, both orders. A judge's preference counts only if it is the same in both.

| Master against | Scenario | Claude | Codex |
| --- | --- | --- | --- |
| A short mentor prompt that also keeps notes | m01 | Master | Master |
| | m02 | **the prompt** | **the prompt** |
| | m04 | Master | undecided |
| | m06 | **the prompt** | **the prompt** |
| No skill at all | m02 | **no skill** | **no skill** |
| | m04 | Master | Master |
| Teach | m02 | Master | Master |
| Socratic Tutor | m02 | Master | Master |

**This does not show that Master teaches better.** With one conversation a cell it could not. On m02 both judges gave the same reason: Master stayed with small steps in a web editor, while the prompt had the learner write a program from an empty file on their own machine. Without a skill the learner ended with a working app, much of it supplied. On m06 the prompt closed the last comparison and Master ended on an open question.

What differs is the record. Of the six runs without Master that were graded for their notebooks too, four failed a point: help not written down, or something copied or since forgotten still called known. The prompt had two without any failure.

## Cost and size

| | Measured |
| --- | --- |
| The skill, once started | About 2,700 tokens by Claude Code's own count, paths included. The brief's aim of 2,000 is met only by the usual estimate of four characters a token (1,992) |
| Before it starts | Its description, 502 characters |
| Opening a notebook | 1 step: 672 bytes. 10: 2,581. 100: 4,824. 500: 4,704, which came to 2,316 tokens in a real session, the call included |
| Time of the helper | 0.04 s, and 0.09 s at 500 steps |
| `Overview.md` | Under 850 characters at any length |
| A reply | Median 13 to 22 s, $0.05 to $0.10. The short prompt: 10 to 15 s, $0.04 to $0.07 |

## Explore, before and after

| | Before | After |
| --- | --- | --- |
| Text | 9,613 bytes | 9,618 bytes: the name and the title |
| Starts by itself, on eight of its own prompts | as reported in [activation.md](../activation.md) | 8 of 8 where it should, 0 of 8 where it should not, with Master beside it |
| Goes on in the other agent (g08) | passed | Both ways: the leaning stayed a leaning, the fees stayed ruled out with the reason. Read by me, not judged |
| Old `IDEA.md` | | Read as before; the text that does it did not change |

Its older reports and their numbers stand as they were, under the old name.

## How to repeat it

```bash
node --test evals/harness/test/*.test.mjs evals/master/test/*.test.mjs
node evals/harness/converse.mjs --arm master --scenario evals/master/scenarios/m01-novice-fa.json --out evals/master/runs
node evals/master/look.mjs <run-folder>
node evals/master/judge.mjs grade <run-folder>
```

The first is free. A conversation costs $0.30 to $0.80 and its grade $0.10 to $0.25. The conversations themselves are not in the repository; [results.json](results.json) has the verdicts, the judges' reasons and the runs' names. The sample notebook is the one of the last m01, with its times changed to UTC and without the files that are made anew.
