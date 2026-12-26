# Using Explore and Master

How to install them, what they do when you use them, and what they write. The short version is in the [README](../README.md).

## Install

Two ways. The plugin brings both skills and updates them together. A skill on its own is a folder you copy. Choose one way: with both, the same skill stands in the list twice.

### With one line

In any terminal, on macOS, Linux or Windows:

```bash
git -c "alias.dig=! curl -fsSL https://skills.rahmani.dev/install.sh | sh" dig
```

It finds out whether you have Claude Code, Codex or both, asks where to install, and runs the commands in the table below for you. Run it again to update. It changes nothing else, and leaves an old `/rabbit-hole` where it is.

You need Git, and Git is why one line is enough: on Windows it brings the shell and the `curl` that the line uses. `dig` is a name that exists for this one command and is not saved anywhere.

Two shorter lines do the same, each on its own system. [skills.rahmani.dev](https://skills.rahmani.dev/) shows the one for the computer you open it on.

| System | Line | Script |
| --- | --- | --- |
| macOS, Linux | `curl -fsSL https://skills.rahmani.dev/install.sh \| sh` | [install.sh](install.sh) |
| Windows, in PowerShell or the Command Prompt | `powershell -c "irm https://skills.rahmani.dev/install.ps1 \| iex"` | [install.ps1](install.ps1) |

To skip the question, or where there is no terminal to ask in, name the agent: `--claude`, `--codex` or `--both`. On every system:

```bash
git -c "alias.dig=! curl -fsSL https://skills.rahmani.dev/install.sh | sh -s -- --both" dig
```

Neither the installer nor the skills have been tried on a real Windows computer yet. The Windows script has been run in PowerShell on macOS, with stand-ins for both agents.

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
- **Finish:** when you can do what you came for, it asks for one task that you have not seen, without help, and then says what you can do, what is thin and how to keep it. "You got there" stands in the notebook only with the piece of work that showed it. To stop earlier, or for good, you have to prove nothing.
- **Change the goal:** say so, in the middle or after the end. It goes on in the same notebook. The old goal is set aside with its task, date and reviews, and is there again if you return to it. What you can do stays.

A quick question gets an answer and no notebook.

### The notebook

It is a folder of Markdown pages. In an empty folder it is that folder, otherwise a new one inside it. You can have several side by side; it asks which one you mean if it cannot tell.

| | |
| --- | --- |
| `Overview.md` | Begin here: your goal, the next task, and links to everything else |
| `Practice/`, `Projects/` | Exercises, without the solution |
| `Notes/` | What you understood, in your words, with a self-test |
| `Review.md` | Questions worth answering again: a few to start with, more if you feel like it, and what is for a later date. Each says how to check it without the mentor. Appears when there is something to review |
| `Progress.md` | What you can do, by how you showed it, what has not been shown yet, mistakes worth remembering and earlier goals |
| `Roadmap.md`, `Resources.md` | The way ahead and good sources, only when a longer journey needs them |
| `.master/` | The record behind it, with what the mentor notes for the next one. Plain text, as readable as the pages. Leave it there; without it the mentor begins again |

- **In Obsidian:** "Open folder as vault", choose the folder, open `Overview.md`. It is not made for Obsidian and needs no plugin.
- **Write in it.** Your lines stay. If you write inside the part of a page that is made anew each time, they are moved below it.
- **Move or rename the folder**, or carry it to another machine: everything is inside it.
- **Back it up** like any folder: copy it whole, with the hidden `.master`. With git, `git init` in it is enough; the mentor commits nothing itself.
- **Two sessions at once** in one notebook: the second to save is told that it was late and has to look again. Nothing is overwritten.

**If you want nothing kept**, say so. It then writes no file, also not in a notebook that is there already, and the next session does not know what happened. To delete a notebook, delete its folder.

### What the words on `Progress.md` need

| It says | You did it |
| --- | --- |
| with some help | with a hint, or with something that the mentor wrote |
| on your own | alone, with no example of it in view |
| on your own, a day or more after the last time | alone, at least 24 hours after an earlier success, with no help in between |
| on your own in a new kind of case | alone, in a problem unlike the ones before. Other numbers are not enough |
| on your own, also days later and somewhere new | at least twice, and both of the last two are shown |

A failed attempt brings a skill back for another look, and a typo does not. The 24 hours are a choice of ours, not a finding.

### Forgetting something

Ask, and the mentor stops using it. That does not delete it: the record in `.master/` only grows, so the earlier line is still there, and the mentor should tell you so.

If something has to go for real, say that, and name the words, such as a person or a company. It makes a **second notebook** without them and tells you which pages it left out and which files it could not look into. The old notebook stays as it is. Look at the new one, then delete the old one yourself. Backups, synced folders, git and the conversations with your agent are out of its reach.

### When something goes wrong

- **It says that something was not saved.** Then it was not. It should name the last step that was, and offer you the rest as text. Common reasons are a full disk or a folder that may only be read.
- **A page looks old or is gone.** Say "let's go on". `Overview.md`, `Review.md` and `Progress.md` are made again from the record.
- **A line of the record is damaged.** The rest is read, the line stays in the file, and it tells you what is missing.
- **An older copy of the skill** meets a notebook from a newer one: it reads what it can and saves nothing until you update. So after 0.3.0 has saved once in a notebook, 0.2.0 no longer can. Copy the folder first if you want to be able to go back.
- **A notebook from 0.2.0** goes on as it is, and no line of its record is changed. The pages are made anew and may say less than before: two successes around midnight, or the same problem twice, no longer count as lasting. A goal that you had closed with a text shows that text and "You wrapped this up", because nothing in it says what showed it.

## What leaves your machine

Your words and the notes go to the model behind your agent, as always. Both skills may search the web. They are told to keep passwords out of the notes, and Explore to give neither a search nor a separate agent anything that points to you. Neither has any tracking. Master's program works only in the notebook's folder and uses no network. It refuses to save what looks like a key, but that is a net with holes, not a guarantee. Remember the notes before you run `git add .` or share the folder.
