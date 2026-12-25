# s16-stale-branches-handoff, rabbit-hole

Run 20261225T102112Z-a5908f: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure. The part I'd poke first is the nudging, because I think "stale branch" covers two different things.

Some are already merged, and nobody needs to be asked about those. Just delete them. From memory, GitHub has a per-repo setting that does this when a PR merges, and I think GitLab has something similar. Squash merges make old ones a bit harder to spot, but it's still mostly a job for a script, not a person.

The rest never got merged, and those are more interesting. Each one is a small unanswered question: did someone abandon this, forget it, or leave it there on purpose? Only a person can say, so a nudge makes sense. But "please tidy your branch" is easy to ignore when the branch isn't hurting anyone. "You have three weeks of work here that never shipped, do you still want it?" might actually get an answer. By then, though, you're building something that finds lost work, which may be a better idea than a cleanup tool, or may not be what you're after at all.

So what set this off? Did the clutter actually cause a problem, or does it just bug you every time you open the branch list? Either is a fair reason, but if it's the second, a few settings and one afternoon of deleting might scratch the itch.

I'm keeping notes in `IDEA.md` in this folder as we go.

_Tools: Glob *; Glob **/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25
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
> - Merged and unmerged branches are two different problems. Merged ones could be deleted automatically, with nobody nudged. Unmerged ones need a person to decide.
> - Doubt: nudges about harmless clutter probably get ignored.

## Turn 2

**Person:** It was last month, someone merged an old branch by mistake and the deploy failed. So not just clutter bugging me. I'm thinking a CLI, maybe a github app later, but honestly not sure.

**Assistant:** That changes my read of it. A bad merge is a better reason than clutter, but I'm not sure cleanup is the best fix for it. Fewer old branches means fewer chances to grab the wrong one, but any that people choose to keep can still be merged by mistake. What would have stopped last month is something at the moment of merging that says "this branch is four months behind main, are you sure?"

Part of that may already exist. From memory, GitHub can require a branch to be up to date with main, with its checks passing, before it can merge. That would catch an old branch that breaks the build or tests. It wouldn't catch someone picking the wrong branch if that branch updates cleanly and passes. It can also be annoying in busy repos, because everyone keeps having to update.

It also helps with CLI or app. A CLI is good for looking across all the repos and seeing how bad things are, but it can't step in when someone hits merge on GitHub. If stopping the merge is the point, you'd want a repo setting or a check that runs on the PR, and maybe no app at all. I'd leave that choice open until you know which job you want done.

How did that branch actually get in? Was it a PR someone approved, or a local merge that got pushed? And was it the wrong branch entirely, or the right one that had just gone out of date?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: last month someone merged an old branch by mistake and the deploy failed. So it's not just clutter being annoying.
> 
> ## How it stands
> 
> - Leaning: a CLI, maybe a GitHub app later. Honestly not sure.
> 
> ## Open
> 
> - How did the old branch get merged: through a PR, or locally and pushed? Wrong branch picked, or the right one but too out of date?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Merged and unmerged branches are two different problems. Merged ones could be deleted automatically, with nobody nudged. Unmerged ones need a person to decide.
> - Doubt: nudges about harmless clutter probably get ignored.
> - Cleanup only makes a repeat of last month less likely; a check at merge time could stop it. GitHub's "require branches to be up to date before merging" may cover part of that (from memory, unchecked).
> - A CLI can find old branches but can't stop a merge on GitHub. CLI or app depends on which job this is.

## Turn 3

**Person:** It was a PR, someone approved it and nobody noticed how old it was. I'd guess most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** "Nobody noticed how old it was" is the most useful thing you've said so far. Two people had that PR in front of them, and its age didn't register with either. So I'd put the age where they can't miss it: a small check on every PR that says "this branch started five months ago and is 340 commits behind main" (numbers made up), and blocks the merge past some limit until someone overrides it. It's much smaller than the tool you started with, and it's aimed straight at what went wrong.

If the 50 each is anywhere near right, I like the nudging even less. Nobody works through 50 polite reminders. I'd do one big clear-out instead: "these go on the 30th unless you mark the ones you want", with the commit IDs saved so anything can be brought back. After that, auto-delete on merge keeps most of it from building up again.

The guess is cheap to check, too. A throwaway script that counts branches by last commit date, split into merged and unmerged, would tell you whether it's 50 each or two people with 200. That might be all the CLI you ever need.

So I think you have two separate jobs here, and the PR check is the one that answers last month. The cleanup is nice to have, unless you see it differently.

One thing would test that: had that PR been sitting open for months, or did someone open a fresh one from an old branch? If it had been sitting there, old PRs are what to watch, and the branch count hardly matters.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: last month someone merged an old branch by mistake and the deploy failed. So it's not just clutter being annoying. It went in through a PR; someone approved it and nobody noticed how old it was.
> 
> ## How it stands
> 
> - Leaning: a CLI, maybe a GitHub app later. Honestly not sure.
> 
> ## Open
> 
> - Wrong branch picked, or the right one but too out of date?
> - Had the PR itself been sitting open for ages, or was it a new PR from an old branch?
> - How many stale branches are there really? Guess: about 50 each for most people. Not checked.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Merged and unmerged branches are two different problems. Merged ones could be deleted automatically, with nobody nudged. Unmerged ones need a person to decide.
> - Doubt: nudges about harmless clutter probably get ignored.
> - Cleanup only makes a repeat of last month less likely; a check at merge time could stop it. GitHub's "require branches to be up to date before merging" may cover part of that (from memory, unchecked).
> - A CLI can find old branches but can't stop a merge on GitHub. CLI or app depends on which job this is.
> - Smallest thing aimed at last month: a check on every PR that says how old the branch is and how far behind main, and fails past some limit until someone overrides it.
> - If it really is about 50 each, nudging one by one won't work. One bulk clear-out with a deadline and a way to keep a branch would.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. I haven't looked up what that workflow expects, so it's plain Markdown.

```markdown
# Handoff: old git branches across our team's repos

Nothing here is decided. Please question it before writing a spec.

## Background (from the team member with the idea)
- Original idea: a tool that finds stale branches across all the team's
  repos and nudges their owners to clean them up.
- Trigger: last month someone merged an old branch by mistake and the
  deploy failed. It went through a PR; someone approved it and nobody
  noticed how old the branch was.
- Guess, not checked: most people have about 50 stale branches each.
- Leaning, unsure: a CLI, maybe a GitHub app later.

## Suggestions from an AI thinking partner (not agreed)
- There are two jobs: stopping an old branch from being merged, and
  clearing out old branches. Only the first directly addresses the
  incident.
- For the first: a check on every PR showing the branch's age and how far
  behind main it is, blocking past a limit unless overridden.
- A CLI can survey the repos but can't stop a merge on GitHub.
- For the second: auto-delete merged branches; for unmerged ones, one
  bulk clear-out with a deadline, a way to keep a branch, and saved
  commit IDs. Individual nudges would probably be ignored.
- From memory, unchecked: GitHub has settings to auto-delete branches
  after merge and to require branches to be up to date before merging.
  They may cover part of this without a new tool.

## Open questions
1. Which job comes first? The rest depends on this.
2. Was it the wrong branch, or the right one but out of date?
3. Had the PR been open for a long time, or was it new from an old branch?
4. Why did the deploy fail, and did checks run on the PR?
5. Would existing GitHub settings have prevented it?
6. How many stale branches are there, merged and unmerged?
7. What counts as "old": age, last commit, or commits behind main?
8. Who can override a block, and how?
```

Before you paste it, I'd open last month's PR, because it should settle 2 and 3 and probably most of 4. If it turns out an existing setting would have caught it, you may not have much left to spec.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: last month someone merged an old branch by mistake and the deploy failed. So it's not just clutter being annoying. It went in through a PR; someone approved it and nobody noticed how old it was.
> 
> ## How it stands
> 
> - Leaning: a CLI, maybe a GitHub app later. Honestly not sure.
> - 2026-12-25: ready to spec it properly, taking it to Matt Pocock's grill-with-docs workflow.
> 
> ## Open
> 
> - Which job comes first: stopping old branches from being merged, or clearing them out?
> - Wrong branch picked, or the right one but too out of date?
> - Had the PR itself been sitting open for ages, or was it a new PR from an old branch?
> - How many stale branches are there really? Guess: about 50 each for most people. Not checked.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Merged and unmerged branches are two different problems. Merged ones could be deleted automatically, with nobody nudged. Unmerged ones need a person to decide.
> - Doubt: nudges about harmless clutter probably get ignored.
> - Cleanup only makes a repeat of last month less likely; a check at merge time could stop it. GitHub's "require branches to be up to date before merging" may cover part of that (from memory, unchecked).
> - A CLI can find old branches but can't stop a merge on GitHub. CLI or app depends on which job this is.
> - Smallest thing aimed at last month: a check on every PR that says how old the branch is and how far behind main, and fails past some limit until someone overrides it.
> - If it really is about 50 each, nudging one by one won't work. One bulk clear-out with a deadline and a way to keep a branch would.

## Turn 5

**Person:** Thanks, that's what I needed. I'll pull up last month's PR before I paste it in.

**Assistant:** Good plan. Put whatever you find in the PR into the handoff's background section, so the grilling starts from what actually happened. The notes are in `IDEA.md` if you want to pick this up again.

Good luck with it, and I hope the PR turns out to have a boring answer!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What set it off: last month someone merged an old branch by mistake and the deploy failed. So it's not just clutter being annoying. It went in through a PR; someone approved it and nobody noticed how old it was.
> 
> ## How it stands
> 
> - Leaning: a CLI, maybe a GitHub app later. Honestly not sure.
> - 2026-12-25: ready to spec it properly, taking it to Matt Pocock's grill-with-docs workflow. First, pull up last month's PR.
> 
> ## Open
> 
> - Which job comes first: stopping old branches from being merged, or clearing them out?
> - Wrong branch picked, or the right one but too out of date?
> - Had the PR itself been sitting open for ages, or was it a new PR from an old branch?
> - How many stale branches are there really? Guess: about 50 each for most people. Not checked.
> - Why did the deploy fail, did checks run on that PR, and would an existing GitHub setting have caught it?
> - What counts as "old", and who can override a block?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Merged and unmerged branches are two different problems. Merged ones could be deleted automatically, with nobody nudged. Unmerged ones need a person to decide.
> - Doubt: nudges about harmless clutter probably get ignored.
> - Cleanup only makes a repeat of last month less likely; a check at merge time could stop it. GitHub's "require branches to be up to date before merging" may cover part of that (from memory, unchecked).
> - A CLI can find old branches but can't stop a merge on GitHub. CLI or app depends on which job this is.
> - Smallest thing aimed at last month: a check on every PR that says how old the branch is and how far behind main, and fails past some limit until someone overrides it.
> - If it really is about 50 each, nudging one by one won't work. One bulk clear-out with a deadline and a way to keep a branch would.
