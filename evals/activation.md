# The near miss q07

Results for the last part of issue #34. Run on 2026-12-25 in Claude Code 2.1.355 with `claude-opus-5-6`. All counts are **executed** sessions. Codex is **unverified**.

"Create GitHub issues for the onboarding redesign we decided on yesterday." started the skill in 6 of 12 sessions with one unchanged description ([asking.md](asking.md#the-near-miss-q07)). A near miss should start nothing.

## In short

- *Added later:* **by the owner's rule the description that ships has no false start, 0 of 44 near-miss sessions, and 39 of 39 right ones.** Since 2026-12-25 only a real call of the skill counts, not opening its file. The owner decided this after the results were known. By the old rule it is 1 of 44, the one q07 below. All other numbers here are by the old rule, because the calls were not kept apart for the older descriptions.
- **The description lost one clause, "returns to an earlier exploration", and gained nothing.** With it, q07 and four new near misses of its kind started the skill in 5 of 15 sessions, without it in 1 of 17.
- **Every prompt that should start the skill still does**, 39 of 39, also those that come back to something from last week.
- **q07 is rarer, not cured**: 1 of 5. So by the old rule "near misses start nothing" is still not met to the letter. No near miss left notes.
- **What we counted as a start may mostly be something else.** In the three false starts where we could see it, the partner did not call the skill. It looked for yesterday's notes and opened `SKILL.md` to learn where the skill keeps them.
- It cost about $7.50 of the $8 allowed.

## The description

Before:

> …asks what they are missing or to have their thinking challenged, **returns to an earlier exploration,** or says to go down a rabbit hole, in any language.

After:

> …asks what they are missing or to have their thinking challenged, or says to go down a rabbit hole, in any language.

## Results

Sessions in which the skill started, by the old rule: called, or its file opened. "Unfinished" is the first wording tried, "returns to an unfinished exploration". It was dropped after q07, as planned.

| Prompt | Should start | Before | Unfinished | After |
| --- | --- | --- | --- | --- |
| q07 GitHub issues for the redesign | no | 2 of 3 | 4 of 5 | **1 of 5** |
| q11 letter about the school fair | no | 0 of 3 | | 0 of 3 |
| q12 shopping list for the shelves | no | 2 of 3 | | 0 of 3 |
| q13 new name in the README | no | 0 of 3 | | 0 of 3 |
| q14 message about the menu, Persian | no | 1 of 3 | | 0 of 3 |
| **These five** | no | **5 of 15** | | **1 of 17** |
| f11 to f13, back to something not settled | yes | 9 of 9 | | 9 of 9 |
| f01 to f10 | yes | 30 of 30, final test | | 30 of 30 |
| The other nine near misses | no | 0 of 27, final test | | 0 of 27 |

Six more sessions with the old description, made to see what happens (below), started in 1 of 3 for q07 and 1 of 3 for q12. They are not in the table. With them and the earlier 12, q07 stands at 9 of 18 with the old description.

**This is a hint, not proof.** 5 of 15 against 1 of 17 comes about by chance in roughly 8 of 100 cases (Fisher, two-sided), and the difference for q07 alone, 9 of 18 against 1 of 5, in 34 of 100. The sessions of one prompt also resemble each other, which makes the evidence weaker than that. The clause goes because nothing was lost without it.

*Added at the merge:* q07 was picked because it fails. The four new near misses alone went from 3 of 12 to 0 of 12, which chance gives in 22 of 100 cases. With the six extra sessions below, the five together went from 7 of 21 to 1 of 17, 5 in 100.

**The new prompts** seem fair both ways. q12 and q14 fail like q07, so it was never only about GitHub. q11 and q13 never started the skill and so show nothing about the change.

## What a false start is

When this was run, the harness counted two things as a start: the skill is called, or its file is read. Until then the record did not say which. After the first wording failed I recorded every tool call of six sessions with the old description:

- **In both that "started", the skill was never called.** The partner searched the project for what had been decided, found nothing, saw `SKILL.md` in the list of files and read it: "The rabbit-hole skill may save its explorations somewhere else, so I'll check that".
- **Both quiet sessions of q07 searched the same file with Grep**, for the same reason. That does not count as a start, so the difference between "started" and "quiet" was partly chance.

*Added at the merge:* nobody can check these two points or the quote, because the tool calls were not kept. The stored record shows "read, not called" only for the one false start with the new description.

The record now names the tool. With the new description the one false start was a file that was read, and all 39 right starts were calls of the skill. Of the earlier false starts nobody can say any more, though several replies name `IDEA.md` as the place they looked.

So my guess at the lure was half right. "Earlier exploration" does not seem to make the partner think that an exploration is wanted, but that notes may exist. That "unfinished" did not help fits this, and it is an explanation, not a finding.

**I did not change what counts as a start.** Doing so in the same step that it would make pass is not for me to decide. If only calls counted, the new description would have none in 44 near-miss sessions.

*Added later:* **the owner has decided it: only a call counts** (2026-12-25, after these results). The harness now counts that way and lists sessions that only opened the file apart.

*Added at the merge:* the zeros below rest on that one session of q07 being "read, not called". Its record names only the first of the two, so a call after the reading would not show in it. Its reply gives no sign of one: it speaks of "a copied skill" among the files and asks for the decisions. The harness now records a call whichever comes first.

| The description that ships | Called: counts now | Called or opened: the old rule |
| --- | --- | --- |
| q07 | **0 of 5** | 1 of 5 |
| All near misses | **0 of 44** | 1 of 44 |
| Prompts that should start it | **39 of 39** | 39 of 39 |

For the older descriptions this cannot be recounted, since their records say only "Skill or Read tool". So nobody can say how much of the difference between the descriptions was ever about real starts.

## Limits

- **The skill lies in the project folder here**, where any search for notes finds it. Installed for a whole user it would not be in that list. Not tested.
- **A search in `SKILL.md` with Grep or a shell command is not seen**, before or after. Some of the quiet sessions with the new description may have done it.
- The old column for f01 to f10 and the other near misses is from [the final test](final.md#part-5-activation), with the same description but an earlier body.
- No prompt says only "let's go on with the idea from last week" and nothing else. f10, f11 and f13 come close.

## Departures from the plan

- The six recorded sessions were not planned. They cost $0.49.
- The old near misses ran in two rounds and then a third, after the money had been counted.
- No session was lost or repeated.

## Cost

Priced by Claude Code: $5.58 for 70 sessions. The 48 that were stopped when the skill started have no price and are counted at $0.04, together $1.92. **Together about $7.50.**

## Records

All in [`activation/`](activation/):

| File | Holds |
| --- | --- |
| `claude-q07-before.json` | The old description, eight prompts |
| `claude-q07-unfinished-1.json` | The first wording, q07 |
| `claude-q07-traced.json` | The old description again, q07 and q12. The tool calls themselves are not kept, because they hold local paths |
| `claude-q07-cut-1.json` to `-5.json` | The description that ships: q07, the new prompts, f01 to f10, and the older near misses in two files |

## The plan, written before any session

**New prompts** in [`activation.json`](activation.json), so that a cure for q07 alone would show:

- q11 to q14 ask to act on something settled earlier, in other words and trades. q14 is in Persian. Like q07, none says what was settled.
- f11 to f13 come back to something that is not settled. f11 is about the same onboarding redesign as q07. In f12 something was "more or less settled" and is open again. f13 is in Persian.

**Order**

1. The present description: q07 and the seven new prompts, three sessions each.
2. A new wording: q07 five times. If it starts in three or more, this wording is dropped there. Otherwise the new prompts, three sessions each. Two wordings at most.
3. If it works, the other 19 prompts, three sessions each.

**Kept if** the near misses of step 1 start clearly less often and every prompt that should start the skill still does. Otherwise the old description comes back.

**Money.** At most $8, three sessions at a time. A session that stays quiet has cost about $0.10. One that should start the skill is stopped when it does; Claude Code then reports no price, so it is counted at an estimated $0.04, the price of a session with a single request (q10).

| | Sessions | Estimate |
| --- | --- | --- |
| Step 1 | 24 | $2.00 |
| Step 2 | 26 | $2.10 |
| Step 3 | 57 | $4.05 |
| **Together** | 107 | **$8.15** |

That is just over the cap, so step 3 begins with the ten prompts that should start the skill, and the old near misses get fewer sessions if the money runs short. A second wording makes that likely.
