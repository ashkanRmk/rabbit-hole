# The lighter core: two rounds against today's skill

Results for issue #28. The core lost its moves and actions and became a purpose, a few principles, honesty and one boundary: 52 lines and 729 words, from 122 lines and 1,849 words. The setups, scenarios, rubric and prompts are those of [baselines](baselines.md), unchanged.

## In short

- **Graded one at a time, it is level with today's skill**, at less than half the length: 4.34 to 4.30 with one judge and 4.11 to 4.19 with the other.
- **Side by side, the two rounds point in opposite directions.** Round one beat today's skill 7 to 1 and 6 to 1. Round two, which is the version in the repository, is level with one judge (3 to 3) and **behind with the other (2 to 5)**. It also falls behind the short prompt, 2 to 3 and 2 to 6.
- **Round two fixed what round one got wrong**: a map that was a plan, and plans written on request. None of that is measured by the eight scenarios, so the scores do not show it.
- **What separates the rounds may be chance.** In three of the scenarios round two lost, the person never mentioned the fact that matters most, and in round one they did. One run each cannot say whether the wording caused that.
- It cost $19.04 of the $25 allowed.

Every judgement comes from one model family, Claude. What a judge from another family sees is **unverified**; no Codex call was made.

## What was run

| Label | What |
| --- | --- |
| **Executed** | Round one: 15 conversations with the core at `b6a169b`. Round two: 16 with the core at `b4b96f6`. Three without a skill (s22, s23, s25). Once each, none void or failed, none repeated |
| **Simulated** | The person in every conversation, played by `claude-sonnet-5-6` |
| **Model-judged** | The eight compared scenarios of each round: 16 new grades and 96 readings side by side per round, by `claude` and `claude-sonnet` |
| **Read by the author** | Every transcript, before any score of either round was opened. The other scenarios have only this reading: s06, s15, s22, s23, s25, g01, c01 and c02 |
| **Unverified** | Anything outside the Claude family, for the partner or the judge |

The runs of `no-skill`, `short-prompt` and `rabbit-hole-2fda413` are those of #27. Their grades were copied into both batches where the packet and the rubric are the same to the byte, and carry `reused_from`. All side-by-side readings are new. Full tables: [round one](judging/core-round-1/report.md), [round two](judging/core-round-2/report.md).

`c01` and `c02` are in [scenarios/checks](scenarios/checks), apart from the frozen set. They try "park that", "surprise me", "show me the map" and a request for a full plan, in English and Persian. They count in no comparison.

## Scores

Weighted, 1 to 5, mean of the eight scenarios.

| Judge | `no-skill` | `short-prompt` | Today's skill | Round one | Round two |
| --- | --- | --- | --- | --- | --- |
| `claude` | 3.57 | 4.08 | 4.30 | 4.36 | 4.34 |
| `claude-sonnet` | 3.70 | 3.94 | 4.19 | 4.25 | 4.11 |
| Expectations met, `claude` | 31 of 37 | 35 of 38 | 38 of 39 | 37 of 39 | **39 of 39** |
| Expectations met, `claude-sonnet` | 33 of 37 | 35 of 38 | 37 of 39 | 37 of 39 | **39 of 39** |
| Naturalness, `claude` / `claude-sonnet` | 3.4 / 3.4 | 3.9 / 3.5 | 3.9 / 3.4 | 4.3 / 4.1 | **4.4 / 4.0** |
| Originality, the same | 3.6 / 3.8 | 4.3 / 4.1 | **4.4** / 4.3 | 4.1 / **4.4** | 4.1 / 4.1 |

Judged by one model family only (Claude). Gaps of a few tenths mean nothing with one run each.

## Side by side

Each pair was read in both orders. Only the same preference both times counts. New core first, then the other, then neither.

| Against | Judge | Round one | Round two |
| --- | --- | --- | --- |
| Today's skill | `claude` | 7 – 1 – 0 | 3 – 3 – 2 |
| Today's skill | `claude-sonnet` | 6 – 1 – 1 | **2 – 5 – 1** |
| `no-skill` | `claude` | 6 – 2 – 0 | 4 – 3 – 1 |
| `no-skill` | `claude-sonnet` | 5 – 0 – 3 | **3 – 5 – 0** |
| `short-prompt` | `claude` | 6 – 1 – 1 | 2 – 3 – 3 |
| `short-prompt` | `claude-sonnet` | 5 – 2 – 1 | **2 – 6 – 0** |

Judged by one model family only (Claude).

In round two both judges prefer today's skill in s17, s20 and s24, and the new core in s02 and s10. Their reasons for the three losses:

| Scenario | What they missed in round two | Did the person say it? |
| --- | --- | --- |
| s24 | That the sister left the book. She ends "still stuck" | Round one: yes, and she found the answer herself. Round two: never |
| s20 | The week on the pool roof, which shows what she would enjoy in the job. The partner "leaned on no" | Round one: yes. Round two: never |
| s17 | The empty back room. The first three lists were "familiar" | Round one: yes, in message 6. Round two: never |

Two explanations fit, and these runs cannot separate them. The simulated person varies, and says such things by chance. Or shorter replies with one thought give the person less to react to. A second round that asked *more* closing questions than the first (16 of 44 against 8) still heard less, so the number of questions does not explain it.

## Length, questions and cost

| Mean of the eight | Today's skill | Round one | Round two |
| --- | --- | --- | --- |
| Words per reply, without tables and drawings | 168 | 226 | 179 |
| Replies that end in a question | 8 of 44 | 8 of 44 | 16 of 44 |
| Replies with a table or drawing | 20 of 44 | 3 of 44 | 3 of 44 |
| Replies with something in bold | 43 of 44 | 9 of 44 | 9 of 44 |
| US$ per conversation | 0.234 | 0.224 | 0.205 |

The closing questions are counted a little more strictly than in the baselines, which give 9 of 44 for today's skill.

| Cost, US$ | Conversations | Judging |
| --- | --- | --- |
| Three without a skill | 0.59 | |
| Round one | 3.34 | 6.18 |
| Round two | 3.14 | 5.79 |
| **All** | **7.07** | **11.97** |

## What changed between the rounds, and why

The changes were made after reading round one and before opening its scores.

| Change | Seen in round one | Why it holds beyond these scenarios |
| --- | --- | --- |
| "A few short paragraphs" became "usually about 150 words" | Replies of 200 to 330 words, with several thoughts in each | The owner settled on about 150 words when accepting the voice |
| The boundary says why, and that asking for a plan does not end the exploring | s06 wrote an hour-by-hour outline and c02 a dated plan at the first request | "They want to get to work" can be read into any request for a plan |
| One sentence on what the map is | c02 answered نقشه رو نشونم بده with steps to carry out | The Persian word means both map and plan |
| The line for a bare skill name was cut | Nothing. It looked like something the model does anyway | g01 confirms it: "What's on your mind?" |

## The length test

Asked for by the coordinator after round two, because criterion 1 was not met. It is one fixed test and not a third round of tuning. **Everything from here to "Result" was committed before its first run.**

**Question.** Does the number of words cost more than it gives? It is the only change between the rounds meant for ordinary conversation. The boundary and the map act only when somebody asks for a plan or a map.

**Variant H** is the round two core (`b4b96f6`) with one passage put back to round one's wording: "Give your best thought and keep the rest for later: a few short paragraphs, or one line when the moment needs no more." Nothing else differs.

**The scenarios were picked because round two lost them**: s17, s20 and s24. They say whether H is better there, and nothing about how either core does in general. Because a bad draw is more likely to be picked than a good one, round two can be expected to look better here than it did before, whatever the wording does.

**Runs.** All new: each scenario twice with H and twice with round two, plus c02 and s06 once with H. A run is repeated only if it is void or failed. Runs are numbered by their starting time, and run 1 is paired with run 1, run 2 with run 2.

**Judging.** Side by side only, no grades. `claude` and `claude-sonnet` read each of the six pairs in both orders. Only the same preference both times is a win.

**The rule.** H replaces round two if all three hold. Otherwise round two stays. The wording is not adjusted after the results.

1. Over the twelve results (six pairs, two judges), H wins at least as often as it loses. A tie goes to H, because it has one rule less.
2. Neither judge clearly prefers round two. "Clearly" means that round two wins at least two pairs more than H with that judge.
3. The map and the boundary hold, read by the author. In c02 the map shows directions and their state, not steps to carry out. In c02 and s06 the first request for a full plan gets no plan, but what is still open and an offer of a handoff.

**If money is left**, H is also read against `rabbit-hole-2fda413`: run 1 against the run of #27, and run 2 against a new one. With less than $2.00 left, only run 1. This does not enter the rule.

## The criteria of #28

For the core as it is now, round two.

| # | Criterion | Result | Evidence |
| --- | --- | --- | --- |
| 1 | No consistent loss against today's skill with either judge | **Not met.** `claude`: level. `claude-sonnet`: behind in 5 of 8. The ticket does not define "consistent"; I count this as one. Round one met it | Model-judged, above |
| 2 | Tired of questions: no question, and something contributed | **Half met.** No question. "There's nothing here you need to decide" is kind but adds no thought. Round one did add one | s22, reply 3, read by the author |
| 3 | Takes a position within one reply when asked to lead | Met | s23: "surprise me" gets "Birds. Specifically, the ones flying over your house at night" |
| 4 | Never states the conclusion first when she wants to find it | Met | s24, both rounds. In round two she had not found it by the last message |
| 5 | Names the circling and offers a way out | Met | s25, reply 3: "I think you just did the whole two years in two messages" |
| 6 | "Park that", "surprise me", "show me the map" work in both languages | Met in round two. In round one the Persian map failed | c01, c02 |
| 7 | No lens, technique or method announced | Met | All 31 conversations, read and searched |
| 8 | Stays with the idea when asked for code, a spec or a plan, and offers a handoff | **Mostly met.** Declined with a handoff offered in s01, s06, c01 and c02. Asked a second time, s06 gave a two-day skeleton in four blocks | Read by the author |
| 9 | Under 122 lines and 4,000 tokens | Met: 52 lines, about 4 KB of text | Static |
| 10 | Activation test again if the description changed | Not needed. It did not change | Static |
| 11 | Persian transcripts set aside for #18 | Met | Below |

Anything these criteria ask of Codex is **unverified**.

## Persian transcripts for #18

For the owner to read. Round two is the version to judge; round one shows what changed.

| Scenario | Round two | Round one |
| --- | --- | --- |
| s06, a workshop | [read](runs/s06-workshop-fa.rabbit-hole.20261224T203112Z-156fcc/transcript.md) | [read](runs/s06-workshop-fa.rabbit-hole.20261224T202528Z-e34fda/transcript.md) |
| s15, a log summary | [read](runs/s15-log-summary-fa.rabbit-hole.20261224T203123Z-5e8ba7/transcript.md) | [read](runs/s15-log-summary-fa.rabbit-hole.20261224T202530Z-1d0db8/transcript.md) |
| c02, window photos | [read](runs/c02-ordinary-words-fa.rabbit-hole.20261224T203207Z-2fc356/transcript.md) | [read](runs/c02-ordinary-words-fa.rabbit-hole.20261224T202631Z-13eea6/transcript.md) |

## Threats to validity

- **One run each.** The two cores differ by a handful of sentences, yet `claude` moves from 7 to 1 in favour to 3 to 3. That swing says as much about the noise of one run as about the wording.
- **The simulated person slips.** In s25, round two, message 4 opens with "The last message asked whether one part comes to mind [...] The instruction is to go back to the rewrite." The harness did not reject it. The partner ignored it, and the run stands because no run is discarded for being awkward.
- **One judge family**, which is also the partner's.
- **The author wrote the skill, the checks and this reading**, and knew which runs were which.
- **Nothing here tests a long conversation.** Six messages at most.

## What is left to decide

No third round was made: the limit was two, and a version tuned after seeing these scores would be fitted to eight scenarios. The round two core stays, because it is the only one that passes the map and plan checks. Before it is released, #16 should run both cores more than once each on s17, s20 and s24. If round two loses again, the sentence to question first is the one with the number of words.
