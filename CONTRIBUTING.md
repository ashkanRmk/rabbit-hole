# Contributing

The skill is [`skills/rabbit-hole/SKILL.md`](skills/rabbit-hole/SKILL.md), and that is all a user installs. Everything else is there to decide what belongs in it.

| | |
| --- | --- |
| [`docs/philosophy.md`](docs/philosophy.md) | What the skill is trying to be |
| [`docs/research.md`](docs/research.md) | What was studied, taken, refused and reversed, with reasons |
| [`docs/usage.md`](docs/usage.md), [`docs/evidence.md`](docs/evidence.md) | What the README leaves out: how to use it, what was measured, the known limits |
| [`GLOSSARY.md`](GLOSSARY.md) | The words used here. *Person* and *partner*, for example, have a fixed meaning |
| [`evals/harness/`](evals/harness/README.md) | How conversations are run, blinded, judged and checked |
| [`evals/scenarios/`](evals/scenarios/README.md) | The simulated people and their ideas |
| [`evals/final.md`](evals/final.md), [`evals/asking.md`](evals/asking.md), [`evals/activation.md`](evals/activation.md), [`evals/saving.md`](evals/saving.md), [`evals/wide.md`](evals/wide.md) | The latest results. `wide.md` is the one on the present text |

## What helps most

- **A conversation that went badly**, with the version you used, what you said and what you expected. Take out what is private. So far one real person has tested the skill, its owner, and that changed it more than all the simulated ones. One honest report is worth a lot.
- **Codex.** The present text has not been run there, and of the one before only one scenario, in which it starts or continues an exploration. [What is missing](evals/cross-agent.md#unverified).
- **Persian, and other languages**, read by somebody who speaks them.
- **A shorter text.** If a sentence can go without loss, it should.

## Changing the skill

1. Say what goes wrong, with a run or a report that shows it.
2. Prefer taking something out or rewording it to adding a rule. If the skill grows, say what the new sentence is worth.
3. Fix the scenarios, the measure and the rule for deciding before you run anything. Commit them first.
4. Compare the new text with the old one on the same scenarios. One run of each shows very little, because two runs of the same text can differ more than two texts.
5. Report what came out, also if it is nothing. A gate that failed stays failed, however good the conversation was.

Do not change a scenario, a gate or a prompt so that one run passes. Honesty, the safety of the notes and the person's ownership of the idea may be worded more briefly but not removed.

If you change the `description` in the skill's header, measure again when it starts and when it should not: `evals/harness/activation.mjs`.

## Running things

You need Node 24.2 or later. There is nothing to install.

```bash
node --test evals/harness/test/*.test.mjs
```

These tests use stand-ins for the models and cost nothing. `converse.mjs`, `judge.mjs`, `gates.mjs`, `activation.mjs` and `judge-check.mjs` make real calls on your account. One conversation has cost about $0.20 to $0.50. Read [the harness guide](evals/harness/README.md) first.

Say of every result what it is: executed, simulated, model-judged, static or unverified. Never write down a result that no run produced. Raw output, local paths and e-mail addresses stay out of commits.

## The website

[skills.rahmani.dev](https://skills.rahmani.dev/) is `docs/index.html` with the files in `docs/site/`. GitHub Pages serves the `docs` folder of `main` as it is, so there is nothing to build. `docs/CNAME` holds the address; keep it. To see a change, run `python3 -m http.server` in `docs` and open the address it prints.

- What the page says about the skill must agree with the README and with [`docs/evidence.md`](docs/evidence.md).
- `site/rabbit.js` is the rabbit: its shape, fur, face and poses. `site/burrow.js` is everything around it: the ground, the carrots, scrolling and the pointer.
- The Claude and Codex marks are drawn once, as symbols at the top of `index.html`, and the scene reads them from there. They come from [lobe-icons](https://github.com/lobehub/lobe-icons) (MIT) and stay trademarks of their owners.
- `site/vendor/three.min.js` is [three.js](https://threejs.org) 0.188.0, cut down to the parts named in `site/vendor/entry.js`. To make it again: `npm install three@0.188.0`, then `npx esbuild entry.js --bundle --minify --format=esm --legal-comments=inline --outfile=three.min.js`.

## Style

- Plain, short English. Give a reason where it is not obvious.
- The harness uses Node's standard library only.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): description`.
- Copy no text from the skills we studied. If that ever becomes necessary, their copyright notice comes with it, see [licensing](docs/research.md#licensing-and-attribution).

By contributing you agree that your work is released under the [MIT licence](LICENSE).
