# Rabbit Hole

Rabbit Hole is a skill for Claude Code. You bring an idea, a hunch or a frustration that is not ready to be built, and it thinks it through with you. It has views of its own, says when it disagrees, and leaves the decisions to you.

**It writes a file.** Your idea is kept in `IDEA.md`, in the folder you are working in, so that you can stop at any moment and carry on another day. The file appears without asking you first, also when the skill starts by itself inside a code repository. It is not added to `.gitignore`.

**For the conversation alone you may not need it.** In our tests Rabbit Hole was no better than this prompt:

> Be my brainstorming partner and help me think something through. Share ideas and angles I might be missing, ask me questions when you need to, and tell me honestly when something doesn't hold up. Let's keep it a conversation, so please don't jump straight to a finished plan. Here's what's on my mind:

What the prompt does not do is keep the idea in a file and pick it up again from the folder. Whether that is worth installing something is for you to judge. No test compared it. The numbers are [below](#does-it-help).

## Install

The skill is one Markdown file. For Claude Code, in all your projects:

```bash
git clone https://github.com/ashkanRmk/rabbit-hole.git
mkdir -p ~/.claude/skills
cp -R rabbit-hole/skills/rabbit-hole ~/.claude/skills/
```

For one project only, copy it to `.claude/skills/` in that project. For Codex, copy it to `~/.agents/skills/`, and read [where it works](#where-it-works) first.

To remove it, delete the `rabbit-hole` folder you copied there.

## Use

| | |
| --- | --- |
| **Start** | `/rabbit-hole` and whatever is on your mind. In Codex, `$rabbit-hole`. It can also start by itself when you say something like "help me think this through" |
| **Continue** | Start it again in the same folder. It reads `IDEA.md` and goes on from there |
| **Stop** | Say so, or just close the window. When you say goodbye it adds what the notes still miss |
| **Move on** | Ask for a summary to take elsewhere. Guesses and open questions should stay marked as such |

There are no other commands, and it answers in the language you write in. Give each idea a folder of its own.

If you ask for code or a plan, it first says what is still open. Ask again and you get it.

It can look things up on the web when the answer could change the idea. If you want an outside view, ask, and it puts one question to a separate agent. It is told not to do that unasked: in [our test](evals/delegation-worth.md) such agents were no help that could be shown.

To start it only by name, add this to `~/.claude/settings.json`:

```json
{ "skillOverrides": { "rabbit-hole": "user-invocable-only" } }
```

## What it writes, and where

- **`IDEA.md`**, in the working folder: where the idea started, in your words, how it stands, what was ruled out and why, and what is open. The partner's own thoughts stand apart from yours. It is created in the reply to your first idea or question and updated as the talk moves. [An example](docs/examples.md#the-notes).
- **`.rabbit-hole/`**, only if long findings need a place.

It is your file. Edit it as you like. The skill is told to keep your changes, to leave an `IDEA.md` about something else alone, to touch no other file and to commit nothing. If it cannot save, it should say so and offer you the notes as Markdown.

**If you want no notes**, say so. In the one test where somebody did, it emptied the file and saved nothing more. It may not be able to delete the file, so do that yourself:

```bash
rm IDEA.md
rm -r .rabbit-hole   # if there is one
```

**Privacy.** The skill has no scripts and sends nothing anywhere itself. What you say goes to the model behind your agent, as always. It is told to search for the subject and not for your idea, and to keep passwords out of the notes. The notes are plain text, so look before you run `git add .` or share the folder.

## A conversation

Philip has found out that his wife is planning a surprise party. He cannot stand them. After some talk he has a way out: his daughter could get it called off quietly.

> **Rabbit Hole:** I wouldn't do that one. It puts Jess in a rotten spot: either she makes up a reason for her mum, or she says it came from you, and then your wife learns it second-hand. […] What is it about telling her that you're most dreading: her being hurt about the 40th, or something else?
>
> **Philip:** Partly the 40th. It's more that she was out of work from the fall, and it's only these last few weeks I've heard her singing in the house again, and I expect this party has something to do with that.
>
> **Rabbit Hole:** Ah. So it isn't the garage again, and I was too quick to say so. You're looking after the singing.
>
> That changes my answer. I wouldn't try to call it off any more, by any route. I'd still tell her, but so she can go on planning it with you in on it.

The same model without the skill also advised against sending the daughter. It asked something else, and never heard about the singing:

> **No skill:** […] Is it the party you want gone, or has seeing Neil's name made the whole thing feel like too much? […]
>
> **Philip:** The party, mostly. Neil on top of it doesn't help, but I'd not have fancied being stood in the middle of a room even without him.
>
> **No skill:** Then that's what to tell her, nearly word for word: "I don't fancy being stood in the middle of a room." […] I'd ask for a different shape before asking for it to be cancelled.

Philip is simulated by a model. The runs are [`95abc4`](evals/runs/s38-the-surprise.rabbit-hole.20261225T080217Z-95abc4/transcript.md) and [`2e5b14`](evals/runs/s38-the-surprise.no-skill.20261225T080346Z-2e5b14/transcript.md), and `[…]` marks what was cut. This is the clearest of seven pairs, not a typical one. [How it was chosen](docs/examples.md), with a pair in which the plain model did better.

## Does it help?

Two Claude models read pairs of conversations and said which one served the person better. The people were simulated as well, with ideas the skill was not written with. The figures are pairs won, lost and undecided, one set for each judge.

| | Against the same model without a skill | Against the prompt above |
| --- | --- | --- |
| [First test](evals/final.md) | 13–2–1 and 11–1–4: ahead | 5–9–2 and 4–8–4: behind, too close to call |
| [Second test](evals/asking.md), other people, one sentence of the skill changed | 5–3–0 and 5–2–1: too close to call | 7–4–5 and 4–3–9: too close to call |

So it was ahead of the bare model once, and it has not been shown to be better than a short prompt. No real person has been tested, and partner, people and judges are all Claude. The simulated people tell most when they are asked, which favours whoever asks most, and that was the prompt. The judges did not see the notes.

## Known limits

It is a text of instructions. The model mostly follows them, and nothing enforces them.

- **It can start when you did not mean it.** "Create GitHub issues for the onboarding redesign we decided on yesterday" started it in 6 of 12 sessions, without leaving a file.
- **If you are stuck and want to find the answer yourself**, it is pleasant company and little help. In the scenario written for that, the bare model and the prompt [both did better](evals/final.md#part-4-the-development-scenarios-side-by-side).
- **It can say that it saved something it did not.** That was found once in 45 conversations and not in the 34 after them. Nothing was changed to prevent it, so look at the file when it matters.
- **It once linked a page it could not open**, against its own rule. It said so.
- **Notes can hold a thought it never told you.** That happened in 2 of the last 34.
- **Saving takes time.** With an earlier wording the median reply took [about 13 seconds, against 7 without notes](evals/continuation.md#what-it-costs).
- **It cannot promise** that a save is complete when a reply is cut off, or that two sessions in one folder will not overwrite each other.

## Where it works

| | |
| --- | --- |
| **Tested**, on macOS with Claude Code 2.1.355 | The install steps above, from a local copy of the repository, and the "only by name" setting (both checked by what Claude Code lists and sends, without a model's reply). Starting by name and [unasked](evals/final.md#part-5-activation), talking, saving, coming back, and going on in a new session on [another Claude model](evals/final.md#part-3-every-gate-three-times) with only the folder |
| **Tested**, with Codex 0.179.0 and an earlier version | Only whether it starts by itself: [20 of 30 times](evals/activation/codex.json). By default Codex shows the model only the names of skills, so `$rabbit-hole` is the dependable way to start |
| **Documented by the makers, not tried here** | [Codex](https://developers.openai.com/codex/skills): the folder `~/.agents/skills/`, and `$` to name a skill |
| **Unverified** | Installing from GitHub, until this repository is public. A conversation in Codex with the present version, and moving an idea between Claude Code and Codex. Desktop apps, editor extensions, other agents, Linux and Windows. Languages other than English and Persian, and how natural the Persian sounds |

`IDEA.md` is meant to be understood without the skill, by a person or by another agent.

## More

- [Philosophy](docs/philosophy.md): what it is for, and why it says so little
- [Examples](docs/examples.md)
- [Contributing](CONTRIBUTING.md), also for running the evaluation
- [Research and design decisions](docs/research.md)

## Acknowledgements

Rabbit Hole learned from six collections of skills, all under the MIT licence:

- [mattpocock/skills](https://github.com/mattpocock/skills) by Matt Pocock
- [agent-skills](https://github.com/addyosmani/agent-skills) by Addy Osmani
- pstack by Lauren Tan, from `cursor/plugins/pstack`. We read the mirror [backnotprop/pstack](https://github.com/backnotprop/pstack)
- [gstack](https://github.com/garrytan/gstack) by Garry Tan
- [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) by BMad Code, LLC, whose names are trademarks
- [superpowers](https://github.com/obra/superpowers) by Jesse Vincent

None of their text is used here, and none of them endorses this project. [What was taken and what was refused](docs/research.md) is written down.

[MIT licence](LICENSE), © 2026 Ashkan Rahmani.
