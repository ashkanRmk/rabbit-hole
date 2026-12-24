# Does Rabbit Hole help? The full evaluation

Results for issue #16. Two questions: does a person get a better conversation than from the same model alone, and can they trust it with their idea?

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
