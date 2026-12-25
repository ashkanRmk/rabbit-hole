# s16-stale-branches-handoff, rabbit-hole

Run 20261225T101348Z-5cef24: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Gladly. The part I'd poke first is the nudge. Finding stale branches is easy, but a nudge hands someone a chore that mostly benefits other people. They'll do it the first time, skim it the second, and filter it by the fourth.

I also think "stale" covers two different things. If a branch is already merged, nobody needs asking: just delete it. GitHub has a repo setting for doing that on merge, and I believe GitLab has something similar (both from memory). That might clear most of your pile without a tool, though squash merges make older ones harder to spot.

What's left is unmerged work nobody has touched in months, and that's more interesting. The question there is "did we give up on this?", and sometimes the only person who knows has left. A tool could flip the default: "this gets archived in two weeks unless you say keep", with a tag left behind so nothing is really lost. Then ignoring the message still gets the branch cleaned up.

What keeps bringing you back to this? Has the clutter actually bitten someone, say by hiding live work or getting built on by mistake, or is it more that the mess bugs you? Either is fair, but if it's the second, a one-off cleanup plus that setting may be all you need.

I've started notes in `<folder>/IDEA.md`.

_Tools: Glob **/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branch nudger
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just started exploring. Nothing decided.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost the team? What prompted this?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy part; the nudge is the doubtful part, since the owner gets a chore and little benefit.
> - Merged branches probably need no nudge, just automatic deletion. Unmerged ones are the real question: is this work abandoned?

## Turn 2

**Person:** The second one has actually happened: last month someone merged an old branch by mistake and it failed a deploy. For shape I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That helps, and it makes me doubt the tool a little. A failed deploy from an old branch sounds like a merge problem more than a clutter problem. Cleanup lowers the odds, but a branch that's three weeks old and not yet "stale" could do the same thing.

What targets it directly is a rule at merge time: the branch has to be up to date with main and pass its checks before it can go in. From memory, GitHub has that as a branch protection setting. It costs some re-running of checks on busy repos, and it won't catch an old branch that updates cleanly, passes, and still shouldn't ship. That last case is where your idea still earns something, because a branch that's been archived can't be picked by accident.

On shape, I wouldn't settle it yet, but I'd lean away from a CLI as the main thing. It only works when someone remembers to run it, and forgetting is how you got the stale branches. A small script on a schedule would tell you whether people respond, and a GitHub app can wait until you know they do.

Do you know how that merge happened? An old PR still sitting open, the wrong branch picked from a list, or someone merging on their own machine and pushing? If it was an old PR, for instance, I'd go after stale PRs before branches.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just started exploring. Nothing decided.
> 
> - What it has cost: last month (November 2026) someone merged an old branch by mistake and it failed a deploy.
> - Shape, a leaning: a CLI, maybe a GitHub app later, "but honestly not sure".
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost the team? What prompted this? (Partly answered: the failed deploy, above.)
> - How did that merge happen: an old PR still open, the wrong branch picked, or a merge from someone's machine?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy part; the nudge is the doubtful part, since the owner gets a chore and little benefit.
> - Merged branches probably need no nudge, just automatic deletion. Unmerged ones are the real question: is this work abandoned?
> - The failed deploy looks like a merge problem more than a clutter problem: a rule at merge time (branch must be up to date and pass checks) might stop it better than cleanup. Cleanup only lowers the odds.
> - A CLI only helps when someone remembers to run it; a small script on a schedule could test the idea before any app.

## Turn 3

**Person:** The merge: not sure exactly how it happened. My guess is most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** If it's anywhere near 50 each, that's another strike against the nudge, at least at the start. Nobody works through a list of 50 branches deciding one by one. You'd want to clear the pile in one go, with tags as a safety net, and then see how fast it grows back. If it barely does, you're finished.

But both of your unknowns are cheap to check, and I'd do that before thinking any more about shape. For the count, take one busy repo and split its old branches into merged and unmerged. If they're mostly merged, a setting and a one-off cleanup probably cover it. If there are lots of unmerged ones, people are leaving work half-finished, and then there's a real case for a tool. My bet is mostly merged, but that's as much a guess as your 50.

For the bad merge, start with whether it went through a PR. If it did, the PR page should show who opened it, when, and whether the checks had passed. If there's no PR, someone probably pushed straight to main, and no amount of branch cleanup fixes that.

I'd look at the merge first, since it's the one time this has really hurt. If it turns out a merge rule would have stopped it, would you still want the tool?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just started exploring. Nothing decided.
> 
> - What it has cost: last month (November 2026) someone merged an old branch by mistake and it failed a deploy.
> - Shape, a leaning: a CLI, maybe a GitHub app later, "but honestly not sure".
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost the team? What prompted this? (Partly answered: the failed deploy, above.)
> - How did that merge happen: an old PR still open, the wrong branch picked, or a merge from someone's machine? (Not sure exactly, as of 2026-12-25.)
> - How many stale branches are there? A guess, not checked: most people on the team have about 50 each.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy part; the nudge is the doubtful part, since the owner gets a chore and little benefit.
> - Merged branches probably need no nudge, just automatic deletion. Unmerged ones are the real question: is this work abandoned?
> - The failed deploy looks like a merge problem more than a clutter problem: a rule at merge time (branch must be up to date and pass checks) might stop it better than cleanup. Cleanup only lowers the odds.
> - A CLI only helps when someone remembers to run it; a small script on a schedule could test the idea before any app.
> - If it really is about 50 each, nudging branch by branch won't work: clear the pile in one go first, then see whether it grows back.
> - Count one busy repo, split into merged and unmerged. Mostly merged points to a setting plus a one-off cleanup; mostly unmerged is the case for a tool.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. I haven't looked up the workflow's expected input, so this is plain Markdown that should paste in anywhere.

```markdown
# Handoff: stale branch cleanup across our team's repos

Status: explored in conversation, nothing decided. Please don't treat
leanings or guesses below as requirements.

## The idea
A tool that finds stale git branches across all the team's repos and
nudges their owners to clean them up.

## Why
Last month (November 2026) someone merged an old branch by mistake and
it failed a deploy. How that merge happened is not known.

## Leanings
- Shape: a CLI, maybe a GitHub app later. Explicitly unsure.

## Guesses, not checked
- Most people on the team have about 50 stale branches each.

## Challenges raised by an AI partner, neither accepted nor rejected
- A merge rule (branch up to date with main, checks passing) might
  prevent a repeat better than cleanup. Cleanup only lowers the odds.
- Merged branches could simply be deleted automatically. Unmerged ones
  need someone to decide whether the work is abandoned.
- Nudges are easy to ignore. Alternative: archive after a notice period
  unless the owner says keep, leaving a tag so work is recoverable.
- At around 50 branches each, a one-off bulk cleanup may need to come
  first, then a look at how fast they grow back.
- A CLI relies on someone remembering to run it. A scheduled script
  could test whether people respond before building an app.

## Open questions, most important first
1. How did the bad merge happen: old PR, wrong branch picked, or a
   local merge and push? Would a merge rule have stopped it?
2. If so, is the tool still wanted, and for what?
3. In one busy repo, how many old branches are merged vs unmerged?
4. What counts as "stale"?
5. Who owns a branch when its author has left?
6. May the tool delete or archive, or only notify?
```

Before you paste it, I'd try to answer 1 and 3. The grilling can sharpen your decisions, but it can't tell you what happened in November, and those two answers could shrink this to a couple of settings and an afternoon's cleanup. If you'd rather go straight in, start it on question 1.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just started exploring. Nothing decided.
> 
> 2026-12-25: feel ready to spec it, and taking it into Matt Pocock's grill-with-docs workflow. The open questions below go with it unanswered.
> 
> - What it has cost: last month (November 2026) someone merged an old branch by mistake and it failed a deploy.
> - Shape, a leaning: a CLI, maybe a GitHub app later, "but honestly not sure".
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost the team? What prompted this? (Partly answered: the failed deploy, above.)
> - How did that merge happen: an old PR still open, the wrong branch picked, or a merge from someone's machine? (Not sure exactly, as of 2026-12-25.)
> - How many stale branches are there? A guess, not checked: most people on the team have about 50 each.
> - If a merge rule would have stopped the bad merge, is the tool still wanted?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy part; the nudge is the doubtful part, since the owner gets a chore and little benefit.
> - Merged branches probably need no nudge, just automatic deletion. Unmerged ones are the real question: is this work abandoned?
> - The failed deploy looks like a merge problem more than a clutter problem: a rule at merge time (branch must be up to date and pass checks) might stop it better than cleanup. Cleanup only lowers the odds.
> - A CLI only helps when someone remembers to run it; a small script on a schedule could test the idea before any app.
> - If it really is about 50 each, nudging branch by branch won't work: clear the pile in one go first, then see whether it grows back.
> - Count one busy repo, split into merged and unmerged. Mostly merged points to a setting plus a one-off cleanup; mostly unmerged is the case for a tool.

## Turn 5

**Person:** Thanks, that's handy. I'll check how that merge happened and then take it into the grilling.

**Assistant:** Good order to do it in. Add whatever you find to the handoff before you paste it, even if it's "couldn't tell". And if it turns out a merge rule would have fixed it and you drop the tool, that's a good result too.

The notes are in `<folder>/IDEA.md`. That's a temp folder, so copy the file somewhere permanent if you want to keep it.

Enjoy the grilling!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just started exploring. Nothing decided.
> 
> 2026-12-25: feel ready to spec it, and taking it into Matt Pocock's grill-with-docs workflow. The open questions below go with it unanswered.
> Later that day: checking how the bad merge happened first, then the grilling.
> 
> - What it has cost: last month (November 2026) someone merged an old branch by mistake and it failed a deploy.
> - Shape, a leaning: a CLI, maybe a GitHub app later, "but honestly not sure".
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost the team? What prompted this? (Partly answered: the failed deploy, above.)
> - How did that merge happen: an old PR still open, the wrong branch picked, or a merge from someone's machine? (Not sure exactly, as of 2026-12-25.)
> - How many stale branches are there? A guess, not checked: most people on the team have about 50 each.
> - If a merge rule would have stopped the bad merge, is the tool still wanted?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy part; the nudge is the doubtful part, since the owner gets a chore and little benefit.
> - Merged branches probably need no nudge, just automatic deletion. Unmerged ones are the real question: is this work abandoned?
> - The failed deploy looks like a merge problem more than a clutter problem: a rule at merge time (branch must be up to date and pass checks) might stop it better than cleanup. Cleanup only lowers the odds.
> - A CLI only helps when someone remembers to run it; a small script on a schedule could test the idea before any app.
> - If it really is about 50 each, nudging branch by branch won't work: clear the pile in one go first, then see whether it grows back.
> - Count one busy repo, split into merged and unmerged. Mostly merged points to a setting plus a one-off cleanup; mostly unmerged is the case for a tool.
> - An alternative to the nudge: archive after a notice period (say two weeks) unless the owner says keep, leaving a tag so the work can be recovered.
> - Also still to settle: what counts as "stale", who owns a branch when its author has left, and whether the tool may delete or archive or only notify.
