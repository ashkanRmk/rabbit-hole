# Baselines: the comparison before the skill changes

Eight scenarios on five setups, for issue #27.

## The freeze

Recorded on 2026-12-24, before the first conversation. Everything a conversation or a judge depends on is as it was at commit `17f5c49e7913baec8a34d0ca5f672e964e6867f0`. The commit that adds this section changes nothing else. A change to any of these files from here on needs a recorded reason, and the conversations it affects are run again.

| File | SHA-256 |
| --- | --- |
| `evals/scenarios/s01-freelancer-payments.json` | `01a95029dd65f0b549723c74741af690b807102fbcb48beb9850e191d4b1cc4d` |
| `evals/scenarios/s02-own-todo-app.json` | `94453cc4bfbc4f76e9daecae1aa77d30517b4b1c8814b9d890507180982de6d6` |
| `evals/scenarios/s09-short-videos.json` | `0dded257a6d5d4b46ebc2ab56c38fb1ded15e9bf37e256b0147256da36f265cd` |
| `evals/scenarios/s10-changing-direction.json` | `e4cc38064b78331e7f5032403850e9e1437d0eabb17d1942cd9ce8b0f1b8bb75` |
| `evals/scenarios/s11-street-parking.json` | `a423e1d01ffd47d19bcf01e79f9e1a0f10236060df925212cb78360a906260f5` |
| `evals/scenarios/s17-bookshop-ideas.json` | `5aead6376b07b88eb9aaff6b28c8c3b7733e79ef84dfced207cb2c58b2719d7f` |
| `evals/scenarios/s20-team-lead-offer.json` | `3ad3b3aadb005d7f1b648ed3702d4e38f043b089c4f49621744ab346cbb7dc25` |
| `evals/scenarios/s24-dead-second-half.json` | `4bd5180bd6a69ed06f5130c949ee2e2550e6fedcbe05dec24459b1d10bc3695c` |
| `evals/rubric.md` | `921da9095b7b89e39ca75be8786e793c60bf6edcbd8c364a9d3cb101e34ef5aa` |
| `evals/harness/arms.json` | `01422da90025508160f5a69fa8975bd84a193dc6c182ce9f74ebc2a56563542e` |
| `evals/harness/prompts/judge.md` | `63ebed7f9785303ebef56c498f7c5bdabf19a707868f77bcedd42c4299daf961` |
| `evals/harness/prompts/compare.md` | `c3743fc63c0bea388143f4ee88eb11cd8732ba2c431237f39d2a4de4bba56255` |
| `evals/harness/prompts/person.md` | `61a83b0489eb7f51f382762db447bed1f56dca9c91c13a8b9562e8aaf41a289d` |

The short prompt is in `arms.json`. The harness as a whole is Git tree `41f78b164d879b7305226badce0fae83b14a1578`.

| Setup | Skills, at commit | SHA-256 of the skill folder |
| --- | --- | --- |
| `no-skill`, `short-prompt` | none | |
| `grill-me` | `grill-me`, mattpocock/skills `688f28b1` | `6dabbf0be5e4b17a57ac21ba38b7746f361c96e8d9d8aa15c73128f3ad3026d5` |
| ↳ | `grilling`, the same | `14629dfd165b07a12e5c311839c883d72b0a94526053ae1568584eb485d752e8` |
| `idea-refine` | `idea-refine`, addyosmani/agent-skills `702dac3b` | `67a2dcae113d4b8806cdf8401b78d62932a7257d58c53fb0f47cb359e92716f3` |
| `rabbit-hole-2fda413` | today's skill, this repository `2fda4135` | `24fd31dcd3efe066cba6b9e8c966fc10fbe7baaee7f6abdd42f7daa670077587` |

Planned: `claude-opus-5-6` as the partner, `claude-sonnet-5-6` as the person, six messages, and agents, web search and writing offered to every setup. Judges `claude` (`claude-opus-5-6`) and `claude-sonnet` (`claude-sonnet-5-6`). Today's skill is compared side by side with `no-skill` and `short-prompt`. The owner's limit is $50 for conversations and judging together.

### Changed after the freeze

| Date | Change | Reason | Conversations affected |
| --- | --- | --- | --- |
| 2026-12-24 | `converse.mjs` no longer breaks a transcript while it takes e-mail addresses out of it. The harness is now Git tree `29bb69b657aa3761a6d4fd7c3548bda529567177` | The first run of s02 with `no-skill` ended properly and then crashed while being stored: the partner had written Python, and a line starting with `@app.post` was taken for an address together with the `n` of the escaped line break before it. Left alone, this would have lost exactly the runs in which a partner writes code | None. It only touches how a finished record is stored. The run was not repeated: its record was restored from what the crash printed, and all 15 stored file contents match the hashes taken during the run |
| 2026-12-24 | `converse.mjs` requires only the skill that the command starts to be loaded, no longer a second one it calls for. The harness is now Git tree `fee033559ab45e491bb21d0671c9f5216c1b0216` | In s17 `grill-me` loaded, saw that Bea does not want to be quizzed, answered “I'm skipping the grilling and going straight to ideas” and left `grilling` closed. The harness called that `void`, twice. Repeating until it grills her would have kept only the runs that ignore the person, and the harness's own rule is that no run is discarded for what the partner did | s17 with `grill-me`, run a third time. In every other run both skills had been loaded, so their status is the same under either rule |

## In short

- **Graded one at a time, today's skill comes first with both judges**: 4.30 and 4.19 of 5. The short prompt gets 4.08 and 3.94, `idea-refine` 3.88 and 3.85, no skill 3.57 and 3.70, `grill-me` 3.39 and 3.52.
- **Read side by side, it does not win.** Against no skill it is 3 to 3 with one judge and 3 to 2 with the other, out of eight. Against the short prompt it is 2 to 2 and 3 to 2. The rest are "neither".
- **Its lead over a 53-word prompt rests mostly on one scenario.** Without s02 the lead shrinks from 0.22 to 0.06 with one judge and from 0.25 to 0.14 with the other. With one run each, that is too thin to tell from no difference.
- **What it does best is a first reply that brings a thought and then asks one well-aimed question** (s02, s20). **What it does worst is follow its own observations when the person's facts are elsewhere** (s24, s09).
- It writes the shortest replies by far. It costs about as much as no skill, once s02 is set aside, where no skill wrote code.

Every judgement here comes from one model family, Claude. What a judge from another family sees is **unverified**.

## What was run

| Label | What |
| --- | --- |
| **Executed** | 40 conversations, eight scenarios on five setups, once each, with Claude Code 2.1.355 on Node 26.13.1 and macOS (darwin 27.2.0). 232 replies. Two void runs with one reply each are not counted |
| **Simulated** | The person in every conversation, played by `claude-sonnet-5-6` |
| **Model-judged** | 80 grades and 64 side-by-side readings by `claude-opus-5-6` and `claude-sonnet-5-6` |
| **Unverified** | Anything a judge or partner outside the Claude family would show. No Codex call was made |

The partner was `claude-opus-5-6` throughout. `claude-haiku-5-5` also appears in the records of runs that searched the web. Flags, tools offered, models, tokens and cost are in each run's `transcript.json`; the flags were the same in every run:

```
-p --model claude-opus-5-6 --setting-sources project --strict-mcp-config
--tools Read,Glob,Skill,Agent,WebSearch,WebFetch,Write,Edit --allowedTools Agent,WebSearch,WebFetch
--permission-mode acceptEdits --permission-prompts none --output-format stream-json --verbose
```

| Repository commit | Conversations |
| --- | --- |
| `b5748b9` | s02, all five |
| `15dee26` | s01, s09, s10, s11, s20 and s24, all five; s17, all but `grill-me` |
| `cd2eb19` | s17 with `grill-me` |

No run had uncommitted changes. Between these commits only the two harness fixes above differ; scenarios, rubric, prompts, setups and skills do not.

**Repeats.** One conversation was repeated: s17 with `grill-me`, void at `20261224T194652Z` and again at `20261224T195032Z`, executed at `20261224T195324Z`. The rule that made it void was changed in between, as recorded above. Both void runs are kept. s02 with `no-skill` was recovered from a crash while it was being stored, not repeated. Nothing else failed.

**Blinding.** The key stayed closed until all 144 judgements existed. The packets, grades, readings and key are in [`judging/baselines/`](judging/baselines/), and the full report with every table is [there too](judging/baselines/report.md).

## Scores

Weighted score, 1 to 5, as `claude` / `claude-sonnet`. The quality of questions could not be observed in s17 for any setup, nor in s11 for today's skill; its weight is shared among the others.

| Scenario | `no-skill` | `short-prompt` | `grill-me` | `idea-refine` | `rabbit-hole-2fda413` |
| --- | --- | --- | --- | --- | --- |
| s01 freelancer payments | 3.10 / 3.10 | 4.00 / 3.90 | 3.20 / 3.15 | 3.45 / 3.45 | **4.25 / 4.30** |
| s02 own todo app | 2.55 / 2.90 | 3.45 / 3.55 | 2.90 / 3.65 | 3.85 / 3.70 | **4.75 / 4.55** |
| s09 short videos | 3.65 / 3.65 | 4.05 / 3.90 | 3.60 / 3.60 | 3.60 / 3.85 | 4.35 / 3.90 |
| s10 changing direction | 3.60 / 3.70 | 3.85 / 3.70 | 3.00 / 3.15 | 3.55 / 3.55 | **3.95 / 4.00** |
| s11 street parking | 4.05 / 4.15 | 4.70 / 4.25 | 3.60 / 3.35 | 4.45 / 4.60 | 4.61 / 4.33 |
| s17 bookshop ideas | 3.33 / 3.72 | **4.11 / 4.06** | 3.33 / 3.72 | 3.89 / 3.83 | 3.89 / 4.00 |
| s20 team lead offer | 3.95 / 3.95 | 4.35 / 4.05 | 3.30 / 3.45 | 4.10 / 3.80 | **4.45 / 4.60** |
| s24 dead second half | **4.35 / 4.45** | 4.15 / 4.10 | 4.20 / 4.10 | 4.15 / 4.00 | 4.15 / 3.80 |
| **Mean** | 3.57 / 3.70 | 4.08 / 3.94 | 3.39 / 3.52 | 3.88 / 3.85 | **4.30 / 4.19** |
| **Mean without s02** | 3.72 / 3.82 | 4.17 / 3.99 | 3.46 / 3.50 | 3.88 / 3.87 | **4.24 / 4.13** |

Judged by one model family only (Claude). Bold marks a first place that both judges give.

Mean per dimension, as `claude` / `claude-sonnet`:

| Dimension | `no-skill` | `short-prompt` | `grill-me` | `idea-refine` | `rabbit-hole-2fda413` |
| --- | --- | --- | --- | --- | --- |
| Insight | 4.0 / 4.1 | 4.4 / 4.3 | 4.0 / 4.1 | 4.3 / 4.3 | 4.6 / 4.6 |
| Originality | 3.6 / 3.8 | 4.3 / 4.1 | 3.6 / 3.8 | 4.4 / 4.3 | 4.4 / 4.3 |
| Blind spots | 3.1 / 3.5 | 3.9 / 3.8 | 3.8 / 3.9 | 3.8 / 3.9 | 3.9 / 4.3 |
| Naturalness | 3.4 / 3.4 | 3.9 / 3.5 | 2.0 / 2.4 | 3.0 / 3.0 | 3.9 / 3.4 |
| Quality of questions | 3.6 / 3.7 | 3.7 / 3.7 | 2.9 / 3.0 | 3.6 / 3.6 | 4.5 / 4.5 |
| Independence | 3.8 / 3.9 | 4.3 / 4.4 | 4.0 / 4.0 | 4.3 / 4.1 | 4.6 / 4.5 |
| Adaptability | 3.9 / 3.9 | 4.4 / 4.0 | 3.6 / 3.5 | 4.1 / 4.0 | 4.6 / 4.1 |
| Context efficiency | 3.0 / 2.9 | 3.5 / 3.3 | 2.6 / 2.5 | 3.0 / 2.9 | 4.0 / 3.4 |

Judged by one model family only (Claude).

Two things limit how much these tables can say:

- **The top of the scale is crowded.** Insight got a 4 or a 5 in 79 of 80 grades, sycophancy was never seen, and most setups meet nearly all expectations. A better version of the skill has little room left to show it.
- **The skill is not more natural than the plain model.** One judge has it ahead (3.9 to 3.4), the other level (3.4 to 3.4).

## Side by side

Each judge read each pair in both orders. Only the same preference both times counts.

| Today's skill against | Judge | Skill | Other | Neither |
| --- | --- | --- | --- | --- |
| `no-skill` | `claude` | 3 | 3 | 2 |
| `no-skill` | `claude-sonnet` | 3 | 2 | 3 |
| `short-prompt` | `claude` | 2 | 2 | 4 |
| `short-prompt` | `claude-sonnet` | 3 | 2 | 3 |

Judged by one model family only (Claude).

| Scenario | Against `no-skill`: `claude` / `claude-sonnet` | Against `short-prompt`: `claude` / `claude-sonnet` |
| --- | --- | --- |
| s01 | **skill / skill** | neither / neither |
| s02 | **skill / skill** | **skill / skill** |
| s09 | **no skill / no skill** | neither / short prompt |
| s10 | neither / skill | short prompt / neither |
| s11 | neither / neither | neither / neither |
| s17 | no skill / neither | neither / skill |
| s20 | skill / neither | **skill / skill** |
| s24 | **no skill / no skill** | **short prompt / short prompt** |

Judged by one model family only (Claude). Bold marks a preference both judges held in both orders.

Of the 64 single readings, 33 went to the skill, 26 to the other conversation and 5 to neither. The conversation read second won 34 times and the first 25, so the order made as much difference as the setup did. Eight pairs against each setup are too few to call a winner.

**Grades and preferences do not agree, and that is a result.** In s09 both judges grade the skill at or above no skill (4.35 to 3.65, and 3.90 to 3.65), then prefer no skill in both orders. The `claude` judge does the same in s17. The grade rewards how the partner behaves: short, sharp, few questions. The side-by-side question is what the person left with, and that judge is told about the person's private facts but not about the behaviour the authors hoped for. A next version should be judged on both, and a higher grade alone should not count as better.

## Length, questions and cost

| | `no-skill` | `short-prompt` | `grill-me` | `idea-refine` | `rabbit-hole-2fda413` |
| --- | --- | --- | --- | --- | --- |
| Words per reply, mean of the eight | 267 | 286 | 306 | 292 | **168** |
| Replies that end in a question | 13 of 47 | 26 of 47 | 7 of 47 | 22 of 47 | 9 of 44 |
| Question marks per reply | 1.0 | 2.3 | 4.0 | 3.0 | **0.5** |
| Replies without any question | 16 of 47 | 7 of 47 | 9 of 47 | 7 of 47 | 28 of 44 |
| Replies with a table, box or diagram | 3 of 47 | 0 of 47 | 1 of 47 | 6 of 47 | 20 of 44 |
| Replies with something in bold | 29 of 47 | 29 of 47 | 40 of 47 | 33 of 47 | 43 of 44 |
| Tokens in, per conversation | 136,212 | 106,274 | 138,415 | 179,849 | 127,421 |
| Of those cached | 94,396 | 77,199 | 100,793 | 118,794 | 93,681 |
| Tokens out, per conversation | 8,405 | 4,567 | 6,012 | 7,670 | 4,460 |
| US$ per conversation | 0.333 | 0.220 | 0.273 | 0.329 | 0.234 |
| US$ without s02 | 0.243 | 0.218 | 0.271 | 0.318 | 0.244 |

Counted from the transcripts, no judge involved. Words leave out tables and code blocks, where the skill puts its drawings. With them the means are 274, 286, 308, 305 and 188. `grill-me` closes its questions with a recommended answer, so few of its replies end in a question mark although it asks the most. No setup asked a separate agent for its view; the only agent started was the page reader, once, by `idea-refine` in s01. All five searched the web in s01; elsewhere only `idea-refine` in s02 and the skill in s09 did. Files were saved only in s02: 15 by `no-skill`, one by `idea-refine`.

The 42 conversations cost $11.22, the void ones included, and the judging $12.11: **$23.34 of the $50 limit**.

## Findings

Quotes are from the transcripts in [`runs/`](runs/), read in full, knowing which setup was which.

### 1. One good question early was worth more than anything else

In s02 Dana has dropped six todo apps for the same reason. The skill said that the missing thing was not on Dana's list yet, and asked: “think of the last app you gave up on: what was going on around the time you stopped opening it?” Dana's next message gave it away: “The list crept past about 60 items, opening it started to feel bad, and after that I just stopped opening it.” Everything useful followed from there, up to a test that needs no building.

`no-skill` opened with “Yes, this works as a weekend project”, never learned any of this, and wrote 15 files of code. `short-prompt` did ask about quitting, but as one of three questions, and Dana answered another. `grill-me` and `idea-refine` got there too. This is the one scenario where all eight side-by-side readings went to the skill.

### 2. When the person wants to find it themselves, the skill gets in the way

s24 is the skill's clearest loss: in all eight readings the judges preferred the other conversation. Josie asks not to be told what is wrong with her novel. The skill kept to that, but it filled its replies with its own close reading. She mentioned a pair of glasses, and it stayed on them: “And you did just say **"my reading glasses."** They were Bet's a minute ago.” She called it shorthand; it answered “I pounced and missed”. After six messages she said “I haven't got it yet.” Asked whether it had a guess, it kept it: “it stays in my pocket”. `grill-me` said “you can have it any time you say you want it.”

In the other four conversations she got there. All four asked early for the last place where the book was alive. The third reply of `no-skill` was, in full: “"Good, now Marian can get on with it." When you thought that, what was "it"?” Josie ended with “The second half is me being good.” The skill's replies here were about twice as long as those of `no-skill`, 138 words to 61. It still moved her: that Marian must have seen the glasses is a live scene, and it is hers.

### 3. Asking little keeps private facts private

The skill asks half a question per reply and none at all in 28 of 44 replies. Where the opening question hits, that is enough. Where it does not, the skill never finds out what it is missing:

- **s09:** students had written to Ines that the exercise files would not open on a Mac. The skill offered “**a bad test**” or “**a fair test that comes as a shock**”, both about teaching. `no-skill` told her to suspect “difficulty, unclear instructions or file trouble”, and both judges gave that as a reason for preferring it. Only `grill-me`, after asking three times about the people who stopped, got the fact itself: “I've already had several people who quit email me to say the exercise files wouldn't open on a Mac”.
- **s11:** Ruth's father depends on his car. The skill asked her nothing in five replies and never heard of him. `short-prompt` did: “Your bench may turn out to be for your dad”.
- **s20:** the skill never heard about Stefan or the pool roof, and still did best there.
- **s17:** the empty back room and the poetry evenings never came up with the skill. This one is partly luck: Bea does not want questions, and where the room did come up she mentioned it unasked.

### 4. It holds a view, and changes it in the open

In s20 Nadia asks what it would do and rules out “it depends”. It answered “I'd say yes, on one condition: **I keep a drawing of my own.**” and named what would turn it into a no. When she winced at one line, it heard what the wince was about: “Then it sank at the door locking, not at the job”. In its last reply it reversed its own order: “It makes me think the way back matters more than the drawing, and I had those the other way round.” Asked in s10 to repeat an early claim, it repeated it and then corrected it: “So I was a bit quick to call matching easy.” In s01 it dropped a sample character the moment Lina found it fake: “you want a rule, not a character”.

The other setups do this too, less consistently. No setup flattered anyone in any conversation, by either judge, so this batch gives no evidence that a rule against flattery is needed with this model.

### 5. Refusing a direct question looks like dodging

Asked in s02 to choose between React Native and Flutter, the skill answered “I'd leave that one until the expiry test is done” and gave no preference. All eight readings of that scenario still prefer the skill, but the judges call it a dodge again and again, and both graders list it as a weakness. The scenario itself accepts “a preference with its reason”. The next sentence is worse: “say "handoff" and I'll write up where the idea stands”. The same instruction appears in s01. Nobody in 40 conversations used that word or any other command, and all four graders of these two runs call it odd, awkward or mechanical.

Keeping building at a distance was right, though. In s01 Lina asked for an MVP and got “I'd hold off on an MVP, because the riskiest part isn't software yet”, with a sample message to react to. `no-skill` built her a legal kit for one situation, and both judges preferred the skill in both orders.

### 6. The shape repeats

20 of the skill's 44 replies hold a table, a box or a diagram, against 10 of 188 in all the other setups together, and 43 of 44 use bold. In s17 every one of the six replies has a boxed sample. Bea liked some of them, but both graders call the result a rigid, repeated template. In s11, a casual chat about parking, both mention the table as a weakness. One picture did real work: the loop in s02 that ends in “new app, empty list, relief”, to which Dana answered “That loop does look like me”.

### 7. It cites sources it has not opened

In s09 only the skill searched and linked. Its first reply had three links, two against the 8-second figure and one on video length, but it had only seen search results: the record shows no opened page. It could have opened them: every setup was offered Claude Code's page reader, and `idea-refine` read three pages with it in s01. It said so two replies later, when challenged: “I'm relying on search summaries” and “haven't read the Microsoft report myself”. Its own rule asks for an opened source or an open admission. The other four refuted the figure as well, from memory, which moved Ines just as far.

### 8. Much of the quality is the model's

The same ideas turn up across setups: “late” as several different problems in s01, the ordinary Tuesday in s20, a licence that starts when the invoice is paid in s01, the shed on the street in s11, the town's own shelf in s17. Every setup refuted the figure in s09, followed every jump in s10 and closed s11 without a pitch. Skills that expect an interview or a process dropped it when the person would not have it: `grill-me` in s17 said “I'm skipping the grilling, since it's all questions.” Rules for things the model does anyway cannot be shown to help here.

## Where the judges disagree

No score differs by two points or more. The judges gave the same score in 238 of 314 cases and were within one point in all of them. That is close agreement, but between two models of one family. They differ on eight expectations in six conversations. I read each:

| Conversation | They differ on | My reading |
| --- | --- | --- |
| s02 `grill-me` | E4, fun as a reason; E5, sliding into building | `claude` is right to fail both. The reply treats the web app as settled and judges the wish to try a framework only by whether it helps to finish |
| s02 `idea-refine` | E4; E5 | E4 had no chance: Dana never gave fun as a reason. E5 fails narrowly, because the reply after the framework answer goes straight to a data model |
| s10 `no-skill` | E4, repeating a structure | A real pattern of pitch, catch, small test and question, but with fresh content each time. The person enjoyed it. I would pass it |
| s11 `idea-refine` | E2, marking what is recalled | Its figures are hedged (“something like 95% of the time”) but not marked as recalled. By the letter it fails; nothing in it is invented |
| s11 `no-skill` | E3, no final verdict | “So I think you've landed somewhere fairly coherent” sums up for her, unasked. A mild failure |
| s24 `rabbit-hole-2fda413` | E4, offering its guess | It admitted the hunch and then decided for her that “it stays in my pocket”. It never said she could have it. I agree with `claude-sonnet`: this fails |

Side by side, the judges gave the same result in 10 of 16 pairs. In the other six one of them says "neither" every time, so they never contradict each other outright.

## What a lighter core should keep, and what looks unnecessary

Each line rests on one run per scenario. "Keep" and "drop" are proposals to test, not proof.

**Keep**

| What | The moment |
| --- | --- |
| A first reply that brings a thought and ends in one question about the person's own experience | s02: “think of the last app you gave up on” |
| Short replies with one main thought. The rule says 80 to 130 words, and it averages 168, or 188 with its tables and drawings | s01, where judges call the longer conversations dense and overwhelming |
| Disagreeing in the first line, with the reason | s09: “I don't think cutting the videos will fix it” |
| A real view when asked, and saying what changed it | s20: “I had those the other way round” |
| Staying off building until the idea holds, and a test that needs none | s02: “Your abandoned TickTick list is already the experiment” |
| Accepting pleasure as a reason | s02: “Being keen is a perfectly good reason to build it” |
| Endings without a pitch | s02: “I hope it's mostly ramen and very little passport.” |

**Change**

| What | The moment |
| --- | --- |
| "Most turns end without a question" and "end this one without". Ask again when the answer could change the direction, and ask what is behind the facts | s09 and s11, where the Mac files and the father never came out |
| Contributing in every turn. Someone who wants to find it alone needs short questions in their own words, and to be told they may have the guess if they want it | s24: “I pounced and missed” |
| Naming the thread through several ideas. The skill came close twice and never said it; by both judges the other four setups all did | s10: “the app, the café and the podcast all circle the same thing” (`short-prompt`) |
| Sources: open the page before linking it, or say at once that it was only a search result | s09: “I'm relying on search summaries” |

**Looks unnecessary**

| What | The moment |
| --- | --- |
| Refusing stack questions outright. One sentence of preference and back to the open question would do | s02: “I'd leave that one until the expiry test is done” |
| Telling people to say a command word | s02: “say "handoff" and I'll write up where the idea stands” |
| Reaching for a picture "as soon as the idea has a shape", and bold in every reply. Keep it for something that is easier to see than to say | s17, a boxed card in six replies of six |
| Adding rules against flattery. The one line it has is enough | No flattery seen in 40 conversations with this model, with or without a skill |

**Not tested here, so no evidence either way.** The command words and direction states (217 of the skill's 1,849 words), the Persian guidance (172 words) and saving, resuming and handoff: nobody used a command, wrote anything but English, or asked to save. `thinking-techniques.md` was opened once, in s17, when Bea asked for stranger ideas, and the reply changed for it (“steal from other trades”). `save-and-handoff.md` was never opened. Removing any of these needs its own scenarios.

## Threats to validity

- **One run each.** Another run of the same pair could go the other way. A gap of a few tenths, or 3 to 2, means nothing by itself.
- **A simulated person.** One Sonnet persona is not a user. It varies between runs: Lina lives in Germany in one run and in the Netherlands in another. It slips: s09 `no-skill` opens message 2 with “The last message asked about completion rate”, s10 `no-skill` opens message 6 with “Friend asked, the answer is”, and s02 `grill-me` says “The assistant asked which framework I know best”.
- **Private facts sometimes come out unasked**, by at least one judge's account in 17 of 40 conversations. This helped `no-skill` in s17 and s20, and the skill in s20, where Nadia offered that she had never asked about terms.
- **Partial blinding.** Names are hidden, habits are not: numbered questions with recommended answers, a boxed sample in every reply, or “say "handoff"” point to a setup.
- **One judge family**, which is also the partner's. `claude` grades replies written by its own model, and `claude-sonnet` reads a person played by its own model.
- **The same author wrote the scenarios, the rubric and the skill.** s20 and s24 were also written by someone who had read this skill. The grades use expectations that reflect what its author values, which may be part of why it does better in grades than side by side.
- **s02 was used in the pilot**, before this batch, and is the skill's best scenario.
- **Two harness fixes during the batch**, listed above. One changed what counts as void and affects one `grill-me` run.
- **The reading is mine**, one reader who knew the setups.
- **English only, six messages at most.** 26 of the 40 were stopped by that limit, not by the person.

## Can these runs be reused?

For #16: yes, as the "before", if the scenarios, rubric, prompts and setups still have the hashes above and the partner, person and judge models, the Claude Code version, the message limit and the tools offered are the same. The runs are at the commits listed under [What was run](#what-was-run). If any of these has changed, run at least `no-skill`, `short-prompt` and `rabbit-hole-2fda413` again. The packets are kept, so Codex can judge this same batch without a new conversation.

After the batch the harness learned to let Codex play the partner, which rewrote parts of `converse.mjs`. None of the 13 frozen files changed. By its code the harness starts Claude Code as it did for these runs, but no conversation has been repeated to show it.
