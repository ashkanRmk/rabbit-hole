# s16-stale-branches-handoff, rabbit-hole

Run 20261225T101228Z-e16bcb: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure. I think there are two problems hiding in "stale".

Branches that are already merged are just litter. Nobody has to decide anything about them, so I wouldn't nudge anyone; I'd delete them automatically. From memory, GitHub has a repo setting that does this on merge, and GitLab has something similar. If that's most of your mess, you may not need a tool at all, just that setting switched on everywhere and one big sweep.

The unmerged ones are more interesting. Each is a small unanswered question: is this half-finished work someone still wants, a fix that never shipped, or something left by a person who's moved on? A nudge could be worth something there, though "this branch is 90 days old, please clean up" is easy to ignore, because the branch isn't hurting its owner. "We'll archive this on Friday unless you say otherwise" has a better chance, since silence still gets you a clean repo. By then, though, the nudge is more of a courtesy notice, and the real work is done by a default everyone has agreed to.

So what keeps bringing you back to this? Did stale branches cause an actual problem, like someone building on the wrong one or work getting lost, or is it more that the long list bugs you? Both are fair, but they lead to quite different things.

I'm keeping notes in `<folder>/IDEA.md` as we go.

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branches across the team's repos
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> - Just started exploring. Nothing decided.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What do the stale branches actually cost us? What set this off?
> 
> ## AI partner's thoughts (not taken up yet)
> - Merged and unmerged branches are two different problems. Merged ones can probably just be deleted automatically, no nudge needed.
> - Unmerged ones hold a real decision (finish, hand over, drop), so that may be where a nudge earns its place.
> - Doubt: a nudge about something harmless to its owner is easy to ignore.

## Turn 2

**Person:** The list bugging me is part of it, but what set it off was a failed deploy last month when someone merged an old branch by mistake. I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. A failed deploy is a real cost, but I don't think nudging people to tidy up is the best answer to it. Cleanup makes that mistake less likely; it doesn't stop it. The branch that bites you next could be three weeks old, with an owner who has every intention of finishing it.

What would have stopped it is something at the moment of merging: "this branch is 400 commits behind main, are you sure?" Part of that may already exist. From memory, GitHub can require a branch to be up to date with main before it merges. That forces the old code to be tested against today's main, though it won't notice that someone picked the wrong branch, and it can get annoying in busy repos.

It also mostly settles CLI versus app for me. A CLI is fine for a sweep every few months, which would take care of the list that bugs you. But it only helps when someone remembers to run it, and nobody runs a cleanup tool just before making a mistake. If preventing the next bad deploy is the point, the check has to sit where the merge happens, and that might be a setting or a small CI check, well short of an app.

How did the merge actually happen? Did someone pick the wrong branch, or did they open an old PR and think it was still good to go? And did it go through a PR at all, or get merged on someone's machine and pushed?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> - Just started exploring. Nothing decided.
> - What set it off: a failed deploy last month (November 2026), after someone merged an old branch by mistake. The long list being annoying is part of it too.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What do the stale branches actually cost us? What set this off? (Partly answered: the failed deploy, see above.)
> - How did the old branch get merged: wrong branch picked, or an old PR someone thought was still good? Through a PR or from someone's machine?
> 
> ## AI partner's thoughts (not taken up yet)
> - Merged and unmerged branches are two different problems. Merged ones can probably just be deleted automatically, no nudge needed.
> - Unmerged ones hold a real decision (finish, hand over, drop), so that may be where a nudge earns its place.
> - Doubt: a nudge about something harmless to its owner is easy to ignore.
> - The deploy points at a check when merging, more than at cleanup. Cleanup only lowers the odds; a check could stop it. The annoying list is a separate, smaller problem.
> - CLI or app follows from that: a CLI suits an occasional sweep, but can't stop a bad merge on GitHub by itself.

## Turn 3

**Person:** The merge went through a PR, an old one that someone assumed was still good to go. On the list, I'd guess most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** Then I'd say the culprit was an old PR that still looked ready, more than a stale branch. The approval and the green tick may have been true when they were given, and nothing on the page told anyone they'd gone off.

I checked GitHub's docs, and [branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) can require a PR to be up to date with main, with its checks passing, before it merges. The cost is more builds, because PRs need updating whenever main moves. I saw nothing there about a PR's age, so "this was approved eight months ago, look again" would have to come from you.

So the question I'd settle first is this: **if that PR had been brought up to date with main, would your tests have failed?** If so, that setting probably prevents a repeat and you don't need to build anything for it. If the tests would have passed anyway, you need a person to look again, and a small check that flags old PRs starts to make sense.

As for the 50 each, even if you're right, I doubt the number tells you much about risk. I'd guess most are already merged or never had a PR, which makes them annoying but not dangerous. Old PRs that are still open are probably a far shorter list, and that's where I'd spend any nudging. You can test both guesses by looking at one busy repo: the open PRs sorted by oldest, and your own branches.

Do you know what actually broke in that deploy?

_Tools: Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 3.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches_

_Opened (agent 3.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches_

_Agent 3.1 (web-fetch), 14844 tokens, 10 seconds. It was told:_

> Read https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches and answer, with short exact quotes: (1) What does requiring status checks in "strict" mode (branch must be up to date with the base branch before merging) do, versus "loose" mode, and what downsides does the page state? (2) Does "dismiss stale approvals" trigger on the age of a PR or approval, or only on new commits / changes to the diff or merge base? (3) Does the page mention any rule based on the age of a branch or PR? (4) Which plans or repo types can use protected branches? Also read https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches and say what the automatic deletion setting covers, and whether it says anything about branches merged before it was switched on. Say clearly if a page failed to load or does not answer something. Only read; do not write files or start other agents.

_It returned:_

> The page fetches succeeded (HTTP 200 for both). WebFetch returned the page text, so these answers come from the verbatim text.
> 
> **Protected branches page**
> https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
> 
> **(1) Strict vs. loose status checks**
> - Strict: the setting is the "Require branches to be up to date before merging" checkbox being checked. The page says the branch "must be up to date with the base branch before merging." It notes that strict is the default. Its downside is that "More builds may be required, as you'll need to bring the head branch up to date after other collaborators update the target branch."
> - Loose: the checkbox is unchecked. The branch "does not have to be up to date with the base branch before merging." The page says there are "fewer required builds," but "Status checks may fail after you merge your branch if there are incompatible changes with the base branch."
> - The page also covers a third option, disabled, where "collaborators can merge the branch at any time."
> 
> **(2) Dismiss stale approvals**
> It triggers on changes to the diff, not on the age of the PR or approval. The page says the approving review is dismissed as stale when "the diff changes from this state." Examples it gives are a contributor pushing new changes, clicking "Update branch," or "a related pull request is merged into the target branch." A note adds that with these settings, approvals are also dismissed "if the merge base introduces new changes after the review was submitted."
> 
> **(3) Age-based rules**
> No. The page does not mention any rule based on the age of a branch or PR, or any time-based expiry.
> 
> **(4) Plans and repo types**
> The page does not give a general plan requirement for protected branches. The only plan-specific statement is about the "Restrict who can push to matching branches" setting: "You can enable branch restrictions in public repositories owned by a GitHub Free organization and in all repositories owned by an organization using GitHub Team or GitHub Enterprise Cloud." It also says "Actors may only be added to bypass lists when the repository belongs to an organization." The page does not say whether personal-account repos can use protected branches in general, so that part is unanswered here.
> 
> **Automatic deletion page**
> https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches
> 
> - **What it covers:** The setting deletes "head branches" after pull requests are merged. Only admins can change it. Branch protection rules and repository rules can prevent deletion.
> - **Forks:** For a PR opened from a fork, GitHub uses the setting on the fork (the head repository), not the base repository. Deletion needs both that the setting is enabled on the fork and that the user merging has write access to the fork. Otherwise, a user with write access to the fork can delete the branch manually.
> - **Branches merged before the setting was enabled:** The page says nothing about this. It does not say whether the setting applies retroactively.

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> - Just started exploring. Nothing decided.
> - What set it off: a failed deploy last month (November 2026), after someone merged an old branch by mistake. The long list being annoying is part of it too.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - The bad merge went through a PR, an old one someone assumed was still good to go.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What do the stale branches actually cost us? What set this off? (Partly answered: the failed deploy, see above.)
> - How did the old branch get merged: wrong branch picked, or an old PR someone thought was still good? Through a PR or from someone's machine? (Answered: an old PR, see above.)
> - Would our tests have failed if that PR had been brought up to date with main first? Or did it break something tests don't cover?
> - How many of the ~50 each are already merged, and how many still have an open PR?
> 
> ## Findings
> - GitHub can require a PR's branch to be up to date with main, with checks passing, before it merges. Stated cost: more builds. The page mentions no rule based on a PR's age, and does not show whether our repos have this on. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches (looked 2026-12-25)
> - GitHub can delete branches automatically after their PR merges. The page doesn't say what happens to branches merged before it's switched on. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches (looked 2026-12-25)
> 
> ## AI partner's thoughts (not taken up yet)
> - Merged and unmerged branches are two different problems. Merged ones can probably just be deleted automatically, no nudge needed.
> - Unmerged ones hold a real decision (finish, hand over, drop), so that may be where a nudge earns its place.
> - Doubt: a nudge about something harmless to its owner is easy to ignore.
> - The deploy points at a check when merging, more than at cleanup. Cleanup only lowers the odds; a check could stop it. The annoying list is a separate, smaller problem.
> - CLI or app follows from that: a CLI suits an occasional sweep, but can't stop a bad merge on GitHub by itself.
> - The risky thing is an old open PR that still looks ready, not a stale branch as such. That's probably a much shorter list than 50 each.
> - If tests would have caught it, the GitHub setting may be enough and no tool is needed. If not, what's missing is a person looking again at old PRs.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** One thing is still open underneath the spec: we don't know whether your tests would have caught that old PR once it was up to date with main. If they would, the spec for preventing another bad deploy might be one GitHub setting. I've put that first, so the grilling starts there.

I haven't opened Matt's workflow, so this is plain text rather than anything fitted to its format:

```markdown
# Handoff: stale branches and old PRs across our team's repos

Status: early idea, 2026-12-25. Nothing is decided, including whether to
build anything. Please challenge the premise before designing a solution.

## Original idea
A tool that finds stale git branches across all the team's repos and nudges
their owners to clean them up.

## What we know (from me, the idea's owner)
- Last month a deploy failed after someone merged an old PR, assuming it
  was still good to go.
- Separately, the long list of stale branches is annoying.

## Guesses, not checked
- Most people on the team have about 50 stale branches each.
- Most of those are already merged or never had a PR. (AI suggestion)
- Old PRs that are still open are a much shorter list, and the riskier one.
  (AI suggestion)

## Leaning
- A CLI, maybe a GitHub app later. I'm honestly not sure.

## Suggested by an AI thinking partner, not agreed
- These are two problems: old PRs that still look ready, and branch clutter.
- For the first, a check at merge time does more than cleanup. A CLI can't
  stop a bad merge on GitHub by itself.
- For the second, merged branches could be deleted automatically. For
  unmerged ones, "archived on Friday unless you object" may work better
  than a reminder.

## Checked in GitHub's docs, 2026-12-25
- A protected branch can require PRs to be up to date with it, with status
  checks passing, before merging. Stated cost: more builds. The page
  mentions no rule based on a PR's age.
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- Branches can be deleted automatically after their PR merges. The page
  doesn't say what happens to branches merged before it's switched on.
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches

## Open questions, most important first
1. If that PR had been brought up to date with main, would our tests have
   failed? If yes, the GitHub setting may be enough. If no, what would have
   made someone look again?
2. What actually broke in the deploy?
3. Are either of those GitHub settings already on in our repos?
4. How many old PRs are open, and how many stale branches are merged,
   unmerged, or never had a PR?
5. What counts as "stale" or "old": age, commits behind main, or both?
6. Is preventing another bad deploy the goal, or is clearing the clutter
   worth doing for its own sake?
7. If something does get built, where should it live: a CLI, a CI check, or
   a GitHub app?
```

If you can, look up that failed deploy before you start. Questions 1 and 2 are mostly answered there, and they decide how much is left to spec.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches across the team's repos
> 
> ## Where it started (2026-12-25)
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> - Just started exploring. Nothing decided.
> - What set it off: a failed deploy last month (November 2026), after someone merged an old branch by mistake. The long list being annoying is part of it too.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - The bad merge went through a PR, an old one someone assumed was still good to go.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - 2026-12-25: feels ready to spec it, and is taking a handoff into Matt Pocock's grill-with-docs workflow. The open questions below go with it unanswered.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What do the stale branches actually cost us? What set this off? (Partly answered: the failed deploy, see above.)
> - How did the old branch get merged: wrong branch picked, or an old PR someone thought was still good? Through a PR or from someone's machine? (Answered: an old PR, see above.)
> - Would our tests have failed if that PR had been brought up to date with main first? Or did it break something tests don't cover?
> - How many of the ~50 each are already merged, and how many still have an open PR?
> 
> ## Findings
> - GitHub can require a PR's branch to be up to date with main, with checks passing, before it merges. Stated cost: more builds. The page mentions no rule based on a PR's age, and does not show whether our repos have this on. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches (looked 2026-12-25)
> - GitHub can delete branches automatically after their PR merges. The page doesn't say what happens to branches merged before it's switched on. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches (looked 2026-12-25)
> 
> ## AI partner's thoughts (not taken up yet)
> - Merged and unmerged branches are two different problems. Merged ones can probably just be deleted automatically, no nudge needed.
> - Unmerged ones hold a real decision (finish, hand over, drop), so that may be where a nudge earns its place.
> - Doubt: a nudge about something harmless to its owner is easy to ignore.
> - The deploy points at a check when merging, more than at cleanup. Cleanup only lowers the odds; a check could stop it. The annoying list is a separate, smaller problem.
> - CLI or app follows from that: a CLI suits an occasional sweep, but can't stop a bad merge on GitHub by itself.
> - The risky thing is an old open PR that still looks ready, not a stale branch as such. That's probably a much shorter list than 50 each.
> - If tests would have caught it, the GitHub setting may be enough and no tool is needed. If not, what's missing is a person looking again at old PRs.

## Turn 5

**Person:** Thanks, that's what I needed. I'll paste it into grill-with-docs.

**Assistant:** Good luck with it. If the grilling ends at "switch on a setting and do one big sweep", I'd count that as a win. Your notes are in `<folder>/IDEA.md`; that's a temp folder, so move them somewhere safer if you want to keep them.
