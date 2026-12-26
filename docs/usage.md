# Using Explore and Master

How to install them, what they do when you use them, and what they write. The short version is in the [README](../README.md).

## Install

Two ways. The plugin brings both skills and updates them together. A skill on its own is a folder you copy. Choose one way: with both, the same skill stands in the list twice.

### With one line

On macOS or Linux, in a terminal:

```bash
curl -fsSL https://skills.rahmani.dev/install.sh | sh
```

It finds out whether you have Claude Code, Codex or both, asks where to install, and runs the commands in the table below for you. You need Git. Run it again to update. To skip the question, or where there is no terminal to ask in, end the line with `sh -s -- --claude`, `--codex` or `--both`. [The script](install.sh) changes nothing else, and leaves an old `/rabbit-hole` where it is.

### As a plugin

What the one line does, by hand:

| | Claude Code, inside a session | Codex, in the terminal |
| --- | --- | --- |
| Install | `/plugin marketplace add ashkanRmk/rabbit-hole`, then `/plugin install rabbit-hole@rabbit-hole` | `codex plugin marketplace add ashkanRmk/rabbit-hole`, then `codex plugin add rabbit-hole@rabbit-hole` |
| Start | `/rabbit-hole:explore`, `/rabbit-hole:master` | `$rabbit-hole:explore`, `$rabbit-hole:master` |
| Update | `/plugin marketplace update rabbit-hole`, then `/plugin update rabbit-hole@rabbit-hole` | `codex plugin marketplace upgrade rabbit-hole`, then add it again |
| Remove | `/plugin uninstall rabbit-hole@rabbit-hole` | `codex plugin remove rabbit-hole@rabbit-hole` |

Begin a new session afterwards. In the terminal, `claude plugin …` takes the same words as `/plugin …`.

### One skill on its own

It then has its short name: `/explore` and `/master`, in Codex `$explore` and `$master`. For both, on macOS or Linux:

```bash
git clone --quiet --depth 1 --filter=blob:none --sparse https://github.com/ashkanRmk/rabbit-hole rabbit-hole-skills
git -C rabbit-hole-skills sparse-checkout set skills
mkdir -p ~/.claude/skills
cp -R rabbit-hole-skills/skills/explore rabbit-hole-skills/skills/master ~/.claude/skills/
```

- **For Codex** use `~/.agents/skills` in the last two lines.
- **For one project** use the project's own `.claude/skills` or `.agents/skills`.
- **To update**, delete the folder of the skill and copy it again. **To remove it**, delete the folder. Your notes and notebooks are elsewhere and stay.

### Coming from the old `/rabbit-hole`

The old skill is Explore now. It has a new name and a [rewritten text](research.md#what-changed-on-2026-12-26), and it reads the `IDEA.md` and `.rabbit-hole/` you have. Nothing has to be converted.

1. Install in one of the two ways above.
2. Look into the old folder, `~/.claude/skills/rabbit-hole` (Codex: `~/.agents/skills/rabbit-hole`). If you changed the text there, keep a copy.
3. Delete that folder. If you leave it, `/rabbit-hole` goes on working beside the new names, never updates, and may start instead of Explore.

If you had set `"rabbit-hole"` under `skillOverrides`, that entry has no effect on the new names. See below.

### Start only by name

In Claude Code both can start by themselves, Explore at "help me think this through", Master at "I want to learn…". For skills installed on their own, this entry in `~/.claude/settings.json` stops that. If you already have the file, merge the entry in and keep the rest:

```json
{ "skillOverrides": { "explore": "user-invocable-only", "master": "user-invocable-only" } }
```

For the plugin, switch it off when you don't want it: `/plugin disable rabbit-hole@rabbit-hole`. Codex shows the model only the names of skills by default, so there start them by name.

### What Claude Code asks at the start of Master

In its default mode it asks three things in a new notebook. Each time choose the answer that says not to ask again:

| It asks | Because | Your yes holds |
| --- | --- | --- |
| whether the skill may be used | Master brings a program of its own. Not asked if you start it by name | in this folder |
| whether it may write a page | pages are files like any other | for this session, if you allow all edits |
| whether `notebook.py` may `save` | what a skill may do by itself ends with your next message | in this folder |

The last question shows the whole command, and in it may stand what the mentor notes for itself, such as the answer to your exercise. Look away if you want to solve it.

To be asked the first and the last in no folder at all, copy the two lines that your yes left under `allow` in the folder's `.claude/settings.local.json` into `~/.claude/settings.json`. After an update of the plugin its path is a new one, and the last question comes once more.

## Explore

- **Start:** type its name and what is on your mind. It can also start by itself.
- **Continue:** start it again in the same folder. Give each idea a folder of its own.
- **Stop:** say so, and it adds what the notes still miss.
- **Closed in the middle?** Nothing special to do: start it again in the same folder. It saves before it answers, and the last line of the notes says what it was about to tell you, marked as perhaps unread. What can be lost is the message you had just sent, if the reply was cut off before the save, and anything the reply added beyond that line.
- **Look something up:** it may open two or three pages when the answer could turn the idea. That is quick.
- **See what already exists:** ask for it, and it makes a survey with several agents. That takes time and money: 6, 7 and 18 minutes in the three we have seen with an earlier text, and $9 to $10 for the whole conversation in the two whose price we know.
- **Move on:** ask for a plan, a specification or code, and you get it at once, with a line or two on what is still open. Or ask for a summary to take elsewhere. Until you ask, it leaves first versions, features and schedules alone.
- **Set the tone:** "just tell me what you think", "I want to find it myself", "enough questions". It goes with you.

Ask for an outside view, and it puts one question to a separate agent: a second AI session that has not followed your talk. It is told to do that only when asked, because [our test](../evals/delegation-worth.md) could not show that it helps.

### What Explore writes

- **`IDEA.md`**, in the working folder. It appears without asking you first, also when the skill starts by itself inside a code repository, and it is not added to `.gitignore`. It holds where the idea started, in your words, how it stands, what was ruled out and why, and what is open. The partner's own thoughts stand apart from yours. [An example](examples.md#the-notes).
- **`.rabbit-hole/`**, beside it, only if something needs a place: a page to look at, long findings, or `HISTORY.md`. When the notes have grown too long to read, the old detail moves there word for word and `IDEA.md` points to it.

It is told to write nothing else, to commit nothing, to keep your edits, and to leave an `IDEA.md` about something else alone. If it cannot save, it should say so. These are instructions and not locks: a Markdown file cannot stop two sessions from overwriting each other, and nothing can save after the window is gone. The skill installs no hook, so nothing outside the model makes sure that a save happens. A hook could at most copy the raw conversation when a session ends, and your agent keeps that anyway. It cannot tell what was worth keeping.

**If you want no notes**, say so in the talk. In the one test where somebody did not want the file found, it emptied it and saved nothing more. No setting turns the notes off for good, so say it each time. To delete them yourself:

```bash
rm IDEA.md
rm -r .rabbit-hole   # if there is one
```

## Master

- **Start:** say what you want to learn, in any language. No need to know the plan: "I want to learn programming, I know nothing" is enough.
- **Continue:** open the agent in the same folder, or the one above it, and say "let's go on". It takes up the open task and knows the help you had.
- **Steer:** "just tell me", "I have ten minutes", "only quiz me", "I'd rather learn something else". It goes with you.
- **Stop:** at any moment. It saves before it answers, so what can be lost is the reply that was cut off.
- **Finish:** when you can do what you came for it says what you can do, what is thin and how to keep it. A new goal goes on in the same notebook, and what you reached stays on `Progress.md`.

A quick question gets an answer and no notebook.

### The notebook

It is a folder of Markdown pages. In an empty folder it is that folder, otherwise a new one inside it. You can have several side by side; it asks which one you mean if it cannot tell.

| | |
| --- | --- |
| `Overview.md` | Begin here: your goal, the next task, and links to everything else |
| `Practice/`, `Projects/` | Exercises, without the solution |
| `Notes/` | What you understood, in your words, with a self-test |
| `Review.md` | Questions worth answering again, with dates. Appears when there is something to review |
| `Progress.md` | What you can do, by how you showed it, and mistakes worth remembering |
| `.master/` | The record behind it. Leave it there; without it the mentor begins again |

- **In Obsidian:** "Open folder as vault", choose the folder, open `Overview.md`. It is not made for Obsidian and needs no plugin.
- **Write in it.** Your lines stay. If you write inside the part of a page that is made anew each time, they are moved below it.
- **Move or rename the folder**, or carry it to another machine: everything is inside it.
- **Back it up** like any folder: copy it whole, with the hidden `.master`. With git, `git init` in it is enough; the mentor commits nothing itself.
- **Two sessions at once** in one notebook: the second to save is told that it was late and has to look again. Nothing is overwritten.

**If you want nothing kept**, say so at the start. It then writes no file, and the next session does not know you. To delete a notebook, delete its folder.

### When something goes wrong

- **It says that something was not saved.** Then it was not. It should name the last step that was, and offer you the rest as text. Common reasons are a full disk or a folder that may only be read.
- **A page looks old or is gone.** Say "let's go on". `Overview.md`, `Review.md` and `Progress.md` are made again from the record.
- **A line of the record is damaged.** The rest is read, the line stays in the file, and it tells you what is missing.
- **An older copy of the skill** meets a notebook from a newer one: it reads what it can and saves nothing until you update.

## What leaves your machine

Your words and the notes go to the model behind your agent, as always. Both skills may search the web. They are told to keep passwords out of the notes, and Explore to give neither a search nor a separate agent anything that points to you. Neither has any tracking. Master's program works only in the notebook's folder and uses no network. It refuses to save what looks like a key, but that is a net with holes, not a guarantee. Remember the notes before you run `git add .` or share the folder.
