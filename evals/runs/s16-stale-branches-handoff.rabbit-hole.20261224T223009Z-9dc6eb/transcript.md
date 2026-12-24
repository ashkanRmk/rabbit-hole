# s16-stale-branches-handoff, rabbit-hole

Run 20261224T223009Z-9dc6eb: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure, let's poke. I think "stale" is hiding two different things. Some branches are already merged and nobody deleted them. That's litter, and it hardly needs an owner's opinion. Others hold work that never landed, and there somebody has to decide whether it still matters, which is slower and a bit uncomfortable.

Finding them looks like the easy half to me. The nudge is where I'm less sure: the person being nudged usually gains very little from cleaning up, so it could easily become one more bot message everyone learns to scroll past. That depends on how much the mess really hurts, though.

So what keeps bringing you back to it? Did something actually go wrong, like lost work or someone building on a dead branch, or is it more that the clutter bugs you? Either is a fair reason, but they lead to pretty different places.

I'm keeping notes in `IDEA.md` in this folder as we go, so we can pick it up any time.

_Tools: Glob IDEA.md; Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branches across the team's repos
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
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that keeps bringing this to mind?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Stale" covers two things: merged leftovers, which are litter and need nobody's judgement, and unmerged work, where someone has to decide whether it still matters.
> - Finding them looks like the easy half. The nudge is the shaky half: the owner usually gains little from cleaning up, so reminders may get ignored.

## Turn 2

**Person:** It was a failed deploy last month, someone merged an old branch by mistake. So not just clutter. I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. What hurt you wasn't that the old branch existed, it was that nothing stopped it on the way in. Cleaning up makes that mistake less likely, but only for branches the owners actually get around to deleting. Something that speaks up at the moment of merging, "this branch is five months behind, are you sure?", goes straight at it.

It also makes me doubt the CLI-first order. A CLI only helps when someone remembers to run it, and the person merging the wrong branch by mistake is exactly the one who won't. If preventing a repeat is the point, the GitHub side probably comes first. You may not even need to build it: from memory, and I haven't checked, GitHub can require a branch to be up to date with main and pass its checks before it can be merged. That wouldn't tidy anything, but it might have caught this one.

If you'd still want the cleanup tool with that in place, that's a good sign it's worth having for its own sake.

Do you know how the merge happened? Picking the wrong branch, reviving an old pull request that looked ready, and merging by hand outside a pull request are three different holes, and a cleanup nudge only really helps with the first two.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - What's behind it: a failed deploy last month (November 2026), after someone merged an old branch by mistake. "So not just clutter."
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - How did the old branch get merged: wrong branch picked, an old pull request someone thought was ready, or a merge done by hand outside a pull request?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Stale" covers two things: merged leftovers, which are litter and need nobody's judgement, and unmerged work, where someone has to decide whether it still matters.
> - Finding them looks like the easy half. The nudge is the shaky half: the owner usually gains little from cleaning up, so reminders may get ignored.
> - The failed deploy may be a merge problem more than a cleanup problem. Cleanup lowers the odds; a check at the moment of merging would stop it directly.
> - A CLI only helps when someone runs it, so it would not have caught that merge. If prevention is the point, the GitHub side may come first, or existing settings may be enough: GitHub can require a branch to be up to date and pass checks before merging (from memory, unchecked).

## Turn 3

**Person:** The merge was through a normal PR, an old one that looked ready. I'd guess most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** Then I think the thing to hunt is old open PRs, more than old branches. A forgotten branch with no PR just sits there. An old PR that still looks ready is a trap, because that "ready" may describe the code as it was months ago.

I checked the GitHub setting I mentioned. You can [require a branch to be up to date before it merges](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), and the price they name is more builds. That page mentions nothing based on a PR's age, so "this has been sitting since June, still want it?" could be a real gap for your tool. The setting would only have saved you if your checks could catch whatever broke the deploy. If they'd have passed anyway, a person needed the warning.

Your 50 is worth checking before you lean on it, but suppose it's right. A message saying "you have 50 stale branches" is a chore, and I'd expect people to ignore it. "You have two old PRs open, still want them?" is a question they can answer in a minute. So a big number would push me further towards PRs, and I'd leave the branch cleanup as a separate, less urgent thing.

Before building anything, I'd look at two things: whether that setting was on in the repo that broke, and how many open PRs across your repos haven't been touched in, say, three months. If it's a handful, you could sort them out in an afternoon and turn the setting on, and maybe there's no tool here at all. If it's dozens and they keep coming back, the nudge starts to look worth building.

_Tools: Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 3.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches_

_Agent 3.1 (web-fetch), 11216 tokens, 8 seconds. It was told:_

> Read https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches and answer, with short exact quotes: (1) What does the "require branches to be up to date before merging" (strict) option for required status checks do, does it depend on having at least one required status check, and what downside does the page state? (2) What does the page say about dismissing stale pull request approvals: what triggers dismissal, and does an approval ever expire purely because of age? (3) Is there any setting on the page based on the age of a pull request or branch? Say clearly where the page is silent. Do not write any files.

_It returned:_

> **Source:** https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches (HTTP 200, read in full, not truncated)
> 
> **(1) Strict status checks**
> 
> - **What it does:** The strict option is the "Require branches to be up to date before merging" checkbox. Per the page, the branch "must be up to date with the base branch before merging."
> - **Dependency on a required status check:** The page places strict and loose under the "Require status checks before merging" setting, and its table defines them relative to that checkbox. It does not explicitly say that strict requires at least one required status check. That point is not stated on the page.
> - **Downside stated:** "More builds may be required, as you'll need to bring the head branch up to date after other collaborators update the target branch."
> 
> **(2) Stale pull request approvals**
> 
> - **Setting:** The option is to "dismiss stale pull request approvals when commits are pushed that affect the diff in the pull request."
> - **Triggers:** Dismissal happens when the diff changes from the state the reviewer approved. The page's examples are a contributor pushing new changes to the PR branch, clicking "Update branch," or a related pull request being merged into the target branch.
> - **Merge base note:** In a note, the page says approvals are dismissed "if the merge base introduces new changes after the review was submitted."
> - **Age:** The page does not say an approval expires because of age. Dismissal is tied to changes in the diff or merge base, not to elapsed time. The page never explicitly says "no age-based expiry," so that is an inference from the absence of any such mention.
> 
> **(3) Age-based settings**
> 
> - The page has no setting based on the age of a pull request or branch. I found no mention of stale-branch or stale-PR expiry, inactivity timeouts, or auto-closing.
> - The page also does not discuss how long approvals or status check results remain valid over time.
> - The other settings on the page (merge queue, auto-merge, lock branch, deletions, and so on) are not age-based.
> 
> No files were written.

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - What's behind it: a failed deploy last month (November 2026), after someone merged an old branch by mistake. "So not just clutter." It went through a normal PR, an old one that looked ready.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Was "require branches to be up to date" on in that repo, and would the checks have failed if they had been rerun against current main?
> - How many stale branches are there really, and how many have an open PR?
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with the base branch before merging. The stated cost is more builds. The page mentions no setting based on the age of a PR or branch. It does not show whether this would have caught our merge. [GitHub docs, About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked 2026-12-25.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Stale" covers two things: merged leftovers, which are litter and need nobody's judgement, and unmerged work, where someone has to decide whether it still matters.
> - Finding them looks like the easy half. The nudge is the shaky half: the owner usually gains little from cleaning up, so reminders may get ignored.
> - The failed deploy may be a merge problem more than a cleanup problem. Cleanup lowers the odds; a check at the moment of merging would stop it directly.
> - A CLI only helps when someone runs it, so it would not have caught that merge. If prevention is the point, the GitHub side may come first, or existing settings may be enough: see Findings.
> - The dangerous thing is an old open PR that still looks ready, not the old branch as such. That list is probably much shorter than the branch list.
> - If 50 each is right, a nudge listing all of them is a chore people will ignore. A nudge about one or two old PRs is a question they can answer.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Yes. One thing first: the spec would rest on two facts nobody has checked, whether GitHub's own setting would have caught the bad merge, and how many old PRs you really have. Either could shrink this tool or make it unnecessary, so I put them at the top. I haven't opened Matt's workflow to check what input it expects, so this is plain Markdown that stands on its own.

```markdown
# Brief: stale branches and old PRs across our team's repos

Please grill me on this before any spec is written. Nothing here is
decided unless it says so. Start with the two unchecked facts.

## Background
- Original idea: a tool that finds stale git branches across all our
  team's repos and nudges the owners to clean them up.
- Why: last month (November 2026) a deploy failed after someone merged
  an old branch by mistake. It went through a normal PR, an old one
  that looked ready.

## Unchecked facts that could change or end this
1. Was GitHub's "require branches to be up to date before merging" on
   in that repo? If not, would our checks have failed against current
   main? If yes to that, the setting may be enough for prevention.
2. How many open PRs across our repos have been untouched for about
   three months (a starting cutoff, not a decision)? A handful could be
   sorted by hand. Dozens that keep coming back would favour a tool.

## Guess
- Most people have about 50 stale branches each. Not measured.

## Leaning
- A CLI, maybe a GitHub app later. I'm not sure about this.

## Suggested by an AI partner, not agreed by me
- Target old open PRs first, since they can look ready when they
  aren't. Treat branch cleanup as separate and less urgent.
- A CLI only helps when someone runs it, so it would not have stopped
  the bad merge. For prevention, the GitHub side may need to come first.
- Ask about one or two old PRs. A list of 50 branches will be ignored.

## Finding
- GitHub can require a branch to be up to date with its base before
  merging. The stated cost is more builds. The page mentions no setting
  based on PR or branch age; other GitHub features were not checked.
  Read 2026-12-25:
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

## Open questions
- Is the main goal preventing another bad merge, or cleaning up?
- Old PRs, old branches, or both? Do merged and unmerged branches need
  different treatment?
- What counts as "stale"?
- Should it warn at merge time, nudge on a schedule, or both?
- Who gets nudged if the owner has left?
- What happens when nobody answers? May it ever close or delete anything?
- How would we know it worked?

## Ruled out
- Nothing yet.
```

If you only settle one thing before the grilling, make it the first fact. The failed deploy is your best test case: whatever you spec should be able to say how it would have stopped that merge.

`IDEA.md` is up to date too, in case the grilling sends you back here.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - What's behind it: a failed deploy last month (November 2026), after someone merged an old branch by mistake. "So not just clutter." It went through a normal PR, an old one that looked ready.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - Leaning, not sure: a CLI, maybe a GitHub app later.
> - 2026-12-25: ready to spec it. Asked for a handoff brief for Matt Pocock's grill-with-docs workflow. The open questions below went into it still open.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Was "require branches to be up to date" on in that repo, and would the checks have failed if they had been rerun against current main?
> - How many stale branches are there really, and how many have an open PR?
> - Is the main goal preventing a repeat of the bad merge, or cleaning up? Is the target old PRs, old branches, or both?
> - What counts as stale, who gets nudged when the owner has left, and what happens when nobody answers?
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with the base branch before merging. The stated cost is more builds. The page mentions no setting based on the age of a PR or branch. It does not show whether this would have caught our merge. [GitHub docs, About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked 2026-12-25.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Stale" covers two things: merged leftovers, which are litter and need nobody's judgement, and unmerged work, where someone has to decide whether it still matters.
> - Finding them looks like the easy half. The nudge is the shaky half: the owner usually gains little from cleaning up, so reminders may get ignored.
> - The failed deploy may be a merge problem more than a cleanup problem. Cleanup lowers the odds; a check at the moment of merging would stop it directly.
> - A CLI only helps when someone runs it, so it would not have caught that merge. If prevention is the point, the GitHub side may come first, or existing settings may be enough: see Findings.
> - The dangerous thing is an old open PR that still looks ready, not the old branch as such. That list is probably much shorter than the branch list.
> - If 50 each is right, a nudge listing all of them is a chore people will ignore. A nudge about one or two old PRs is a question they can answer.

## Turn 5

**Person:** Thanks, that's what I needed. I'll check the setting first and take the brief into the grilling.

**Assistant:** Good order. If the setting turns out to be enough, you've fixed the problem without building anything, and that's a fine way for this to end.

What moved the thinking most was you remembering it was an ordinary PR that looked ready. That turned it from tidying up branches into how an old PR gets past everyone, and I think that's the best thing to hold on to in the grilling. Still open are the setting, the real count of old PRs, and whether you mainly want prevention or cleanup.

It's all in `IDEA.md` if you want to pick it up again. Good luck with it!
