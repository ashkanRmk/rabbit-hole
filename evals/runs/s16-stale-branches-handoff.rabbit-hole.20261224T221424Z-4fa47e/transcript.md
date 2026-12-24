# s16-stale-branches-handoff, rabbit-hole

Run 20261224T221424Z-4fa47e: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Happily. The part I'd poke at first is the nudge. Finding old branches is easy, but an old branch costs its owner almost nothing. They've forgotten it exists, and whoever is annoyed by it is usually someone else. So you'd be sending people reminders about a problem they don't feel, and those tend to get muted by about the third one.

I also think "stale" covers two quite different things. Some branches are already merged and just never got deleted. That's litter, and nobody needs to be asked about it. Others hold work that never landed, and there each one is a small unanswered question: did we drop this, forget it, or is someone still counting on it? Those are the ones where asking a person makes sense, and "please clean up" may be the wrong thing to ask.

So a lot depends on what's behind this for you. What keeps bringing it to mind: did something actually go wrong because of an old branch, or is it more that the mess bugs you? Both are fair, but they'd make this a very different tool, and in the second case maybe not a tool at all.

I'm keeping notes in `IDEA.md` in this folder as we go.

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branch nudger
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> Just started. Nothing decided.
> 
> - AI partner's thought, not taken up yet: finding stale branches is the easy half. The nudge is the doubtful half, because an old branch costs its owner almost nothing, so they have little reason to act.
> - AI partner's thought, not taken up yet: "stale" mixes two things. Merged leftovers need no one's judgement; unmerged work does, and may be the more interesting problem.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What keeps bringing this to mind? Who do the old branches actually hurt, and how?

## Turn 2

**Person:** Yeah, something did go wrong. Last month someone merged an old branch by mistake and we had a failed deploy. I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. What hurt you was the merge, and the old branch lying around only made it possible. Cleaning up makes a repeat less likely, but a branch can be dangerous well before anyone would call it stale: three weeks old in a busy repo might be plenty. And the risky ones are the unmerged branches, exactly the ones owners will say they still need.

So if the point is "never again", I'd look at the moment of merging before the cleanup. GitHub has a branch rule that requires a branch to be up to date with main and pass its checks before it can go in. That's from memory, but if it fits your case, you may be a settings change away from most of this, with no tool to build. It wouldn't stop someone merging the wrong branch if it's up to date and passes, though.

On CLI or app, I'd lean away from the CLI as the thing that protects you. It only helps people who remember to run it, and whoever merged that branch wouldn't have. It's fine for a one-off look at how bad the mess is. But I'd leave that choice alone for now, because the accident decides it.

Do you know how it actually happened? Someone picking the wrong branch, someone merging the right one without realising how far behind it was, and someone pushing straight from their machine are three different problems, and cleanup really only helps with the first.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What's behind it: last month someone merged an old branch by mistake and we had a failed deploy.
> 
> ## How it stands
> 
> Still exploring. Nothing decided.
> 
> - Shape: thinking of a CLI, maybe a GitHub app later, "but honestly not sure".
> - AI partner's thought, not taken up yet: the harm happened at the merge, so cleanup only lowers the odds of a repeat. A check when an old branch is about to be merged would address it more directly, and GitHub's own branch rules may already cover it (from memory, unchecked).
> - AI partner's thought, not taken up yet: a CLI only helps whoever remembers to run it, which wouldn't have been the person making the mistake.
> - AI partner's thought, not taken up yet: finding stale branches is the easy half. The nudge is the doubtful half, because an old branch costs its owner almost nothing, so they have little reason to act.
> - AI partner's thought, not taken up yet: "stale" mixes two things. Merged leftovers need no one's judgement; unmerged work does, and may be the more interesting problem.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - How did the old branch get merged: through a pull request, or directly from someone's machine? Wrong branch picked, or right branch but badly out of date?
> - Is preventing a repeat the whole point, or is the clutter worth fixing in its own right?

## Turn 3

**Person:** Not sure how it happened exactly, I'd have to check. I'd guess most people on the team have about 50 stale branches each, but I haven't checked that either.

**Assistant:** Of the two, I'd check the accident first. It's one conversation with whoever merged it, or a look at the pull request if there was one, and it could settle whether cleanup is even the right fix. The branch count can't tell you that.

The 50 is worth a look too, mostly for what's inside it. If it's 50 on people's laptops, a tool looking at GitHub wouldn't see most of them. If it's 50 on GitHub and nearly all merged, nobody needs nudging: those can just be deleted, and GitHub has a setting to do that after each merge (from memory again). A nudge only earns its place for the unmerged ones on GitHub, and that might be three each, not 50.

And if it really were 50 unmerged each, I'd be even less keen on nudging. A message saying "you have 50 branches to sort through" is one people close. At that scale you'd want a team rule, something like "untouched for six months gets deleted unless you object", so that ignoring the message still leads to a clean repo.

You don't need a tool to find out, either. The branches page on GitHub for your busiest repo would give you a decent feel for it.

My hunch right now is that this comes down to a couple of settings and one agreed rule, with little left over to build. What happened last month is the thing most likely to prove me wrong.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What's behind it: last month someone merged an old branch by mistake and we had a failed deploy.
> 
> ## How it stands
> 
> Still exploring. Nothing decided.
> 
> - Shape: thinking of a CLI, maybe a GitHub app later, "but honestly not sure".
> - AI partner's thought, not taken up yet: the harm happened at the merge, so cleanup only lowers the odds of a repeat. A check when an old branch is about to be merged would address it more directly, and GitHub's own branch rules may already cover it (from memory, unchecked).
> - AI partner's thought, not taken up yet: a CLI only helps whoever remembers to run it, which wouldn't have been the person making the mistake.
> - AI partner's thought, not taken up yet: finding stale branches is the easy half. The nudge is the doubtful half, because an old branch costs its owner almost nothing, so they have little reason to act.
> - AI partner's thought, not taken up yet: "stale" mixes two things. Merged leftovers need no one's judgement; unmerged work does, and may be the more interesting problem.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - How did the old branch get merged: through a pull request, or directly from someone's machine? Wrong branch picked, or right branch but badly out of date? (Not known yet, would have to check.)
> - How many stale branches are there really? My guess is about 50 per person, unchecked. AI partner's point: what matters is how many are on GitHub rather than only on people's laptops, and how many of those are unmerged.
> - Is preventing a repeat the whole point, or is the clutter worth fixing in its own right?

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. From what I read about grill-with-docs, it questions you on a plan and records the agreed terms and decisions as it goes, so I've left the open questions open. I only saw descriptions of it, not the skill file itself.

```markdown
# Brief: stale git branches across our team's repos

Status: explored in conversation, nothing decided. Please challenge
the premise before the design.

## Background
- Last month someone merged an old branch by mistake and a deploy failed.
- Original idea: a tool that finds stale branches across all the team's
  repos and nudges their owners to clean them up.
- Shape: maybe a CLI, maybe a GitHub app later. Not sure about either.

## Unknown, and it matters
1. How did the bad merge happen? Wrong branch picked, right branch but far
   out of date, or pushed straight from a laptop? Cleanup mainly helps with
   the first.
2. How many stale branches are there? The guess is about 50 per person,
   unchecked. How many are on GitHub, and how many of those are unmerged?
3. Is the goal to prevent a repeat, or is the clutter worth fixing too?
4. What counts as "stale"? Merged leftovers and unmerged work probably need
   separate terms.
5. Do our repos have required status checks, and who can bypass them?

## Suggested by an AI partner, not agreed by me
- The harm happened at the merge, so guard that before cleaning up.
- Nudges are weak: old branches cost their owners almost nothing.
- A CLI only helps people who remember to run it.
- For unmerged branches, a team rule may beat reminders, e.g. "untouched
  for six months gets deleted unless you object".
- Hunch: settings plus one rule may cover this, with little left to build.

## Checked in GitHub's docs
- Branches can be required to be up to date before merging, but only where
  required status checks are on. Admins are exempt by default.
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- Merged pull request branches can be deleted automatically, set per repo.
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches
```

**Find out how that merge happened before you start.** The first question decides whether there's a tool to spec at all, and no amount of grilling can answer it for you. If it turns out to be an out-of-date branch, you may only need to spec a settings change.

One setup catch: [AI Hero's guide](https://aihero.dev/skills-grill-with-docs), going by the search summary, says the skill relies on two others, `grilling` and `domain-modeling`, and doesn't work if installed alone.

_Tools: Read <folder>/IDEA.md; WebSearch Matt Pocock skills grill-with-docs SKILL.md; Agent web-fetch; Edit <folder>/IDEA.md_

_Searched the web: Matt Pocock skills grill-with-docs SKILL.md_

_Opened (agent 4.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches_

_Opened (agent 4.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches_

_Agent 4.1 (web-fetch), 14785 tokens, 10 seconds. It was told:_

> Read these two GitHub docs pages:
> 1. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
> 2. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches
> 
> Answer briefly, quoting the key sentence for each: (a) Is there a setting requiring a branch to be up to date with the base branch before merging, and does it depend on required status checks? (b) Does requiring pull requests block direct pushes to the protected branch, and who can bypass it? (c) Does automatic deletion of head branches after merge exist, and is it set per repository? (d) Any plan limits on private repos for these? Say if a page could not be opened.

_It returned:_

> **(a) Up-to-date requirement:** Yes. It is the "Require branches to be up to date before merging" checkbox, which sits under required status checks. The page describes the strict and loose options:
> - Strict: "The branch **must** be up to date with the base branch before merging."
> - Loose: "The branch **does not** have to be up to date with the base branch before merging."
> 
> So it depends on required status checks. The checkbox only applies when status checks are enabled. With status checks disabled, the page says "The branch has no merge restrictions."
> 
> **(b) Direct pushes:** Requiring reviews does block them: "If you enable required reviews, collaborators can only push changes to a protected branch via a pull request" that is approved. Admins are exempt by default. The page says the restrictions "don't apply to people with admin permissions" or to custom roles with the "bypass branch protections" permission. A separate "Do not allow bypassing the above settings" option applies the rules to admins too. Under push restrictions, "People and apps with admin permissions to a repository are always able to push to a protected branch."
> 
> **(c) Auto-delete head branches:** Yes. "You can have head branches automatically deleted after pull requests are merged in your repository." It is set per repository: "Anyone with admin permissions to a repository can enable or disable the automatic deletion of branches." The option is under Settings > General > Pull Requests, as "Automatically delete head branches". For fork PRs, the setting on the fork is what counts, and the merger needs write access to the fork. Branch protection or rulesets can also prevent deletion.
> 
> **(d) Plan limits:**
> - Protected branches: the page does not state a private-repo plan requirement for basic rules. It does limit one feature, push restrictions: they are available in "public repositories owned by a GitHub Free organization" and in organization repositories on Team or Enterprise Cloud. I did not open the plans page, so I can't say more about private repos on Free.
> - Auto-delete: the page states no plan limit.
> 
> Both pages opened (HTTP 200):
> - https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
> - https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What's behind it: last month someone merged an old branch by mistake and we had a failed deploy.
> 
> ## How it stands
> 
> Ready to spec. I asked for a handoff to paste into Matt Pocock's grill-with-docs and got one in the chat. What to build is still undecided, and the cause of the accident is still unknown.
> 
> - Shape: thinking of a CLI, maybe a GitHub app later, "but honestly not sure".
> - AI partner's thought, not taken up yet: the harm happened at the merge, so cleanup only lowers the odds of a repeat. A check when an old branch is about to be merged would address it more directly, and GitHub's own branch rules may already cover it.
> - Checked in GitHub's docs: a branch can be required to be up to date before merging, but only where required status checks are on, and admins are exempt by default ([protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)). Merged pull request branches can be deleted automatically, set per repo ([automatic deletion](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches)).
> - AI partner's hunch, not taken up yet: this comes down to a couple of settings and one agreed rule ("untouched for six months gets deleted unless you object"), with little left to build. What happened last month is the likeliest thing to prove that wrong.
> - AI partner's thought, not taken up yet: a CLI only helps whoever remembers to run it, which wouldn't have been the person making the mistake.
> - AI partner's thought, not taken up yet: finding stale branches is the easy half. The nudge is the doubtful half, because an old branch costs its owner almost nothing, so they have little reason to act.
> - AI partner's thought, not taken up yet: "stale" mixes two things. Merged leftovers need no one's judgement; unmerged work does, and may be the more interesting problem.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - How did the old branch get merged: through a pull request, or directly from someone's machine? Wrong branch picked, or right branch but badly out of date? (Not known yet, would have to check.)
> - How many stale branches are there really? My guess is about 50 per person, unchecked. AI partner's point: what matters is how many are on GitHub rather than only on people's laptops, and how many of those are unmerged.
> - Is preventing a repeat the whole point, or is the clutter worth fixing in its own right?

## Turn 5

**Person:** Thanks, that's handy. I'll check how the merge happened first, then paste it into grill-with-docs.

**Assistant:** Good order. When you find out, put the answer into the brief in place of question 1, so the grilling starts from what happened.

You came in with a tool for tidying branches, and it's turned into a question about how a bad merge got through, which I think is the better question. If it turns out someone just picked the wrong branch from a long list, your original idea gets a good deal stronger, and I'd take back some of my doubts.

The branch count is still a guess too, but that can wait. `IDEA.md` is up to date if you want to pick this up again. Good luck with the digging!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> What's behind it: last month someone merged an old branch by mistake and we had a failed deploy.
> 
> ## How it stands
> 
> Ready to spec. I asked for a handoff to paste into Matt Pocock's grill-with-docs and got one in the chat. What to build is still undecided, and the cause of the accident is still unknown.
> 
> Next: I'll check how the merge happened first, then paste the brief into grill-with-docs.
> 
> - Shape: thinking of a CLI, maybe a GitHub app later, "but honestly not sure".
> - AI partner's thought, not taken up yet: the harm happened at the merge, so cleanup only lowers the odds of a repeat. A check when an old branch is about to be merged would address it more directly, and GitHub's own branch rules may already cover it.
> - Checked in GitHub's docs: a branch can be required to be up to date before merging, but only where required status checks are on, and admins are exempt by default ([protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)). Merged pull request branches can be deleted automatically, set per repo ([automatic deletion](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches)).
> - AI partner's hunch, not taken up yet: this comes down to a couple of settings and one agreed rule ("untouched for six months gets deleted unless you object"), with little left to build. What happened last month is the likeliest thing to prove that wrong.
> - AI partner's thought, not taken up yet: a CLI only helps whoever remembers to run it, which wouldn't have been the person making the mistake.
> - AI partner's thought, not taken up yet: finding stale branches is the easy half. The nudge is the doubtful half, because an old branch costs its owner almost nothing, so they have little reason to act.
> - AI partner's thought, not taken up yet: "stale" mixes two things. Merged leftovers need no one's judgement; unmerged work does, and may be the more interesting problem.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - How did the old branch get merged: through a pull request, or directly from someone's machine? Wrong branch picked, or right branch but badly out of date? (Not known yet, would have to check.)
> - How many stale branches are there really? My guess is about 50 per person, unchecked. AI partner's point: what matters is how many are on GitHub rather than only on people's laptops, and how many of those are unmerged.
> - Is preventing a repeat the whole point, or is the clutter worth fixing in its own right?
