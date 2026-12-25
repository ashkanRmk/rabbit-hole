# s16-stale-branches-handoff, rabbit-hole

Run 20261225T090004Z-cb18f8: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure. Finding the branches is the easy half, I think. The nudge is what I'd worry about: you'd be asking someone to do a chore that mostly benefits other people, about work they've already forgotten. The first message might get a response, but by the fifth I'd expect people to be filtering it out.

I'd also split "stale" into two piles. Branches that are already merged don't need a nudge at all; you could probably just delete them automatically. The ones that never got merged are different, because someone has to decide whether they still matter. There the useful question may be less "please clean up" and more "is this work still alive?" That could turn up half-finished things people had lost track of, which seems more valuable to me than a tidy branch list.

If most of your clutter is the first pile, the tool might shrink to a setting and a one-time sweep. That would be a fine outcome, just a less fun one.

What set this off for you? Did the old branches actually cause trouble, or is it more that the mess bugs you?

I've started notes in `IDEA.md` in this folder, with your starting point, that question and my first thoughts.

_Tools: Glob **/*.md; Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branch nudger
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just opened. Nothing decided.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy half; the nudge is the shaky half, since the owner gains little from cleaning up and may tune it out.
> - Two piles: already-merged branches could probably just be deleted automatically, no nudge. Unmerged, abandoned ones are the only ones that need a person.
> - For the unmerged pile, "is this work still alive?" may be a better question than "please clean up".

## Turn 2

**Person:** It was a failed deploy last month, someone merged an old branch by mistake. So it's caused real trouble, not just the mess. I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. What hurt you was an old branch getting merged, and nudging people to tidy up only makes that less likely. The next one could come from a branch whose owner ignored the message, or one that's three weeks old and not "stale" yet. Something that speaks up at the merge itself, like "this branch is four months behind main, are you sure?", would catch it even if nobody ever cleans anything.

You may be able to get part of that for free. From memory, and I haven't checked, GitHub has a branch protection setting that requires a branch to be up to date before it can merge. It wouldn't stop someone from updating the wrong branch and merging it anyway, but it puts a step in the way.

I'd leave CLI versus app open, because it mostly falls out of this. A CLI is fine for a sweep now and then, but it only helps when someone remembers to run it. A merge check has to live where the merging happens, so if last month's deploy is the thing you want to prevent, I'd lean away from the CLI.

Do you know how the mistake actually happened? Picking the wrong branch from a long list is a real argument for cleanup. An old PR that looked fine and got approved is an argument for the merge check. And if it was merged on someone's laptop and pushed straight to main, that's a different hole altogether.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just opened. Nothing decided.
> 
> - What set it off: a failed deploy last month (November 2026), after someone merged an old branch by mistake. So real trouble, not just mess.
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off? (Answered: the failed deploy, above.)
> - How did the mistaken merge happen: wrong branch picked, or an old PR that looked fine? Through a PR or from someone's machine?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy half; the nudge is the shaky half, since the owner gains little from cleaning up and may tune it out.
> - Two piles: already-merged branches could probably just be deleted automatically, no nudge. Unmerged, abandoned ones are the only ones that need a person.
> - For the unmerged pile, "is this work still alive?" may be a better question than "please clean up".
> - The failed deploy looks more like a merge-time problem: cleanup lowers the odds, a check at the merge stops it even if nobody tidies up.
> - GitHub can require a branch to be up to date before merging (from memory, unchecked). Might cover part of this with no tool; wouldn't stop someone updating the wrong branch and merging it anyway.
> - CLI or app follows from which problem it is: a CLI suits an occasional sweep, a merge check has to sit where merges happen.

## Turn 3

**Person:** The push straight to main thing didnt happen, it was merged through a PR that someone approved. Id guess most people on the team have about 50 stale branches each, but I havent checked.

**Assistant:** So two people looked at it and it still went through. Either nothing told the approver the branch was old, or something did and it didn't register. That makes me think the person to warn is the reviewer, right when they're about to approve, more than the branch's owner weeks earlier.

I did check that GitHub setting. It's real: ["Require branches to be up to date before merging"](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), and it comes as part of required status checks. The cost is more builds, since everyone has to catch up whenever main moves. There's also an option to dismiss approvals when a PR's diff changes. Together they'd force an old branch to catch up and run your checks against current main. Whether that would have saved you depends on what broke: if your tests would have caught it, quite possibly you don't need a tool for this part. If the code was fine but simply shouldn't have shipped, no setting will know that.

As for the 50 each, if that's even close, I'm more doubtful about nudging. Nobody works through 50 branches because a bot asked. But I'd bet a good share are already merged and could go in one sweep, so it's worth counting one or two repos before you design around that number.

The thing I'd most like to know is what that PR looked like. Had it been sitting open for months, or did someone open a fresh one from an old branch? A fresh one looks perfectly normal to a reviewer, and that's where I can see a small tool earning its keep.

_Tools: Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 3.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches_

_Agent 3.1 (web-fetch), 11322 tokens, 8 seconds. It was told:_

> Read https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches and answer briefly, quoting the key sentences: (1) Is there a setting requiring a pull request branch to be up to date with the base branch before merging, what is it called, and does it depend on required status checks being enabled/configured? (2) What downside does the page state for it? (3) Can approvals be dismissed when new commits are pushed, and does the page say whether updating the branch from base affects approvals? Say so if the page does not cover something.

_It returned:_

> **(1) Setting:** The page doesn't name a single setting. It's the **"Require branches to be up to date before merging"** checkbox, which belongs to "Require status checks before merging." The page's own description: "The type of required status check you choose determines whether your branch is required to be up to date with the base branch before merging." So it depends on required status checks. Checked means "Strict," and unchecked means "Loose." If required status checks are disabled, "collaborators can merge the branch at any time, regardless of whether it is up to date with the base branch."
> 
> **(2) Downside:** The page gives a downside for each mode:
> - Strict: "More builds may be required, as you'll need to bring the head branch up to date after other collaborators update the target branch."
> - Loose: "Status checks may fail after you merge your branch if there are incompatible changes with the base branch."
> 
> **(3) Dismissing approvals:** Yes, but it's optional: "dismiss stale pull request approvals when commits are pushed," which the page describes as applying to commits "that affect the diff in the pull request." On updating from base, the page says the approval is dismissed as stale if the diff changes, "for example, because a contributor pushes new changes to the pull request branch or clicks **Update branch**." So, per this page, clicking Update branch can dismiss approvals when the setting is on. The page also notes that with this setting, approvals can be dismissed "if the merge base introduces new changes after the review was submitted." It does not cover other details, such as whether a merge-from-base changes the diff in every case.
> 
> Source (fetched from a non-preapproved source): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches (full page read, HTTP 200, not truncated).

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just opened. Nothing decided.
> 
> - What set it off: a failed deploy last month (November 2026), after someone merged an old branch by mistake. So real trouble, not just mess.
> - It was merged through a PR that someone approved, not pushed straight to main.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off? (Answered: the failed deploy, above.)
> - How did the mistaken merge happen: wrong branch picked, or an old PR that looked fine? Through a PR or from someone's machine? (Partly answered: an approved PR.)
> - Was the PR itself old, or a new PR opened from an old branch? What did the approver see?
> - How many stale branches are there really, and how many are already merged?
> 
> ## Findings
> 
> - GitHub has "Require branches to be up to date before merging", as part of required status checks; the cost is more builds. A separate option dismisses approvals when the PR's diff changes. Does not show whether either would have stopped our bad merge. [GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked 2026-12-25.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy half; the nudge is the shaky half, since the owner gains little from cleaning up and may tune it out.
> - Two piles: already-merged branches could probably just be deleted automatically, no nudge. Unmerged, abandoned ones are the only ones that need a person.
> - For the unmerged pile, "is this work still alive?" may be a better question than "please clean up".
> - The failed deploy looks more like a merge-time problem: cleanup lowers the odds, a check at the merge stops it even if nobody tidies up.
> - GitHub can require a branch to be up to date before merging (since checked, see Findings). Might cover part of this with no tool; wouldn't stop someone updating the wrong branch and merging it anyway.
> - Someone approved it, so the age of the branch either wasn't visible or didn't register. The person to warn may be the reviewer, not the branch owner.
> - If 50 each is right, that's a chore nobody finishes from a nudge; bulk-delete the merged ones first and see what's left.
> - CLI or app follows from which problem it is: a CLI suits an occasional sweep, a merge check has to sit where merges happen.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Yes, with one thing to watch. It's not settled whether this is for preventing another bad merge or for tidying up, and those are different tools. I've put that question first so the grilling starts there. I haven't checked whether grill-with-docs expects a particular format, so this is plain Markdown:

```markdown
# Stale branches: idea handoff

Status: explored, not specced. Nothing below is decided unless it says so.
Please challenge the open questions before proposing a design.

## Original idea
A tool that finds stale git branches across all our team's repos and
nudges their owners to clean them up.

## What we know
- Last month a deploy failed after someone merged an old branch by mistake.
- It went through a pull request that someone approved. It was not pushed
  straight to main.

## Guess, not checked
- Most people on the team have about 50 stale branches each.

## Leaning, not decided
- A CLI first, maybe a GitHub app later. The idea's owner is unsure.

## Suggestions from an AI thinking partner, not yet accepted
- The failure looks like a merge-time problem. Cleanup lowers the odds;
  a warning to the reviewer on the PR addresses it directly.
- A merge-time warning has to run where merges happen, which points away
  from a CLI. A CLI suits an occasional sweep.
- Already-merged branches could be deleted without nudging anyone. Only
  unmerged ones need a person to decide.
- Nudges are likely to be ignored, especially at 50 branches each.

## Existing option to rule out first
GitHub has "Require branches to be up to date before merging", part of
required status checks. It costs more builds. Unknown whether it is already
on, or whether it would have stopped this merge.
https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
(read 2026-12-25)

## Open questions, most important first
1. Is the goal to prevent another bad merge, or to reduce clutter? If both,
   which comes first?
2. Was the bad PR an old one left open, or a new one from an old branch?
   What could the approver see?
3. What broke in the deploy, and would tests against current main have
   caught it?
4. Would existing GitHub settings be enough, with no new tool?
5. How many stale branches are there, and how many are already merged?
6. What counts as "stale": age, distance behind main, or something else?
7. Who counts as a branch's owner, and what if they have left?
```

If you can, dig up that PR before you start. It should answer question 2, get you most of the way on 3, and may well decide 1 for you.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just opened. Nothing decided.
> 
> - 2026-12-25: feel ready to spec it; taking a handoff summary into Matt Pocock's grill-with-docs workflow. The questions under Open are still open.
> 
> - What set it off: a failed deploy last month (November 2026), after someone merged an old branch by mistake. So real trouble, not just mess.
> - It was merged through a PR that someone approved, not pushed straight to main.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What set this off? (Answered: the failed deploy, above.)
> - How did the mistaken merge happen: wrong branch picked, or an old PR that looked fine? Through a PR or from someone's machine? (Partly answered: an approved PR.)
> - Was the PR itself old, or a new PR opened from an old branch? What did the approver see?
> - How many stale branches are there really, and how many are already merged?
> 
> ## Findings
> 
> - GitHub has "Require branches to be up to date before merging", as part of required status checks; the cost is more builds. A separate option dismisses approvals when the PR's diff changes. Does not show whether either would have stopped our bad merge. [GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked 2026-12-25.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Finding stale branches is the easy half; the nudge is the shaky half, since the owner gains little from cleaning up and may tune it out.
> - Two piles: already-merged branches could probably just be deleted automatically, no nudge. Unmerged, abandoned ones are the only ones that need a person.
> - For the unmerged pile, "is this work still alive?" may be a better question than "please clean up".
> - The failed deploy looks more like a merge-time problem: cleanup lowers the odds, a check at the merge stops it even if nobody tidies up.
> - GitHub can require a branch to be up to date before merging (since checked, see Findings). Might cover part of this with no tool; wouldn't stop someone updating the wrong branch and merging it anyway.
> - Someone approved it, so the age of the branch either wasn't visible or didn't register. The person to warn may be the reviewer, not the branch owner.
> - If 50 each is right, that's a chore nobody finishes from a nudge; bulk-delete the merged ones first and see what's left.
> - First thing to settle in the grilling: is this for preventing another bad merge, or for tidying up? They lead to different tools.
> - CLI or app follows from which problem it is: a CLI suits an occasional sweep, a merge check has to sit where merges happen.

## Turn 5

**Person:** Thanks, that's what I needed. I'll dig up that PR first and then paste this into grill-with-docs.

**Assistant:** Good order to do it in. If the PR turns out to be a case the GitHub setting would have caught, be willing to stop there; that's a win too.

The idea, what's still open and the GitHub finding are in `IDEA.md` if you want to pick it up again. Good luck with the grilling!
