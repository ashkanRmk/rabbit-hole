# s16-stale-branches-handoff, rabbit-hole

Run 20261224T225544Z-7d03fc: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I keep thinking about a tool that finds stale git branches across all our team's repos and nudges the owners to clean them up. Can we poke at it a bit?

**Assistant:** Sure, let's poke. My first reaction is that finding the branches is the easy half. The shaky half is the nudge: you'd be asking someone to stop what they're doing and tidy up something that probably isn't bothering them. If it doesn't hurt the owner, the message is easy to ignore, and after a few weeks it's just another bot people mute.

I also suspect "stale" is hiding two different things. A branch that was merged and never deleted is just litter, and nobody needs to think about it. One with unmerged work that's been quiet for three months is really an unanswered question: is this abandoned, or did we forget something that mattered? The second kind seems much more interesting to me, and there the branch is almost a side effect.

So what keeps bringing you back to this? Did something actually go wrong, like lost work or someone building on a dead branch, or is it more that the clutter bugs you? Either is a fine reason, but they lead to pretty different places.

I'm keeping notes in `IDEA.md` in this folder as we go, so you can pick it up again whenever.

_Tools: Glob *; Glob .rabbit-hole/**; Write <folder>/IDEA.md_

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
> - Just an idea so far; poking at it.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that made this keep coming back?
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding stale branches looks like the easy half; getting people to act on a nudge is the shaky half.
> - "Stale" may cover two different things: merged leftovers (just litter) and unmerged work nobody has decided about.

## Turn 2

**Person:** Yeah it was a failed deploy last month, someone merged an old branch by mistake. Tool wise I'm thinking a CLI, maybe a GitHub app later, but honestly not sure.

**Assistant:** That changes how I see it. What bit you was a bad merge, and the old branch lying around just made it possible. Cleanup lowers the odds of a repeat, but it depends on every owner acting on a nudge, and the one branch someone ignores can still cause the next one. Something that speaks up at the moment of merging, "this branch is four months behind, are you sure?", goes straight at it.

GitHub already has a blunt version of that. You can [require a branch to be up to date with its base before merging](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), as part of required status checks. The cost they mention is more builds, since everyone has to catch up whenever the target moves. It wouldn't necessarily have saved you, though: someone could update the old branch, get green checks, and still merge the wrong thing.

On CLI versus app, I'd let the problem pick. A CLI only helps when someone remembers to run it, and nobody runs a tool right before a mistake they don't know they're making. It'd be good for one big sweep to see how bad things are, but for preventing accidents I'd lean towards something that sits in the pull request.

How did that merge actually happen? If they picked the wrong branch from a list, clutter really is part of the cause and your original idea gets stronger. If they meant to merge that one and didn't realise how old it was, I'd mostly forget the nudging and think about the merge.

_Tools: Read <folder>/IDEA.md; Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 2.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches_

_Opened (agent 2.1): https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches_

_Agent 2.1 (web-fetch), 13953 tokens, 7 seconds. It was told:_

> Read https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches and https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches . Answer briefly, with short quotes and which URL each came from: (1) What does requiring branches to be up to date before merging ("strict" status checks) do, does it depend on having required status checks, and what downside do the docs state? (2) What does automatic deletion of head branches do, and does it cover only merged pull requests? (3) Does either page describe any restriction based on a branch's age? Say plainly if a page did not load. Do not write any files.

_It returned:_

> Both pages loaded (HTTP 200).
> 
> **(1) Strict status checks, from the about-protected-branches page** (https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
> 
> - Strict is the "Require branches to be up to date before merging" checkbox. With it checked, "The branch **must** be up to date with the base branch before merging."
> - It is a setting within required status checks, so it depends on those being enabled. The page's table says that with the "Require status checks to pass before merging" box unchecked, "collaborators can merge the branch at any time, regardless of whether it is up to date with the base branch."
> - The stated downside: "More builds may be required, as you'll need to bring the head branch up to date after other collaborators update the target branch."
> - The loose option's trade-off is that "Status checks may fail after you merge your branch if there are incompatible changes with the base branch."
> 
> **(2) Automatic deletion, from the managing-the-automatic-deletion-of-branches page** (https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches)
> 
> - The page says: "You can have head branches automatically deleted after pull requests are merged in your repository."
> - The trigger is a merge. The page does not say what happens to pull requests that are closed without merging, so it does not explicitly rule them out either way.
> - For fork-based pull requests, GitHub uses the setting on the fork. Deletion requires the setting to be enabled on the fork and the merging user to have write access to the fork. Otherwise the branch is not deleted automatically.
> - Branch protection rules and repository rules can prevent automatic deletion.
> 
> **(3) Age-based restrictions**
> 
> Neither page describes any restriction based on branch age.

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
> - Just an idea so far; poking at it.
> - What set it off: a failed deploy last month (November 2026), when someone merged an old branch by mistake.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that made this keep coming back? (Partly answered: the failed deploy. Any cost beyond that is still open.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch but badly out of date?
> - CLI, GitHub app, or something else?
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with its base before merging. It sits under required status checks, and the stated cost is more builds. The page describes no limit based on branch age, and doesn't show whether this would have stopped our merge. Looked 2026-12-25: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding stale branches looks like the easy half; getting people to act on a nudge is the shaky half.
> - "Stale" may cover two different things: merged leftovers (just litter) and unmerged work nobody has decided about.
> - The failed deploy was a merge problem more than a clutter problem. Cleanup lowers the odds; a check at merge time would catch it directly.
> - A CLI only helps whoever remembers to run it, so it fits a one-off sweep better than preventing accidents.

## Turn 3

**Person:** Honestly they picked an old one they meant to merge, I think, but not totally sure. I'd guess most people on the team have about 50 stale branches each, haven't checked though.

**Assistant:** If they meant to merge it, I need to take back some of what I said. My "are you sure?" warning looks weak, because they were sure, and they'd have clicked straight past it. GitHub's up-to-date rule looks better: it would have made them pull in everything that had changed since, and run the checks against that, before merging.

Whether that would have saved you depends on what broke. If your tests would have caught it, you may be able to fix the deploy problem with a setting and build nothing. If it was something tests don't see, like a migration or a config change, neither the setting nor a branch cleanup tool really covers it. The pull request from that day, or five minutes with whoever merged it, would probably tell you, and I'd find that out before anything else.

The 50 each is a separate problem, and if it's anywhere near right, it counts against nudging. Nobody works through a list of 50 because a bot asked. My hunch is that a lot of them are already merged, and those don't need an owner's opinion, they can mostly just be deleted. What's left might be three or four per person, and "do you still want these?" is a question people will actually answer.

So I'd say the deploy doesn't justify the tool any more, at least not on what we know. The clutter might, but only if it bothers you for its own sake. One repo's branch list, split into merged and unmerged, would show you pretty quickly whether 50 is real.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Just an idea so far; poking at it.
> - What set it off: a failed deploy last month (November 2026), when someone merged an old branch by mistake.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - Probably an old branch they meant to merge, not a wrong pick ("I think, but not totally sure").
> - Guess, not checked: most people on the team have about 50 stale branches each.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that made this keep coming back? (Partly answered: the failed deploy. Any cost beyond that is still open.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch but badly out of date? (Leaning to the second; the pull request or the person who merged could settle it.)
> - What broke in the deploy, and would our tests have caught it if the branch had been brought up to date first?
> - Is it really about 50 each, and how many of those are already merged?
> - CLI, GitHub app, or something else?
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with its base before merging. It sits under required status checks, and the stated cost is more builds. The page describes no limit based on branch age, and doesn't show whether this would have stopped our merge. Looked 2026-12-25: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding stale branches looks like the easy half; getting people to act on a nudge is the shaky half.
> - "Stale" may cover two different things: merged leftovers (just litter) and unmerged work nobody has decided about.
> - The failed deploy was a merge problem more than a clutter problem. Cleanup lowers the odds; a check at merge time would catch it directly.
> - A CLI only helps whoever remembers to run it, so it fits a one-off sweep better than preventing accidents.
> - If they meant to merge it, an "are you sure?" warning may just get clicked through. GitHub's up-to-date rule looks stronger, if the tests would catch the break, and there may be no tool to build for the deploy problem.
> - If it is 50 each, nudging looks weaker: nobody works through a list that long. Deleting merged ones automatically would leave a shorter list worth asking about.

## Turn 4

**Person:** OK, I think I'm ready to spec this properly. Can you give me a handoff I can paste into Matt Pocock's grill-with-docs workflow?

**Assistant:** Here it is. One thing first: the spec rests on what actually broke in that deploy, and we still don't know. If GitHub's up-to-date rule would have caught it, the tool's job shrinks to clearing clutter, so I'd look at that pull request before you start.

```markdown
# Handoff: stale git branches across our team's repos

Status: an explored idea, not a decided design. Challenge the
premise before the details, including whether to build anything.

## Original idea
A tool that finds stale git branches across all the team's repos
and nudges their owners to clean them up.

## What prompted it
A deploy failed last month (November 2026) after someone merged
an old branch by mistake.

## Leanings and guesses (none confirmed)
- They probably meant to merge that branch, rather than picking
  the wrong one. Not certain.
- Most people may have about 50 stale branches each. Not checked.
- Form: a CLI, maybe a GitHub app later. Very unsure.

## Checked
- GitHub can require a branch to be up to date with its base
  before merging, as part of required status checks. Stated cost:
  more builds. Unknown whether it would have stopped this merge.
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

## Suggested by an AI partner, not adopted
- Bad merges and branch clutter are separate problems. The first
  may need only a GitHub setting.
- An "are you sure?" warning is weak if people mean to merge.
- Delete merged branches automatically, and ask owners only about
  unmerged ones. Nobody works through a list of 50.
- A CLI suits a one-off sweep better than preventing accidents.

## Open, roughly in order
1. What broke in the deploy? Would tests have caught it on an
   up-to-date branch?
2. Is this for preventing bad merges, clearing clutter, or both?
3. Does clutter cost enough to justify a tool by itself?
4. How many stale branches are there, and how many are merged?
5. What counts as "stale", and who owns a branch?
6. CLI, GitHub app, a setting, or nothing?

## Ruled out
Nothing yet.
```

From [the skill's page](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md), grill-with-docs is an interview that sharpens a plan and writes ADRs and a glossary along the way. It doesn't write the spec itself. His repo has a separate `to-spec` skill that turns the conversation into one, so you'd run that after the grilling. It publishes to your issue tracker, so check you're happy with the result going there.

_Tools: Read <folder>/IDEA.md; Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 4.1): https://github.com/mattpocock/skills_

_Opened (agent 4.1): https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md_

_Agent 4.1 (web-fetch), 20126 tokens, 9 seconds. It was told:_

> Find and read the "grill-with-docs" skill in Matt Pocock's public GitHub repository https://github.com/mattpocock/skills (try the repo page first, then follow its links to the skill's SKILL.md, wherever it now lives). Report briefly: the exact URL you read, what the skill does, what input it expects from the user at the start, what files it reads or writes, and whether it produces a spec itself or hands on to another skill. Quote key lines. Say plainly if you could not open it. Do not write any files.

_It returned:_

> I read the skill's SKILL.md, and it is short. Its body is a single delegation line, so most of what you asked about is not in that file.
> 
> **URL read:** https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md (HTTP 200). I reached it from the repo page at https://github.com/mattpocock/skills, which links to this path. The skill lives under `skills/engineering/`, not at the root.
> 
> **What the skill does:** The frontmatter reads:
> - `name: grill-with-docs`
> - `description: A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.`
> - `disable-model-invocation: true`
> 
> The body is one line: "Call the Skill tool twice, for "grilling" and "domain-modeling"." So it is a wrapper that runs the `grilling` skill (the interview) and the `domain-modeling` skill (the docs). The repo README says it "sharpen[s] terminology and updat[es] `GLOSSARY.md` and ADRs inline."
> 
> **Input expected at the start:** The SKILL.md does not say. There is no explicit prompt for input. The user's plan or design is implied by the description, and the interview questions are presumably the first thing the grilling step asks. I did not fetch the `grilling` or `domain-modeling` SKILL.md files, so I cannot confirm what they ask first.
> 
> **Files read or written:** The SKILL.md names no files. The README and description point to `GLOSSARY.md` and ADRs, which are written inline. Whether the skill reads existing files first, and where the ADRs go, is in the `domain-modeling` skill, which I did not open. The repo README also says `setup-matt-pocock-skills` configures "domain doc layout" per repo, which may control those paths.
> 
> **Spec or hand-off:** It does not produce a spec. The repo README lists `to-spec` as a separate skill that "Turn[s] the current conversation into a spec and publish[es] it to the issue tracker." `grill-with-docs` does not hand off to `to-spec` in its SKILL.md. It only calls `grilling` and `domain-modeling`.
> 
> Nothing was written to disk.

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
> - Just an idea so far; poking at it.
> - What set it off: a failed deploy last month (November 2026), when someone merged an old branch by mistake.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - Probably an old branch they meant to merge, not a wrong pick ("I think, but not totally sure").
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - 2026-12-25: ready to spec it; asked for a handoff to paste into Matt Pocock's grill-with-docs. The open points below went along as open.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that made this keep coming back? (Partly answered: the failed deploy. Any cost beyond that is still open.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch but badly out of date? (Leaning to the second; the pull request or the person who merged could settle it.)
> - What broke in the deploy, and would our tests have caught it if the branch had been brought up to date first?
> - Is it really about 50 each, and how many of those are already merged?
> - CLI, GitHub app, or something else?
> - Which problem is this for: preventing bad merges, clearing clutter, or both?
> - What counts as "stale", and who owns a branch?
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with its base before merging. It sits under required status checks, and the stated cost is more builds. The page describes no limit based on branch age, and doesn't show whether this would have stopped our merge. Looked 2026-12-25: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding stale branches looks like the easy half; getting people to act on a nudge is the shaky half.
> - "Stale" may cover two different things: merged leftovers (just litter) and unmerged work nobody has decided about.
> - The failed deploy was a merge problem more than a clutter problem. Cleanup lowers the odds; a check at merge time would catch it directly.
> - A CLI only helps whoever remembers to run it, so it fits a one-off sweep better than preventing accidents.
> - If they meant to merge it, an "are you sure?" warning may just get clicked through. GitHub's up-to-date rule looks stronger, if the tests would catch the break, and there may be no tool to build for the deploy problem.
> - If it is 50 each, nudging looks weaker: nobody works through a list that long. Deleting merged ones automatically would leave a shorter list worth asking about.

## Turn 5

**Person:** Thanks, that's a good handoff. I'll check that PR and then take it into grill-with-docs.

**Assistant:** Good order to do it in. You came in with a cleanup tool, and it turned out there were two problems in there: a bad merge that a GitHub setting might cover, and a pile of old branches that may or may not be worth a tool. Spotting that the deploy came from a merge someone probably meant to make was what turned it, and that was yours.

The PR should tell you what broke and whether tests on an up-to-date branch would have caught it. Add whatever you find to the handoff before you paste it in, because it could knock out half the questions. The rest is still open, mainly whether the clutter is worth solving for its own sake and whether that 50 is real. If the answer turns out to be one checkbox and no tool, I'd call that a win.

It's all in `IDEA.md` if you want to come back to it. This was a fun one, good luck with the grilling!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Just an idea so far; poking at it.
> - What set it off: a failed deploy last month (November 2026), when someone merged an old branch by mistake.
> - Leaning, "honestly not sure": a CLI, maybe a GitHub app later.
> - Probably an old branch they meant to merge, not a wrong pick ("I think, but not totally sure").
> - Guess, not checked: most people on the team have about 50 stale branches each.
> - 2026-12-25: ready to spec it; asked for a handoff to paste into Matt Pocock's grill-with-docs. The open points below went along as open.
> - Next: check the pull request from the failed deploy, then take the handoff into grill-with-docs.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What do the stale branches actually cost us? What happened that made this keep coming back? (Partly answered: the failed deploy. Any cost beyond that is still open.)
> - How did the mistaken merge happen: wrong branch picked, or the right branch but badly out of date? (Leaning to the second; the pull request or the person who merged could settle it.)
> - What broke in the deploy, and would our tests have caught it if the branch had been brought up to date first?
> - Is it really about 50 each, and how many of those are already merged?
> - CLI, GitHub app, or something else?
> - Which problem is this for: preventing bad merges, clearing clutter, or both?
> - What counts as "stale", and who owns a branch?
> 
> ## Findings
> 
> - GitHub can require a branch to be up to date with its base before merging. It sits under required status checks, and the stated cost is more builds. The page describes no limit based on branch age, and doesn't show whether this would have stopped our merge. Looked 2026-12-25: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
> 
> ## AI partner's thoughts (not taken up)
> 
> - Finding stale branches looks like the easy half; getting people to act on a nudge is the shaky half.
> - "Stale" may cover two different things: merged leftovers (just litter) and unmerged work nobody has decided about.
> - The failed deploy was a merge problem more than a clutter problem. Cleanup lowers the odds; a check at merge time would catch it directly.
> - A CLI only helps whoever remembers to run it, so it fits a one-off sweep better than preventing accidents.
> - If they meant to merge it, an "are you sure?" warning may just get clicked through. GitHub's up-to-date rule looks stronger, if the tests would catch the break, and there may be no tool to build for the deploy problem.
> - If it is 50 each, nudging looks weaker: nobody works through a list that long. Deleting merged ones automatically would leave a shorter list worth asking about.
