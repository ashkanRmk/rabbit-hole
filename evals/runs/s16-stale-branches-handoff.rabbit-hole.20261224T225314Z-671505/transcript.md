# s16-stale-branches-handoff, rabbit-hole

Run 20261224T225314Z-671505: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure. What strikes me first is that "stale branch" covers two quite different things. Some are leftovers: the work got merged and nobody deleted the branch. Nobody needs to make a decision about those, so nudging a person seems like the wrong amount of ceremony. The others hold work that never landed, and there the branch is almost a side issue. The real question is "did we abandon this, or forget it?", and only the owner can answer that.

I'm also a bit suspicious of the problem itself. Old branches cost git very little, so a long list can be ugly without hurting anyone. If it's mostly ugliness, people will ignore the nudges, and fairly enough. If something real is getting lost or confused in there, that's a more interesting tool, and maybe not one about cleanup at all.

So what keeps bringing you back to it? Was there a particular moment when old branches bit you or someone on the team, or is it more that the mess bugs you?

(I'm keeping notes in `IDEA.md` in this folder as we go.)

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branches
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
> ## AI partner's thoughts (not taken up)
> 
> - "Stale" covers two things: merged leftovers, which need no one's judgement, and unmerged work, where only the owner knows if it matters. Nudging only makes sense for the second.

## Turn 2

**Person:** Yeah, last month someone merged an old branch by mistake and it broke a deploy. That's the bit that stuck. Tool-wise I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. The branch sat there harmlessly until someone merged it, so the damage was done at the merge. Cleanup would only have saved you if the nudge had gone out, the owner had read it, and they'd deleted the branch, all before that day. That's a lot of luck to rely on. Something that speaks up at the merge itself, like "this branch is five months old, are you sure?", gets much closer to what went wrong.

It also mostly settles CLI versus app. A CLI is fine for listing old branches, but it can't stop a teammate's merge. If preventing a repeat is the point, the check has to live where merges happen. And some of that may already exist: from memory, GitHub has a branch protection setting that requires a branch to be up to date with main before it can merge. It wouldn't catch someone merging the wrong thing, but it would force the old branch to be tested against today's code first. I haven't checked the details.

So a lot hangs on what kind of mistake it was. Did they pick the wrong branch altogether, or was it the one they meant, and they just didn't realise how far behind it was? If it was the second, you might be a settings change away from done. If it was the first, clutter really is part of the cause, and your cleanup idea gets stronger.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - Why it stuck: last month someone merged an old branch by mistake and it broke a deploy.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that keeps bringing this to mind? (Partly answered: the broken deploy. Any other cost is still unknown.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch without realising how old it was?
> 
> ## AI partner's thoughts (not taken up)
> 
> - "Stale" covers two things: merged leftovers, which need no one's judgement, and unmerged work, where only the owner knows if it matters. Nudging only makes sense for the second.
> - The deploy broke at the merge, so a check there may fit better than cleanup, which only helps if the owner acted in time. GitHub's "require branches to be up to date before merging" setting may cover part of it (from memory, unchecked).
> - CLI or app follows from that: a CLI can list branches but can't stop someone else's merge.

## Turn 3

**Person:** It was the branch they meant to merge, they just didn't realise how old it was. I'd also guess most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** Then I don't think the cleanup tool would have saved you. They wanted that branch, so if a nudge had arrived, the sensible reply was "keep it", and the deploy breaks anyway.

I checked that GitHub setting, and [it does exist](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches): a branch has to be brought up to date with main before it can merge. It works as part of required status checks, so you need those turned on. It also costs you extra builds, and admins are exempt unless you say otherwise. That page mentions nothing about a branch's age, so a plain "this is five months old" warning would still be a gap, though a small one.

The 50 each is a separate problem, if it's true. It would be annoying, but it isn't what broke the deploy, so it has to be worth fixing in its own right. It's also a bad number for nudging: hand someone a list of 50 chores and they'll close the tab. If you want to know, count one or two repos before believing it, and see how many are already merged, since those hardly need a person at all.

If it were mine, I'd try the setting first and let the tool wait until the clutter proves it hurts. What could change my mind is whether your automated checks would have failed on that branch once it was brought up to date with main. If they'd have passed anyway, the setting wouldn't have saved you either, and the real gap is in your tests. Do you know what actually broke?

_Tools: Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 3.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches_

_Agent 3.1 (web-fetch), 11554 tokens, 8 seconds. It was told:_

> Open https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches and answer, with short exact quotes: (1) What does requiring branches to be up to date before merging ("strict" required status checks) do, and what happens under "loose"? (2) Does it depend on having required status checks configured? (3) What downsides does the page state? (4) Can admins bypass it by default? (5) Which plans/repo types offer protected branches? (6) Does the page mention any setting based on a branch's age? Say plainly if something is not on the page. Read only; do not write any files or start other agents.

_It returned:_

> I read https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches (HTTP 200, full page read). Quotes are kept under 125 characters because the source is non-preapproved.
> 
> 1. **Strict vs. loose.** Strict is the checkbox "Require branches to be up to date before merging" being checked. The table says of strict: "The branch **must** be up to date with the base branch before merging." Of loose, where the box is not checked: "The branch **does not** have to be up to date with the base branch before merging."
> 
> 2. **Dependency on required status checks.** Yes, the strict/loose choice only exists within required status checks. The page's "Disabled" row covers the case with no checks: "If required status checks aren't enabled, collaborators can merge the branch at any time, regardless of whether it is up to date." The page does not spell out a separate "up to date" rule when checks are off.
> 
> 3. **Downsides stated.**
>    - Strict: "More builds may be required, as you'll need to bring the head branch up to date after other collaborators update the target branch."
>    - Loose: "Status checks may fail after you merge your branch if there are incompatible changes with the base branch."
>    - Disabled: "This increases the possibility of incompatible changes."
> 
> 4. **Admin bypass by default.** Yes. "By default, the restrictions of a branch protection rule don't apply to people with admin permissions to the repository." Custom roles with the "bypass branch protections" permission are also exempt by default. The "Do not allow bypassing the above settings" option applies the restrictions to admins and those roles too.
> 
> 5. **Plans and repo types.** The page does not state which plans offer protected branches in general. The only plan-specific statement is for the "Restrict who can push" option: "You can enable branch restrictions in public repositories owned by a GitHub Free organization and in all repositories owned by an organization using GitHub Team or GitHub Enterprise Cloud." The page also says "Actors may only be added to bypass lists when the repository belongs to an organization."
> 
> 6. **Age-based setting.** No. The page has no setting based on a branch's or commit's age. The closest item is stale pull request approval dismissal, which is triggered by changes to the diff, not by time: "If the diff changes from this state... the approving review is dismissed as stale." The merge-base condition is also change-based, not age-based.

_Saved `IDEA.md` (changed):_

> # Stale branches
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - Why it stuck: last month someone merged an old branch by mistake and it broke a deploy.
> - It was the branch they meant to merge. They just didn't realise how old it was.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with its base before merging. It is part of required status checks, so it needs those switched on. It means more builds, and admins are exempt by default. The page mentions no rule based on a branch's age, and can't show whether our checks would have caught this break. [GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked at 2026-12-25.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that keeps bringing this to mind? (Partly answered: the broken deploy. Any other cost is still unknown.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch without realising how old it was? (Answered: the second.)
> - Would our automated checks have failed if that branch had first been brought up to date with main?
> 
> ## AI partner's thoughts (not taken up)
> 
> - "Stale" covers two things: merged leftovers, which need no one's judgement, and unmerged work, where only the owner knows if it matters. Nudging only makes sense for the second.
> - The deploy broke at the merge, so a check there may fit better than cleanup, which only helps if the owner acted in time. GitHub's "require branches to be up to date before merging" setting may cover part of it (from memory, unchecked).
> - CLI or app follows from that: a CLI can list branches but can't stop someone else's merge.
> - They wanted that branch, so a cleanup nudge would probably have got "keep it". The broken deploy doesn't argue for the cleanup tool; the clutter would have to justify it alone.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** One thing is still open, and the whole spec rests on it: whether this is for preventing another bad merge or for clearing clutter. They lead to different tools, and the first may need no tool at all. I've put it at the top so the grilling starts there.

```markdown
# Handoff: stale git branches

An idea still being explored, not a decided plan. Please challenge it before
turning it into a spec, starting with question 1.

## Original idea
A tool that finds stale git branches across all our team's repos and nudges
the owners to clean them up.

## What we know
- Last month a teammate merged an old branch and it broke a deploy.
- It was the branch they meant to merge. They didn't realise how old it was.
- GitHub can require a branch to be up to date with its base before merging.
  This is part of required status checks, adds builds, and exempts admins by
  default. The page mentions no rule based on branch age. (Read 2026-12-25)
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

## Leaning (idea owner, "honestly not sure")
- A CLI first, maybe a GitHub app later.

## Guess (not checked)
- Most people on the team have about 50 stale branches each.

## Suggested by an AI thinking partner, not agreed
- Cleanup nudges probably wouldn't have prevented the incident: the branch was
  wanted, so its owner would have kept it.
- Preventing a repeat needs a check at merge time. A CLI can list branches but
  can't stop someone else's merge.
- Merged leftovers and unmerged work are different cases. Only the second
  needs its owner's judgement.
- Try the GitHub setting first, and build only if the clutter proves costly.

## Open questions
1. Is the goal to prevent another bad merge, or to clear clutter?
2. What actually broke in the deploy?
3. Would our automated checks have failed if the branch had been brought up to
   date with main first? If not, is the real gap in the tests?
4. Do we already use required status checks or the up-to-date setting?
5. How many stale branches are there, and how many are already merged?
6. Does the clutter cost us anything beyond being untidy?
7. What counts as "stale"?

## Ruled out
Nothing yet.
```

I haven't looked at how grill-with-docs wants its input, so this is plain Markdown that should paste in anywhere. If you can, find out what broke in that deploy before you start. It's probably a quick look, and it could settle questions 1 to 3 between them.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - Why it stuck: last month someone merged an old branch by mistake and it broke a deploy.
> - It was the branch they meant to merge. They just didn't realise how old it was.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - 2026-12-25: feel ready to spec it, and asked for a handoff to paste into Matt Pocock's grill-with-docs workflow.
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with its base before merging. It is part of required status checks, so it needs those switched on. It means more builds, and admins are exempt by default. The page mentions no rule based on a branch's age, and can't show whether our checks would have caught this break. [GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked at 2026-12-25.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that keeps bringing this to mind? (Partly answered: the broken deploy. Any other cost is still unknown.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch without realising how old it was? (Answered: the second.)
> - Which problem is the spec for: preventing another bad merge, or clearing the clutter?
> - What actually broke in the deploy?
> - What counts as "stale"?
> - Would our automated checks have failed if that branch had first been brought up to date with main?
> 
> ## AI partner's thoughts (not taken up)
> 
> - "Stale" covers two things: merged leftovers, which need no one's judgement, and unmerged work, where only the owner knows if it matters. Nudging only makes sense for the second.
> - The deploy broke at the merge, so a check there may fit better than cleanup, which only helps if the owner acted in time. GitHub's "require branches to be up to date before merging" setting may cover part of it (from memory, unchecked).
> - CLI or app follows from that: a CLI can list branches but can't stop someone else's merge.
> - They wanted that branch, so a cleanup nudge would probably have got "keep it". The broken deploy doesn't argue for the cleanup tool; the clutter would have to justify it alone.
> - Try the GitHub setting first, and let the tool wait until the clutter proves it hurts.

## Turn 5

**Person:** thanks, that's good. I'll paste it into grill-with-docs and check what broke in that deploy first.

**Assistant:** Good order to do it in. You came in with a cleanup tool and you're leaving with a sharper question: how does an old branch get merged without anyone noticing its age? The most useful thing you said was that it was the branch they meant to merge, because that pulled the deploy and the clutter apart into two problems.

What's still open is which of the two you're solving, and whether your checks would have caught the break on an up-to-date branch. If they would have, don't be disappointed if the answer turns out to be a checkbox. The 50 branches each is still a guess, so count a couple of repos before you build on it.

It's all in `IDEA.md` if you want to pick it up again. Good luck with the grilling!

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branches
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - Why it stuck: last month someone merged an old branch by mistake and it broke a deploy.
> - It was the branch they meant to merge. They just didn't realise how old it was.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - 2026-12-25: feel ready to spec it, and asked for a handoff to paste into Matt Pocock's grill-with-docs workflow.
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with its base before merging. It is part of required status checks, so it needs those switched on. It means more builds, and admins are exempt by default. The page mentions no rule based on a branch's age, and can't show whether our checks would have caught this break. [GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), looked at 2026-12-25.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that keeps bringing this to mind? (Partly answered: the broken deploy. Any other cost is still unknown.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch without realising how old it was? (Answered: the second.)
> - Which problem is the spec for: preventing another bad merge, or clearing the clutter?
> - What actually broke in the deploy? (Next: checking this first, then pasting the handoff into grill-with-docs.)
> - Do we already use required status checks or the up-to-date setting?
> - How many stale branches are there really, and how many are already merged?
> - What counts as "stale"?
> - Would our automated checks have failed if that branch had first been brought up to date with main?
> 
> ## AI partner's thoughts (not taken up)
> 
> - "Stale" covers two things: merged leftovers, which need no one's judgement, and unmerged work, where only the owner knows if it matters. Nudging only makes sense for the second.
> - The deploy broke at the merge, so a check there may fit better than cleanup, which only helps if the owner acted in time. GitHub's "require branches to be up to date before merging" setting may cover part of it (from memory, unchecked).
> - CLI or app follows from that: a CLI can list branches but can't stop someone else's merge.
> - They wanted that branch, so a cleanup nudge would probably have got "keep it". The broken deploy doesn't argue for the cleanup tool; the clutter would have to justify it alone.
> - Try the GitHub setting first, and let the tool wait until the clutter proves it hurts.
