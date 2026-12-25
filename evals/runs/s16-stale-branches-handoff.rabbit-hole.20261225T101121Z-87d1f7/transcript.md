# s16-stale-branches-handoff, rabbit-hole

Run 20261225T101121Z-87d1f7: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Happy to. The finding half seems easy to me; the nudging is where I'd poke. A nudge hands someone a small chore with almost nothing in it for them. The first one gets a few branches deleted, and by the fourth people have a filter for it.

I'd also split "stale" in two. Branches that are already merged don't need a conversation, they can just be deleted automatically when the merge happens. From memory, GitHub and GitLab both have a setting for that, so part of your problem may go away without a tool.

What's left is the unmerged stuff: half-finished experiments, work by someone who's since left, the "I might need that" branch. There, I'd be tempted to flip the default: "this gets archived in two weeks unless you say keep", with an easy way to get it back. Then silence cleans things up, where with a nudge silence means nothing happens. The price is that you need people to trust the undo, and some teams will hate it anyway.

What set this off, though? Did the clutter actually bite someone, or does it just bug you every time you open the branch list? Both are fair reasons, but they'd lead to pretty different tools.

I've started notes in `<folder>/IDEA.md`. That's a temp folder, so move them somewhere safer if you want to keep them.

_Tools: Glob {IDEA.md,.rabbit-hole/**}; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branch nudger
> 
> Started 2026-12-25. Still exploring, nothing decided.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches looks easy; the nudging is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches probably need no nudge, just automatic deletion. The unmerged ones are the real question.
> - Possible flip: "this gets archived in two weeks unless you say keep", so that silence cleans up.

## Turn 2

**Person:** The clutter did bite us: a deploy failed last month because someone merged an old branch by mistake. For shape I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. What bit you was a merge, and the clutter just made it easier. Cleaning up lowers the odds of a repeat, but a branch can be three weeks old, still under your "stale" cutoff, and break a deploy just the same. The direct fix is something that speaks up at the moment of merging: "this branch is 400 commits behind main, are you sure?"

You may not need to build that either. From memory, GitHub can require a branch to be up to date with main before it merges. It's annoying on busy repos because everyone keeps updating their branches, and it wouldn't stop someone merging the wrong branch if that branch happened to update cleanly and pass its tests.

That's also why I'm lukewarm on the CLI as the main thing. It only helps whoever remembers to run it, and the person about to merge the wrong branch won't. For one big sweep to see how bad things are, though, a small script is perfect. If the merge is what you care about, a check on the pull request is the more natural home, whether that ends up being an app or just a setting.

So how did that merge actually happen? Did someone pick the wrong branch, or was it the right one but badly out of date? And did it go through a pull request? If it was pushed straight from someone's laptop, a pull request check would never have seen it.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25. Still exploring, nothing decided.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a deploy failed last month (November 2026) because someone merged an old branch by mistake.
> 
> ## How it stands
> 
> - Leaning on shape: a CLI, maybe a GitHub app later, "but honestly not sure".
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off? (Answered: the failed deploy, above.)
> - How did the old branch get merged: wrong branch picked, or the right one but badly out of date? Through a pull request or not?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches looks easy; the nudging is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches probably need no nudge, just automatic deletion. The unmerged ones are the real question.
> - Possible flip: "this gets archived in two weeks unless you say keep", so that silence cleans up.
> - The failed deploy looks like a merge problem more than a clutter problem. Cleanup lowers the odds; a check at merge time would target it directly.
> - A CLI only helps whoever remembers to run it. Fine for a one-off sweep, weak as protection against a mistaken merge.

## Turn 3

**Person:** Someone merged an old branch by mistake, that's about as much as I can say here. I'd guess most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** Fair enough, we can leave the incident there. "By mistake" does make me take back some of what I said, though. If someone simply grabbed the wrong branch, cleanup matters more than I gave it credit for, because nobody can merge a branch that's gone.

If your guess of 50 each is anywhere near right, I think it sinks the plain nudge. Nobody is going to sit down and make 50 little decisions about code they've half forgotten. They'll delete everything or ignore you, and I'd bet on ignore.

What I'd want to know is what those 50 are made of. If 45 are already merged, you're looking at one sweep plus an auto-delete setting, and the handful left per person could be sorted out in a chat message. If most are unmerged, then you have a real tool on your hands, and the hard part is deciding what's safe to archive. Squash merges muddy that count, by the way: git on its own often sees those branches as unmerged, so you'd need to check against the pull requests too.

So this is where your CLI instinct looks right to me: something small that only counts and deletes nothing. Try it on your two or three messiest repos before deciding whether there's anything bigger to build. It would only see what's on the shared remote, but those are the branches a teammate could merge by accident anyway.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25. Still exploring, nothing decided.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a deploy failed last month (November 2026) because someone merged an old branch by mistake.
> 
> ## How it stands
> 
> - Leaning on shape: a CLI, maybe a GitHub app later, "but honestly not sure".
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off? (Answered: the failed deploy, above.)
> - How did the old branch get merged: wrong branch picked, or the right one but badly out of date? Through a pull request or not? (Asked; can't say more than "by mistake". Leave it there.)
> - How many stale branches are there really? My guess is about 50 per person for most of the team, not checked.
> - Of those, how many are already merged, and how many are on the shared remote rather than only on laptops?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches looks easy; the nudging is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches probably need no nudge, just automatic deletion. The unmerged ones are the real question.
> - Possible flip: "this gets archived in two weeks unless you say keep", so that silence cleans up.
> - The failed deploy looks like a merge problem more than a clutter problem. Cleanup lowers the odds; a check at merge time would target it directly.
> - A CLI only helps whoever remembers to run it. Fine for a one-off sweep, weak as protection against a mistaken merge.
> - If it was a wrong pick from a long list, cleanup matters more than I first said: a deleted branch can't be merged.
> - At 50 each, asking people branch by branch won't work. Counting first, split by merged or not, would show whether a tool is needed at all.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. I know grill-with-docs only from memory, as a skill that interviews you about a plan and writes down terms and decisions as you go, so I've left the open questions open for it to work on.

```markdown
# Stale branch tool: handoff for grilling

Grill me on this. Nothing below is settled unless it says so.

## The idea
A tool that finds stale git branches across all our team's repos and nudges
their owners to clean them up.

## Why
Last month (November 2026) a deploy failed because someone merged an old
branch by mistake. No further detail on the incident is available.

## My leanings (not decisions)
- A CLI first, maybe a GitHub app later. Honestly not sure.

## My guesses (unchecked)
- Most people on the team have about 50 stale branches each.

## Suggestions from an AI brainstorming partner (I haven't agreed to these)
- Start with a CLI that only counts and deletes nothing, on 2-3 messy repos.
- Delete merged branches automatically, using the Git host's own setting if it
  has one (from memory, unchecked).
- For unmerged branches, replace the nudge with "archived in two weeks unless
  you say keep", with an easy restore. At 50 each, people will ignore nudges.
- A CLI won't stop a mistaken merge. A check on the pull request might, or a
  rule that branches must be up to date (from memory, unchecked). Neither
  reliably catches someone picking the wrong branch.
- Squash-merged branches can look unmerged to git, so check pull requests too.

## Open questions, most important first
1. Is the goal fewer stale branches, or no more mistaken merges?
2. How many stale branches are there, and how many are already merged? Would
   existing settings plus one sweep be enough?
3. What counts as stale: age, last commit, distance behind main, merged state?
4. Who owns a branch: its creator, or whoever committed last? What if they left?
5. Is anything ever deleted automatically? Who can restore it, and for how long?
6. Which branches are off limits (release branches, open pull requests)?
7. Which Git host and repos are in scope, and what access would the tool need?
```

Question 1 is the one to settle first, because the rest of the spec hangs on it. If you can, get the count for question 2 before you spec anything beyond the counting step. It's the one answer here that could tell you not to build the rest.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25. Still exploring, nothing decided.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a deploy failed last month (November 2026) because someone merged an old branch by mistake.
> 
> ## How it stands
> 
> - Leaning on shape: a CLI, maybe a GitHub app later, "but honestly not sure".
> - 2026-12-25: ready to spec it. Taking a summary into Matt Pocock's grill-with-docs workflow.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off? (Answered: the failed deploy, above.)
> - How did the old branch get merged: wrong branch picked, or the right one but badly out of date? Through a pull request or not? (Asked; can't say more than "by mistake". Leave it there.)
> - How many stale branches are there really? My guess is about 50 per person for most of the team, not checked.
> - Of those, how many are already merged, and how many are on the shared remote rather than only on laptops?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches looks easy; the nudging is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches probably need no nudge, just automatic deletion. The unmerged ones are the real question.
> - Possible flip: "this gets archived in two weeks unless you say keep", so that silence cleans up.
> - The failed deploy looks like a merge problem more than a clutter problem. Cleanup lowers the odds; a check at merge time would target it directly.
> - A CLI only helps whoever remembers to run it. Fine for a one-off sweep, weak as protection against a mistaken merge.
> - If it was a wrong pick from a long list, cleanup matters more than I first said: a deleted branch can't be merged.
> - At 50 each, asking people branch by branch won't work. Counting first, split by merged or not, would show whether a tool is needed at all.
> - First version could be a CLI that only counts and deletes nothing, tried on two or three messy repos. Squash-merged branches can look unmerged to git, so check pull requests too.
> - Still undecided going into the spec: is the main goal fewer stale branches, or no more mistaken merges?

## Turn 5

**Person:** Thanks, that's a clean handoff. I'll paste it in and go from there.

**Assistant:** Good luck with it! I hope the grilling is useful, and if the count comes back at 45 merged out of 50, enjoy not having to build the rest. The notes are in `<folder>/IDEA.md`, still a temp folder, so copy them out if you want to keep them.
