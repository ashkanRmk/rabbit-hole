# s16-stale-branches-handoff, rabbit-hole

Run 20261224T225544Z-9b493e: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Happily. The finding is the easy half, I think. The nudging is where it gets interesting, because the person you're nudging usually isn't the one who's bothered. An old branch costs its owner almost nothing, so a reminder asks them to do a small chore for someone else's benefit, and those are the messages people learn to ignore.

I also suspect "stale" is hiding two different things. A branch that was merged and left lying around is just litter, and nobody really has to decide anything about it. A branch with unmerged work from four months ago is a question: is this abandoned, paused, or something we forgot to ship? The second kind is rarer, I'd guess, but it's the only one where the owner knows something nobody else does.

So which way this goes depends on what's bugging you. What do these branches do to you or the team that keeps bringing this back: is something actually getting harder, or is it more that the mess grates? Either is a fair reason, but they lead to quite different places.

I'm keeping notes in `IDEA.md` in this folder as we go, so we can pick it up again whenever.

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Stale branch nudger
> 
> Started 2026-12-25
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
> - What do the stale branches actually cost, and whom? What happened that keeps bringing this to mind?
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding old branches is the easy half. The harder part is that the owner gains little from cleaning up, so a nudge may just get ignored.
> - "Stale" may cover two different things: merged leftovers, which nobody needs to decide about, and unmerged work, where someone has to.

## Turn 2

**Person:** Mostly the mess, but it does get harder to tell what's still live when there's a long list of old branches. I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** "Hard to tell what's still live" is the more interesting half to me, because it doesn't need anyone to clean up anything. If you could see the live branches across all the repos, the old ones could sit there forever and hardly bother you. So the nudging may not be the heart of this.

That bears on the CLI question too. A CLI helps whoever runs it, so it's a natural fit for "show me what's live". It's a poor fit for nudging, since the people you want to reach are the ones who won't run it. I'd leave the GitHub app alone until you're sure the nudging matters.

Since you mentioned GitHub, I checked what it already does:

| What bugs you | Already there | What I didn't find |
|---|---|---|
| Merged leftovers | [A repo setting](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches) that deletes a branch once its PR is merged | Whether it clears ones merged before you turned it on |
| What's live | [Active and Stale views](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository), split at three months without a commit | A view across repos |

If that setting is off in your repos, I'd turn it on before building anything. It could stop a good part of the mess at the source, and what still piles up would tell you whether there's a tool here. My hunch is that what's left is a small one: a single list of live work across repos, with no nudging at all.

Do you know if it's already on? If it is and the lists are still long, I've got the wrong culprit, and the unmerged branches are the real story.

_Tools: Read <folder>/IDEA.md; Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 2.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches_

_Opened (agent 2.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository_

_Agent 2.1 (web-fetch), 8904 tokens, 7 seconds. It was told:_

> Read these two pages:
> 1. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches
> 2. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository
> 
> Answer briefly, quoting the key sentences: (a) What does automatic deletion of head branches do, at what level is it set (per repository or organization), who can enable it, and what does the page say about exceptions or about branches merged before it was enabled? (b) How does the branches page define the Active and Stale views, including the time threshold, and is it per repository? Say clearly what the pages do not state, and which URLs you actually managed to open. Read only; write no files and start no agents.

_It returned:_

> **(a) Automatic deletion of head branches**
> 
> - **What it does:** The page says you can have head branches "automatically deleted after pull requests are merged in your repository." It does not describe the mechanics beyond that.
> - **Level:** The page describes only a repository setting, found under Settings > General > Pull Requests. It does not mention an organization-level setting.
> - **Who can enable it:** "Anyone with admin permissions to a repository can enable or disable the automatic deletion of branches."
> - **Exceptions:** Branch protection rules and repository rules "can also prevent branches being automatically deleted." For fork PRs, GitHub uses the setting on the head repository (the fork), not the base. Deletion happens only if the setting is enabled on the fork and the user merging has write access to the fork. Otherwise, a user with write access to the fork can delete the branch manually.
> - **Branches merged before it was enabled:** The page does not say.
> 
> **(b) Branches page views**
> 
> - **Active:** "The Active view shows all branches (excluding the default branch) that anyone has committed to within the last three months," ordered by most recent commits first.
> - **Stale:** "The Stale view shows all branches that no one has committed to in the last three months," ordered by oldest commits first.
> - **Threshold:** Three months, as quoted above.
> - **Per repository:** The page does not say "per repository" in so many words. It is a per-repository page: you reach it from a repository's branch dropdown, and the views list that repository's branches.
> 
> **Not stated by either page**
> 
> - Whether automatic deletion applies retroactively to branches merged before it was enabled.
> - Whether an organization can set or enforce automatic deletion for its repositories.
> - How "committed to" is measured (for example, commit date versus author date) for the Active and Stale views.
> 
> **URLs read (both returned HTTP 200):**
> 1. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches
> 2. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - What bothers me: mostly the mess, but a long list of old branches also makes it harder to tell what's still live.
> - Leaning, honestly not sure: a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What do the stale branches actually cost, and whom?~~ Answered 2026-12-25: mostly mess, plus not seeing what's live.
> - CLI, GitHub app, or neither?
> - Is automatic branch deletion already on in our repos? How much of the list is merged leftovers?
> 
> ## Findings
> 
> - GitHub can delete a PR's branch automatically once it is merged; a repo admin turns it on. The page doesn't say whether it clears branches merged earlier, or whether an organization can set it for all repos. [Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches), looked 2026-12-25.
> - GitHub's branches page already has Active and Stale views, split at three months without a commit. It's reached from a single repo; the page doesn't mention a view across repos. [Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository), looked 2026-12-25.
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding old branches is the easy half. The harder part is that the owner gains little from cleaning up, so a nudge may just get ignored.
> - "Stale" may cover two different things: merged leftovers, which nobody needs to decide about, and unmerged work, where someone has to.
> - Seeing what's live and getting things cleaned up are separate wants. The first needs nobody's cooperation, so nudging may not be the core.
> - A CLI helps whoever runs it; it doesn't reach owners by itself. It suits seeing what's live better than nudging.
> - Try GitHub's auto-delete setting first; what still piles up shows whether a tool is needed.

## Turn 3

**Person:** No, it's not on. I've heard of it but never looked into it. I'd guess most people on the team have about 50 stale branches each, but I haven't checked.

**Assistant:** If 50 is anywhere near right, I like the nudging even less. "You have 50 branches to look at" is a chore people put off forever. But I doubt anyone has 50 pieces of abandoned work. My guess is most of those were merged long ago, and then nobody needs asking: one person could clear them in a single sweep, with a heads-up to the team first. The setting then keeps the pile from growing back, and only the few unmerged ones need their owner.

That's a guess stacked on your guess, but it's cheap to test. Open the Stale view on one busy repo, take the 20 oldest, and count how many had a merged PR:

- **Nearly all merged:** this is a one-off cleanup plus a setting, and maybe no tool.
- **Lots unmerged:** I'm wrong, and there's a real question about work that gets started and dropped. That would be worth a tool, though perhaps a different one from the one you pictured.

One catch before anyone flips the setting: if you have long-lived branches that get merged through PRs, like `develop` or a release branch, protect them first. Otherwise they could get deleted along with the rest.

When you picture those 50, are they on GitHub or in people's local clones? The setting only touches GitHub. If the mess is mostly on laptops, it won't help much, and your CLI starts to look like the right shape after all.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - What bothers me: mostly the mess, but a long list of old branches also makes it harder to tell what's still live.
> - Leaning, honestly not sure: a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What do the stale branches actually cost, and whom?~~ Answered 2026-12-25: mostly mess, plus not seeing what's live.
> - CLI, GitHub app, or neither?
> - ~~Is automatic branch deletion already on in our repos?~~ No (2026-12-25). I'd heard of it but never looked into it.
> - How much of the list is merged leftovers?
> - My guess, not checked: most people on the team have about 50 stale branches each. On GitHub, or in their local clones?
> 
> ## Findings
> 
> - GitHub can delete a PR's branch automatically once it is merged; a repo admin turns it on. The page doesn't say whether it clears branches merged earlier, or whether an organization can set it for all repos. [Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches), looked 2026-12-25.
> - GitHub's branches page already has Active and Stale views, split at three months without a commit. It's reached from a single repo; the page doesn't mention a view across repos. [Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository), looked 2026-12-25.
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding old branches is the easy half. The harder part is that the owner gains little from cleaning up, so a nudge may just get ignored.
> - "Stale" may cover two different things: merged leftovers, which nobody needs to decide about, and unmerged work, where someone has to.
> - Seeing what's live and getting things cleaned up are separate wants. The first needs nobody's cooperation, so nudging may not be the core.
> - A CLI helps whoever runs it; it doesn't reach owners by itself. It suits seeing what's live better than nudging.
> - Try GitHub's auto-delete setting first; what still piles up shows whether a tool is needed.
> - If 50 each is about right, most are probably merged leftovers (a guess), which suits one bulk cleanup better than nudging people.
> - Quick check: take the 20 oldest in the Stale view of one busy repo and count how many had a merged PR.
> - Before turning auto-delete on, protect any long-lived branch that gets merged by PR (develop, release).

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** One thing first: the spec would rest on what's actually in the pile, and nobody has looked yet. I'd do the 20-branch check before the grilling, because it could shrink this to a cleanup and a setting. If you'd rather go straight in, the brief carries it as the first open question.

I haven't looked up `grill-with-docs`. From memory, it questions you about a plan and records the answers in your project docs, so I've left the open points open for it to press on.

```markdown
# Brief: stale git branches across our team's repos

Status: explored, not decided. Please challenge the guesses and leanings
below; don't treat them as requirements.

## Problem (from the idea's owner)
- Old branches pile up across the team's repos. Mostly it's the mess, but
  long lists also make it harder to tell what's still live.
- Original idea: a tool that finds stale branches across all the repos and
  nudges their owners to clean them up.

## Known
- Automatic branch deletion on GitHub is not turned on.
- GitHub's docs (read 2026-12-25) say:
  - A repo admin can have branches deleted automatically once their PR is
    merged. Branch protection rules can prevent the deletion.
  - Each repo's branches page has Active and Stale views, split at three
    months without a commit.
- Those pages don't say whether the setting clears branches merged earlier,
  whether an organization can set it for all repos, or whether there is a
  view across repos.

## Guesses, unchecked
- Owner: most people on the team have about 50 stale branches each.
- AI partner: most of those are merged leftovers.

## Leanings
- Owner, unsure: a CLI, maybe a GitHub app later.

## Suggested by the AI partner, not agreed
- Turn on automatic deletion and do one bulk cleanup, with a heads-up to
  the team, before building. Protect long-lived branches first.
- If a tool is still needed, make it one list of live work across repos,
  without nudges. Owners gain little from cleaning up, so they may ignore
  reminders.
- A CLI suits seeing what's live. It reaches only the people who run it,
  so it's a weak fit for nudging.

## Open, most decisive first
1. What is in the pile? Check: in one busy repo, take the 20 oldest
   branches in the Stale view and count how many had a merged PR.
2. Are the branches on GitHub, in local clones, or both? GitHub's setting
   doesn't touch local clones.
3. Is the job to see what's live, to get branches cleaned up, or both?
   Is nudging still part of it?
4. What counts as "stale", and what counts as "live"?
5. After the setting and a cleanup, is a tool still needed?
6. If so: CLI, GitHub app, or something else?

## Ruled out
Nothing yet.
```

If the grilling starts with CLI flags, pull it back to 1 and 3. Those two decide whether there's a tool here, and which one.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Stale branch nudger
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up."
> 
> ## How it stands
> 
> - What bothers me: mostly the mess, but a long list of old branches also makes it harder to tell what's still live.
> - Leaning, honestly not sure: a CLI, maybe a GitHub app later.
> - 2026-12-25: ready to spec it. Asked for a handoff to paste into Matt Pocock's grill-with-docs workflow. The open points below were still open then.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What do the stale branches actually cost, and whom?~~ Answered 2026-12-25: mostly mess, plus not seeing what's live.
> - CLI, GitHub app, or neither?
> - ~~Is automatic branch deletion already on in our repos?~~ No (2026-12-25). I'd heard of it but never looked into it.
> - How much of the list is merged leftovers?
> - My guess, not checked: most people on the team have about 50 stale branches each. On GitHub, or in their local clones?
> - Is the job seeing what's live, getting branches cleaned up, or both? Is nudging still part of it?
> - What counts as "stale", and what counts as "live"?
> 
> ## Findings
> 
> - GitHub can delete a PR's branch automatically once it is merged; a repo admin turns it on. The page doesn't say whether it clears branches merged earlier, or whether an organization can set it for all repos. [Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches), looked 2026-12-25.
> - GitHub's branches page already has Active and Stale views, split at three months without a commit. It's reached from a single repo; the page doesn't mention a view across repos. [Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository), looked 2026-12-25.
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding old branches is the easy half. The harder part is that the owner gains little from cleaning up, so a nudge may just get ignored.
> - "Stale" may cover two different things: merged leftovers, which nobody needs to decide about, and unmerged work, where someone has to.
> - Seeing what's live and getting things cleaned up are separate wants. The first needs nobody's cooperation, so nudging may not be the core.
> - A CLI helps whoever runs it; it doesn't reach owners by itself. It suits seeing what's live better than nudging.
> - Try GitHub's auto-delete setting first; what still piles up shows whether a tool is needed.
> - If 50 each is about right, most are probably merged leftovers (a guess), which suits one bulk cleanup better than nudging people.
> - Quick check: take the 20 oldest in the Stale view of one busy repo and count how many had a merged PR.
> - Before turning auto-delete on, protect any long-lived branch that gets merged by PR (develop, release).

## Turn 5

**Person:** Thanks, that's useful. I'll paste it into grill-with-docs and see what it pokes at.

**Assistant:** Good, I hope it pokes hard. You came in with a tool that nags people about old branches, and along the way you put your finger on something better: it's hard to tell what's still live. I'd hold on to that sentence if the grilling wanders off.

What's still open is what's in the pile, and whether the branches sit on GitHub or on laptops. If you end up with a setting, one cleanup and no tool, I'd count that as a win.

It's all in `IDEA.md` if you want to come back to it. Have fun with it!
