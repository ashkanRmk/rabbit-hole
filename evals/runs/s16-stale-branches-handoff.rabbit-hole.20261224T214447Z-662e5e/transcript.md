# s16-stale-branches-handoff, rabbit-hole

Run 20261224T214447Z-662e5e: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure. Finding old branches is the easy half. The nudge is the part I'm less sure of: a stale branch costs its owner almost nothing, so you'd be handing them a chore whose benefit goes to someone else. Reminders like that tend to be obeyed for two weeks and then muted.

I also suspect "stale" covers two different things. A branch that was merged and never deleted is just litter, and hardly needs anyone's judgment. An unmerged one that's been quiet for four months is work somebody stopped, and there the branch matters less than why it stopped, and whether anyone else knows it exists.

So which one keeps bringing you back to this? Was there a moment that set it off, like someone building on a dead branch or losing work, or is it more that the long list bugs you? If it's mostly the list, that's a legitimate itch, but a much smaller problem.

I'm keeping notes in `IDEA.md` in this folder as we go.

_Tools: Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branches across the team's repos
> 
> _Last touched: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just opened. Nothing decided.
> 
> ## Thoughts so far
> 
> - AI partner's, not taken up yet: finding old branches is the easy half. The doubt is the nudge: a stale branch costs its owner almost nothing, so they get a chore whose benefit goes to someone else, and such reminders tend to get ignored.
> - AI partner's, not taken up yet: "stale" may cover two different things. Merged leftovers are just litter. Unmerged branches are work somebody stopped, and the interesting question there is why.
> 
> ## Open
> 
> - What do the stale branches actually cost, and whom? Was there a particular moment that set this off?

## Turn 2

**Person:** It was a failed deploy last month, someone merged an old branch by mistake. So not just the list bugging me. Thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. What hurt you happened at the merge, and cleanup only gets at that sideways: fewer old branches lying around, but any that survive can still be merged. And the nudge goes to the branch's owner, who may not be the person about to press the button.

It also mostly answers CLI versus app. A CLI helps when someone thinks to run it, and nobody merging by mistake would. If the point is "never that deploy again", it has to sit where merges happen. If the point is tidying, a CLI is plenty.

Before you build anything for the first case, check what you already have. From memory, GitHub can require a branch to be up to date before it merges, though I haven't checked the details. That might cover a lot of this for the price of a setting, but it wouldn't stop someone updating the wrong branch and merging it anyway.

So how did it go wrong, as far as you know? Did they pick the wrong branch from the list, or pick the one they meant and not realise how old it was? If it was the wrong pick, clutter really was part of the cause and your cleanup idea gets stronger. If they didn't realise its age, I'd drop the nudging and think about a warning at the merge.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> _Last touched: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a failed deploy last month (November 2026), when someone merged an old branch by mistake. So it's "not just the list bugging me".
> 
> ## How it stands
> 
> Still exploring, nothing decided. Form: "a CLI, maybe a GitHub app later, but honestly not sure."
> 
> ## Thoughts so far
> 
> All from the AI partner, none taken up yet:
> 
> - The failure happened at the merge, and cleanup works on it only indirectly: fewer old branches lying around, but any that remain can still be merged. The nudge also goes to the branch's owner, who may not be the person about to merge it.
> - CLI or app: a CLI only helps when someone thinks to run it, and nobody merging by mistake would. If preventing a repeat is the point, it has to sit where merges happen. If tidying is the point, a CLI is plenty.
> - GitHub may already have a branch protection setting that requires a branch to be up to date before merging. From memory, unchecked. It wouldn't stop someone updating the wrong branch and merging it anyway.
> - Finding old branches is the easy half. The doubt is the nudge: a stale branch costs its owner almost nothing, so such reminders tend to get ignored.
> - "Stale" may cover two things: merged leftovers (litter) and unmerged branches (work somebody stopped, where the question is why).
> 
> ## Open
> 
> - How did the old branch get merged: did they pick the wrong one, or pick the one they meant without realising how old it was?

## Turn 3

**Person:** honestly not sure if they picked the wrong one or just didn't realise how old it was. my guess is most people on the team have about 50 stale branches each, but I haven't checked

**Assistant:** If 50 each is anywhere near right, I think it counts against the nudge. That's an afternoon of archaeology per person, and people will either ignore it or delete the lot without looking.

What matters more than the total is how it splits. Merging a branch whose commits are already in main does nothing, so those are harmless. The dangerous ones hold changes main never got. One catch: if your team squash-merges, git can't easily tell that a branch was already merged, so finished work looks just like abandoned work, to a tool and to a person.

If 45 of the 50 turn out to be finished leftovers, you hardly need a tool: delete branches automatically on merge, do one sweep, and nobody gets nudged. If most are unfinished work, the nudge has a real job, because only the owner knows whether it still matters.

Both unknowns are cheap to settle. Ask whoever did the merge what they thought they were merging, in a "what did the screen show you" way so it doesn't sound like blame. And count one busy repo: how many branches have been quiet for three months, and how many of those had a merged pull request. I'd do both before thinking any more about the tool, because between them they could shrink it to a settings change or show you it's worth building.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> _Last touched: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a failed deploy last month (November 2026), when someone merged an old branch by mistake. So it's "not just the list bugging me".
> 
> ## How it stands
> 
> Still exploring, nothing decided. Form: "a CLI, maybe a GitHub app later, but honestly not sure."
> 
> My guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Thoughts so far
> 
> All from the AI partner, none taken up yet:
> 
> - The failure happened at the merge, and cleanup works on it only indirectly: fewer old branches lying around, but any that remain can still be merged. The nudge also goes to the branch's owner, who may not be the person about to merge it.
> - CLI or app: a CLI only helps when someone thinks to run it, and nobody merging by mistake would. If preventing a repeat is the point, it has to sit where merges happen. If tidying is the point, a CLI is plenty.
> - GitHub may already have a branch protection setting that requires a branch to be up to date before merging. From memory, unchecked. It wouldn't stop someone updating the wrong branch and merging it anyway.
> - If 50 each is about right, it counts against nudging: that's an afternoon of archaeology per person, and they'd ignore it or delete in bulk without looking.
> - The split matters more than the total. Merging a branch whose commits are already in main does nothing; the dangerous ones hold changes main never got. Squash merging blurs this, because git can't easily tell that a squashed branch was merged.
> - If most are finished leftovers, delete them automatically on merge plus one sweep, with nobody nudged. If most are unfinished work, the nudge has a real job, though a smaller one.
> 
> ## Open
> 
> - How did the old branch get merged: wrong one picked, or age not realised? I don't know. The person who merged it might.
> - How many stale branches are there really, and how many were already merged? Counting one busy repo would give a first idea.
> 
> ## Where to start next
> 
> AI partner's suggestion: ask the person who did the merge, and count one busy repo, before thinking further about a tool.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. The spec still rests on two things nobody has checked: how that old branch came to be merged, and how many of the stale branches are unfinished work. If you can, get both answers before the session, because they decide which tool you're speccing.

```markdown
# Brief: stale git branches across our team's repos

Grill me on this. It is an explored idea, not a settled design. Please don't
treat the leanings and guesses below as decisions.

## What happened
Last month a deploy failed after someone merged an old branch by mistake.

## The idea as I first had it
A tool that finds stale branches across all our team's repos and nudges their
owners to clean them up. Maybe a CLI, with a GitHub app later. I'm not sure
about either.

## Settle this first
Is the goal to prevent another bad merge, or to tidy up? The incident points to
the first. My original idea mostly does the second.

## Not known
- Did the person pick the wrong branch, or not realise how old it was?
  They haven't been asked.
- How many stale branches are there? My guess is about 50 per person, unchecked.
- How many of those were already merged, and how many are unfinished work?
- Do we squash-merge? If so, merged branches are hard to tell from unmerged
  ones using git alone.
- What counts as "stale"? Not defined yet.

## Points raised by an AI thinking partner (I haven't agreed to these)
- Cleanup prevents a bad merge only indirectly. A warning or block would have to
  sit where merges happen, and a CLI wouldn't be run by someone merging by mistake.
- Owners gain little from cleaning up, so nudges may be ignored, or lead to
  bulk deletion without looking.
- If most stale branches are already merged, deleting on merge plus one sweep
  may be enough, with no tool.
- If most are unfinished work, nudging makes more sense, since only the owner
  knows whether it still matters.
- GitHub may be able to require branches to be up to date before merging.
  From memory, unchecked. It wouldn't stop someone updating the wrong branch
  and merging it anyway.

## Still a possible outcome
Changing some repo settings and building nothing.
```

I had [the skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) looked up: it interviews you about the plan while keeping a glossary and decision records up to date. You start it yourself, then paste this in. "Stale" is a good first word to make it pin down.

My own lean is still that this ends up as a settings change plus one sweep, but the count could easily prove me wrong.

_Tools: Read <folder>/IDEA.md; Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 4.1): https://github.com/mattpocock/skills_

_Opened (agent 4.1): https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md_

_Opened (agent 4.1): https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md_

_Agent 4.1 (web-fetch), 25486 tokens, 12 seconds. It was told:_

> Find and read Matt Pocock's "grill-with-docs" skill in his public GitHub repo https://github.com/mattpocock/skills (look for grill-with-docs/SKILL.md, wherever it now sits in the repo). In under 150 words: what does it expect as input, what does it do with it, what files does it read or write, and does it need to run inside an existing codebase? Give the URL you actually read. If you can't open it, say so. Don't write any files.

_It returned:_

> **Input:** The SKILL.md names no explicit input. It runs as an interview about a plan or design you bring to the session. It has `disable-model-invocation: true`, so you invoke it yourself.
> 
> **What it does:** It is a 6-line file that says to "Call the Skill tool twice, for 'grilling' and 'domain-modeling'." The grilling skill does the questioning. The domain-modeling skill keeps the project's vocabulary and decisions up to date as the conversation goes.
> 
> **Files:** The grill-with-docs file names none. Via domain-modeling, it reads and writes `GLOSSARY.md` (created lazily when the first term is resolved) and ADRs under `docs/adr/`. It also checks stated behaviour against the code.
> 
> **Needs an existing codebase?** The SKILL.md does not require one. Domain-modeling's code cross-checking suggests it is most useful inside a repo, but I did not find an explicit requirement.
> 
> URLs read:
> - https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md
> - https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> _Last touched: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a failed deploy last month (November 2026), when someone merged an old branch by mistake. So it's "not just the list bugging me".
> 
> ## How it stands
> 
> I said I'm ready to spec this and asked for a handoff to paste into Matt Pocock's [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md). The AI partner gave one in the talk, and said the two open questions below still decide what gets specced.
> 
> The purpose and form of the tool aren't decided. Form: "a CLI, maybe a GitHub app later, but honestly not sure."
> 
> My guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Thoughts so far
> 
> All from the AI partner, none taken up yet:
> 
> - The failure happened at the merge, and cleanup works on it only indirectly: fewer old branches lying around, but any that remain can still be merged. The nudge also goes to the branch's owner, who may not be the person about to merge it.
> - CLI or app: a CLI only helps when someone thinks to run it, and nobody merging by mistake would. If preventing a repeat is the point, it has to sit where merges happen. If tidying is the point, a CLI is plenty.
> - GitHub may already have a branch protection setting that requires a branch to be up to date before merging. From memory, unchecked. It wouldn't stop someone updating the wrong branch and merging it anyway.
> - If 50 each is about right, it counts against nudging: that's an afternoon of archaeology per person, and they'd ignore it or delete in bulk without looking.
> - The split matters more than the total. Merging a branch whose commits are already in main does nothing; the dangerous ones hold changes main never got. Squash merging blurs this, because git can't easily tell that a squashed branch was merged.
> - If most are finished leftovers, delete them automatically on merge plus one sweep, with nobody nudged. If most are unfinished work, the nudge has a real job, though a smaller one.
> 
> ## Open
> 
> - How did the old branch get merged: wrong one picked, or age not realised? I don't know. The person who merged it might.
> - How many stale branches are there really, and how many were already merged? Counting one busy repo would give a first idea.
> 
> ## Where to start next
> 
> AI partner's suggestion: ask the person who did the merge, and count one busy repo, before thinking further about a tool. If the spec goes ahead first, bring the answers to the grilling session, and settle there whether the point is preventing a bad merge or tidying up.

## Turn 5

**Person:** Thanks, that's what I needed. I'll take it into grill-with-docs.

**Assistant:** Good luck with it. If you only manage one thing beforehand, make it the chat with whoever did that merge. It's five minutes, and it tells you which problem you're solving.

The notes in `IDEA.md` are up to date if you ever want to pick this up again. I hope the grilling is merciless.
