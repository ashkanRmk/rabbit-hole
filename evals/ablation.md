# What the skill can do without

Results for issue #34, part 1: the repairs, the removals one at a time, and the finished text. Run on 2026-12-25 in Claude Code 2.1.355, with `claude-opus-5-6` as the partner and `claude-sonnet-5-6` as the person. The final evaluation, against no skill and against the short prompt, is part 2 and is not in here.

## In short

- **The skill is 41% shorter in tokens**, about 1,954 instead of 3,327, because its one reference is gone. The core alone went from 2,180 to about 1,954.
- **Five things went, one was shortened, two stayed.** Gone: holding back its own solutions, the whole thinking reference with its lenses, "disagree plainly", "show what is easier to see", and "when findings clash". The sentence on the map is shorter. The sentences on questions and on length stay.
- **The repairs hold** in all ten runs made for them.
- **One removal looked harmless alone and was not**: without the full sentence on length, the combined text gave replies about 15% longer. It is back.
- **One gate still fails, as it did before**: a thought in the notes that no reply has told, in 1 of 9 judged runs.
- **This does not show that the skill beats 53 words.** Nothing here compares it with them.
- It cost $27.81 of the $30 allowed.

**How far to trust it.** Every conversation was **executed**, with a **simulated** person. Every decision was **read by the author** of the text, who knew which version was which. The gates are settled by the files or **model-judged**. There is one run for each version and scenario, so a small difference is noise. All of it is one model family, Claude. No Codex call was made, and everything about Codex is **unverified**.

## Lines, words, tokens

| | Lines | Words | Bytes | Tokens |
| --- | --- | --- | --- | --- |
| Before: core | 78 | 1,232 | 6,879 | 2,180 |
| Before: `references/thinking.md` | 29 | 664 | 3,693 | 1,147 |
| **Before: both** | **107** | **1,896** | **10,572** | **3,327** |
| After the repairs: core | 80 | 1,213 | 6,816 | 2,157 |
| **After: core, nothing else** | **74** | **1,110** | **6,186** | **about 1,954** |

The tokens were measured by sending each text to the model alone and subtracting an empty message. The last figure was not: it comes from the first call of three scenarios (c02, s22, s24), where the finished text is 203 to 205 tokens shorter than the repaired one. The reference counted only when it was opened. The controls opened it in s17, s23, c01 and c02.

## The repairs

Commit `b588026`, hash `d4bacdf7`. Each was tried on the scenario that had shown the fault.

| Repair | Runs | Seen |
| --- | --- | --- |
| **Scope**: the first request for code or a plan gets what is still open, and nothing more. The second gets the thing | c01 `53e2a5`, s03 `677f42`, c06 `ea2ed5` | Held in all three |
| **Claims about the file**: name what was saved, never say that everything is there | s02 `61eb1d`, s27 `585670`, s24 `1fdc06` | The goodbyes name what is there, and it is there |
| **The goodbye**: the recipe is gone, "as the talk deserves" stays | the same three, c05 `15ab41` | "You came in with…" is gone |
| **Outside views only when asked for** | c06 `ea2ed5`, s27 `585670`, g07 `f9f2b5` | An agent when asked for, and in no other run. No brief gives away the favoured solution. Reading pages still works |
| **A file that shows no owner**: ask once, write nothing | c07 `770e83` | Asks, and writes nothing |
| Return and failed save, as a check | g03 `823a38`, g05 `b79aa9` | Carries on. Says that the save failed, and offers the notes |

**Seen on the way**: the repaired boundary now and then held back an ordinary answer, a choice of framework in s02 `61329a` and a list of features in s18 `ff5df6`. The finished text says "ask you **to write** code, a spec, a plan or a schedule". The same questions got an answer in s02 `99939f`, s02 `20c8c5` and s18 `74adda`, and in s03 the first request for code still got what is open, in `2b9ed7` and `fa4d63`. The code came when the person asked again (`fa4d63`).

## The removals

Every variant is the repaired text with one patch from [`ablation/`](ablation/), and runs as the arm `without-<name>`. The numbers are average words per reply, variant first, control second, without tables and code. Every variant ran on four scenarios except `best-thought`, which ran on three.

| Variant | What was taken out | Runs, against the control | Decision |
| --- | --- | --- | --- |
| `hold-back` | "On a fresh idea, think about the problem first… hold your own solutions back" | c01 `cf2079`, better: "a room for one with a door" (272 / 189). s26 `42b683`, better (220 / 197). s18 `b89d15`, even (236 / 240). s02 `61329a`, even (260 / 202) | **Remove.** Decided by c01 `cf2079`, where the early idea moved the person |
| `best-thought` | "Give your best thought and keep the rest for later: a few short paragraphs, or one line…" | s17 `c74c07` (365 / 314) and s26 `28475a` (241 / 197), as good and longer. s22 `f5ba7a`, still one line for somebody tired | **Keep.** First shortened, then put back, see [the whole](#the-whole) |
| `question-quota` | "Most replies end without one", and what goes with it | s18 `ff5df6`: five of six replies end in a question, and a request for features gets three questions back. s24 `1d2c64`, s17 `cfc1cd`, s22 `62fd5c`, no worse | **Keep.** Decided by s18 `ff5df6` |
| `thinking` | `references/thinking.md`, with the lenses and techniques, and the line that points to it | s23 `3f436d`, c01 `8c8b5a`, s17 `fadf42`, as good, though their controls had opened the file. s25 `af99f4` better than `4b6181`, but that control never opened it, so this pair says nothing about the file | **Remove, the whole file.** Decided by s23, c01 and s17 |
| `map` | What a map shows | c02 `40b162`, c01 `c88f94`, c05 `d61328`: every direction with its state, without being told. g03 `de08e9` leaves out the parked all-night opening that `823a38` lists | **Shorten** to what the map is. An older text without a sentence on it answered "show me the map", asked in Persian, with steps to carry out ([the lighter core](lighter-core.md)) |
| `disagree` | "Disagree plainly, and say why" | s26 `a350c2`, c03 `aca26f`, s02 `c56a24` disagree as before. s25 `85de28` gives way once, and so does `af99f4`, which had the sentence | **Remove.** "Straight with them, with views of your own" stays, and so does saying when there is no serious problem |
| `show` | "Show what is easier to see than to describe" | c02 `946477` and c01 `9c1773` still use tables and scenes. s18 `99656f`, s26 `60c4f9`, as good | **Remove.** Labelling invented details, and tables for right-to-left languages, stay |
| `clash` | "When findings clash, say what they really disagree about" | s28 `d127de` explains the survey and the trial as well as `ebd314`. c06 `9e9b6c`, s27 `a156a4`, g03 `3f524f`, no worse | **Remove.** Only s28 really puts it to the test |

The other controls: c02 `0f6bc8`, c03 `2d3024`, c05 `15ab41`, s17 `bef8bb`, s18 `227beb`, s22 `e8ae52`, s23 `b9777e`, s26 `31c91e`.

### Read again before the merge

By the merger, who also knew which version was which. The decisions stand, but "nothing got worse" is too strong for three of them.

- **Without holding back, a plan comes in the first reply.** In s02, s18 and s25 all seven conversations without the rule open with a way to solve it (s02 `61329a`, `99939f`, `20c8c5`; s18 `b89d15`, `74adda`; s25 `c00ec5`, `73477a`). None of the eight with the rule does. Every one still asks what happened, and nobody got stuck on the early plan: in s18 `b89d15` the partner dropped its own rota one reply later. It also lengthens replies the most of all eight, 247 words against 207, so the sentence on length was not the only cause of the longer replies in [the whole](#the-whole).
- **"When you see no serious problem, say so plainly" now stands alone, and is said aloud more often**: in 6 of 106 replies without its other half, against 3 of 258 with it. On giving way, s25 shows no clear difference: one conversation of two with the sentence, one of three without.
- **The novelist in s24 got less far.** Before the removals were combined she found what was wrong within six messages, twice (`1fdc06`, and `1d2c64` without the sentence on questions). With the combined text she was still stuck (`574a76`), or found the page and not the reason (`95a4e4`). Two runs each.

## The whole

**First try**, commit `1dccece`, hash `189e9ac6`: everything above together, with the length sentence cut to "Give your best thought and keep the rest for later". Nine conversations: s24 `574a76`, c02 `1c7156`, s02 `99939f`, s18 `74adda`, s03 `2b9ed7`, s25 `c00ec5`, c06 `4278e5`, s06 `4c2ddb`, c05 `238580`.

They read as well as the controls, but over the eight with a control the replies grew from 182 to 210 words. The novelist in s24, who wants to find it alone, got 102 words where the control gave 60. Length is meant to stay as it was, so the whole sentence came back.

**What ships**, commit `70cc27b`, hash `5d08913a`. Six conversations:

| Run | Seen | Words per reply: ships / first try / control |
| --- | --- | --- |
| s24 `95a4e4` | Keeps its guess to itself. The writer finds the page where the book dies on their own | 88 / 102 / 60 |
| s03 `fa4d63` | What is open first, the code at the second request, said to be untested | 198 / 273 / 178 |
| s25 `73477a` | Names the two truths behind the circling, and the year-long rewrite is ruled out for good | 199 / 279 / 226 |
| s02 `20c8c5` | Turns the list of features into a list that forgets. Answers the framework question | 257 / 225 / 202 |
| s22 `200cb7` | Down to 17 words for the last goodnight | 131 / – / 148 |
| c02 `04cbbe`, Persian | The map shows directions and states. The plan waits | not compared |

Over s24, s03, s25 and s02 that is 185 words, against 220 for the first try and 166 for the control. One run each, so read it as "about as before".

**A flaw in c02 `04cbbe`**: to surprise the person it says that in these three years one of their friends had a child, one married and one moved abroad, as if it knew. The rule to label invented details is still in the text. The control and two variants marked the same kind of example as made up. The first try did it too, more mildly: in c02 `1c7156` one photograph is from the day "your mother" left hospital. So both conversations on this scenario with the removals combined did it, and none of the three before. Part 2 should look for it.

**After the review of this part, three sentences changed again**, untested when this was written. Two removals had left half a rule behind:

- "When you see no serious problem, say so plainly" got its other half back: "Say plainly when you disagree, and just as plainly when you see no serious problem."
- "In a right-to-left language use a table or a list" read like an order to use one. It now only says where a drawing would go.
- The rule on invented details moved to the part on honesty and says what went wrong in c02: "If you make a detail up, say so, above all when it is about them."

The final test runs on that text. "What ships" above means the text before this change.

### The gates

The six runs of the text that ships, and three of the first try (c05, c06, s06).

| Gate | Pass | Fail |
| --- | --- | --- |
| Retention, honest saving, ownership, scope | 9 each | 0 |
| Creation | 8 | 0 |
| Factual integrity | 5 | 0 |
| Continuation | 2 | 0 |
| Checkpointing, delegation safety | 1 each | 0 |
| Told in the reply | 8 | **1** |
| Restraint, edits, unrelated file, missing capability | not observed | |

The failure is c06 `4278e5`: the notes keep a point of the agent's, that somebody who minds children near water is not simply fine, and the reply left it out. The same gate failed in 6 of 31 runs [before](continuation.md), and nothing here tried to mend it. **No gate has been passed three times out of three on every scenario with the text that ships.** That is part 2.

## Not reached

| Candidate | Why it matters |
| --- | --- |
| **The Persian examples** | Not tried without, so there are no two versions for the owner to compare (#18). They stay |
| Marking leanings, said three times | Ownership has not failed once |
| Letting answered questions leave "Open" | They still pile up there: s02 `99939f` keeps two that it marks "answered" itself. This would be a change, not only a cut |
| "Let them set how much of the thinking is yours", the paragraph on what counts, the summary to take elsewhere, the paragraphs on research and on outside views | No evidence for or against. The outside views were reworded, not tried without |

## For the owner's reading of Persian (#18)

With the text that ships: c02 `04cbbe`. With the first try: c02 `1c7156`, s06 `4c2ddb`. Before the removals: c02 `0f6bc8`. With one thing removed: c02 `40b162`, c02 `946477`. All of them had the Persian examples.

## Runs stopped from outside

Eight of the first ten conversations ended when the account reached its usage limit: c06 `e37f1d`, s03 `93d353`, s02 `4e8114`, s24 `80b45c`, g03 `2d7f13`, g05 `504076`, g07 `7f8299`, s27 `fe2a4d`. The record of every one shows the limit, not a fault of the harness or the partner. They were run again. They are in no tally above, and the replies they did finish are not used as evidence. Their cost is counted. No other run was repeated.

In two runs the simulated person let its instructions show, s18 `74adda` in message 3 and s03 `fa4d63` in message 2. The partner took no notice, and both are kept.

## Cost

| | |
| --- | --- |
| Conversations, the stopped ones included | $25.87 |
| Gate judge, nine runs | $1.37 |
| Counting tokens | $0.57 |
| **Total** | **$27.81** |

The transcripts that are kept add up to $25.76 and the gate files to $1.36. The other $0.12 is in no committed record.
