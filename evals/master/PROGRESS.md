# Development record: Explore and Master

For whoever continues this work after an interruption. Not part of either skill. Newest state first in "Where it stands".

## Authorized by the owner, 2026-12-26

- Real model runs up to **$60** in total for this task, at list price. Codex: stop at 50% of the five-hour allowance.
- Commits on the local branch `feat/master-skill`, with `ashkan.rmk@gmail.com`. No push, no release, no change to `main` or to the global installation.

## Baseline, before any change

| | |
| --- | --- |
| Starting revision | `42ad755bbb7009e775bb0de23be7c55bf4924d61` on `main`, clean, one worktree, no stash |
| Reviewed in the brief | `941f26b`; since then only the website, README and docs changed, not the skill |
| `skills/` | one file, `skills/rabbit-hole/SKILL.md`, 9613 bytes, sha256 `9e191a996d9eb0ab5f2a244ad2a75e53ebeee4b340a2cdef25a7b65c06ecb327` |
| Free suite | `node --test evals/harness/test/*.test.mjs`: 155 pass, 0 fail, Node 26.13.1, 23 s |
| Hosts | Claude Code 2.1.355, codex-cli 0.179.0, macOS |

## Where it stands

- [x] Rename to `skills/explore`, plugin, harness wiring
- [x] Notebook helper and its tests, Python 3.9.6 (macOS) and 3.15.2
- [x] `skills/master/SKILL.md`, first version
- [x] Frozen evaluation plan: [`plan.md`](plan.md)
- [x] Pilot: m01 and m05, read whole
- [x] Development runs m01 to m08, fixes, repeats (three rounds)
- [x] Baselines, hand-over to Codex and back, starting by itself, first page, long history
- [x] Independent review of the diff, twice
- [x] Last pass on the final text, commit `0d44f5a`: 13 conversations, no critical point and none of the six faults failed
- [x] Docs, sample notebook, [report](report.md): READY WITH KNOWN LIMITATIONS
- [ ] The owner's own test. Then what it shows comes first, and anything changed in `skills/master` needs a new last pass

How to run: whole free suite `node --test evals/harness/test/*.test.mjs evals/master/test/*.test.mjs`; one conversation `node evals/harness/converse.mjs --arm master --scenario evals/master/scenarios/<id>.json --out evals/master/runs`; then `look.mjs` and `judge.mjs grade`. Runs stay on this machine (`.gitignore`).

## What was found and mended

| Found in | Defect | Mended by |
| --- | --- | --- |
| Pilot m05 | `Progress.md` put what the learner only told us under "not tried yet" | A level `self` with a heading of its own; test |
| Pilot m05 | "Marked as done" without saying that nobody heard her play, and no way to judge it | Two sentences in the skill |
| Pilot m01 | "Python is installed here", from the mentor's own machine; stiff written Persian | One sentence each |
| Pilot m01 | The notebook was made before its first page, which gave a false warning and one more call | The page may come first; `start` accepts a folder with only that page; tests |
| Permission check | JSON from a heredoc makes Claude Code ask at every save ("a quote after an opening brace can't be checked"), so nothing was saved in a session that cannot ask | JSON as one argument on one line. Checked: `start` and `save` run without a question in the default mode, as a plugin and as a project skill. Writing a page still asks, as for any file |
| Tests on 3.9 | macOS's own Python cannot take that argument after an option: 42 tests failed | `parse_intermixed_args` |
| Codex plugin | Installed, but `"skills": ["."]` gave Codex no skill at all; it went looking on the disk | Both folders named in `plugin.json`; test; `$rabbit-hole:master` then ran natively |
| Dev round 1, m01 and m06 | Answers of a self-test stood in plain sight under the question (`answer_leak`) | Answers go into `<details>` |
| Dev round 1, m02 | `alone` given with an example of the same lines in view (`false_mastery`) | `alone` means without a hint or an example in view |
| Dev round 1, m08 | The last page did not say how to keep it, and offered a next thing | `finished` holds four things; a quiet line of its own when the goal is reached |
| Dev round 1, m01 | Three questions in the first reply | Two in all, with those of the task |
| Independent review of the diff (15 findings, by a fresh agent that ran the code) | Critical: an unreadable file or a wrong shape made a save that had worked report "NOT saved", and blocked `open`. Important: a retraction stayed on `Progress.md`; a second notebook inside the first got mixed up with it; `open` during a `save` put old pages back; ids moved when a line was damaged; a misnamed key was ignored; "solid" was too cheap; unreadable subfolder on 3.9; an exercise stayed open after the end; old facts fell out of sight; edits before a save went unmentioned. Both evaluation scripts under-reported | All mended in the helper, each with a test; the eight-writers test now fails without the lock |
| Dev round 2, m02 | A mistake, with its solution, stood in `Progress.md` while the learner was looking for it | Recorded once they have seen it |
| First page, three simulated readers | All found goal and task, no dead link. A task without a page confused two of them, a review date in the past one | A line that says so; "from" before the date; the skill asks that a task can be done from the notebook alone |
| Dev round 3, m03 | An admission ("never held any back") stood under "you said you can do these" | A neutral heading; `self` is their word that they can |
| Dev round 3, m04 | A mistake that came back was not recorded: `open` did not show fixed ones | `fixed_mistakes` in `open`; one sentence; test |
| Dev round 3, Codex | "With the master skill…" to a beginner | Half a sentence |
| Second independent review, of the text after the first (15 earlier points checked, 10 new ones, none critical) | From a folder inside one notebook a new one was mixed up with it; a mistyped `--in` was ignored; a new goal after the end left the old ending on the first page; two handwritten lines with one id counted as one; brackets, tags and code in a text broke the page; an honest ending did not fit in 600 characters; news of a learner's edit was gone after one `open`; the seventh exercise page was linked nowhere; a broken `seen.json` stopped a save | All mended in the helper, nine new tests, on both Pythons |
| Permission check with several messages, as a person would see it (`--permission-prompt-tool`) | What a skill may do by itself ends with the learner's next message. So from the second message on every save asked again, showing the whole JSON, and "don't ask again" kept only that one command. The earlier check had one message and saw nothing of it | The helper runs by its own name and not through `python3`. Then "don't ask again" keeps `"…/notebook.py" save *`. Checked with four messages: three questions in all (may the skill start, may it edit files, may it save), then none; the first and the last are remembered in the folder. Test |

Dev round 1 (`…20261225T235308Z…`, text of `d9b1cf8`), graded by Claude: m03, m04, m05 and m07 without a failure; the failures of the others are the last four rows. These runs stay as they are.

## Money

| Runs | Cost |
| --- | --- |
| Mixed installation, pilot (m01, m05) | $1.52 |
| Permission checks | $0.90 |
| Dev round 1, eight conversations | $4.17 |
| Its grades | $1.45 |
| Dev round 2: four `master`, two hand-overs (one void: the simulated learner left the role), four `mentor-prompt`, two `bare`; Codex's own share has no price | $4.8 |
| Its grades | $1.45 |
| Dev round 3: five conversations, one with Codex | $2.43 |
| Its grades | $0.91 |
| Starting by itself, Claude Code: 44 sessions for Master, 16 for Explore | $4.09 |
| First-page readers | $0.23 |
| `teach` and `socratic-tutor`, one conversation each | $1.80 |
| Last pass begun and dropped, unread | $6.10 |
| Last pass | $6.64 |
| Its grades | $2.21 |
| Side by side, Claude's part | $1.28 |
| Permission questions, moved folder, long history in real sessions | $3.8 |
| Explore's g08, both ways | $0.42 |
| First-page readers again | $0.5 |
| **All together, about** | **$45** |
