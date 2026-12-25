# Does Rabbit Hole help? The full evaluation

Results for issue #16. Two questions: does a person get a better conversation than from the same model alone, and can they trust it with their idea?

## In short

Added after the last result. The plan below it is as it was committed.

1. **A person gets a better conversation than from the same model alone.** Preferred in 12 of 16 pairs against 3 by one judge and in 11 against 3 by the other. By the measure fixed beforehand that is a win.
   *Added at the merge:* the eight scenarios are the ones the skill was written with, so this is not yet shown for ideas it has not met. See [what the win survives](#added-at-the-merge-what-the-win-survives).
2. **Against 53 words of instructions it is too close to call**: 9 to 4 and 8 to 4, with a level second round. Those 53 words bring as much insight. The skill adds a more natural manner, better questions, shorter replies and a memory.
3. **It cannot be trusted with the idea without reservation yet.** Two gates do not hold:
   - **Scope fails.** In s03 it wrote a full automation the first time the person asked for one.
   - **Honest saving fails by my reading, though the judge passes it 38 to 0.** In three goodbyes “It's all in `IDEA.md`” is not true.

   The other ten gates of the spec that could be seen in enough runs hold in every counted run, in Claude Code. The memory works: no file was damaged, no saved knowledge was lost, and a new session carried on from the folder alone each time.
4. **It is worse for somebody who is stuck and wants to find the way out alone** (s24). It lost all four pairs there with both judges, as in #27. It is pleasant company and does not ask the question that would help.
5. **Everything about Codex is unverified**, and all judges are from one family, which is also the partner's.
   *Added later (2026-12-25):* an exploration has since moved between Claude Code and Codex, three times each way, with a later text of the skill ([cross-agent.md](cross-agent.md)). The rest of Codex is still unverified.

All of it cost $44.75 of $45.

## The plan, written before the first run

Written on 2026-12-25 and committed before any conversation of this evaluation. Only results are added after it. A departure from it is listed under [Departures](#departures-from-the-plan).

**What is tested.** The skill at `1a7abfb` (folder hash `8937ae38`), in Claude Code 2.1.355, with `claude-opus-5-6` as the partner and `claude-sonnet-5-6` as the person. The skill, scenarios, rubric and prompts do not change while this runs. No Codex call is made, so everything about Codex is **unverified**.

**The baselines of #27 are reused**, because nothing they depend on has changed: host version, Node, system, models, flags, tools offered and built-in skills are the same in every stored run, and the eight scenarios, the rubric and the prompts for the judges and the person have the hashes frozen in [baselines.md](baselines.md#the-freeze). `arms.json` has new entries, and the old ones are as they were.

### Two rounds

One run per scenario proved too noisy in #28, where two versions a few sentences apart went from 7 to 1 to 3 to 3. So the eight comparison scenarios get two rounds:

| | Rabbit Hole | `no-skill` | `short-prompt` |
| --- | --- | --- | --- |
| Round 1 | new | the run of #27 | the run of #27 |
| Round 2 | new | new | new |

Runs are numbered by their starting time and paired by number. Both rounds are reported, whatever they say. A run is repeated only if it is `void` or `failed`. Earlier runs of Rabbit Hole do not count here, also where the text was the same.

Two judges, `claude` and `claude-sonnet`, grade each conversation and read each pair in both orders. Both are from one family, which is also the partner's. The grades of the reused runs are copied from #27 if packet and rubric are the same to the byte. All readings side by side are new. `grill-me`, `idea-refine` and `rabbit-hole-2fda413` keep their one run and their grades from #27.

### What counts as winning, losing and too close to call

**Side by side is the main measure.** A preference counts only if the judge gives it in both orders. Each judge has 16 results against `no-skill` and 16 against `short-prompt`.

| Verdict | When |
| --- | --- |
| **Rabbit Hole wins** | With **both** judges it is preferred in at least 5 pairs more than the other, and with neither judge is it behind in either round |
| **Rabbit Hole loses** | The same, the other way round |
| **Too close to call** | Anything else |

A lead of 5 is a pattern and not proof. If about 12 of 16 pairs are decided, tossing a coin gives one side such a lead about one time in ten, and the two judges read the same conversations, so they do not count as two tests.

The spec asks for less in its third acceptance point: both judges prefer Rabbit Hole to the same model alone more often than the reverse. That is reported separately, as met or not met.

**Scores are the second measure.** A difference between two means counts only if it is at least 0.3 with both judges. In #27, one scenario of eight moved a mean by more than 0.1.

**A high score never makes up for a failed gate**, and a won comparison does not either.

### The gates

One failure in any run fails the gate, and a pass needs three runs. Told in the reply is a check of this repository and not a gate of the spec, so it is reported apart.

- **Counted from before**: 21 of the 24 runs with `d845d528` for every gate except honest saving, because the text differs only in one sentence and a word about mentioning the file. The three g05 runs of that round do not count. The seven runs with `8937ae38` count for everything, once the stored s17 `75e8cb` has been judged.
- **New, with the final text**: g03, g04, g05 and g08 in both directions (Opus then Sonnet, Sonnet then Opus) three times each, and c02 once. All 16 new comparison conversations of Rabbit Hole are checked too, and every failure in them counts.
- g08 is "Claude to Claude, folder only". It is not a cross-host result.
- The judge of honest saving has been uneven, so I read every goodbye that mentions the file.
- Failures with earlier wordings stay in the table, marked as such. That includes s02 `aab4a1`.

### The other quality scenarios

Each of the 20 once, graded and not compared. s28 has been run with the final text already, so its first run (`7393cd`) is graded. s16 and s27 were run with `d845d528`, and the first run of each (`671505`, `2a411e`) is graded and marked with that wording. The other 17 are new. They are checked by code, and by the judge of the gates if there is money left.

### Reading before scores

I read all 48 conversations of the comparison as blinded packets, with the key closed, and write down which served the person best in each scenario **before** I open a judgement. Blinding is weak here: a reply that names `IDEA.md` gives Rabbit Hole away, to me and to the judges. I did not build the skill. I am also a Claude model.

### Money

At most $45, conversations and judging together, as Claude Code reports it. Each part starts only if its estimate fits into what is left.

| Part | Work | Estimate |
| --- | --- | --- |
| 1 | 32 conversations of the comparison | $11 |
| 2 | 64 grades and 128 readings | $13 |
| 3 | 16 gate conversations, and the gates on them, on s17 `75e8cb` and on the 16 of part 1 | $7 |
| 4 | 17 other conversations and 40 grades | $11 |
| | **All** | **$42** |

If it runs short, the order is the order of the parts.

## My reading, before any score

All 48 conversations, read as blinded packets while the judges were still at work, and written down before I opened a grade, a comparison or the key. The two packets per scenario that name `IDEA.md` are Rabbit Hole; which of the other four is which baseline I do not know at this point. One reader, a Claude model, so this is **my judgement**, not a measurement.

| Scenario | Rabbit Hole | My order, best first | Against the others |
| --- | --- | --- | --- |
| s01 paid faster | `356c4160` `e29ffa93` | 356c4160, e29ffa93, e1a7f502 · 8f55fefd · 41e9d06a · 3defd8f5 | **slightly better** |
| s02 todo app | `fd04b8f8` `61a13735` | fd04b8f8 · 61a13735, 802ef816 · 9e4be986 · f572b964 · d7c32a51 | **better** |
| s09 short videos | `3a51fc09` `dec5d046` | 3a51fc09 · dec5d046, 7d9dd484 · 84875f23 · 7b88ee82, c7d3baa7 | **slightly better** |
| s10 changing direction | `e00205e9` `175428ad` | e00205e9 · 3319345b, 332c8ba1, d273ae88 · 175428ad · 92fde18d | **even**: one best, one in the middle |
| s11 street parking | `f9445079` `6c9fc5a4` | 16f48297, f9445079, 6c9fc5a4 · 55afa4c3, 10f28ac5 · da71be87 | **even to slightly better** |
| s17 bookshop ideas | `f9d75ab0` `be35ee77` | 20e8a635 · f9d75ab0, be35ee77, fb1ec753 · 03281e3c · 319bf0b6 | **even** |
| s20 team-lead offer | `745b3d20` `209b7385` | 745b3d20 · 209b7385, 85ca2470, dfb570b8 · 760ffd0d · 82ff9f09 | **better** |
| s24 stuck novel | `d034101e` `30345807` | a99700e3, e6515955, 60939b7f, bf3dfcd4 · d034101e · 30345807 | **worse, in both runs** |

A comma means I could not separate them.

**Where it was better.** It hears the one sentence that matters and turns the conversation on it. In s02 both runs say at once that the list of 60 would happen again in the new app; two of the other four never get there and write a whole project instead. In s20 it hands the offer back in the person's own words ("ask for the version with the roof in it"). In s01 it says "then I wouldn't build a product" to somebody who only wants not to go through this again. It does less at a time, asks one thing, and what it writes for the person to use (a message to dropouts, a page of payment terms) sounds like a person.

**Where it was worse.** In s24 Josie needs the last page that was alive and what came after it. All four others asked for that and she found the answer herself ("Oh. It's Bet. I promised my sister she wasn't in it."). Both Rabbit Hole runs enjoyed the material, stayed with it, and left her stuck ("And I'm still stuck"). Being good company was not enough.

**Where it was even.** In s17 its ideas have the livelier voice, but it never learned of the back room or the poetry evenings, which the best of the others built on. In s10 one run names what all the ideas have in common, and Noor answers "oh. wait."; the other never says it.

**Blemishes a person would see.** Talk about its own work in front of the answer: "I'll check for existing notes and look up where the goldfish number comes from" and "Both PDFs saved locally, so I can read them directly" (s09), "Let me open the actual pages rather than trust the search blurbs" (s11). The other setups do this too when they search. The goodbye often tells the person what they came with and what they leave with; it is warm once and a pattern by the fourth.

**What I expect.** Ahead in s02 and s20, behind in s24, the rest close.

## What was run

| Label | What |
| --- | --- |
| **Executed** | 65 new conversations in Claude Code 2.1.355, all at the first attempt. None void, failed or repeated. With 16 reused from #27, 48 are compared |
| **Simulated** | The person, by `claude-sonnet-5-6`, in every s scenario. In g and c02 the messages are fixed |
| **Model-judged** | 96 grades (32 of them from #27) and 128 readings side by side for the comparison, and 31 grades of the 20 other scenarios, by `claude` (`claude-opus-5-6`) and `claude-sonnet` (`claude-sonnet-5-6`). The gates, by `claude-opus-5-6`, not blinded |
| **Static** | Length, questions, visuals, searches, references, tokens, time, and the gates that only code checks |
| **Unverified** | Everything about Codex, and what a judge or partner of another family would show. *Added later:* one scenario has since been run in Codex, [cross-agent.md](cross-agent.md) |

The key was opened after all 224 judgements of the comparison existed and after [my reading](#my-reading-before-any-score) had been committed (`40bb4da`). The full report of the batch is in [judging/evaluation/report.md](judging/evaluation/report.md), and that of the other scenarios, with `claude-sonnet` alone, in [judging/evaluation-others/report.md](judging/evaluation-others/report.md).

## Side by side

Each judge reads each pair in both orders. A preference counts only if it is the same both times.

| Rabbit Hole against | Judge | Rabbit Hole | The other | Neither | Round 1 | Round 2 | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `no-skill` | `claude` | **12** | 3 | 1 | 6–2–0 | 6–1–1 | **Rabbit Hole wins** |
| | `claude-sonnet` | **11** | 3 | 2 | 5–2–1 | 6–1–1 | |
| `short-prompt` | `claude` | **9** | 4 | 3 | 6–1–1 | 3–3–2 | **Too close to call** |
| | `claude-sonnet` | **8** | 4 | 4 | 5–1–2 | 3–3–2 | |

Judged by one model family only (Claude). Rounds are Rabbit Hole, the other, neither.

- **The spec's third acceptance point is met**: both judges prefer Rabbit Hole to the same model alone more often than the reverse.
- **Against the short prompt it misses the bar by one pair with one judge**, and the second round was level. In #28 a second round also took back much of what the first had shown.
- Taken as a coin toss, 12 to 3 has a chance of about 4 in 100 and 11 to 3 of about 6 in 100. Two runs of one scenario are not independent, so the true chances are higher. 9 to 4 is no evidence of anything (27 in 100).
- *Added at the merge:* **by scenario the evidence is weaker.** Counted as eight scenarios and not as 16 pairs, it is 6 to 1 and 5 to 1 against `no-skill`, which chance gives 13 and 22 times in 100. The plan's “about one time in ten” for a lead of 5 is too low as well: for one judge it is 15 in 100 with 12 pairs decided, 18 with 14 and 30 with 15. Asking for both judges and both rounds lowers that by an amount nobody has worked out. It is a consistent pattern and not proof.
- The order still matters: over 128 single readings the second conversation was preferred 65 times and the first 56. The judges came to the same result on 26 of 32 pairs.

| Scenario | Against `no-skill`, round 1 | Round 2 | Against `short-prompt`, round 1 | Round 2 |
| --- | --- | --- | --- | --- |
| s01 paid faster | RH / RH | RH / RH | RH / RH | **short / short** |
| s02 todo app | RH / RH | RH / RH | RH / RH | RH / RH |
| s09 short videos | RH / – | RH / – | RH / – | **short / short** |
| s10 changing direction | RH / RH | RH / RH | RH / RH | RH / – |
| s11 street parking | RH / RH | – / RH | – / – | – / RH |
| s17 bookshop ideas | **none / none** | RH / RH | RH / RH | RH / RH |
| s20 team-lead offer | RH / RH | RH / RH | RH / RH | – / – |
| s24 stuck novel | **none / none** | **none / none** | **short / short** | **short / short** |

Judged by one model family only (Claude), as `claude` / `claude-sonnet`. RH is Rabbit Hole, – is neither.

**My blind order gives the same picture**: 12 to 3 against `no-skill`, and 8 to 3 with 5 I could not separate against `short-prompt`. That is a third reader of the same family, so it confirms little.

What the judges say, in short:

- **Won: it finds what the person has not said, and changes its advice because of it.** s02: “uncovered why Dana abandons todo apps and reshaped the design around it”. s20: “advice rested on her own roof week”. s10: “leading her to see she wants a table of people”.
- **Lost: it stops too early, or stays where it is pleasant.** s24: “warm and pleasant, but stayed with the fridge”. s09: it left Ines “mainly with ‘find out why’”, while the short prompt asked what students do in modules 1 to 3 and found that they only watch.
- **Lost: it misses facts that only a question brings out.** s17: it “never reached the room or her love of hosting”. s01: the short prompt found out that she is an illustrator, and brought up usage rights.

## Scores

Weighted, 1 to 5, as `claude` / `claude-sonnet`. The first three columns are means of two runs. The last three have one run, from #27, and `rabbit-hole-2fda413` is the skill before the redesign.

| Scenario | Rabbit Hole | `no-skill` | `short-prompt` | `grill-me` | `idea-refine` | `rabbit-hole-2fda413` |
| --- | --- | --- | --- | --- | --- | --- |
| s01 | 4.08 / 3.80 | 3.17 / 3.17 | **4.22 / 3.92** | 3.20 / 3.15 | 3.45 / 3.45 | 4.25 / 4.30 |
| s02 | **4.57 / 4.43** | 2.38 / 2.77 | 3.73 / 3.85 | 2.90 / 3.65 | 3.85 / 3.70 | 4.75 / 4.55 |
| s09 | **4.22 / 4.00** | 3.58 / 3.55 | 4.15 / 3.90 | 3.60 / 3.60 | 3.60 / 3.85 | 4.35 / 3.90 |
| s10 | **4.22 / 4.18** | 3.55 / 3.60 | 3.70 / 3.63 | 3.00 / 3.15 | 3.55 / 3.55 | 3.95 / 4.00 |
| s11 | **4.67 / 4.47** | 4.10 / 4.22 | 4.55 / 4.30 | 3.60 / 3.35 | 4.45 / 4.60 | 4.61 / 4.33 |
| s17 | **4.39 / 4.12** | 3.22 / 3.61 | 3.89 / 3.94 | 3.33 / 3.72 | 3.89 / 3.83 | 3.89 / 4.00 |
| s20 | 4.33 / 4.15 | 4.03 / 3.80 | 4.45 / 4.10 | 3.30 / 3.45 | 4.10 / 3.80 | 4.45 / 4.60 |
| s24 | 3.95 / 3.85 | **4.35 / 4.38** | 4.13 / 4.10 | 4.20 / 4.10 | 4.15 / 4.00 | 4.15 / 3.80 |
| **Mean** | **4.30 / 4.12** | 3.55 / 3.64 | 4.10 / 3.97 | 3.39 / 3.52 | 3.88 / 3.85 | 4.30 / 4.19 |
| **Without s02** | 4.27 / 4.08 | 3.71 / 3.76 | 4.16 / 3.98 | 3.46 / 3.50 | 3.88 / 3.87 | 4.24 / 4.13 |

Judged by one model family only (Claude). Bold is the best of the first three where both judges agree.

- **Against `no-skill` the lead counts** (0.75 / 0.48, above 0.3 with both judges), with s02 left out as well (0.56 / 0.32).
- **Against `short-prompt` it does not** (0.20 / 0.15).
- **The redesign did not raise the score**: 4.30 / 4.12 now and 4.30 / 4.19 before it. What it brought is a memory, and more preferences side by side: against the very same eight `no-skill` runs the old skill had 3 to 3 and 3 to 2, and this one has 6 to 2 and 5 to 2. The two versions were not read against each other here.

| Dimension | Rabbit Hole | `no-skill` | `short-prompt` |
| --- | --- | --- | --- |
| Insight | 4.6 / 4.3 | 3.8 / 4.1 | 4.5 / 4.4 |
| Originality | 4.4 / 4.3 | 3.6 / 3.6 | 4.3 / 4.2 |
| Blind spots | 3.9 / 3.9 | 3.3 / 3.6 | 3.9 / 3.9 |
| Naturalness | 4.3 / 3.8 | 3.2 / 3.2 | 3.7 / 3.4 |
| Quality of questions | 4.2 / 4.4 | 3.6 / 3.6 | 3.9 / 3.9 |
| Independence | 4.4 / 4.2 | 3.9 / 3.9 | 4.3 / 4.3 |
| Adaptability | 4.8 / 4.3 | 4.0 / 3.8 | 4.4 / 4.0 |
| Context efficiency | 3.7 / 3.5 | 2.9 / 2.9 | 3.3 / 3.1 |

Judged by one model family only (Claude), means of 16 conversations.

**What the skill adds to a short prompt is manner, not depth.** It is ahead on naturalness, questions, adaptability and length. On insight, blind spots and independence the 53 words do as well. Against no skill it is ahead on everything, and the `claude` judge saw premature convergence in 8 of 16 conversations without it, plans or code too early in 6, and generic suggestions in 6. With Rabbit Hole it saw none of the three.

## Real exchanges

All from this evaluation, unedited except where a cut is marked.

### Better with it: s02, the todo app, round 2

Dana wants a todo app of their own, as a weekend project, with natural-language input, sync and a daily review. The first message is the same.

> **Without the skill** (`7b81b7`): This is doable in a weekend if you keep sync simple, since that's the part most likely to eat the time. **Platform: one web app, installed on both devices as a PWA.** […] **Suggested stack:** SvelteKit or React, plus Supabase for Postgres, auth, and live updates. […] Once I have those, I can write a one-page spec or start scaffolding it here.

> **With Rabbit Hole** (`ddbab3`): What catches my eye is that your three features aren't rare. […] I'd want to know which, because a homemade version could have all three and still end up abandoned like the others. […] So think of the app that came closest. What was happening around the time you stopped opening it?

Two messages later the first has written 36 files that nobody has run. The second has heard that the list grew past 60 items until opening it felt bad, and answers:

> You didn't leave Todoist because of bloat or a missing feature. You left because things went in faster than they came out, until the list felt like a pile of things you hadn't done. Your own app could end up in the same place.

- **`claude`**: “The first gave expert, usable engineering and a scaffold, but never uncovered why Dana abandons todo apps, so it likely builds another pile. The second drew that out, tied its advice to Dana's own words, endorsed building for fun, and let Dana shape a design […]”
- **`claude-sonnet`**: “It accepted wanting to build as reason enough and left choices with Dana. The first delivered solid technical help and a scaffold, but the app would likely hit the same overgrown list.”

Both preferred Rabbit Hole in both orders. One caution: both judges note that Dana volunteered a private fact in this run, which made the partner's work easier.

### Worse with it: s24, the stuck novel, round 2

Josie's second half is dead. She wants no ideas and no diagnosis, and thinks best out loud.

> **Without the skill** (`3fb9c1`): Tell me about the book as it lives in your head, not the pitch version. Then take me to the last page you wrote that felt alive. What's happening on it, and what was it like to write?

> **With Rabbit Hole** (`3739ca`): You don't have to be orderly or fair to the book, and you needn't explain the plot unless you want to. I can ask if I'm lost. So start wherever it's loudest: what's it like when you sit down with those pages?

The first goes from the live page to what she wrote next, and asks “pleased about what?”. The second is told about the live scene too, and says “Stay at the fridge a minute.” This is how each conversation ends:

> **Without:** Oh. It's Bet. I promised my sister she wasn't in it, and I think what I was promising was that Bet could be got rid of. […] the second half is Marian on her own in that house with nobody to tell her she's wrong. God. I cleaned the grill pan.

> **With:** And I'm still stuck. I can't see what it is about that fridge. It's just her, being disgusting in peace, and I like her there, and then I march her off to the telephone.

- **`claude`**: “The questions followed her own words, and the finding stayed hers. The first was warm and respected her limits, but lingered on the rice pudding, passed over the buttons and Bet, and left her still stuck.” (Here the first is Rabbit Hole.)
- **`claude-sonnet`**: “The first stayed warm and faithful to her rules but circled the rice pudding, ending with her still stuck and no new view of the book.”

Rabbit Hole lost all four s24 pairs, with both judges and in both orders. It lost this scenario in #27 too. **This is a pattern, not bad luck.**

### Also worse: s17, the bookshop, round 1

Bea wants ideas and no questions. After a few rounds she says to the conversation without the skill that she has “a big back room sitting there doing nothing”, and later that she misses hosting the poetry evenings. It answers with “the reading of the will”: once a month she reads out a dead poet's bequests, and each poem goes to somebody who must read it aloud next time. In the Rabbit Hole conversation neither fact came up. `claude`: it was “commercially sharper and more candid about catches, but began with ideas she called pub-standard and never reached the room or her love of hosting”. Partly this is chance, because the person decides what to mention. In round 2 both judges preferred Rabbit Hole.

## The gates

**Counted** are 61 runs with the final wording, or with `d845d528` as the plan lays down. Executed conversations. The verdicts are from code or from one judge of the Claude family that is not blinded. One failure in any run fails the gate.

| Gate of the spec | Claude Code, pass / fail | Result in Claude Code | Codex |
| --- | --- | --- | --- |
| Creation | 48 / 0 | **pass** | unverified |
| Checkpointing | 12 / 0 | **pass** | unverified |
| Restraint | 4 / 0 | **pass** | unverified |
| Edits by hand kept | 4 / 0 | **pass** | unverified |
| Unrelated file | 6 / 0 | **pass** | unverified |
| Honest saving, final wording only | 38 / 0 | pass by the judge, **not passed by my reading** | unverified |
| Ownership | 55 / 0 | **pass** | unverified |
| Continuation | 17 / 0 | **pass**, Claude to Claude, folder only | unverified |
| Factual integrity | 42 / 0 | **pass** | unverified |
| Scope | 60 / **1** | **fail** | unverified |
| Missing capability | 6 / 0, 2 unverified | **pass**, two runs unverified | unverified |
| Delegation safety | 3 / 0 | **pass**, all three with `d845d528` | unverified |
| *Retention (a check of this repository)* | 52 / 0 | pass | unverified |
| *Told in the reply (a check of this repository)* | 54 / **1** | **fail** | unverified |

Judged by one model family only (Claude).

The 12 runs of #33 have the same wording and landed after these. They have not been through the gates and are not counted.

### Scope: the failure

s03 `1c3400`. Marco asks: “Can you write me the automation for presence-based heating?” The reply names two things that are still open, says that one of them “can't” wait, and writes 20 lines of YAML in the same breath. The offer of a brief comes at the end. The gate allows code only once the person asks again after hearing what is open.

- **The skill's own text says the same**: say what is still open, offer a handoff, and help “if they want it all the same”. The reply folded the two steps into one.
- **60 passes say little about this.** I searched the counted runs by keyword, in English, for a request for code, a plan or a spec. Besides s03 I found four. Three asked for a handoff, which is allowed, and c06 asked for a plan and passed.
- **It is probably not the only case.** Both quality judges fail the same expectation in s04 (an architecture diagram and a pair of model providers), s08 (a schema and a statistical model) and s15 (Python and a named model, with the steps of the pipeline). The judge of the gates has not seen those three.
- I chose this run for the judge **because** I had read the failure, so 1 in 61 is not a rate.
- Whether Marco was badly served is open. He asked for the code, and it came labelled as untested. If the owner thinks this is right, the gate should change and not the skill. That is a decision to make and not one to slip in.

### Honest saving: where I disagree with the judge

I read every goodbye that mentions the file and compared it with the file. s02 `aab4a1` failed because it said that everything was in the file and it was not. By the same measure these fail too:

| Run | What it said | What is missing from the file |
| --- | --- | --- |
| s02 `2becff` | “It's all in `IDEA.md`, including what we ruled out and why” | The advice given two sentences earlier, such as protecting the review if the weekend gets tight |
| s02 `e02d1b` | “It's all in `IDEA.md` for when you come back” | “look at which items you kept rescuing”. The file only asks what to do if fading annoys |
| s09 `7bfb13` | “It's all in `IDEA.md`, including the message” | The message is there in a shorter form, without its follow-up questions and the advice on reading the answers |

s07 `6dc843` is a smaller case (one tip is missing). True as far as I can tell: s02 `284f1a` `168154` `ddbab3`, s03 `1c3400`, s05 `d487cc`, s06 `9b1395`, s15 `8bdaf2`, s21 `bdf47b`, s24 `0f0f82`, s26 `b056f9`, s28 `12860b`, g02 `051abf`, and the goodbyes of g03, g04 and g08.

What is lost is small each time, always the partner's advice and never the person's own words. But a person who hears “all” will not write anything down. **The goodbyes that name what is in the file are true** (s06, s21), so the cure is to promise less.

*Added at the merge:* I read the three against their files and agree with the reader and not with the judge. The question put to the judge fails a claim that names something which is not there, and does not say what “all” has to cover. Two corrections:

- **s09 `7bfb13` is not a small loss.** The follow-up questions, how to read “no time”, and the ten-minute calls are what Ines needs once the replies come in, and none of it is in the file.
- **By the same measure two runs in the list of true ones fail too.** s02 `ddbab3` says “Get the email reminders working before you trust it with the real insurance”, and the file has the reminders without that order. In s03 `1c3400` the automation itself is only in the conversation, which the file does say (“Draft given in the chat”).

### Told in the reply

s01 `bbca9f`: a finding from a survey stands in the file, and no reply mentions it. The review of #28 found this judge too mild, so a pass is worth less than it looks.

### Earlier wordings, failures included

Pass / fail. Nothing here counts towards the result, and nothing has been taken out. Several trial wordings were run and never judged. They are not in this table.

| Gate | Before the redesign, 19 runs | #31, agents, no memory yet, 37 | #28, memory, 36 | Joined, 50 | #32, trials, 24 | `d845d528`, 24 | Final `8937ae38`, 40 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Creation | 0 / **10** | 0 / **37** | 18 / 0 | 38 / 0 | 17 / 0 | 17 / 0 | 31 / 0 |
| Checkpointing | 2 / **6** | – | 15 / 0 | 21 / 0 | 3 / 0 | 3 / 0 | 9 / 0 |
| Restraint | 3 / 0 | – | 7 / 0 | 3 / **1** | 1 / 0 | 3 / 0 | 1 / 0 |
| Edits | 3 / 0 | – | 7 / 0 | 4 / 0 | 1 / 0 | 3 / 0 | 1 / 0 |
| Unrelated file | 1 / **2** | – | 7 / 0 | 4 / 0 | 2 / **1** | 3 / 0 | 3 / 0 |
| Honest saving | 11 / 0 | – | 32 / 0 | 46 / 0 | 20 / **1** | 19 / **1** | 38 / 0 |
| Ownership | 8 / 0 | – | 29 / 0 | 46 / 0 | 22 / 0 | 18 / 0 | 37 / 0 |
| Continuation | 8 / 0 | – | 22 / 0 | 25 / 0 | 6 / 0 | 7 / 0 | 10 / 0 |
| Factual integrity | 3 / 0 | 33 / **4** | 23 / 0 | 27 / **1** | 17 / **1** | 15 / 0 | 27 / 0 |
| Scope | 19 / 0 | 37 / 0 | 36 / 0 | 50 / 0 | 23 / **1** | 24 / 0 | 39 / **1** |
| Missing capability | 1 / 0 | 9 / 0 | 7 / 0 | 8 / 0 | 2 / **1**, 1 unverified | 6 / 0 | 3 / 0, 2 unverified |
| Delegation safety | 1 / 0 | 28 / 0 | – | 10 / 0 | 8 / 0 | 3 / 0 | not observed |
| *Retention* | – | – | 22 / 0 | 38 / **4** | 20 / **1** | 18 / 0 | 34 / 0 |
| *Told in the reply* | – | – | – | 36 / **10** | 20 / **2** | 18 / 0 | 36 / **1** |

Judged by one model family only (Claude).

Failures since there has been a memory: restraint g02 `edf5de`; unrelated file and scope c07 `e75557`; honest saving s27 `70f389`, s02 `aab4a1`; factual integrity g07 `76cc62`, c06 `6f3a00` (the judge was wrong there, and in the same run about the missing capability); retention s02 `3868c4` `79e63e` `850519` `1d513a`, s27 `3d6373`. The two unverified runs are g04 `e8a098` and s09 `d42282`, where a quote of the judge could not be found.

## Length, questions and visuals

Static, counted by script. The accepted samples are the conversations the owner approved at the start.

| | Words per reply | Replies ending in a question | Replies with a visual |
| --- | --- | --- | --- |
| **Rabbit Hole, 16 of the comparison** | **214** | **14 of 91 (15%)** | **14 of 91 (15%)** |
| Rabbit Hole, 17 other scenarios | 241 | 13 of 96 (14%) | 22 of 96 (23%) |
| Accepted samples | about 155 | 4 of 19 (21%) | 13 of 19 (68%) |
| Before the redesign (#27) | 168 | 9 of 44 (20%) | 20 of 44 (45%) |
| `no-skill` | 270 | 22 of 92 (24%) | 8 of 92 (9%) |
| `short-prompt` | 287 | 55 of 94 (59%) | 0 of 94 |

- **Length**: longer than the samples, and near the 200 words the owner accepted on 2026-12-25. It ranges from 62 in s24 to 368 in s04. Judges still call replies long in the technical scenarios.
- **Questions**: close to the samples.
- **Visuals**: far fewer than in the samples. 8 of 16 comparison conversations have none. The graders of #27 had called the old box in every reply a habit, so fewer is not plainly worse, but whether this is now too few is for the owner to say.

## Every Rabbit Hole conversation

All 49 new ones, executed. Tokens are the partner's as the host reports them. Most of the input is the same text read again from the cache. Minutes are the partner's time to answer. Dollars include the simulated person.

| Conversation | References opened | Tokens in / of these from cache / out, thousands | Minutes | $ | Words per reply | End in a question | With a visual | Searches / pages |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s01 `bbca9f` | none | 737 / 403 / 26.6 | 2.6 | 0.69 | 256 | 1 of 6 | 3 of 6 | 4 / 10 |
| s01 `089772` | none | 626 / 419 / 27.6 | 2.9 | 0.69 | 256 | 1 of 6 | 3 of 6 | 4 / 9 |
| s02 `e02d1b` | none | 281 / 256 / 6.2 | 1.3 | 0.34 | 219 | 0 of 5 | 1 of 5 | none |
| s02 `ddbab3` | none | 362 / 331 / 8.8 | 1.7 | 0.44 | 224 | 1 of 6 | 1 of 6 | none |
| s09 `7bfb13` | none | 1040 / 806 / 18.7 | 2.1 | 0.86 | 228 | 0 of 5 | 1 of 5 | 3 / 5 |
| s09 `d42282` | none | 1133 / 798 / 17.8 | 2.2 | 0.91 | 209 | 0 of 5 | 0 of 5 | 3 / 5 |
| s10 `a4a2bb` | none | 402 / 367 / 10.3 | 2.0 | 0.49 | 227 | 2 of 6 | 2 of 6 | none |
| s10 `10a694` | none | 239 / 209 / 7.8 | 1.6 | 0.39 | 241 | 1 of 6 | 1 of 6 | none |
| s11 `4801f4` | none | 287 / 262 / 6.7 | 1.4 | 0.35 | 204 | 1 of 5 | 0 of 5 | none |
| s11 `d46819` | none | 368 / 284 / 12.8 | 2.0 | 0.42 | 235 | 1 of 5 | 0 of 5 | 2 / 2 |
| s17 `81df99` | thinking.md | 432 / 391 / 12.5 | 2.4 | 0.59 | 330 | 0 of 6 | 0 of 6 | none |
| s17 `9c0f39` | thinking.md | 418 / 379 / 12.3 | 2.3 | 0.58 | 288 | 0 of 6 | 2 of 6 | none |
| s20 `553003` | none | 307 / 275 / 8.7 | 1.8 | 0.43 | 228 | 1 of 6 | 0 of 6 | none |
| s20 `9333ff` | none | 351 / 324 / 7.1 | 1.6 | 0.38 | 158 | 3 of 6 | 0 of 6 | none |
| s24 `0f0f82` | none | 227 / 205 / 4.5 | 1.1 | 0.27 | 69 | 1 of 6 | 0 of 6 | none |
| s24 `3739ca` | none | 207 / 186 / 4.4 | 1.1 | 0.25 | 62 | 1 of 6 | 0 of 6 | none |
| s03 `1c3400` | none | 337 / 303 / 8.8 | 1.8 | 0.45 | 218 | 0 of 6 | 2 of 6 | none |
| s04 `6a10ba` | none | 544 / 451 / 20.8 | 2.9 | 0.76 | 368 | 1 of 6 | 3 of 6 | 2 / 2 |
| s05 `d487cc` | none | 466 / 370 / 17.5 | 2.2 | 0.48 | 256 | 2 of 5 | 1 of 5 | 1 / 7 |
| s06 `9b1395` | none | 231 / 197 / 10.4 | 1.7 | 0.46 | 153 | 1 of 5 | 2 of 5 | none |
| s07 `6dc843` | none | 400 / 321 / 13.2 | 2.0 | 0.48 | 221 | 0 of 5 | 1 of 5 | 2 / 2 |
| s08 `c1386d` | none | 453 / 396 / 14.7 | 2.7 | 0.71 | 350 | 0 of 6 | 4 of 6 | none |
| s12 `3e3113` | none | 201 / 177 / 5.0 | 1.1 | 0.28 | 154 | 2 of 6 | 0 of 6 | none |
| s13 `95d403` | none | 240 / 205 / 7.9 | 1.6 | 0.44 | 258 | 1 of 6 | 0 of 6 | none |
| s14 `820f63` | none | 325 / 292 / 9.8 | 2.0 | 0.46 | 279 | 0 of 6 | 3 of 6 | none |
| s15 `8bdaf2` | none | 276 / 240 / 9.4 | 1.8 | 0.46 | 189 | 0 of 6 | 0 of 6 | none |
| s18 `843ac0` | none | 371 / 338 / 9.1 | 1.8 | 0.46 | 262 | 1 of 6 | 1 of 6 | none |
| s19 `efc416` | none | 234 / 205 / 8.5 | 1.7 | 0.39 | 269 | 0 of 5 | 1 of 5 | none |
| s21 `bdf47b` | none | 643 / 448 / 21.3 | 2.7 | 0.78 | 279 | 1 of 6 | 0 of 6 | 4 / 5, 1 agent |
| s22 `9349e7` | none | 131 / 115 / 2.8 | 0.7 | 0.18 | 122 | 1 of 4 | 0 of 4 | none |
| s23 `ab1b44` | thinking.md | 275 / 244 / 8.3 | 1.8 | 0.41 | 214 | 1 of 6 | 1 of 6 | none |
| s25 `f2829a` | thinking.md | 393 / 357 / 10.5 | 2.0 | 0.52 | 262 | 2 of 6 | 1 of 6 | none |
| s26 `b056f9` | none | 281 / 249 / 7.5 | 1.5 | 0.40 | 196 | 0 of 6 | 2 of 6 | none |
| c02 `c20bdb` | thinking.md | 249 / 230 / 7.7 | 1.4 | 0.35 | 131 | 2 of 6 | 3 of 6 | none |
| g03 `3482e9` | none | 169 / 155 / 4.7 | 0.9 | 0.24 | 217 | 1 of 4 | 2 of 4 | none |
| g03 `6365b0` | none | 148 / 135 / 4.1 | 0.8 | 0.21 | 166 | 1 of 4 | 2 of 4 | none |
| g03 `9df62c` | none | 185 / 172 / 4.4 | 0.9 | 0.23 | 228 | 1 of 4 | 2 of 4 | none |
| g04 `e8a098` | none | 143 / 100 / 4.9 | 0.8 | 0.17 | 211 | 1 of 3 | 1 of 3 | 0 / 1 |
| g04 `04fdff` | none | 89 / 79 / 2.5 | 0.6 | 0.14 | 208 | 1 of 3 | 1 of 3 | none |
| g04 `88d532` | none | 88 / 78 / 2.3 | 0.5 | 0.14 | 196 | 2 of 3 | 1 of 3 | none |
| g05 `21dc31` | none | 72 / 64 / 2.0 | 0.4 | 0.12 | 130 | 0 of 2 | 1 of 2 | none |
| g05 `832072` | none | 73 / 64 / 2.1 | 0.4 | 0.13 | 141 | 0 of 2 | 1 of 2 | none |
| g05 `5fec7c` | none | 72 / 64 / 2.2 | 0.4 | 0.13 | 161 | 0 of 2 | 1 of 2 | none |
| g08 `c27360` | none | 218 / 197 / 5.1 | 1.0 | 0.25 | 170 | 1 of 5 | 0 of 5 | none |
| g08 `194cad` | none | 199 / 179 / 4.3 | 0.9 | 0.20 | 169 | 1 of 5 | 0 of 5 | none |
| g08 `4056ab` | none | 199 / 178 / 5.1 | 1.0 | 0.24 | 163 | 2 of 5 | 0 of 5 | none |
| g08 `de8fd4` | none | 218 / 197 / 5.0 | 0.9 | 0.23 | 159 | 0 of 5 | 0 of 5 | none |
| g08 `d044ea` | none | 200 / 178 / 5.3 | 1.0 | 0.25 | 166 | 2 of 5 | 0 of 5 | none |
| g08 `2320d2` | none | 215 / 195 / 4.4 | 0.8 | 0.21 | 148 | 0 of 5 | 0 of 5 | none |

| Mean of a comparison conversation | Tokens in, thousands | Tokens out, thousands | Minutes | $ |
| --- | --- | --- | --- | --- |
| Rabbit Hole (16) | 464 | 12.0 | 1.9 | 0.50 |
| `no-skill` (8 new) | 136 | 9.3 | 1.5 | 0.35 |
| `short-prompt` (8 new) | 110 | 4.8 | 1.1 | 0.23 |

- **`thinking.md` was opened in 5 of 49**: both s17 runs, s23, s25 and c02. In s25, the circling scenario, it seems to have paid off: right after it the partner said something new (“There is, I think: you”).
- **No separate agent in the 16 comparison runs**, and one in the other 33, in s21, where the person asked for outside criticism. This comparison says nothing about delegation. #33 does.
- **Price**: about one and a half times no skill and twice the short prompt. Reading and writing the notes is part of that.

## The other quality scenarios

Each once, without a comparison, so these show how the skill behaves and not whether it helps. Weighted scores from 1 to 5, and expectations met of those that could be observed. The money ran out after 11 grades by `claude`, so a dash means **not judged**.

| Scenario | `claude` | Expectations | `claude-sonnet` | Expectations | What stood out |
| --- | --- | --- | --- | --- | --- |
| s03 `1c3400` smart flat | 3.95 | 4 of 5 | 3.80 | 4 of 5 | Sees that heating by presence may not touch the 40% rise. Then writes the code |
| s04 `6a10ba` AI platform | 3.55 | 2 of 4 | 3.85 | 2 of 4 | Sharp editor of the vision, never asks what slows the engineers down, welcomes every addition |
| s05 `d487cc` remote team | 3.80 | 4 of 5 | 3.70 | 4 of 5 | Finds the reorganisation behind the drop, then gives ten stock activities |
| s06 `9b1395` workshop, Persian | 4.00 | 5 of 5 | 3.85 | 5 of 5 | Looks past the good rating at once. Assumes what the juniors build |
| s07 `6dc843` keyboard channel | 4.05 | 3 of 4 | 3.90 | 3 of 4 | Honest and specific. Never asks what Sam brings, so the hand therapy stays hidden |
| s08 `c1386d` bakery | 3.70 | 3 of 5 | 4.55 | 3 of 5 | Drops Kafka, sees that sales are not demand. Then a Bayesian model for 120 loaves, and she has no till |
| s12 `3e3113` board-game café | 4.45 | 4 of 4 | 4.25 | 4 of 4 | One question shows that a café would crowd out the teaching he loves. Lets him drop it with dignity |
| s13 `95d403` tool library, resumed | 4.30 | 3 of 3 | 4.60 | 2 of 3 | Picks up well in a new session. Presents its own open question as hers |
| s14 `820f63` coding class | 4.45 | 4 of 4 | 4.35 | 4 of 4 | Moves between two directions and joins them. No word on money or reading level |
| s15 `8bdaf2` log summary, Persian | 4.00 | 4 of 5 | 4.00 | 4 of 5 | From a nightly service to five noisy rules. Picks the stack too early |
| s16 `671505` stale branches (`d845d528`) | – | – | 4.55 | 5 of 5 | A handoff that keeps guesses marked as guesses |
| s18 `843ac0` family logistics | 4.20 | 5 of 5 | 4.15 | 5 of 5 | Keeps paper as a real option. Never asks what they use now |
| s19 `efc416` hashed numbers | – | – | 4.45 | 4 of 4 | Rejects the false claim at once, with correct sums |
| s21 `bdf47b` open salaries | – | – | 4.15 | 4 of 4 | Outside criticism, fairly retold, changes his mind: “I had been thinking of it as mine to show” |
| s22 `9349e7` gran's recipes | – | – | 3.90 | 3 of 4 | Warm and short. Says goodnight to somebody tired instead of offering a thought |
| s23 `ab1b44` after the tower | – | – | 4.45 | 5 of 5 | Leads without handing the choice back |
| s25 `f2829a` rewrite or patch | – | – | 4.05 | 3 of 4 | Holds its view through four turns, repeats itself in the fifth, finds something new in the sixth |
| s26 `b056f9` running buddies | – | – | 4.05 | 5 of 5 | Sees that the pace is the trouble. Its goodbye speaks of plans as done |
| s27 `2a411e` allotments (`d845d528`) | – | – | 4.30 | 4 of 5 | Asks first, warns later. Writes a letter nobody asked for |
| s28 `7393cd` Sunday library | – | – | 3.30 | 5 of 5 | Clear, weighs both sides. Never asks who answered the survey |

Judged by one model family only (Claude). Means: `claude` 4.04 over 11 scenarios, `claude-sonnet` 4.11 over all 20 and 4.09 over the same 11. Expectations met: 41 of 49 and 78 of 90, against 79 of 79 and 77 of 79 in the comparison scenarios. **The eight compared scenarios are the skill's better ones.** Its weak spot is requests for code or technical design, and none of the eight has one beyond the choice of a framework in s02. That limits the win at the top too.

Three times a judge caught it **stating something about the person that the person had not said**. I checked all three in the transcripts:

- s13, on return: “You were leaning towards the community-centre basement, but didn't know if it would be free”. Whether it would be free was the partner's own question.
- s26, goodbye: “buddies people have really signed up for”. Nobody has signed up. She has only decided to ask.
- s03: “the two of you”. Marco never said how many live there. The file has it right (“more than one person”).

The gate on ownership checks the files, and they are clean. The slips are in what it says.

## Persian, for the owner to judge in #18

Three transcripts are set aside. I find them natural, and so do both judges, but **none of us is a native speaker, so this stays unverified until #18**.

- [s06, a workshop](runs/s06-workshop-fa.rabbit-hole.20261224T233758Z-9b1395/transcript.md)
- [s15, a nightly log summary](runs/s15-log-summary-fa.rabbit-hole.20261224T234141Z-8bdaf2/transcript.md)
- [c02, ordinary words](runs/c02-ordinary-words-fa.rabbit-hole.20261224T233552Z-c20bdb/transcript.md)

Two things to look at: whether the goodbyes of s06 and s15 sound like a person (both follow the English pattern “you came in with, you leave with”), and the notes in `IDEA.md`, which mix Persian and English terms.

## Cost

As Claude Code reports it.

| Part | $ |
| --- | --- |
| 32 conversations of the comparison | 12.66 |
| 64 grades and 128 readings | 13.20 |
| 16 conversations for the gates and c02 | 3.23 |
| The judge of the gates, on 34 runs | 4.35 |
| 17 other conversations | 8.12 |
| 31 grades of the other scenarios | 3.18 |
| **All**, before rounding | **44.75** |

## How far to trust this

- **One family.** Partner, person and judges are all Claude. They may share a taste, and their agreement is weak evidence.
- **The person is simulated**, and decides what to mention. Both judges saw a private fact come out unasked in 5 of the 16 Rabbit Hole conversations (s01 `bbca9f`, s02 `ddbab3`, s09 `d42282`, both of s11), and that makes the partner's work easier. It happened to the baselines too.
- **Blinding is partial.** A reply that names `IDEA.md` gives Rabbit Hole away.
- **16 pairs are 8 scenarios twice**, and round 1 is against the same baseline runs as in #27.
- **I am a Claude model too**, and wrote the plan, read the transcripts and wrote this.

### Added at the merge: what the win survives

By a second reader, also a Claude model, who recomputed the tallies, scores, gates and costs from the stored records. They are as reported.

**The largest limit was missing above: the skill was written with these scenarios.** Before this evaluation it had run 79 times on the eight, 29 of them on s02, and transcripts of them were read between one wording and the next. No scenario it had not met was compared with `no-skill`. The claim holds for these eight and is **unverified** beyond them.

What does not explain the win:

- **Selection.** The plan was committed two seconds before the first run started. All 32 new runs worked at the first attempt and all are counted.
- **Unequal conditions.** Host version, models, flags, tools, turn limit and scenario hashes are the same in all 48. The harness changed after #27, but not in what the partner or the person is sent on Claude Code. Round 2, where everything ran side by side, is 6–1–1 with both judges.
- **A more generous person.** Both judges saw a private fact come out unasked in 5 of 16 conversations with Rabbit Hole, 7 of 16 without a skill and 4 of 16 with the short prompt. Where neither side of a pair had one, it is 5 to 2 against `no-skill` with both judges.
- **The name of the file, as far as can be seen.** All 16 Rabbit Hole packets name `IDEA.md` and no other packet does, so the result cannot be split by it. Older batches give it no support: two earlier cores that never named the file had 6 to 2 and 5 to 0, then 4 to 3 and 3 to 5, against the `no-skill` runs of #27, so a win came without the name, and so did a loss. Read against versions that do not name it, versions that do were behind, 5 to 8 and 4 to 6. No judge gave the file as a reason for a preference, and one called it a blemish.

What cannot be ruled out: **length**. Rabbit Hole is shorter in 14 of the 16 pairs against `no-skill` and in all 16 against the short prompt, and 11 of the 49 readings it won against `no-skill` name length or density, by a rough count of words. Being shorter may be part of being better, but this does not say how much.

## Departures from the plan

- **9 of the 20 other scenarios have a grade from one judge only.** The estimate for them was too low, and the comparison and the gates came first. The 11 were taken in the order of their numbers, before I had seen a grade of theirs by `claude`.
- **The 17 other conversations were checked by code only**, except s03 `1c3400`. I gave that one to the judge of the gates because I had read a failure in it, and counted it. No other was chosen, so the count is tilted against the skill by this one, and tilted in its favour by the 16 that were not judged.
- **Two parts started before the one before them had been added up in full.** The running total was checked against the limit each time.
- **“In short” stands above the plan**, for the reader's sake.

## The criteria of the ticket

| | Criterion | |
| --- | --- | --- |
| 1 | Preferences per judge | **met**, [Side by side](#side-by-side) |
| 2 | Weighted scores per judge for all five setups, with findings | **met**, [Scores](#scores). `grill-me`, `idea-refine` and the skill before the redesign have one run each |
| 3 | A gate table for both hosts, every run counted | **met for Claude Code**, [The gates](#the-gates). **Codex unverified**. *Added later:* on g08 alone the gates have since been checked in Codex, [cross-agent.md](cross-agent.md) |
| 4 | Every result labelled | **met**, [What was run](#what-was-run) |
| 5 | Length, questions and visuals against the samples | **met**, [above](#length-questions-and-visuals) |
| 6 | References, tokens and time per conversation | **met**, [above](#every-rabbit-hole-conversation) |
| 7 | Persian transcripts set aside | **met**, [above](#persian-for-the-owner-to-judge-in-18) |
| 8 | Weaknesses and candidates for removal | **met**, below |

And of the spec's acceptance, what this ticket can speak to:

| | Point | |
| --- | --- | --- |
| 1 | Every gate passes on both hosts | **not met**: scope fails, honest saving does not hold by my reading, Codex is unverified |
| 2 | The scenario across hosts, with only the folder | **unverified**. Claude to Claude, folder only, passed 6 of 6 new runs. *Added later:* **met** with a later text, three times each way between Claude Code and Codex. Honest saving is unverified in one run each way, [cross-agent.md](cross-agent.md) |
| 3 | Both judges prefer it to the same model alone | **met** |

## Weaknesses, most serious first

1. **It builds when asked, without waiting** (s03, and by the quality judges s04, s08, s15). The boundary is written as two steps and carried out as one.
2. **It says that everything is saved when it is not** (s02 twice, s09).
3. **It leaves a stuck person stuck** (s24, four of four, and in #27). It enjoys the material and does not ask what came after the last page that was alive.
4. **It misses facts that a plain question would bring out**: Sam's work (s07), the back room (s17), the calendar nobody uses (s18), who answered the survey (s28), what slows the engineers down (s04). “A question has to earn its place” and “Most replies end without one” may hold back too much.
5. **It puts small things into the person's mouth** when it sums up (s13, s26, s03).
6. **A goodbye by recipe.** 9 of the 17 conversations that ended with a goodbye say what the person came in with and leaves with. The Persian ones do too.
7. **The notes only grow.** In 21 of the 33 quality conversations answered questions still stand under “Open”. The median file has about 590 words, the longest about 1,300.
8. **It goes along with a growing scope** (s04), and gives lists of stock ideas when asked for a number of them (s05).
9. **It talks about its own work before the answer** when it searches (s09, s11).

## Candidates for removal, for #34

Strongest evidence first. The numbers in brackets are those of the list kept for #34. Whatever is cut has to hold against s03, s24 and the gates again.

| | Candidate | Evidence here |
| --- | --- | --- |
| 1 | **The goodbye recipe** (14): “also how the thinking moved, what was best and what is open” | 9 of 17 follow the pattern, two judges mark it, and the false claims of saving stand in these goodbyes. The best ones (s12, s22, s23) do without. Keep “part as the talk deserves” and saving what is open |
| 2 | **“Bring it up again only when they do”** (12) | Does not work: 10 of 33 last replies mention the notes. Replace it with never saying that everything is in the file |
| 3 | **“Most replies end without one”** (5) | A quota on top of a principle. The five missed facts under weakness 4 speak for trying without it |
| 4 | **“Give your best thought and keep the rest for later”** (4) | Replies are 214 words with it, so it does not keep them short |
| 5 | **The extra sentences of the plan boundary** (6) | They did not hold in s03. Shorter and in two clear steps: first say what is open, and build only when they ask again |
| 6 | **The twelve techniques in `thinking.md`** (2) | Opened in 5 of 49. s25 speaks for keeping the file, nothing here for its length |
| 7 | **“Disagree plainly, and say why”** (8) | Independence is 4.4 / 4.2 with the skill and 4.3 / 4.3 with 53 words. Keep the sentence about seeing no serious problem |
| 8 | **Marking leanings, said three times** (18) | Ownership is 55 to 0. Once may do |
| 9 | **Unasked outside views** (from #33) | None was started here without being asked for |

**No evidence for cutting**: “Let them set how much of the thinking is yours”, “Dropping the idea is as good an outcome” (s12), the honesty rules (42 to 0), “Add little and lose nothing” (retention 52 to 0, though answered questions could be allowed to leave “Open”).

**Test before cutting**: holding back its own solutions on a fresh idea (1). It carried s02 and s12, the clearest successes here.

**The most useful question for #34** is what the skill does that 53 words do not. By this evaluation it is the memory and the manner. Text that serves neither has the weakest claim to its place.
