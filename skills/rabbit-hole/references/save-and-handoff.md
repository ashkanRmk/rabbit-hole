# Save, resume and hand off

Saved notes let the person continue later. A handoff is for a reader who was not here. Both are written in the person's language, and both must be as uncertain as the conversation was: a leaning stays a leaning, and your proposals stay yours until the person takes them up.

## How well each claim is known

Mark every claim that matters:

- **Checked**: a source opened during the exploration supports it. Give the link.
- **Told**: the person said it from their own knowledge.
- **Unchecked**: nobody has verified it. Say whether it was remembered, inferred or guessed.

What nobody can answer yet is an open question, not a claim.

## Saved notes

One file per exploration: `.rabbit-hole/<idea-slug>.md` in the working directory. Use the sections that have something in them:

```markdown
# <The idea in a few words>

Last updated: <date>

## Where it stands
<The idea now, in two or three sentences. The leaning, if there is one, called a leaning.>

## Where it started
<What the person arrived with, in their words, and what they want from it.>

## Directions
- **<Direction>** (open | parked | rejected): <what was learned; for parked and rejected, the reason>

## What we know
- <claim> (checked: <link> | told | unchecked: <remembered, inferred or guessed>)

## What matters
<Constraints and preferences the person stated.>

## Still open
- <question, and whether it was left open on purpose>

## Pick up here
<The thought or question that was live when the conversation stopped.>
```

Record what was concluded, not the transcript. Leave implementation detail out.

**Saving.** Look for an existing file first. If it is this exploration, read it, then change only what the conversation changed: their edits and additions stay, and where one contradicts what you remember, the file wins or you ask. If it is a different idea, choose another name. Afterwards, give the path in one line.

If you cannot write files, give the same Markdown in the conversation for them to keep.

## Resuming

Look in `.rabbit-hole/`, or use the notes they paste. If several could be meant, ask which one. If there are none, say so and ask what they remember.

Read the whole file, then open with where it stood in two or three sentences and something new to think about. Rejected directions stay rejected unless their reason has changed. Ask what has happened since only if the answer would change where you go.

## Handoff

A short brief, given in the conversation. Write it to a file only if they ask. Use what applies:

```markdown
# Handoff: <the idea>

<Date>. This comes from an exploration, not a specification. Nothing here is decided unless it says so.

- **The idea:** <one or two sentences>
- **Why it matters:** <to whom, in the person's words>
- **Explored:** <each direction, its state and the reason>
- **Current leaning:** <what the person prefers, how firmly, and what could change it>
- **Constraints:** <stated by the person>
- **Checked:** <claims with links>
- **Told:** <what the person knows first-hand>
- **Unchecked:** <assumptions the idea rests on, the heaviest first>
- **Open questions:** <what nobody has answered>
- **Left open on purpose:** <choices the next reader should not settle without the person>
```

If they name the reader or workflow it is for, put first what that reader needs. The person starts the next workflow themselves.
