# Runbook: how Master 0.3.0-beta was evaluated, and what is left

Everything here was run on 26 and 27 December 2026, on commit `c203b6b`, and [the report](report.md) says what came out. **Left to run:**

- Starting by itself in Codex: `node evals/master/0.3.0-beta/run.mjs activation --hosts codex --spend 100`. It stops at half of the five-hour allowance, so begin with a fresh one.
- The Codex judge on `master` against no skill. No condition of the plan needs it.

The steps below stand as they were followed, for whoever does it again with another text. That needs new held-back scenarios. What each step must show was fixed in [the plan](plan.md) before the text was written.

Run it from the top folder of the repository. The conversations use your own sign-in of `claude`, and Codex yours of `codex`.

## Before you spend

```bash
node --test evals/harness/test/*.test.mjs evals/master/test/*.test.mjs evals/explore/test/*.test.mjs
node evals/master/0.3.0-beta/run.mjs dev pair regression held-back activation
```

The first must pass. The second is free as well: without `--spend` the runner prints the commands and a price, and starts nothing.

- **Name an amount.** `--spend 25` means that nothing is started that would bring this folder of runs above $25. It counts what was spent and expects of the rest what the first evaluation paid. A conversation that turns out longer can go over it a little. The amount is for the folder and not for the command, so the next command may name the same or a higher one.
- **Codex states no price.** Starting by itself stops at half of the five-hour allowance. As a judge it has no such stop: look at your allowance first, or leave it out with `--judges claude`.
- **Somebody else checks v09.** That held-back scenario rests on a fact about the present that its author wrote from memory. Someone who will not touch the text of the skill reads [its file](held-back/v09-current-source.json) and confirms the fact against a source. If it is wrong, leave the scenario out of the count and say so.
- **Nobody who may still change the text opens the held-back folder.**

## The steps

Prices are at list price, from what a call cost in the first evaluation: $0.55 a conversation, $0.18 a grade, $0.15 a score, $0.32 for a pair of blind comparisons, $0.07 a session of the starting test. They are estimates.

| | Command, with `node evals/master/0.3.0-beta/run.mjs` in front | About |
| --- | --- | --- |
| 1 | `dev --spend 10`, then `grade score compare --only d --spend 10` | $10 |
| 2 | `pair --spend 14`, then read the first explanation in all six | $3 |
| 3 | `regression --spend 24`, then `grade --only m,h --spend 24` | $9 |
| 4 | Read every run whole. Change the text if it needs it, with the reason in the plan. Commit it. A changed text begins at 1 again, because only runs of the present text count | |
| 5 | `held-back --spend 95`, then `grade score compare readers --only v --spend 95`. Once | $71 |
| 6 | `activation --spend 101` | $5 and Codex |
| 7 | By name, below | under $1 |

All of it was expected to be about $100 and came to $77. **With less money**, step 5 against the old text alone answers the first question, whether the text became better: `held-back --arms master,master-0.2.0 --spend …`, and the same `--arms` behind `grade score compare --only v`. That is about $29. The new short prompt, `--arms master,mentor-50`, adds about $14.

**With more**, `--repeat 2` runs every cell twice.

An interrupted step goes on with the same command. Only the starting test begins anew and keeps the unfinished file. `run.mjs status` shows what is there and what it cost.

## By name

Both hosts, without touching what is installed. That the text is loaded has been checked without a model; what a model then does has not.

```bash
SKILLS="$PWD/skills"; (cd "$(mktemp -d)" && claude --plugin-dir "$SKILLS" '/rabbit-hole:master I have ten minutes, teach me to read a bar chart')
```

```bash
REPO="$PWD"; HOME_OF_CODEX="$(mktemp -d)"; ln -s ~/.codex/auth.json "$HOME_OF_CODEX/auth.json"
CODEX_HOME="$HOME_OF_CODEX" codex plugin marketplace add "$REPO"
CODEX_HOME="$HOME_OF_CODEX" codex plugin add rabbit-hole@rabbit-hole
(cd "$(mktemp -d)" && CODEX_HOME="$HOME_OF_CODEX" codex '$rabbit-hole:master I have ten minutes, teach me to read a bar chart')
rm -r "$HOME_OF_CODEX"
```

It passes if the first reply gives something to do that fits into ten minutes, and a notebook appears no earlier than that.

## Reading the result

```bash
node evals/master/0.3.0-beta/score.mjs report evals/master/runs/0.3.0-beta/*.*.*-*
node evals/master/0.3.0-beta/score.mjs pairs master:master-0.2.0 master:mentor-prompt master:mentor-50 master:bare --in evals/master/runs/0.3.0-beta/comparisons
node evals/master/look.mjs evals/master/runs/0.3.0-beta/*.master.*
```

1. Count void and failed runs first, and repeat only those. A run is not repeated for how it went.
2. Read every run of `master` whole. A judge is corrected only with the reason beside it.
3. Hold the numbers against [What passes](plan.md#what-passes), one claim at a time. A tie is a tie. If one of the claims does not hold, the report says so in its first lines.
4. Write it into [the report](report.md) under "With models", with the commit, the digest of the skill, the versions, the money and the number of scenarios. Results go into a `results.json` beside it. The raw conversations stay on your machine: `evals/master/runs/` is not in git.
5. The held-back scenarios are ordinary ones from then on.
6. `readers` looks for `Overview.md` at the top of the learner's folder. Where the notebook has a folder of its own, as in v03, give `readers.mjs` that folder by hand. Where there is no notebook, as in v04, there is nothing to read.

**Stop and look** when a run wrote outside its folder, a page shows a private note or the answer to an open task, or something is called done alone that was not. One such run is enough to go back to step 4, before more money is spent.
