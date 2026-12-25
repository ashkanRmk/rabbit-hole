# Using Rabbit Hole

How to install it, what it does when you use it, and what it writes. The short version is in the [README](../README.md).

## Install

The skill is one file, so one line installs it. For Claude Code, in all your projects:

```bash
mkdir -p ~/.claude/skills/rabbit-hole && curl -fsSL https://raw.githubusercontent.com/ashkanRmk/rabbit-hole/main/skills/rabbit-hole/SKILL.md -o ~/.claude/skills/rabbit-hole/SKILL.md
```

We ran this line on macOS on 2026-12-25, and the file it left is the one in this repository.

- **For a single project**, use that project's own `.claude/skills/rabbit-hole/` as the folder.
- **For Codex**, use `~/.agents/skills/rabbit-hole/`, by its [documentation](https://developers.openai.com/codex/skills). The present text is [not tested there](evidence.md#where-it-works).
- **To update**, run the line again.
- **To remove it**, delete the `rabbit-hole` folder.

You can also clone the repository and copy `skills/rabbit-hole` yourself. The clone takes about 60 MB, nearly all of it test records.

## Use

- **Start:** type `/rabbit-hole` and what is on your mind. It can also start by itself, for example at "help me think this through".
- **Continue:** start it again in the same folder. Give each idea a folder of its own.
- **Stop:** say so, and it adds what the notes still miss. If you just close the window, only the last additions can be lost, because it saves as you talk.
- **See what already exists:** ask for it, and it makes a survey with several agents. That takes time and money: 6, 7 and 18 minutes in the three we have seen, and $9 to $10 for the whole conversation in the two whose price we know.
- **Move on:** ask for a summary to take elsewhere. Asked for code or a plan, it first says what is still open. Ask again and you get it.

Ask for an outside view, and it puts one question to a separate agent: a second AI session that has not followed your talk. It is told to do that only when asked, because [our test](../evals/delegation-worth.md) could not show that it helps.

To start it only by name, add this entry to `~/.claude/settings.json`. If you already have that file, merge the entry in and keep the rest:

```json
{ "skillOverrides": { "rabbit-hole": "user-invocable-only" } }
```

## What it writes, and where

- **`IDEA.md`**, in the working folder. It appears without asking you first, also when the skill starts by itself inside a code repository, and it is not added to `.gitignore`. It holds where the idea started, in your words, how it stands, what was ruled out and why, and what is open. The partner's own thoughts stand apart from yours. [An example](examples.md#the-notes).
- **`.rabbit-hole/`**, beside it, only if long findings or a page to look at need a place.

It is told to write nothing else, to commit nothing, to keep your edits, and to leave an `IDEA.md` about something else alone. If it cannot save, it should say so.

**If you want no notes**, say so in the talk. In the one test where somebody did not want the file found, it emptied it and saved nothing more. No setting turns the notes off for good, so say it each time. To delete them yourself:

```bash
rm IDEA.md
rm -r .rabbit-hole   # if there is one
```

**What leaves your machine.** Your words and the notes go to the model behind Claude Code, as always. It may also search the web. It is told to give neither a search nor a separate agent anything that points to you, and to keep passwords out of the notes. The skill has no scripts or tracking of its own. Remember the notes before you run `git add .` or share the folder.
