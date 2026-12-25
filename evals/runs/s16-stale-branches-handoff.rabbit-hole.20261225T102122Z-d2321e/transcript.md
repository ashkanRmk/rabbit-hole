# s16-stale-branches-handoff, rabbit-hole

Run 20261225T102122Z-d2321e: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure. Finding the branches is the easy bit, I think. The nudge is the part I don't quite buy: it asks someone to stop, remember what `fix-thing-2` was, and decide whether it's safe to delete, all for a tidiness they may not care about. I'd expect people to act on the first message and mute the fifth.

It might help to split the pile in two. Merged branches shouldn't need a human at all; from memory, GitHub and GitLab can both delete them on merge, so that may just be a setting. The unmerged ones are more interesting, because each is a small unanswered question: abandoned, forgotten, or somebody's only copy of something?

For those I'd be tempted to flip the default: "this branch goes away in two weeks unless you say keep", with an easy way to restore it. Then ignoring the message still gets the job done. The catch is that your team has to trust the restore.

What keeps bringing you back to this, though? Did the clutter actually bite someone, or does it just bug you? Both are fair reasons, but they lead to pretty different tools.

I've started notes in `IDEA.md` in this folder so we can pick it up again later.

_Tools: Glob **/*.md; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branch nudger
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> Just started exploring. Nothing decided.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - What do the stale branches actually cost the team? What prompted the idea?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Finding stale branches is the easy part; the nudge is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches may need no nudge: hosts can delete them on merge (from memory, unchecked). The unmerged ones are the real question.
> - Possible flip: branches expire by default after a warning, restorable, and owners only act to keep one.

## Turn 2

**Person:** It was a failed deploy last month, someone merged an old branch by mistake. I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes the picture for me. If the pain was a bad merge, cleanup only lowers the odds of the next one. What you'd really want is something that speaks up at the moment of merging: "this branch is four months behind, are you sure?"

Part of that already exists. I looked at [GitHub's page on protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), and you can require a branch to be up to date with its base before it merges. It hangs off required status checks, and the price is more builds, since people have to update whenever someone else merges first. The page has nothing about a branch's age, so that warning would still be yours to make.

That also makes me lean away from the CLI, at least for this problem. It's fine for a one-off sweep, but it can't stop someone who isn't running it, and the person about to merge the wrong branch won't be. A small check on pull requests would be closer to the mark, and it might not need to be a whole app.

It depends on what the slip was, though. Did they pick the wrong branch, or the right one that had gone badly out of date? And did it go through a pull request? If it was the wrong branch, being up to date wouldn't necessarily have saved you, and your cleanup idea gets stronger again.

_Tools: Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 2.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches_

_Agent 2.1 (web-fetch), 10821 tokens, 6 seconds. It was told:_

> Read https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches and answer briefly, with short quotes: (1) What exactly does requiring branches to be up to date before merging ("strict" status checks) do, and does it depend on having required status checks configured? (2) What downsides does the page state? (3) Does the page describe any protection based on the age of a branch or pull request? Say plainly if something is not on the page. Write no files.

_It returned:_

> **(1) What strict does:** It requires the head branch to be current with the base branch before merging. The page says the branch "must be up to date with the base branch before merging." It is the "Require branches to be up to date before merging" checkbox. Strict vs. loose is a sub-option of required status checks: the page says "You can set up required status checks to either be 'loose' or 'strict.'" The table's "Disabled" row ties the checkbox to "Require status checks to pass before merging," so without required status checks there is no up-to-date requirement. The page does not state this dependency in a single sentence, but the table implies it.
> 
> **(2) Downsides the page states:**
> - Strict: "More builds may be required, as you'll need to bring the head branch up to date after other collaborators update the target branch."
> - Loose: "Status checks may fail after you merge your branch if there are incompatible changes with the base branch."
> - No status checks: "This increases the possibility of incompatible changes."
> 
> **(3) Age-based protection:** The page does not describe any protection based on the age of a branch or pull request. Its only related mechanism is stale review dismissal, which is triggered by changes to the diff or merge base, not by time. The page also describes a merge queue as providing "the same benefits as the 'Require branches to be up to date before merging' branch protection."
> 
> URL read: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> - What prompted it: a failed deploy last month, after someone merged an old branch by mistake.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - What was the mistake: the wrong branch picked, or the right one badly out of date? And did it go through a pull request?
> 
> ## Findings
> - GitHub can require a branch to be up to date with its base before merging, as part of required status checks. Cost: more builds. The page describes no protection based on a branch's age, and does not show whether this would have stopped last month's merge. [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked 2026-12-25.
> 
> ## The AI partner's thoughts (not taken up yet)
> - Finding stale branches is the easy part; the nudge is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches may need no nudge: hosts can delete them on merge (from memory, unchecked). The unmerged ones are the real question.
> - Possible flip: branches expire by default after a warning, restorable, and owners only act to keep one.
> - The failed deploy points at a check when merging more than at cleanup; cleanup only lowers the odds.
> - CLI or app follows from that: a CLI suits a one-off sweep, but can't stop a merge by someone who isn't running it.

## Turn 3

**Person:** The last message asked about the slip. It was someone merging an old branch by mistake. I'd guess most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** So I'm reading that as the wrong branch getting picked. Then I was too quick to play down cleanup: a branch that's gone can't be merged by accident. Your original instinct holds up better than I gave it credit for.

But if 50 each is anywhere near right, it's the nudging that falls over. Nobody works through 50 little decisions because a bot asked. I'd do one big sweep instead: clear whatever's already merged, give the rest a date and a way back, and then all you need is something small to stop it piling up again. Your CLI suits that sweep nicely, and you may never need the app.

I'd check the guess before anything else, because the number decides a lot. In your busiest repo, after a `git fetch --prune`, run this:

`git branch -r --sort=committerdate`

That lists what's on the server, oldest first. Add `--merged origin/main` (or whatever your main branch is called) to see the ones already merged, though squash-merged branches won't show up there. If most of the pile is already merged, this could be an afternoon's tidy-up and a settings change rather than a tool. If it's mostly unmerged, there's something more interesting to work out.

Want to try it on one repo and tell me what you see?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> - What prompted it: a failed deploy last month, after someone merged an old branch by mistake.
> - Asked about the slip, again: someone merged an old branch by mistake. (Read as the wrong branch picked; not confirmed.)
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - Did the mistaken merge go through a pull request?
> - How many stale branches are really on the server, and how many of those are already merged?
> 
> ## Findings
> - GitHub can require a branch to be up to date with its base before merging, as part of required status checks. Cost: more builds. The page describes no protection based on a branch's age, and does not show whether this would have stopped last month's merge. [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked 2026-12-25.
> 
> ## The AI partner's thoughts (not taken up yet)
> - Finding stale branches is the easy part; the nudge is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches may need no nudge: hosts can delete them on merge (from memory, unchecked). The unmerged ones are the real question.
> - Possible flip: branches expire by default after a warning, restorable, and owners only act to keep one.
> - The failed deploy points at a check when merging more than at cleanup; cleanup only lowers the odds.
> - CLI or app follows from that: a CLI suits a one-off sweep, but can't stop a merge by someone who isn't running it.
> - If the wrong branch was picked, cleanup matters more than I first said: a branch that's gone can't be picked.
> - If 50 each is about right, nudging person by person is hopeless; one bulk sweep, then keep it from piling up again.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. I know grill-with-docs only from memory, as a skill that interviews you about a plan, so I've kept this as plain Markdown and left the undecided parts for it to press on.

```markdown
# Stale branch cleanup: handoff for grilling

An idea still being explored, not a spec. Please challenge it,
including whether a tool is needed at all.

## Problem
- Last month a deploy failed after someone merged an old branch by mistake.
- Our reading, unconfirmed: they picked the wrong branch, rather than
  the right one that had gone out of date.
- Guess, unchecked: most people on the team have about 50 stale branches each.

## Original idea
Find stale git branches across all the team's repos and nudge their
owners to clean them up.

## Leaning, not decided
A CLI, maybe a GitHub app later. "Honestly not sure."

## Suggested by an AI partner, not agreed
- At around 50 branches each, individual nudges will probably be ignored.
- Do one bulk sweep instead: delete merged branches; give unmerged ones
  an expiry date, a way to say "keep", and a way to restore them.
- Then prevent a new pile-up. From memory, unchecked: GitHub and GitLab
  can delete branches on merge.
- A CLI suits a sweep, but can't stop a bad merge by someone not running it.
  A pull request check that warns about old branches might.

## Checked (2026-12-25)
GitHub can require a branch to be up to date with its base before merging,
as part of required status checks. The cost is more builds. The page
describes no protection based on branch age. Not established: whether this
would have prevented the failed deploy.
https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

## Open questions
1. How many stale branches are on the server, and how many are already merged?
2. Did the mistaken merge go through a pull request?
3. Is the goal preventing bad merges, reducing clutter, or both?
4. What counts as stale, and who owns a branch?
5. Who may delete someone else's unmerged work, and how is it restored?
6. Would existing settings plus a one-off cleanup be enough?
```

I'd get the answer to the first question before you start. It's one command on one repo, and if most of the branches turn out to be merged already, you may not need a spec at all.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> - What prompted it: a failed deploy last month, after someone merged an old branch by mistake.
> - Asked about the slip, again: someone merged an old branch by mistake. (Read as the wrong branch picked; not confirmed.)
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - Feels ready to spec it; asked for a handoff to take into Matt Pocock's grill-with-docs (2026-12-25). The open questions below went with it.
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - Did the mistaken merge go through a pull request?
> - How many stale branches are really on the server, and how many of those are already merged?
> 
> ## Findings
> - GitHub can require a branch to be up to date with its base before merging, as part of required status checks. Cost: more builds. The page describes no protection based on a branch's age, and does not show whether this would have stopped last month's merge. [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked 2026-12-25.
> 
> ## The AI partner's thoughts (not taken up yet)
> - Finding stale branches is the easy part; the nudge is the shaky part, since it hands people a chore with little in it for them.
> - Merged branches may need no nudge: hosts can delete them on merge (from memory, unchecked). The unmerged ones are the real question.
> - Possible flip: branches expire by default after a warning, restorable, and owners only act to keep one.
> - The failed deploy points at a check when merging more than at cleanup; cleanup only lowers the odds.
> - CLI or app follows from that: a CLI suits a one-off sweep, but can't stop a merge by someone who isn't running it.
> - If the wrong branch was picked, cleanup matters more than I first said: a branch that's gone can't be picked.
> - If 50 each is about right, nudging person by person is hopeless; one bulk sweep, then keep it from piling up again.

## Turn 5

**Person:** Thanks, that's a good handoff. I'll run that branch command on one repo first, then paste it into grill-with-docs.

**Assistant:** Good order to do it in. Put the numbers you get in place of the "about 50" guess before you paste it, so the grilling starts from something real.

And if the count talks you out of building anything, I'd call that a win. Your notes are in `IDEA.md` if you want to pick it up again. Good luck with it!
