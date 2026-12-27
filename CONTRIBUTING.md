# Contributing

There are two skills in [`skills/`](skills): [`explore`](skills/explore/SKILL.md), a text with two references that are read only when needed, and [`master`](skills/master/SKILL.md), a text with two references that are read only when needed, and one Python script. That folder is all a user installs. Everything else is there to decide what belongs in it. Neither skill may need the other.

| | |
| --- | --- |
| [`docs/philosophy.md`](docs/philosophy.md) | What the skills are trying to be |
| [`docs/research.md`](docs/research.md), [`docs/research-master.md`](docs/research-master.md) | What was studied, taken, refused and reversed, with reasons |
| [`docs/usage.md`](docs/usage.md), [`docs/evidence.md`](docs/evidence.md) | What the README leaves out: how to use it, what was measured, the known limits |
| [`GLOSSARY.md`](GLOSSARY.md) | The words used here. *Person* and *partner*, for example, have a fixed meaning |
| [`evals/harness/`](evals/harness/README.md) | How conversations are run, blinded, judged and checked |
| [`evals/scenarios/`](evals/scenarios/README.md) | The simulated people and their ideas |
| [`evals/explore/`](evals/explore/report.md) | The present text of Explore: [the report](evals/explore/report.md), [the plan](evals/explore/plan.md) that was fixed before the runs, scenarios and tests |
| [`evals/final.md`](evals/final.md), [`evals/asking.md`](evals/asking.md), [`evals/activation.md`](evals/activation.md), [`evals/saving.md`](evals/saving.md), [`evals/wide.md`](evals/wide.md) | Results on earlier texts of Explore |
| [`evals/master/`](evals/master/report.md) | Everything about Master: [the report](evals/master/report.md), [the plan](evals/master/plan.md) that was fixed before the runs, scenarios, judges and tests. The report is about the text of 0.2.0 |
| [`evals/master/0.3.0-beta/`](evals/master/0.3.0-beta/report.md) | The present text of Master: [the plan](evals/master/0.3.0-beta/plan.md) that was fixed before the change, [the report](evals/master/0.3.0-beta/report.md) with its [results](evals/master/0.3.0-beta/results.json), and [the runbook](evals/master/0.3.0-beta/runbook.md) for doing it again |

## What helps most

- **A conversation that went badly**, with the version you used, what you said and what you expected. Take out what is private. So far one real person has tested Explore, its owner, and that changed it more than all the simulated ones. Master has met no real learner yet. One honest report is worth a lot.
- **Codex.** The present text of Explore has not been run there, and of the one before only one scenario, in which it starts or continues an exploration. [What is missing](evals/cross-agent.md#unverified).
- **Persian, and other languages**, read by somebody who speaks them.
- **A shorter text.** If a sentence can go without loss, it should.

## Changing a skill

1. Say what goes wrong, with a run or a report that shows it.
2. Prefer taking something out or rewording it to adding a rule. If the skill grows, say what the new sentence is worth.
3. Fix the scenarios, the measure and the rule for deciding before you run anything. Commit them first.
4. Compare the new text with the old one on the same scenarios. One run of each shows very little, because two runs of the same text can differ more than two texts.
5. Report what came out, also if it is nothing. A gate that failed stays failed, however good the conversation was.

Do not change a scenario, a gate or a prompt so that one run passes. Honesty, the safety of the notes and the person's ownership of the idea may be worded more briefly but not removed.

If you change a `description` in a skill's header, measure again when it starts and when it should not, with both skills installed: `evals/harness/activation.mjs --skill … --beside …`.

In Master, whatever a program can guarantee belongs in `notebook.py` with a test, and not in another sentence of the text. The text stays under about 2,000 tokens. The test estimates them as a quarter of the characters.

The record of a learner is never rewritten, so every notebook there has ever been must stay readable. A change in what a line means needs a new `VERSION`, and lines with an older one go on meaning what they meant. [`evals/master/history/`](evals/master/history) keeps the helper of 0.2.0, and `upgrade.test.mjs` hands notebooks from one to the other in both directions.

The scenarios that were [held back](evals/master/0.3.0-beta/held-back) for 0.3.0 have been used and are ordinary ones now. To claim that a new text teaches better, have new ones written by somebody who does not know it, and do not open them while you may still change the text.

## Running things

You need Node 24.2 or later, and Python 3.8 or later for Master. There is nothing to install.

```bash
node --test evals/harness/test/*.test.mjs evals/master/test/*.test.mjs evals/explore/test/*.test.mjs evals/site/test/*.test.mjs
```

`PYTHON=/usr/bin/python3` in front runs Master's tests on another Python. macOS brings 3.9, and it has caught what a newer one let through.

These tests use stand-ins for the models and cost nothing. `converse.mjs`, both `judge.mjs`, `gates.mjs`, `activation.mjs` and `judge-check.mjs` make real calls on your account. One conversation has cost about $0.20 to $0.50 with Explore, and $0.30 to $0.80 with Master. Read [the harness guide](evals/harness/README.md) first.

Say of every result what it is: executed, simulated, model-judged, static or unverified. Never write down a result that no run produced. Raw output, local paths and e-mail addresses stay out of commits.

## The website

[skills.rahmani.dev](https://skills.rahmani.dev/) is `docs/index.html` with the files in `docs/site/`. GitHub Pages serves the `docs` folder of `main` as it is, so there is nothing to build. `docs/CNAME` holds the address, and `docs/googleb5594aba0e8e0c50.html` shows Google Search Console whose site it is; keep both. To see a change, run `python3 -m http.server` in `docs` and open the address it prints.

- What the page says about the skills must agree with the README, with [`docs/evidence.md`](docs/evidence.md) and with [the report on Master](evals/master/0.3.0-beta/report.md). `evals/site/test/page.test.mjs` checks the commands, the version, the links and the names that the scripts look for.
- [The guide](https://skills.rahmani.dev/usage/), [the examples](https://skills.rahmani.dev/examples/) and [the evidence](https://skills.rahmani.dev/evidence/) are made from `docs/usage.md`, `docs/examples.md` and `docs/evidence.md`. Change the Markdown, run `node evals/site/pages.mjs`, and commit both; `evals/site/test/pages.test.mjs` fails if you forget. The list at the top of that script says which documents have a page, and the sitemap is made from it. It reads Markdown with [marked](https://github.com/markedjs/marked) 18.4.0 (MIT), which lies in `evals/site/vendor/`. `site/docs.css` and `site/docs.js` belong to these pages alone.
- `site/rabbit.js` is the rabbit: its shape, fur, face and poses. `site/burrow.js` is everything around it: the ground, the carrots, scrolling and the pointer. `site/page.js` is what works without the scene: the install line for the visitor's system and the tabs. `site/copy.js` has the Copy buttons, for every page.
- The scene is measured from the page. An element with `data-step` is a place in the story, and `measure()` in `burrow.js` puts its tunnels and props next to it. So text can change length, but a step that goes takes its scene with it.
- The Claude and Codex marks are drawn once, as symbols at the top of `index.html`, and the scene reads them from there. They come from [lobe-icons](https://github.com/lobehub/lobe-icons) (MIT) and stay trademarks of their owners.
- `site/vendor/three.min.js` is [three.js](https://threejs.org) 0.188.0, cut down to the parts named in `site/vendor/entry.js`. To make it again: `npm install three@0.188.0`, then `npx esbuild entry.js --bundle --minify --format=esm --legal-comments=inline --outfile=three.min.js`.

## The installer and releases

`docs/install.sh` is what the one line in the README runs. It is served from the website, so a push to `main` publishes it at once. It is plain `sh`, and `evals/master/test/installer.test.mjs` runs it with stand-ins for both agents. The tunnel is its left margin: `beside` prints the next row of it with a text to the right. The rabbit is drawn again only in a terminal of 80 columns or more. A narrower one gets the words alone, and a file or a build log gets the same picture standing still.

That line is the same on every system. It gives Git an alias for one command, and Git runs an alias that begins with `!` in its own shell, which it also brings to Windows. The space after the `!` keeps bash and zsh from reading it as history. Whoever writes about installing uses this line. The website is the one place that shows something shorter: `site/page.js` puts in the usual line of the visitor's system, from the `data-` attributes of `#quick`, and leaves the line for everybody on a phone, on a system it does not know, and without JavaScript.

The short line for Windows runs `docs/install.ps1`, which does the same in PowerShell and draws the same. What changes in one script changes in the other, and a test compares the drawings. The rabbit digs in a thread of its own there. `installer-windows.test.mjs` runs it where there is PowerShell (`PWSH=/path/to/pwsh`) and skips otherwise. To try them for real without touching your own setup, point `CLAUDE_CONFIG_DIR` and `CODEX_HOME` at empty folders.

People get the plugin from `main`, and the agents see an update by its version. So a change to a skill needs a new `version` in `skills/.claude-plugin/plugin.json`, and a tag and a GitHub release with that same number, such as `v0.1.0-beta`. The website and the README say the number too, and the website also the month.

## Style

- Plain, short English. Give a reason where it is not obvious.
- The harness uses Node's standard library only.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): description`.
- Copy no text from the skills we studied. If that ever becomes necessary, their copyright notice comes with it, see [licensing](docs/research.md#licensing-and-attribution).

By contributing you agree that your work is released under the [MIT licence](LICENSE).
