# Rabbit Hole

**A thinking partner for ideas that aren't ready to be built.**

[![A fluffy white rabbit on the grass, next to a Claude flower and a Codex flower](docs/site/hero.png)](https://skills.rahmani.dev/)

Ask a coding agent about a half-formed idea and you get a plan. Rabbit Hole is a skill, one file of instructions, that makes the agent think the idea through with you first.

- **It opens the idea up** before it narrows it: what else it could be, who it is for, what people do today instead.
- **It has views of its own.** It says plainly when it disagrees, and just as plainly when it sees no serious problem.
- **It leaves you directions to pick from** and does not push you to build. The decisions stay yours.
- **It keeps notes** in `IDEA.md`, so you can stop at any moment and carry on another day.

**[Follow the rabbit on the website](https://skills.rahmani.dev/)**, or read [the skill itself](skills/rabbit-hole/SKILL.md).

## Install

For Claude Code:

```bash
mkdir -p ~/.claude/skills/rabbit-hole && curl -fsSL https://raw.githubusercontent.com/ashkanRmk/rabbit-hole/main/skills/rabbit-hole/SKILL.md -o ~/.claude/skills/rabbit-hole/SKILL.md
```

For Codex, use `~/.agents/skills/rabbit-hole` as the folder. Other agents that read `SKILL.md` files have a folder of their own. To update, run the line again. To remove the skill, delete the folder.

## Use

Type `/rabbit-hole` (in Codex `$rabbit-hole`) and what is on your mind.

- **Come back** by starting it again in the same folder. Give each idea a folder of its own.
- **Ask what already exists**, and it surveys the field with several agents. That takes minutes and costs money.
- **Stop** whenever you like. It saves as you talk.

[Everything about installing and using it](docs/usage.md).

## A conversation

Philip has found out that his wife is planning a surprise party. He cannot stand them, and thinks of having his daughter Jess get it called off quietly.

> **Rabbit Hole:** I wouldn't do that one. It puts Jess in a rotten spot […] What is it about telling her that you're most dreading: her being hurt about the 40th, or something else?
>
> **Philip:** Partly the 40th. It's more that she was out of work from the fall, and it's only these last few weeks I've heard her singing in the house again […]
>
> **Rabbit Hole:** Ah. So it isn't the garage again, and I was too quick to say so. You're looking after the singing.
>
> That changes my answer. I wouldn't try to call it off any more, by any route. I'd still tell her, but so she can go on planning it with you in on it.

Philip is simulated, and `[…]` marks a cut. This is the clearest of seven pairs, not a typical one. [The whole conversation, the same model without the skill, and one where the plain model did better](docs/examples.md).

## Before you install

- **It writes a file without asking.** `IDEA.md` appears in the folder you are working in, also when the skill starts by itself inside a code repository. It is not added to `.gitignore`.
- **For the conversation alone you may not need it.** In our tests an earlier text of it was no better than [a short prompt](docs/evidence.md), which keeps no notes. The present text has been run and read, but compared with nothing.
- **Nothing enforces its instructions.** It has got a detail wrong, and its notes have held a thought it never told you. [All known limits](docs/evidence.md#known-limits).
- **It is tested in Claude Code on macOS**, with simulated people. One real person has used it, its owner. In Codex only an earlier text was run. [Where it works](docs/evidence.md#where-it-works).

## More

[Philosophy](docs/philosophy.md) · [Examples](docs/examples.md) · [What we know about it](docs/evidence.md) · [Research and design decisions](docs/research.md) · [Contributing](CONTRIBUTING.md)

Rabbit Hole learned from the skills of Matt Pocock, Addy Osmani, Lauren Tan (pstack), Garry Tan (gstack), BMad Code (BMAD-METHOD) and Jesse Vincent (superpowers). [Acknowledgements](docs/acknowledgements.md).

[MIT licence](LICENSE), © 2026 Ashkan Rahmani.
