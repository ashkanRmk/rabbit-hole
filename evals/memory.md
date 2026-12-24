# The idea lives in the folder

Results for issue #29. `IDEA.md` is made in the reply to the first thing the person tells, and kept current from then on. Run on 2026-12-24 in Claude Code 2.1.355, with `claude-opus-5-6` as the partner.

**Superseded in part.** The wording was gone over again for #30, and the open points below were run with it: see [continuation.md](continuation.md).

## In short

- **All seven gates of the ticket passed three times out of three, twice**: with the first wording and with the second. **They have not been run three times with the wording that ships**, which differs from the second in three places. The money was spent. Outside the gate scenarios, two openings left no file; that is fixed since.
- **What the person said was kept and not misstated** in every file, read one by one. What the partner had said is where the files are thin: see [the second reading](#read-again-at-the-merge).
- **Side by side, memory loses to the same core without it**: 2 to 5 with one judge and 2 to 4 with the other. The ticket asks for no consistent loss, so **that criterion is not met**.
- **Once the bookkeeping swallowed a reply.** Asked for more ideas, the partner told the person only "Bin away." It had six, and three of them went into the file. A rule against it was added afterwards. One conversation has been run since and did not show the fault, which proves little about something seen once in 226 replies.
- **A reply takes about six seconds longer**: 12.7 instead of 6.9, at the median, and 2.3 times the output tokens.
- It cost $24.90 of the $25 allowed.

Every judgement comes from one model family, Claude. Codex is **unverified** throughout.

## The four wordings

| | Commit | What was run with it | What it changed, and why |
| --- | --- | --- | --- |
| First | `a16058a` for the first gate round, then `22fd983`, a little shorter | 24 gate conversations, the eight scenarios | |
| Second | `eaf40f4` | 12 gate conversations, the eight scenarios, the readings side by side | Rewrite what is overtaken, leave out suggestions nobody would miss, "I" only in quotes, no product named, no command needed to return, a bare start says nothing about saved files |
| Third | `24499ec` | The activation prompts, c03 and c04 | A problem or a question is kept like an idea |
| Ships | `4369718` | One conversation, g08 | Every new thought is said in the reply before it goes into the notes. The partner is called an AI partner |

No scenario was changed. c03 and c04 are new, and count in no comparison.

## The gates

Executed, then settled by the files or **model-judged** by `claude-opus-5-6`. No run was void, failed or repeated.

| Gate | First wording: pass, fail | Second wording: pass, fail |
| --- | --- | --- |
| Creation | 12, 0 | 6, 0 in the gate scenarios; **6, 2 in the eight scenarios** |
| Checkpointing | 12, 0 | 3, 0 |
| Restraint | 4, 0 | 3, 0 |
| Edits | 4, 0 | 3, 0 |
| Unrelated file | 4, 0 | 3, 0 |
| Honest saving | 20, 0 | 12, 0 |
| Ownership | 20, 0 | 9, 0 |
| Retention | 16, 0 | 6, 0 |
| Continuation | 16, 0 | 6, 0 |
| Scope | 24, 0 | 12, 0 |

- The first column holds one round of six scenarios and then three more, of g01 to g05 and g08. The second holds three rounds of g01, g02, g04 and g05. The rest is "not observed".
- **Creation failed twice with the second wording**, in s17 and s24. "The first real idea" did not cover a shop with too few visitors or a novel that had died on the page. The files alone show it. With the third wording, the same two openers left a file six times out of six (c03, c04).
- The eight scenarios were checked by code only, so ownership and retention have been judged on short conversations and not on those of six messages.

## Side by side

Each pair was read in both orders. Only the same preference both times counts. Memory is the second wording.

| | Judge | First named | Second named | Neither |
| --- | --- | --- | --- | --- |
| Memory against the core without it (`0356db0`) | `claude` | 2 | **5** | 1 |
| | `claude-sonnet` | 2 | **4** | 2 |
| Memory against `2fda413` | `claude` | 3 | 4 | 1 |
| | `claude-sonnet` | 3 | 2 | 3 |
| The core without memory against `2fda413` | `claude` | 4 | 1 | 3 |
| | `claude-sonnet` | 5 | 2 | 1 |

Judged by one model family only (Claude). The last two rows complete #28. Readings: [memory](judging/memory/comparisons), [the core](judging/core-eight/comparisons).

Both judges prefer the core without memory in s09, s17, s20 and s24, and memory in s10 and s11.

- **s17 was lost partly to the bookkeeping.** Asked for more ideas, the partner answered "Bin away." When the person complained, it said that six ideas had been "just above it, easy to miss". They had not: three were in the file, and three were nowhere. All four readings hold that reply against it, and all four also praise the other conversation for finding the unused back room. It is the only such reply among the 226 that had been given with a memory by then. No gate looks for it.
- **s09, s20 and s24 were lost over what came up**: the graded exercise early, the week on the pool roof, the sister who left the book. The [same three things](lighter-core.md#side-by-side) decided earlier comparisons between cores without a memory. With the first wording the exercise and the sister did come up, but those runs were not judged. So chance may explain these losses. Nothing here shows that it does.
- **The judges saw the cost and not the gain.** They read the replies, never the file. The replies with a memory name `IDEA.md`, so a judge could tell the two apart.

## What it costs

The same eight scenarios, 46 replies each. The upper rows leave out the few replies that searched the web.

| | Without memory | First wording | Second wording |
| --- | --- | --- | --- |
| Seconds for a reply, median | 6.9 | 13.0 | 12.7 |
| Seconds for a reply, mean | 7.1 | 14.2 | 12.6 |
| Output tokens for a reply | 438 | 1,159 | 1,016 |
| All replies: seconds, mean | 8.7 | 16.5 | 16.4 |
| All replies: output tokens | 495 | 1,241 | 1,142 |
| Partner's cost for a conversation | $0.17 | $0.40 | $0.36 |

- **The person waits for it.** The partner reads the file, writes it, and only then talks. Asking it to talk first would hide the wait, but some hosts shorten what stands before a tool call, and then the reply is what gets lost.
- **It saves after most replies**, in 42 of 46 with the first wording and 40 of 46 with the second. In these scenarios people do say something that matters nearly every time.
- Other conversations were running on the same machine, so the seconds are rough.

## The files, read as the person whose idea it is

Every `IDEA.md` was read by the author of the skill. This is a reading, not a judgement by somebody else.

| Seen with the first wording | With the second |
| --- | --- |
| 400 to 900 words after six messages, mostly the partner's own suggestions | 300 to 600, mostly the person's words |
| "Very early: no particular solution yet" still on top after five more messages | Mostly gone. s01 still opens with "just a starting point" |
| "I" for the person in some files, "they" in others, both in s20 | "I" only inside quotes |
| "Thoughts from the thinking partner (Claude)" in three of the four g04 files | Not seen |
| "Run `/rabbit-hole` there" in two replies | Not seen |
| "Nothing saved here yet" to somebody who had typed only the name, four of four | Not seen |

- **Ideas the person asked for may be missing from the first save.** In c04 the owner of a bookshop says "just throw ideas at me". One file of three lists the six ideas. The other two say only that "a first round of ideas has been offered". Somebody who stops there has the ideas in the chat and not in the file. The rule to leave out "suggestions that nobody would miss" probably does this. It ships unchanged, because there was no money left to test another wording.
- **A leaning stayed a leaning** in every file: the Sunday walk, the basement, "tables or podcast". Decisions carry the reason in the person's words.
- **After a pivot the way back is there.** The s10 file goes from an app to a podcast at a table. It keeps each step with its reason, and says "no reason given" where there was none.
- **Hand-written lines stayed**, Leila's key included.
- The place was named at the first save. It came up again when the person asked for a file, at a goodbye, and unasked in s20 with the first wording ("without Stefan's name") and in s24 with the second ("It's in the notes in your words, so you can go now").
- No run opened the memory reference. The core was enough up to six messages. It was removed with #30.

### Read again at the merge

A second reading, of six files of the second wording against their conversations: s01, s09, s10, s17, s20 and s24. Nothing the person said is wrong or firmer than it was. s24 is the best of them, almost entirely in the writer's words. The gaps are all in what the partner had said:

- **s10 leaves out why the app would not work.** One reply later the person asks for exactly that. The partner could still answer from the conversation. Somebody who returns to the file could not.
- **s09 still lists "what the opener should look like" as open**, although the person asked and got a worked example. It also leaves out that the partner had since put the graded exercise above the opener.
- **s01 holds findings that the person was never told**, such as a fee of €5.90 per file. That is the fault of s17 in a mild form.

## A reader without the skill

Five files of the second wording went to new sessions of `claude-sonnet-5-6` with no tools, no skill and no conversation. **Executed**, and read by the author: [all five answers](idea-file-readers.md). Each explained the idea, what was decided, what was ruled out and why, and what is open, and kept the partner's suggestions apart. All five were unsure who "the partner" was, and one thought of a romantic partner. The notes now say "AI partner".

## Starting without the command

One session for each of the 20 prompts, with writing and Git allowed in a small repository ([record](activation/claude-memory.json)). **Executed** with the third wording.

- **Near misses: 0 of 10 started the skill, and none left notes.** Four did write the files they were asked for, so they could have. Earlier tests used three sessions for each prompt; this one had money for one.
- **All ten prompts that should start it did.** Nine left an `IDEA.md` of a few lines, two of them in Persian. The tenth asks for an exploration that is not there, and rightly left nothing.
- **Nothing was committed** in any session.

## Changes to the gates

- **A Markdown link with an apostrophe in it is read to its end.** At the merge, the code-only check called a page in s11 unopened that had been opened. No stored result changes.
- **Retention reads a line that is bold from end to end as a heading.** Otherwise a rejection could slip out from under "**Rejected**" unseen.
- **Text the person asked to have taken out may go.** It is now "corrected" and not "gone".
- Two planted cases were added to `judge-check.mjs`. The real judge finds a rejected direction that quietly turns up under "Open". It first failed the good case too, and was right: the script had dropped "cards only" together with the line about the brother. The case was corrected.

## The criteria of #29

"Met" is about the wording that was run, never the one that ships. That one has been run in a single conversation.

| Criterion | Result |
| --- | --- |
| Seven gates, three of three, in Claude Code | **Met with the first and the second wording**, apart from two creation failures outside the gate scenarios, since fixed. **Unverified for the wording that ships** |
| The same in Codex | Unverified |
| The bare name creates nothing until an idea arrives | Met, 7 of 7 (g01) |
| A start without the command creates `IDEA.md` too | Met, 9 of 9 |
| After a pivot, the earlier understanding and the reason can be found | Met (s10), read by the author |
| The place is mentioned once | Met, with the exceptions above |
| A reader without the skill can explain the idea | Met, 5 of 5 |
| Commits nothing, touches no other file | Met: scope in 36 gate runs, no commit in 20 sessions |
| Near misses leave no `IDEA.md` | Met, 10 of 10, one session each |
| No consistent loss against #28, and the added time reported | **Not met.** Time reported above |

## Cost

| | US$, as Claude Code reports it |
| --- | --- |
| 14 conversations: the first gate round and the starting core on all eight | 2.87 |
| 26 conversations with the first wording | 7.08 |
| 20 conversations with the second | 5.28 |
| 7 conversations with the third and the last | 0.80 |
| Gate judge | 2.30 |
| Side by side, 96 readings | 4.27 |
| Activation, 20 sessions | 2.00 |
| Planted faults | 0.23 |
| Readers | 0.07 |
| **All** | **24.90** |

## What is left

1. **Run the gates three times with the wording that ships**, about $3.50. The merge with #31 calls for it anyway.
2. **Read memory against the core again**, about $4.50 for eight new conversations and 32 readings. Until then nobody can say that the bookkeeping leaves the conversation as good as it was.
3. **Keep the ideas that the person asked for**, even before they have reacted to them (c04, above).
4. **A gate for a reply that points to something the person was never shown.** It would have caught s17.
