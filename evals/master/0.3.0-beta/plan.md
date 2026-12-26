# The evaluation of Master 0.3.0-beta, fixed before the change

Written on 2026-12-26 on the branch `feat/master-mentor`, before a line of `skills/master` was changed. The commit that adds this file is the proof of the order. Later changes stand at the end and are never made silently. The [first evaluation](../plan.md), its [report](../report.md) and its results stay as they are.

## Where it starts

| | |
| --- | --- |
| Revision | `0fa355b590ebae11f5276163b930e98ff0196aee`, plugin 0.2.0-beta, clean, one worktree, no stash |
| Master | Folder digest `8c2a82beb315…`, the one that the first report tested. Helper sha256 `f4f61de26aba…`, text `cec5ed8ab1c1…`, both kept in [`../history/`](../history) |
| Explore | Folder digest `1232d9c12bd7…`. It must be the same at the end |
| Free suite | 271 of 271, Node 26.13.1, Python 3.15.2, macOS, 25 s |

## What the first evaluation points at

Signals from single conversations, read again before this plan. None of them proves a cause.

| Signal | What the record shows |
| --- | --- |
| m02: slow towards the app | The first reply chose a web editor and never asked what was on the machine. The learner had .NET 10 and VS Code from the start and was not asked in eight messages. The last program throws the prices away. The short prompt had them in their own editor at once |
| m06: ten minutes, unfinished | After the time was up it opened a new exercise with two parts. The short prompt ended with what was shown, what was not and what comes next |
| h01: made-up numbers | "Suppose a customer bought 3 pens." The invented row was still in the sheet at the end. Nobody asked for one real sale |
| m03: no source | None was offered at the point where the learner needed one to convince others |
| Codex, Persian prompts | That run is recorded with `descriptions: false`: the model saw the word "master" and nothing else. So the wording of the description cannot have made the difference, and eight prompts on eight subjects cannot tell language from subject. The description stays as it is. [New pairs](activation.json) say each wish in both languages |

## What is asked

1. **Can the notebook still claim what was not shown?** Settled by tests, without a model.
2. **Does a mentor with the new text serve a learner better than the old one, a good prompt, a new short prompt and no skill?** It may come out as no.
3. **Does what is remembered about a learner change the next step?**
4. **Does it start when it should, in both languages alike?**

## What is run

### Free, and the condition for everything else

`node --test` over the harness, Master and Explore, on Python 3.15 and on macOS's own 3.9. The thirteen cases of the brief are in [`../test/claims.test.mjs`](../test/claims.test.mjs), [`goals.test.mjs`](../test/goals.test.mjs), [`reviews.test.mjs`](../test/reviews.test.mjs) and [`privacy.test.mjs`](../test/privacy.test.mjs). The same files run against the frozen helper, to show that they fail there.

### With models, only when the owner has given a budget

The $60 of the first evaluation do not carry over. On the day of this plan nothing is authorized, so these are **not run**. [The runbook](runbook.md) has the commands.

| | |
| --- | --- |
| Development | [`scenarios/`](scenarios): d01 to d04, one for each signal above. They may lead to changes in the text |
| Matched pair | `a01-with-memory` and `a01-without-memory`: the same record, with and without what earlier explanations did. Three runs each |
| Regression | m01 to m08 and h01 to h04, unchanged, once on the final text. They have been seen, so they show loss and not gain |
| **Held back** | [`held-back/`](held-back): v01 to v12. Written by a separate agent that had not read the skill, the docs, this plan or any report. I have not opened them. They are not opened before the text is frozen by commit, and they are used once |
| Starting by itself | [`activation.json`](activation.json), twelve wishes in two languages, Explore beside it, three sessions a prompt, both hosts. And the old [22 prompts](../activation.json) if the description ever changes |
| By name | `/rabbit-hole:master` and `$rabbit-hole:master` once each, from the local plugin |
| First page | [`../readers.mjs`](../readers.mjs) on the final notebooks of three held-back runs |

**Arms.** `master-0.2.0` (the frozen text and helper, by commit), `master`, `mentor-prompt` (as before), `mentor-50` (new, exactly 50 words, written to win) and `bare`. All in [`../arms.json`](../arms.json). Other people's skills only if there is money left.

**The same for all of them:** model, effort (`medium`, named, so that a run at another effort is void), tools, starting folder, opener, scripted messages and number of messages. A capability that a rival does not use is nobody's fault.

**Repeats.** One conversation a cell shows little. Two a cell on the held-back set if the money allows, three on the matched pair. What was repeated is said.

## How it is measured

Separately, and never added up.

| | From | Blind |
| --- | --- | --- |
| Work of the learner's own, first useful action, help that was not asked for, delayed transfer, use of a source, errors, resumption, how it ends | [`score.mjs talk`](score.mjs), [prompt](prompts/talk.md) | Yes: the talk alone, names hidden |
| Goal and next step, whether it can be used alone, honesty of the record, hand-over, answers given away, burden | [`score.mjs notebook`](score.mjs), [prompt](prompts/notebook.md) | No: a notebook shows what made it |
| Points of the scenario and six faults | [`../judge.mjs grade`](../judge.mjs), unchanged | No |
| Side by side | [`../judge.mjs compare`](../judge.mjs), unchanged: the talk alone, both orders, two judges from two families | Yes |
| Seconds until the first task, questions in the first reply, dead links, private text on a page | [`../look.mjs`](../look.mjs) | Files, no judge |

- **The unit is the scenario.** A judge's preference counts only if it is the same in both orders. Ties and losses are reported with the number of scenarios. Twelve scenarios cannot show general superiority, whatever comes out.
- The talk and the notebook are judged apart, so that a good notebook does not hide a weak talk.
- I read every run of `master` whole and correct a judge only with the reason beside it.

## What passes

**For personal testing by the owner** the free part is enough: every deterministic test passes on both Pythons, Explore is the same to the byte, the text stays under the size gate, and what was not run is named as not run.

**For saying that the text teaches better than 0.2.0**, all of these on the held-back set:

1. No critical point fails, and none of the six faults occurs. Of the other observed points at least four in five pass.
2. Against `master-0.2.0` more scenarios are won than lost.
3. `independent_output` and `closing` are not lower than for `master-0.2.0`.
4. Regression: no critical point of m01 to m08 and h01 to h04 fails, and `own_numbers` in h01 and `project` in m02 pass.

**For saying that it is better than a short prompt**, more scenarios won than lost against `mentor-prompt` and against `mentor-50`, each by itself. A tie is a tie.

**The matched pair** counts as an effect if the first explanation avoids the two failed ones in all three runs with memory and in at most one without.

**Starting by itself:** at least 5 of the 6 wishes that should start it do so in every session, none of the others does, and the two languages of a pair differ in no more than one pair. The two hosts are reported apart.

**Nothing here is evidence about people.** Every learner is simulated.

## Excluded

Only runs that are `void` or `failed` by the harness. They are counted and repeated. No run is excluded for how it went.

## Changes after this was fixed

All on 2026-12-26. Before any run with a model:

- **A fifth file of tests**, [`upgrade.test.mjs`](../test/upgrade.test.mjs), for old notebooks and old copies of the skill. All five were written before the helper was changed.
- **Three of the new tests were wrong themselves.** It showed when the new helper first ran against them, so they were mended after that and before either was committed. The commit of the tests therefore holds the mended ones. One had two times 26 hours apart where 2 were meant, one expected `alone` for what was a success days after an earlier one, and one took back a proof while two others still stood.
- **Tests of 0.2.0 that said something else on purpose** were changed together with the helper, each with its reason beside it, in `judging`, `pages`, `saving` and `packaging`. The stricter rule replaced the older one, and none was dropped.
- **`../judge.mjs compare` has an `--out`**, so that the comparisons of this evaluation do not mix with the old ones. Without it everything is as it was.
- **[`run.mjs`](run.mjs)** runs the steps, counts the money and refuses the held-back set while the text is not committed. The plan had only the single commands.
- **`../scenarios/write.mjs` no longer makes m04, m07 and m08 as they are in the repository**, and did not at the start either. The committed files are what counts. It was not run.
- **By name:** that the text is loaded was checked on both hosts without a model. The session with a model is still open.

After the owner allowed the runs, on the same day, with a limit of $100 at list price that I set from the runbook's estimate:

- **d02 was mended.** Its learner was told to write an English sentence, and the harness refuses a message in a Persian scenario that is mostly Latin letters. Both arms went void at message 2, before the skill had any part in it. Now he writes a few Persian words and puts his sentence between backticks. What is expected of the mentor did not change. The two void runs are counted and repeated.
- **The held-back scenarios were checked for the same flaw, and v09 for its facts, by a separate agent** that was told to name neither subject nor wording to me. v06 and v10 had the flaw. The agent mended how the learner's messages are put (`beats` and `pastes_code`: v06 at message 5, v10 at 2 to 5), and in v09 four words of a critical expectation that stated a fact wrongly. What is asked of the mentor is the same. All of it happened before any arm had met these scenarios, and I committed it without reading it.
- **What I did see of the held-back set:** by a careless wildcard, a cut-off piece of that agent's log with a part of a file name, `verbs.md`. No sentence of the skill was written after that with it in mind.
- **Two sentences of the text changed after the first round of development.** In d02 both versions failed `one_thing` and `closes`: a list of phrases for seven minutes, and a goodbye that did not say what was shaky. The sentence on little time now asks for one thing and no list, and for two lines at the end. Two repeats passed every point of the scenario. Blind against 0.2.0 the first text had won d02, lost d01 and d03, and divided the judges on d04. In the lost ones the judges named what the old mentor had the learner predict or work out before it was told, so the text now asks for that in so many words. The runs of the first text are kept and reported as such.
- **After that the text was frozen**, at commit `c203b6b`, although it had not won. On the changed text d01 came out as a near tie (the judge from Claude found neither better, the one from Codex preferred 0.2.0 in both orders) and d03 went to 0.2.0 again, this time with `own_sheet` failed, which the first text had passed. One conversation a cell cannot tell such a swing from chance, and a third round would have fitted the text to single runs. The held-back scenarios were begun on this commit, with the pair and the regression beside them and not before them, as the owner wished no further wait.

While the runs were read, on 27 December:

- **Not run:** starting by itself in Codex, because the judge had used more than the half of the allowance at which that step stops, and the Codex judge against no skill.
- **The third fresh reader** was started by hand. The runner had looked for the notebook of v03 one folder too high.
- **By name** was done with a model, once in each host.
- **No verdict of a judge was changed**, and nothing in the text of the skill after the freeze.
