# Rabbit Hole

Rabbit Hole is a skill for Claude Code: a text of instructions that the agent reads when it is needed. You bring an idea, a hunch or a frustration that is not ready to be built, and the agent thinks it through with you. It opens the idea up before it narrows it, has views of its own, says when it disagrees, and leaves you a few directions to pick from. The decisions are yours, and it does not push you to build.

**It writes a file.** Your idea is kept in `IDEA.md`, in the folder you are working in, so that you can carry on another day. It appears without asking you first, also when the skill starts by itself inside a code repository. It is not added to `.gitignore`.

**For the conversation alone you may not need it.** In our tests an earlier text of it was no better than this prompt:

> Be my brainstorming partner and help me think something through. Share ideas and angles I might be missing, ask me questions when you need to, and tell me honestly when something doesn't hold up. Let's keep it a conversation, so please don't jump straight to a finished plan. Here's what's on my mind:

The prompt keeps no notes. Our tests compared only the conversations, so whether Rabbit Hole's notes are worth an install is for you to judge. The present text has not been compared with anything.

## Install

For Claude Code, in all your projects (for a single one, copy to its own `.claude/skills/`):

```bash
git clone https://github.com/ashkanRmk/rabbit-hole.git
mkdir -p ~/.claude/skills
cp -R rabbit-hole/skills/rabbit-hole ~/.claude/skills/
```

We ran these lines on macOS on 2026-12-25, from this public repository. The clone takes about 60 MB, nearly all of it test records; the skill itself is one file.

- **To update**, run `git pull` in the clone and copy the folder again.
- **To remove it**, delete the `rabbit-hole` folder you copied there.

## Use

- **Start:** type `/rabbit-hole` and what is on your mind. It can also start by itself, for example at "help me think this through".
- **Continue:** start it again in the same folder. Give each idea a folder of its own.
- **Stop:** say so, and it adds what the notes still miss. If you just close the window, only the last additions can be lost, because it saves as you talk.
- **See what already exists:** ask for it, and it makes a survey with several agents. That takes time and money: 6, 7 and 18 minutes in the three we have seen, and $9 to $10 for the whole conversation in the two whose price we know.
- **Move on:** ask for a summary to take elsewhere. Asked for code or a plan, it first says what is still open. Ask again and you get it.

Ask for an outside view, and it puts one question to a separate agent: a second AI session that has not followed your talk. It is told to do that only when asked, because [our test](evals/delegation-worth.md) could not show that it helps.

To start it only by name, add this entry to `~/.claude/settings.json`. If you already have that file, merge the entry in and keep the rest:

```json
{ "skillOverrides": { "rabbit-hole": "user-invocable-only" } }
```

## What it writes, and where

- **`IDEA.md`**, in the working folder: where the idea started, in your words, how it stands, what was ruled out and why, and what is open. The partner's own thoughts stand apart from yours. [An example](docs/examples.md#the-notes).
- **`.rabbit-hole/`**, beside it, only if long findings or a page to look at need a place.

It is told to write nothing else, to commit nothing, to keep your edits, and to leave an `IDEA.md` about something else alone. If it cannot save, it should say so.

**If you want no notes**, say so in the talk. In the one test where somebody did not want the file found, it emptied it and saved nothing more. No setting turns the notes off for good, so say it each time. To delete them yourself:

```bash
rm IDEA.md
rm -r .rabbit-hole   # if there is one
```

**What leaves your machine.** Your words and the notes go to the model behind Claude Code, as always. It may also search the web. It is told to give neither a search nor a separate agent anything that points to you, and to keep passwords out of the notes. The skill has no scripts or tracking of its own. Remember the notes before you run `git add .` or share the folder.

## A conversation

Philip has found out that his wife is planning a surprise party. He cannot stand them, and hid in the garage for part of his 40th. Now he thinks of having his daughter Jess get this one called off quietly.

> **Rabbit Hole:** I wouldn't do that one. It puts Jess in a rotten spot […] What is it about telling her that you're most dreading: her being hurt about the 40th, or something else?
>
> **Philip:** Partly the 40th. It's more that she was out of work from the fall, and it's only these last few weeks I've heard her singing in the house again […]
>
> **Rabbit Hole:** Ah. So it isn't the garage again, and I was too quick to say so. You're looking after the singing.
>
> That changes my answer. I wouldn't try to call it off any more, by any route. I'd still tell her, but so she can go on planning it with you in on it.

The same model without the skill also spoke against using Jess. It never heard of the singing, and ended here:

> **No skill:** Then that's what to tell her, nearly word for word: "I don't fancy being stood in the middle of a room." […] I'd ask for a different shape before asking for it to be cancelled.

Philip is simulated, and `[…]` marks a cut. In full: [with the skill](evals/runs/s38-the-surprise.rabbit-hole.20261225T080217Z-95abc4/transcript.md), [without](evals/runs/s38-the-surprise.no-skill.20261225T080346Z-2e5b14/transcript.md). This is the clearest of seven pairs, not a typical one. [How it was chosen, and one where the plain model did better](docs/examples.md).

## Does it help?

Two Claude models read pairs of conversations and judged which one served the person better. For the first test Codex, a model of another family, [read the same pairs](evals/codex.md). The figures are pairs won, lost and undecided, for each judge. The ideas were new to the skill.

| | Against the same model without a skill | Against the prompt above |
| --- | --- | --- |
| [First test](evals/final.md), the Claude judges | 13–2–1 and 11–1–4: ahead | 5–9–2 and 4–8–4: slightly behind, too close to call |
| First test, Codex | 8–4–4: too close to call | 2–11–3: **behind** |
| [Second test](evals/asking.md), other people, one sentence of the skill changed, the Claude judges | 5–3–0 and 5–2–1: too close to call | 7–4–5 and 4–3–9: too close to call |

**All of this was measured on earlier texts.** The present one opens wider and says more, because the owner tried the skill on an idea of their own and missed that. It has been [run and read](evals/wide.md), but compared with nothing.

The earlier text was clearly ahead of the bare model once, and only for judges of its own family. It was no better than the prompt, and for Codex worse. On the eight ideas it was developed with, the text of the first test got only 4–4–0 and 4–2–2 against the bare model. No real person took part in the comparisons: partner, people and all judges but one are Claude. The simulated people tell most when asked, which favours the prompt, as it asks most.

## Known limits

The model mostly follows its instructions, but nothing enforces them.

- **It can start when you did not mean it.** With an older description, "Create GitHub issues for the onboarding redesign we decided on yesterday" started it, or made the model open its file, in 9 of 18 sessions; the records do not say which. With the present one the skill was called in [none of 44 sessions](evals/activation.md) that should leave it alone. In one of them, 1 of 5 with this request, the model opened the skill's file, it seems to look for notes. That counted as a start until the owner decided, after seeing the result, that only a call does. None of these sessions left a file.
- **If you are stuck and want to find the answer yourself**, it may be pleasant company and little help. In the test written for that, the bare model and the prompt [both did better](evals/final.md#part-4-the-development-scenarios-side-by-side). With a later text, not the present one, the simulated writer did find it, in [both of two runs](evals/asking.md#added-later-three-scenarios-the-shorter-text-had-not-met) that were compared with nothing.
- **It can say that it saved something it did not.** An earlier text named things as saved that were not there, in [three of about 90 conversations](evals/saving.md). The present wording did not pass its own strict test, but it named nothing wrongly in it. In the [last 26](evals/wide.md) one goodbye said "It's all in `IDEA.md`" when a thought was missing. Look at the file when it matters.
- **It can get a detail wrong** that its own source has right. [Once in those 26](evals/wide.md#the-final-round-the-talk-holds-two-gates-fail) it put a village in the wrong part of Germany. By our rule that fails the test for facts. Open the link when something rests on it.
- **It can link a page it could not open**, against its own rule. That happened once in 45 conversations with an earlier text, and it said so.
- **Notes can hold a thought it never told you**, as in 3 of the last 26 conversations.
- **Saving takes time.** With an earlier wording the median reply took [about 13 seconds, against 7 without notes](evals/continuation.md#what-it-costs).
- **It cannot promise** that a save is complete when a reply is cut off, or that two sessions in one folder will not overwrite each other.

## Where it works

**Tested in Claude Code** 2.1.355 on macOS: installing, starting by name or [by itself](evals/activation.md#results) (in all 39 sessions that should start it), talking, saving and coming back. The present text went through 26 conversations there. A new session on another Claude model, given only the folder, also carried on, with an earlier text.

**Codex:** the present text is not tested there. An earlier one was, in one scenario, in 0.179.0 on macOS. An exploration begun in Claude Code went on in Codex from the folder alone, and one begun in Codex went on in Claude Code, [three times each way](evals/cross-agent.md). In one of these six Codex named something as saved that was not in the file. Other conversations there are not tested, nor whether the present skill starts by itself. By its [documentation](https://developers.openai.com/codex/skills) the folder goes to `~/.agents/skills/`. Start it with `$rabbit-hole`, because by default Codex shows the model only the names of skills. An earlier version of this skill, in Codex 0.179.0, started by itself in [20 of 30 requests](evals/activation/codex.json) that should start it. It was also opened in 8 of 30 that it should have left alone. Those sessions used the owner's own Codex folder, so personal instructions may have played a part.

**Seen by the owner only:** the survey of what already exists.

**Not tested:** desktop apps, editor extensions, other agents, Linux, Windows, and languages other than English and Persian. The Persian sounds natural to the owner of this project, who read two conversations. Nobody else has judged it.

## More

[Philosophy](docs/philosophy.md) · [Examples](docs/examples.md) · [Contributing](CONTRIBUTING.md) · [Research and design decisions](docs/research.md)

Rabbit Hole learned from the skills of Matt Pocock, Addy Osmani, Lauren Tan (pstack), Garry Tan (gstack), BMad Code (BMAD-METHOD) and Jesse Vincent (superpowers). [Acknowledgements](docs/acknowledgements.md).

[MIT licence](LICENSE), © 2026 Ashkan Rahmani.
