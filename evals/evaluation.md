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
