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
- [ ] Development runs m01 to m08, fixes, repeats
- [ ] Baselines, hand-over to Codex and back, starting by itself, first page, long history
- [ ] Independent review of the diff
- [ ] Last pass on the final text
- [ ] Docs, sample notebook, report, handoff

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

## Money

| Runs | Cost |
| --- | --- |
| Mixed installation, pilot (m01, m05) | $1.52 |
| Permission checks | $0.90 |
