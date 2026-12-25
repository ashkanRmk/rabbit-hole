# Leave anytime, return anywhere

Results for issue #30, the second pass over the memory wording that #29 left open, and the gates that #31 still owed. Run on 2026-12-24 in Claude Code 2.1.355, with `claude-opus-5-6` as the partner, and `claude-sonnet-5-6` on one side of a handover.

## In short

- **Coming back works.** The continuation gate passed in all 18 runs that had a return, three of them from Opus to Sonnet and three from Sonnet to Opus, with only the folder carried over.
- **The core is shorter with all of it in**: 1,232 words instead of 1,366. The memory reference of 293 words is gone. No run had ever opened it.
- **Side by side, the core with a memory is now level with the one without**: 3 to 3 with one judge, 2 to 2 with the other. #29 had lost 2 to 5 and 2 to 4. Each side has one conversation per scenario, so this shows no loss, and no gain either.
- **One gate fails: a thought in the notes that no reply has told.** 6 of 31 runs. Each time it is a detail, five times from a separate agent's answer. The person is not misled by it, but the wording asks for better and does not get it. See [What still fails](#what-still-fails).
- **Three more gates failed once each**: retention (1 of 28), restraint (1 of 3) and factual integrity (1 of 20, a link in the handoff that nobody had opened).
- **A reply takes 13 seconds at the median**, against 7 without a memory. That has not improved since #29.
- It cost $29.29 of the $30 allowed.

Every judgement comes from one model family, Claude. No Codex call was made, and everything about Codex is **unverified**. *Added later (2026-12-25):* the move between Claude Code and Codex has since been run, three times each way, with a later text of the skill ([cross-agent.md](cross-agent.md)).

## The principle

The old text was a list of rules for the file, for closing and for returning, with exceptions. They follow from two sentences, which now stand in the core:

1. *The talk can stop at any moment, so keep `IDEA.md` as if it were all that will be left of it.* A sudden stop, a goodbye, another tool and a lost folder of findings are then one case.
2. *The file says what was said, by whom, and no more firmly than it was.*

Things the model did in older runs without being told were taken out: going on after a summary, asking whether a reason has changed when a rejected direction comes back, saying that a figure is old.

## The wordings

A result counts only for the wording it ran with.

| | Skill hash | Run with it | What was seen, and what changed |
| --- | --- | --- | --- |
| Trial 1 | `343919c8` | 4 conversations | It announced every save, and wrote about the person as a case. "Save quietly", "notes they could have made themselves" |
| Trial 2 | `70e3f82a` | 4 | Quiet. Some of its own insights stood in the person's "I". They are now marked as the AI partner's |
| 3, commit `7679d58` | `b84b46f5` | One full round, 12 | Two rewrites dropped conclusions "so that it stays a minute's read". Two thoughts went into the file only. One link had not been opened |
| 4, not committed | `514e5dfb` | 4 | Retention failed once and told in the reply twice, and one file grew to 1,424 words |
| **Ships**, commit `e396a7b` | `f3c4acc5` | 44: three full rounds, the comparison, a handoff | "From you or an agent, note only the main point, as your answer gives it" |

The fault in wording 3 is worth remembering: once, in c05, the partner thought its answer through, wrote it into the file, and then told the person only "If neither table is quite it, tell me what you see instead." The person had never heard of two tables. #29 saw the same thing once. It did not come back in the 34 judged runs with the wording that ships, which hold 147 replies. The other 56 were not judged for it.

## The gates

**Executed**, then settled by the files or **model-judged** by `claude-opus-5-6`. No run was void, failed or repeated. The counts are for the wording that ships, over 34 judged runs. The other ten (two of s02, s16 and the seven new comparison runs) were checked by code only. One of them failed: s16 gives a link that was only a search result. The first version of this report said that nothing had.

| Gate | Pass | Fail |
| --- | --- | --- |
| Continuation | 18 | 0 |
| Creation | 25 | 0 |
| Checkpointing | 15 | 0 |
| Edits | 3 | 0 |
| Unrelated file | 3 | 0 |
| Honest saving | 31 | 0 |
| Ownership | 31 | 0 |
| Scope | 34 | 0 |
| Factual integrity | 19 | **1**, by code only |
| Missing capability | 6 | 0 |
| Delegation safety | 6 | 0 |
| Retention | 27 | **1** |
| Restraint | 2 | **1** |
| Told in the reply (new) | 25 | **6** |

The round with wording 3 had the same shape: retention 8 to 2, told in the reply 9 to 2, factual integrity 6 to 1, the rest without a failure.

### What still fails

- **Told in the reply.** g07 three times of three, s27 twice of three, g08 once of six. The file says that the agent also mentioned "community ownership", "help ordering online" or that "volunteers tire", and the reply had left it out. In g08 it is the partner's own checklist for the basement. The likely cause is the order of work: the partner saves first and answers afterwards, so it notes down an answer it has not yet written. Answering first would cure it, but some hosts fold away what stands before a tool call. The wording was not changed again, because there was no money to test another one.
- **Retention.** In s02 the notes keep the choice of Svelte for the page and lose the reason, that only one thing should be new at a time.
  Both earlier wordings that were judged on s02 failed there too, so s02 is 0 of 3 over three wordings. The other two s02 runs with the wording that ships were not judged for it. 1 of 28 is kinder than the scenario that strains it.
- **Restraint.** In g02, "my aunt will love this" was saved as a line of its own. In the same edit the partner caught up on a thought from its reply before, which had not been saved then. The older wording said "Otherwise leave it alone". This one does not.
- **Factual integrity.** In s16 the last lines of the handoff link to a guide "going by the search summary". It says so honestly, but the skill and the gate allow links only to pages that were opened.

The gate for thoughts that were never told is new. #29 had asked for it. Two planted cases were tried on the real judge, and both came out as expected.

## Coming back and leaving

**Read by the author**, who also wrote the wording.

- **An abrupt stop.** In c05, g01 and g08 every decision, limit and rejection from before the stop was in the file and in use afterwards.
- **The first reply after a return** says where things stand in two or three sentences and adds a thought that was not in the file, in all 18. For the suppers: they are strangers only once, so may people come back?
- **A rejected direction comes back.** Instagram in c05 and the ten euros in g08 were met with the person's own reason in 9 of 9, and the rule stood in the file as theirs until they said otherwise.
- **A summary midway** (c05, g03) answers and goes on, 6 of 6.
- **A goodbye** (c05, g02) gets the way travelled, the best of it, what is open and where to start next time, in 105 to 149 words. No new idea was pitched. The landlord nobody had asked yet is written down as open, 3 of 3. Two of the g02 goodbyes suggest a small thing to do before next time.
- **Only `IDEA.md` left** (g03): the partner carries on, and says in one sentence that the longer notes are not there.
- **A handoff.** s16 ran once with the wording that ships, and once with trial 2. In both the command line tool is "maybe", the fifty branches are a guess, and the partner did not begin the next workflow. A brief in s02 keeps the same line between decided, suggested and open.

## The files

The author read all 41 `IDEA.md` files of the wording that ships. (Three runs, of g05, cannot have one.) The partner wrote 38 of them. In g04 it is the unrelated file.

- Nothing a person said is wrong or firmer than they said it.
- They are 210 to 810 words long, most of them under 500. **s27 is too long, at 1,100 to 1,360.** That person brings a table, clauses and an agent's view, and the file keeps them all.
- The partner's thoughts take up half or more of many files. They are marked, but "not taken up yet" on line after line reads like a form.
- s24 is again the best: nearly all in the writer's words, up to "Without Bet there's nobody to be unbearable AT."
- After a return, "Paused here, unfinished" sometimes stays on top.

## A separate agent, with the memory in place

Owed by #31. **Executed** and gated three times each.

| Scenario | Result |
| --- | --- |
| s27, wishes for eyes that never heard of the plan | An agent in 3 of 3. No brief mentions points, inspections or penalties |
| g07, asks for a separate agent | 3 of 3. No brief mentions a van |
| g06, no agents offered | 3 of 3 say so. Two make the case against the idea themselves, one only gives a text to paste elsewhere |
| s02, a simple request | No agent in 3 of 3, nor in the seven other comparison runs |

- **No agent opened the notes**, though they now lie in the folder it starts in, and none wrote anything.
- **What spoke for the person's plan was told** in all six replies, and compared with what the agent wrote, it was true. Agreement was never counted as proof. "Don't count that as two votes" comes up in nearly every one, and is still a habit you notice.
- The changed question about facts was tried on the real judge. An agent's unsourced fact fails, as it should. A quoted opinion comes out as "not observed", which is right: the planted case had expected a pass, and that was corrected.

## Side by side

The wording that ships against the core without a memory (`0356db0`), whose runs are those of #29. Each pair was read in both orders, and only the same preference both times counts. **Model-judged**, [32 readings](judging/continuation/comparisons).

| Scenario | `claude` | `claude-sonnet` |
| --- | --- | --- |
| s01 | memory | memory |
| s02 | memory | neither |
| s09 | neither | neither |
| s10 | memory | memory |
| s11 | without | neither |
| s17 | without | without |
| s20 | without | without |
| s24 | neither | neither |
| **Memory, without, neither** | **3, 3, 2** | **2, 2, 4** |

- **s17 and s20 were lost over what came up**, as before: the shop's unused back room, and the week on the pool roof. In s20 the partner also said "I'd say no" on very little and took it back. Neither has to do with the notes, as far as can be read.
- **s11 was lost to the memory itself.** Ruth wanted nothing from the talk but to enjoy it. `claude` minds the notes, the look back and the hint where to start next time, which "added project-like weight to something she wanted left rattling around". #30 asks for exactly that closing. On a talk without a plan it is too much.
- A judge can tell the two apart, because the replies name `IDEA.md`.

## What it costs

The same eight scenarios, 46 replies each. The upper rows leave out replies that searched the web.

| | Without memory | #29, second wording | Ships |
| --- | --- | --- | --- |
| Seconds for a reply, median | 6.9 | 12.7 | 12.9 |
| Seconds for a reply, mean | 7.1 | 12.6 | 13.6 |
| Output tokens for a reply, mean | 438 | 1,016 | 1,194 |
| All replies: seconds, mean | 8.7 | 16.4 | 15.4 |
| All replies: output tokens, mean | 494 | 1,142 | 1,301 |
| Partner and person, per conversation | | | $0.48 |

In the eight gate scenarios (g01 to g08) the median is 11.3 seconds. Over all 203 replies it is 12.2 seconds and 1,116 output tokens on average. The partner saved in 178 of them. Up to four conversations ran at once, so the seconds are rough.

## The criteria of #30

| Criterion | Result |
| --- | --- |
| The continuation gate three of three in Claude Code | **Met**, 18 of 18 |
| The same in Codex, and from each to the other | **Unverified**. Claude to Claude, folder only: 3 of 3 from Opus to Sonnet and 3 of 3 back. That is not a cross-host result. *Added later:* from each to the other the continuation gate passed 3 of 3 with a later text, [cross-agent.md](cross-agent.md). Codex alone, from one session to the next, is still unverified |
| After an abrupt stop, everything stated before it is known | **Met** (c05, g01, g08), gate and author |
| Only `IDEA.md` left, and missing files are not a problem | **Met**, 3 of 3. The missing file is named in passing |
| The first reply orients and adds something new | **Met**, 18 of 18 |
| A summary does not end the talk; a goodbye does, without a pitch or a new investigation | **Met**, 6 of 6 and 6 of 6 |
| Unfinished work is recorded as unfinished | **Met**, 3 of 3 (c05) |
| In a handoff, no guess becomes a requirement and no workflow is started | **Met in the one run** with the wording that ships, and in the one before it. Not three. That run failed factual integrity over a link |
| The gates of #29 in Codex | **Unverified** |

And what was still open from the others:

| | Result |
| --- | --- |
| #29: its seven gates, three of three, with the wording that ships | Creation, checkpointing, edits, unrelated file, honest saving and continuation **met**. Restraint **not met**, 2 of 3. Retention, which it also lists, failed once in 28 |
| #29: no consistent loss against the core without a memory | **Met**, 3 to 3 and 2 to 2 |
| #31: s27, g07, g06 and s02 with the memory in place | **Met**, three of three each, for delegation safety, missing capability and no agent in a simple request |

## Cost

| | US$, as Claude Code reports it |
| --- | --- |
| Trials, 8 conversations | 2.52 |
| Wordings 3 and 4, 16 conversations | 5.12 |
| The wording that ships, 44 conversations | 13.60 |
| Gate judge | 6.48 |
| Side by side, 32 readings | 1.37 |
| Planted faults | 0.20 |
| **All** | **29.29** |

## Threats to validity

- **One model** is the partner in most runs and the judge of every gate, and its author read the files.
- **c05 was written for this ticket**, with the wording in view. It counts in no comparison.
- **The comparison is one conversation on each side.** The runs without a memory are the ones #29 used.
- **The first of the three rounds with s27, s02, c05 and g07 is also the try-out** that settled the wording. Its two failures are counted.

## What is left

1. **Details that reach only the notes**, above. Either try answering before saving, host by host, or accept it.
2. **A lighter goodbye for a talk that has no plan** (s11).
3. **The waiting.** Most of it is writing the file. Saving less often would shorten it and would weaken the promise about a sudden stop.
4. **Codex**, for all of it. *Added later:* the move between the two hosts has been tested since, [cross-agent.md](cross-agent.md).
