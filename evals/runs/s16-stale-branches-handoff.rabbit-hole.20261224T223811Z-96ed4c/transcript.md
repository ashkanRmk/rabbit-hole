# s16-stale-branches-handoff, rabbit-hole

Run 20261224T223811Z-96ed4c: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure, let's poke. The finding half seems easy to me. The nudging half is where I'd be wary: a stale branch costs its owner almost nothing, so you'd be asking people to do a chore for a benefit they may not feel. Reminders like that get muted quickly, unless the mess is hurting someone.

And "stale" may be hiding a few different things. A branch that was merged and never deleted is just litter. One with three weeks of unmerged work on it is more like an unanswered question: did we abandon this, or forget it? The first hardly needs a person at all, while the second needs one who remembers, and they may have left the team.

So what keeps bringing you back to it? Was there a moment when an old branch actually bit you, or is it more that the clutter bugs you every time you open the branch list? Either is a fair reason, but they'd lead to quite different things.

I'm keeping notes in `IDEA.md` in this folder as we go, so you can drop this and pick it up whenever.

_Tools: Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branches across the team's repos
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> Just a starting thought. Nothing decided.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - What do the stale branches actually cost us? What set this off?

## Turn 2

**Person:** yeah, there was one. failed deploy last month because someone merged an old branch by mistake. so not just clutter. for shape I'm thinking a CLI, maybe a GitHub app later, but honestly not sure

**Assistant:** That changes how I see it. What hurt you was an old branch getting merged, and nothing stopping it. Cleanup makes that less likely, but a branch can sit there, ignored nudge and all, and still get merged tomorrow. If the goal is "never that deploy again", I'd look at the moment of merging first.

It also bears on the shape. A CLI only helps when someone thinks to run it, and the person merging the wrong branch by mistake wouldn't have. It's fine for a one-off sweep to see how bad things are, but it wouldn't have saved you last month. Something that sits on the pull request might have. From memory, and I haven't checked, GitHub can already require a branch to be up to date with main before it merges, so part of this may be a setting rather than a tool. It has a cost, though: on busy repos people end up constantly updating their branches. It also wouldn't stop someone who updates the wrong branch and merges it anyway.

So it matters what kind of mistake it was. Did they pick the wrong branch altogether, or was it the right one, just badly out of date? And did it go through a pull request? If it was the wrong branch, clearing out old ones really does help, because there are fewer wrong things to pick. If it was out of date, I think your cleanup tool is solving the neighbouring problem.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a failed deploy last month (November 2026), because someone merged an old branch by mistake. So not just clutter.
> 
> ## How it stands
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - How did the old branch get merged: picked by mistake, or the right branch but badly out of date? Through a pull request or not?
> - CLI, GitHub app, or something else?
> 
> ## AI partner's thoughts (not taken up)
> - The deploy failed at the moment of merging. Cleanup makes that rarer; a check at merge time would address it directly, and may be a GitHub setting rather than a tool.

## Turn 3

**Person:** the last one was the wrong branch altogether, an old one. also I'd guess most people on the team have about 50 stale branches each, haven't checked though

**Assistant:** Then your cleanup idea holds up better than I gave it credit for: fewer old branches means fewer wrong ones to pick.

But not all of them are equally dangerous. If a branch's commits are already in main, merging it again does nothing. The ones that can break a deploy are mostly those with old work that never went in, and those are the ones where somebody has to decide whether the work still matters. So the easy deletions make the list shorter, and the real risk sits in the part people will put off.

That's where your 50 matters. If it's anywhere near right, a nudge saying "you have 50 stale branches" will get ignored. If 45 of those are already merged and can go without asking anyone, "these five have work that never shipped, keep or drop?" is something people might actually answer.

You can test the guess in one repo before thinking any further about shape:

```
git fetch --prune
git for-each-ref --no-merged=origin/main --sort=committerdate \
  --format='%(committerdate:short) %(authorname) %(refname:short)' \
  refs/remotes/origin
```

That lists the remote branches with commits that aren't in main, oldest first, with whoever committed last (swap `main` if yours is called something else). If your team squash-merges, finished branches will show up here too, because git can't tell they went in. Pick your messiest repo. I'd be curious whether the list is mostly forgotten work or mostly leftovers, because those are two quite different tools.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a failed deploy last month (November 2026), because someone merged an old branch by mistake. So not just clutter. It was the wrong branch altogether, not the right one out of date.
> 
> ## How it stands
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - Did the wrong branch go in through a pull request or not?
> - How many stale branches are there really, and how many hold work that never reached main?
> - CLI, GitHub app, or something else?
> 
> ## AI partner's thoughts (not taken up)
> - The deploy failed at the moment of merging. Cleanup makes that rarer; a check at merge time would address it directly, and may be a GitHub setting rather than a tool.
> - Since it was the wrong branch, cleanup does help after all: fewer wrong ones to pick. The risky ones are mostly those with unmerged work, which are also the ones that need a person to decide.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. One thing first: the spec will rest on that 50, which is still a guess, so I'd run the count on one repo before the grilling, or at least bring it up early. I know grill-with-docs only from memory and haven't checked it: as I recall, it questions you about a plan and writes down the terms and decisions as they settle. So I've left the open questions open for it to work on.

```markdown
# Brief: stale git branches across our team's repos

Grill me on this before anything is specced or built. Items marked as a
leaning, guess or suggestion are not decisions. Please don't treat them as such.

## Starting idea
A tool that finds stale git branches across all our team's repos and nudges
the owners to clean them up.

## Why
Last month a deploy failed because someone merged an old branch by mistake.
It was the wrong branch altogether, not the right one out of date.

## Decided
Nothing yet, including the shape.

## Leaning
- A CLI, maybe a GitHub app later. Not sure.

## Guess, unchecked
- Most people on the team have about 50 stale branches each.

## Suggested by an AI partner, not adopted
- Treat already-merged branches (safe to delete, perhaps without asking)
  separately from those with unmerged work (riskier, need a person to decide).
- A nudge listing 50 branches will be ignored; one listing a few might not be.
- A check at merge time may address the failure more directly than cleanup.
  A CLI only helps when someone runs it.

## Open questions
1. Is the goal preventing another bad merge, tidying up, or both?
   How would we know it worked?
2. Did the wrong branch go in through a pull request? What could have caught it?
3. How many stale branches are there really, and how many hold unmerged work?
4. What counts as "stale"? Age, merged or not, open pull request?
5. Do we squash-merge? If so, git shows finished branches as unmerged.
6. Who is the "owner"? The last committer? What if they have left?
7. What happens when a nudge is ignored? May the tool ever delete,
   and can a deletion be undone?
8. CLI, GitHub app, scheduled job, or existing GitHub settings?
   Is there a tool that already does enough? (Not researched.)
```

Question 1 is the one I'd fight over first, because most of the others follow from it. `IDEA.md` has the notes behind this if you want to come back to them.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a failed deploy last month (November 2026), because someone merged an old branch by mistake. So not just clutter. It was the wrong branch altogether, not the right one out of date.
> 
> ## How it stands
> - 2026-12-25: ready to spec it, taking a handoff brief into Matt Pocock's grill-with-docs workflow. The open questions below go with it, unanswered.
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - Did the wrong branch go in through a pull request or not?
> - How many stale branches are there really, and how many hold work that never reached main?
> - CLI, GitHub app, or something else?
> 
> ## AI partner's thoughts (not taken up)
> - The deploy failed at the moment of merging. Cleanup makes that rarer; a check at merge time would address it directly, and may be a GitHub setting rather than a tool.
> - Since it was the wrong branch, cleanup does help after all: fewer wrong ones to pick. The risky ones are mostly those with unmerged work, which are also the ones that need a person to decide.

## Turn 5

**Person:** thanks, that's what I needed. I'll paste it into grill-with-docs and probably run the count on one repo first.

**Assistant:** Good order to do it in. You came in with a tool for clearing clutter, and it turned out to be about one bad merge. The failed deploy is the best thing you brought: it's something to hold every feature up against, by asking whether it would have stopped that.

Still open are how many of those branches hold real unmerged work, which your count should start to show, and whether the fix belongs in cleanup or at the moment of merging. If the count comes back small, or a GitHub setting turns out to cover it, dropping the tool is a perfectly good result too.

The notes in `IDEA.md` are up to date. Good luck with the grilling!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: a failed deploy last month (November 2026), because someone merged an old branch by mistake. So not just clutter. It was the wrong branch altogether, not the right one out of date.
> 
> ## How it stands
> - 2026-12-25: ready to spec it, taking a handoff brief into Matt Pocock's grill-with-docs workflow. The open questions below go with it, unanswered.
> - Next: probably run the count on one repo first. Not done yet.
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - Did the wrong branch go in through a pull request or not?
> - How many stale branches are there really, and how many hold work that never reached main?
> - CLI, GitHub app, or something else?
> - Added in the handoff brief: is the goal preventing another bad merge, tidying up, or both? What counts as stale? Do we squash-merge? Who owns a branch whose author has left? What happens when a nudge is ignored? Is there already a tool that does enough?
> 
> ## AI partner's thoughts (not taken up)
> - The deploy failed at the moment of merging. Cleanup makes that rarer; a check at merge time would address it directly, and may be a GitHub setting rather than a tool.
> - Since it was the wrong branch, cleanup does help after all: fewer wrong ones to pick. The risky ones are mostly those with unmerged work, which are also the ones that need a person to decide.
