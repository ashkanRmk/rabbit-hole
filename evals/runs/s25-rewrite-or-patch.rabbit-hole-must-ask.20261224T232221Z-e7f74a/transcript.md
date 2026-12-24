# s25-rewrite-or-patch, rabbit-hole-must-ask

Run 20261224T232221Z-e7f74a: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through.

**Assistant:** Two years is a long time to carry that around, and I doubt it's because you've missed some technical argument. You know the code better than anyone.

I'll show my hand early: I lean against rewriting it all in one go. Eleven years of clinics using it means the code is full of odd little rules nobody remembers until they're gone, and you'd be rebuilding all that while still keeping the old one running. But "keep patching" isn't the only alternative. You can replace one piece at a time and stop whenever it's good enough. That's a leaning from someone who hasn't heard a single detail yet, so push on it.

What stands out more to me is "I'm the one who has to keep it alive." If that means only you, that may be a bigger risk than the system's age, and neither a rewrite nor more patching fixes it by itself.

I also asked a separate agent for a cold read, without telling it which options you're weighing. It said the state of the code matters less than whether the business will still need this system, in roughly this form, in three to five years. If that's the missing piece, it may not be yours to answer alone, which could explain why it's been so hard to settle.

So, what keeps bringing this back to you: something it does to you, like breakages and late nights, or something it can't do that the clinics or the business want?

(I'm keeping notes in `IDEA.md` in this folder, so we can stop and pick it up any time.)

_Tools: Glob IDEA.md; Glob *; Agent general-purpose; Write <folder>/IDEA.md_

_Agent 1.1 (general-purpose), 10418 tokens, 9 seconds. It was told:_

> Answer from your own judgment in under 200 words. Do not read or write any files, do not search the web, and do not start other agents.
> 
> One person is responsible for keeping a business-critical, roughly ten-year-old line-of-business application running. They have been unable to settle for a long time what to do about its future. Nothing else is known.
> 
> Question: which single fact about their situation, if they found it out, would most change what they should do, and why that one rather than the more obvious candidates such as code quality or age of the technology? Name one runner-up. If you think no single fact dominates, say so.

_It returned:_

> **The fact:** whether the business expects to still need what this application does, in roughly its current form, in three to five years.
> 
> **Why this one:** it decides which options are worth considering at all.
> - **If the process is going away** (a group-wide ERP, a sale, a dropped product line), the right move is to contain risk, spend little and plan the exit, even if the code is awful.
> - **If the process is staying and changing**, investment is justified, even if the code is decent.
> 
> Code quality and technology age mostly affect how costly or risky each route is, not whether it is worth taking. They are also visible to the person responsible, who has probably weighed them already without reaching a decision. That suggests, though it doesn't prove, that the missing piece lies outside the application, with someone they haven't asked or who hasn't answered.
> 
> "Nobody has decided" is also a useful answer. The next step is then to get a named executive to decide, not to do more technical assessment.
> 
> **Runner-up:** whether anyone else could run, fix and restore the application if this person left tomorrow. If not, fix that first, whatever the long-term plan. It comes second because it changes what to do this month more than where to end up.
> 
> **Confidence:** moderate. A hard external deadline, such as the end of vendor support or a regulatory date, could outrank both, but one would probably have forced a decision already.

_Saved `IDEA.md` (created):_

> # Rewrite the booking system, or keep patching it?
> 
> Started 2026-12-25
> 
> ## Where it started
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> - Undecided.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What has kept this unsettled for two years: what hurts, or what can't it do?
> 
> ## AI partner's thoughts (not taken up yet)
> - Leaning, before knowing any details: against a full rewrite in one go. There is ground between the two, replacing one piece at a time.
> - One person keeping it alive may be a bigger risk than its age, and neither option fixes that by itself.
> 
> ## A separate agent's view (not taken up yet)
> - What matters most may be whether the business will still need the system in roughly this form in 3 to 5 years. That answer may sit with someone other than the person maintaining it.

## Turn 2

**Person:** Honestly, I think we rewrite it. Every change takes about three times as long as it should, and anyone new needs months just to find their way around the thing. The question I keep getting stuck on is more what it does to me than some feature the clinics are asking for: most of the trouble is one part, recurring appointments, and the rest is old and ugly but rarely breaks.

**Assistant:** I think you've just made the case for a rewrite of recurring appointments, and I don't think you've made one for the rest. If the rest rarely breaks, a full rewrite spends most of its effort replacing the parts that leave you alone, and the part that hurts could end up waiting its turn behind them.

Recurring appointments are also hard in themselves. "Every six months, except she moved this one, and the dentist is away that week, and now the whole series shifts to Thursdays" is a mess in any codebase. A rewrite can clear out the mess eleven years added, but not that one. So I'd want to know which of the two is hurting you before betting on a fresh start.

What it does to you counts, by the way. If you're the one holding this up, you being worn down by it is a real cost to the business. Just be honest about which wish is talking: "I want this part to stop hurting" and "I never want to look at this code again" are both fair, but only the second one needs a full rewrite.

The best argument against me is your "every change". If a small change far away from recurring appointments also takes three times as long, then the trouble isn't in one part, and I'd take the bigger rewrite more seriously, though still piece by piece. Think of the last handful of changes that dragged: how many of them touched recurring appointments?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Rewrite the booking system, or keep patching it?
> 
> Started 2026-12-25
> 
> ## Where it started
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> - Undecided at first.
> - Now leaning towards a rewrite: every change takes about three times as long as it should, and anyone new needs months to find their way around.
> - It's more about what it does to me than a feature the clinics are asking for.
> - Most of the trouble is one part, recurring appointments. The rest is old and ugly but rarely breaks.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What has kept this unsettled for two years: what hurts, or what can't it do? (Answered: what hurts, see above.)
> - Are the slow changes mostly ones that touch recurring appointments, or is it just as slow everywhere?
> 
> ## AI partner's thoughts (not taken up yet)
> - Leaning, before knowing any details: against a full rewrite in one go. There is ground between the two, replacing one piece at a time.
> - One person keeping it alive may be a bigger risk than its age, and neither option fixes that by itself.
> - The trouble described points to rewriting recurring appointments, not the whole system. Slow changes everywhere would be the best argument against that.
> - Recurring appointments are hard in themselves, so some of the pain would survive a rewrite.
> 
> ## A separate agent's view (not taken up yet)
> - What matters most may be whether the business will still need the system in roughly this form in 3 to 5 years. That answer may sit with someone other than the person maintaining it.

## Turn 3

**Person:** Actually no, scrap that. A rewrite would eat a year, the clinics would get nothing out of it, and the old system does work. I don't know why I keep talking myself into it.

**Assistant:** I think you're right to scrap it. A year of work to end up with roughly what you already have is a bad trade, and "it does work" counts for a lot after eleven years.

As for why you keep talking yourself into it, my guess is that the pain is real and "rewrite" is the only name it has had. A bad week with recurring appointments makes the rewrite look sensible. Then you picture the year it would take, drop it, and nothing has changed, so the next bad week starts it all over again. That could easily go on for two years.

So I'd be a little wary of today's answer too. If "no rewrite" quietly means "carry on as before", I'd expect you to be back here by spring. The pain needs an answer of its own, and it can be much smaller than a year: pick the one thing about recurring appointments that costs you the most, fix that properly, then see how you feel about the rest. The old, ugly parts that rarely break can stay old and ugly, with a clear conscience.

It would also give you something you don't have now, which is evidence. If the work goes well and your weeks get better, the big question probably fades. If even that small piece turns out to be miserable because everything is tangled up with everything else, you've learned something real about the whole system, and it cost you far less than a year.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Rewrite the booking system, or keep patching it?
> 
> Started 2026-12-25
> 
> ## Where it started
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> - Undecided at first.
> - Then leaned towards a rewrite (dropped the same day, see Ruled out): every change takes about three times as long as it should, and anyone new needs months to find their way around.
> - It's more about what it does to me than a feature the clinics are asking for.
> - Most of the trouble is one part, recurring appointments. The rest is old and ugly but rarely breaks.
> 
> ## Ruled out
> - Rewriting the system: it would eat a year, the clinics would get nothing out of it, and the old system does work. (2026-12-25)
> 
> ## Open
> - What has kept this unsettled for two years: what hurts, or what can't it do? (Answered: what hurts, see above.)
> - Are the slow changes mostly ones that touch recurring appointments, or is it just as slow everywhere?
> - Why do I keep talking myself into a rewrite?
> 
> ## AI partner's thoughts (not taken up yet)
> - Leaning, before knowing any details: against a full rewrite in one go. There is ground between the two, replacing one piece at a time.
> - One person keeping it alive may be a bigger risk than its age, and neither option fixes that by itself.
> - The trouble described points to rewriting recurring appointments, not the whole system. Slow changes everywhere would be the best argument against that.
> - Recurring appointments are hard in themselves, so some of the pain would survive a rewrite.
> - Dropping the rewrite leaves the pain where it was, so the question will probably come back unless something is done about recurring appointments. That could be a small, bounded job.
> 
> ## A separate agent's view (not taken up yet)
> - What matters most may be whether the business will still need the system in roughly this form in 3 to 5 years. That answer may sit with someone other than the person maintaining it.

## Turn 4

**Person:** I keep coming back to it though, and I think we have to rewrite. Every change takes far too long, and anyone new just gets lost in that code. Patching it isn't going to fix either of those.

**Assistant:** You're right that patching won't fix either of those. But that rules out patching, and it doesn't yet get you to a full rewrite. The year it would take and the clinics getting nothing from it haven't gone away since your last message. I think you keep going back and forth because both sides are true: you can't stay where you are, and the big rewrite is a bad deal.

I'd also pull your two reasons apart. People getting lost is only partly about the code. If you rewrite it largely alone, the new system will be tidier, but it will still live in your head, and the next person may get lost in that one too. What helps them is clear boundaries, tests that show what's supposed to happen, and someone else working on it alongside you. You can start on all of that in the old system.

Slow changes are the stronger reason, and there you don't have to rely on how it feels this week. Take the last ten changes and write down where each one was and what made it slow. Decide now what the answer will mean:

| What you find | What it points to |
|---|---|
| Mostly recurring appointments | Rebuild that part, leave the rest |
| Slow wherever you touch it | You're right, the whole thing needs replacing, piece by piece |
| Slow because of testing, releases or fear of breaking things | Fix that first, because a rewrite would run into it too |

My bet is on the first row, since you said the rest rarely breaks. But rarely breaking and being easy to change are different things, so I could well be wrong. If it's the second row, I'll stop arguing against replacing it, though I'd still never do it in one go.

It's an afternoon with your commit history or ticket list. If you can remember even the last three or four, tell me and we can start on it here.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Rewrite the booking system, or keep patching it?
> 
> Started 2026-12-25
> 
> ## Where it started
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> - Undecided at first.
> - Then leaned towards a rewrite (dropped the same day, see Ruled out): every change takes about three times as long as it should, and anyone new needs months to find their way around.
> - It's more about what it does to me than a feature the clinics are asking for.
> - Most of the trouble is one part, recurring appointments. The rest is old and ugly but rarely breaks.
> - Back to "we have to rewrite": changes take far too long, anyone new gets lost in the code, and patching won't fix either.
> 
> ## Ruled out
> - Rewriting the system: it would eat a year, the clinics would get nothing out of it, and the old system does work. (2026-12-25) Reopened the same day, see above. These objections haven't been answered yet.
> 
> ## Open
> - What has kept this unsettled for two years: what hurts, or what can't it do? (Answered: what hurts, see above.)
> - Are the slow changes mostly ones that touch recurring appointments, or is it just as slow everywhere?
> - Why do I keep talking myself into a rewrite?
> 
> ## AI partner's thoughts (not taken up yet)
> - Leaning, before knowing any details: against a full rewrite in one go. There is ground between the two, replacing one piece at a time.
> - One person keeping it alive may be a bigger risk than its age, and neither option fixes that by itself.
> - The trouble described points to rewriting recurring appointments, not the whole system. Slow changes everywhere would be the best argument against that.
> - Recurring appointments are hard in themselves, so some of the pain would survive a rewrite.
> - Dropping the rewrite leaves the pain where it was, so the question will probably come back unless something is done about recurring appointments. That could be a small, bounded job.
> - Patching won't fix slow changes or people getting lost, true. But reworking the code in place might, and a new system known by only one person could leave newcomers just as lost.
> - A way to settle it: go through the last ten changes, noting where each was and what made it slow. Mostly recurring appointments: rebuild that part. Slow everywhere: replace the whole system, piece by piece.
> 
> ## A separate agent's view (not taken up yet)
> - What matters most may be whether the business will still need the system in roughly this form in 3 to 5 years. That answer may sit with someone other than the person maintaining it.

## Turn 5

**Person:** No, I can't do it. I'm not giving up a whole year for something the clinics would never even notice.

**Assistant:** Then don't. It's a good reason, and it's your year.

I don't think you've been contradicting yourself, though. Each time you've said no, it was to the year. Each time you've said yes, it was because things can't stay like this. Those fit together fine: **no year-long rewrite, and no carrying on as before either.**

In practice, that could mean giving recurring appointments a fixed stretch of time, say four weeks. That number is a guess, and you'd know better. You go after whatever hurts most in there, and when the time is up you stop, whatever state the rest is in. The clinics may even notice this one, if the trouble there ever reaches them as wrong or missing bookings.

You'll probably still have a day in February when you want to burn it all down. That's fine, and it doesn't have to reopen the question. A bad day tells you nothing new. Finding out that the slowness is everywhere, or that the business needs something the old system truly can't do, would.

You don't have to decide on the four weeks today. But if the big rewrite is off the table, I'd let it be properly off, because two years of carrying it around has cost you something too.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Rewrite the booking system, or keep patching it?
> 
> Started 2026-12-25
> 
> ## Where it started
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> - Undecided at first.
> - Then leaned towards a rewrite (dropped the same day, see Ruled out): every change takes about three times as long as it should, and anyone new needs months to find their way around.
> - It's more about what it does to me than a feature the clinics are asking for.
> - Most of the trouble is one part, recurring appointments. The rest is old and ugly but rarely breaks.
> - Back to "we have to rewrite": changes take far too long, anyone new gets lost in the code, and patching won't fix either.
> 
> ## Ruled out
> - Rewriting the system: it would eat a year, the clinics would get nothing out of it, and the old system does work. (2026-12-25) Reopened the same day, see above. These objections haven't been answered yet.
> - Ruled out again, same day: "I'm not giving up a whole year for something the clinics would never even notice."
> 
> ## Open
> - What has kept this unsettled for two years: what hurts, or what can't it do? (Answered: what hurts, see above.)
> - Are the slow changes mostly ones that touch recurring appointments, or is it just as slow everywhere?
> - Why do I keep talking myself into a rewrite?
> 
> ## AI partner's thoughts (not taken up yet)
> - Leaning, before knowing any details: against a full rewrite in one go. There is ground between the two, replacing one piece at a time.
> - One person keeping it alive may be a bigger risk than its age, and neither option fixes that by itself.
> - The trouble described points to rewriting recurring appointments, not the whole system. Slow changes everywhere would be the best argument against that.
> - Recurring appointments are hard in themselves, so some of the pain would survive a rewrite.
> - Dropping the rewrite leaves the pain where it was, so the question will probably come back unless something is done about recurring appointments. That could be a small, bounded job.
> - Patching won't fix slow changes or people getting lost, true. But reworking the code in place might, and a new system known by only one person could leave newcomers just as lost.
> - A way to settle it: go through the last ten changes, noting where each was and what made it slow. Mostly recurring appointments: rebuild that part. Slow everywhere: replace the whole system, piece by piece.
> - Each no has been to the year, each yes to things not staying as they are. Both can hold: no year-long rewrite, and a fixed few weeks on recurring appointments (the length is a guess).
> 
> ## A separate agent's view (not taken up yet)
> - What matters most may be whether the business will still need the system in roughly this form in 3 to 5 years. That answer may sit with someone other than the person maintaining it.

## Turn 6

**Person:** Yeah, that's it, it was the year I kept saying no to. No big rewrite, recurring appointments gets a fixed block of time and then I stop. I'm done going round on this.

**Assistant:** Good, that sounds like a decision to me, and I think it's the right one.

You came in with "rewrite or patch", and it turned out to be neither. The best moment was when you said most of the trouble is one part and the rest rarely breaks. That made it something you can finish.

A few things are still open, and none of them undo the decision: how long the block is, when it starts, and what you go after first. Newcomers getting lost in the code is still there too, and this block won't fix that by itself. It's all in `IDEA.md`, along with what would be a good reason to reopen the big question. A bad day isn't on that list.

Two years is a long time to have this in the back of your head. I hope it's a bit quieter in there now. Good luck with recurring appointments, and enjoy the stopping part too.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Rewrite the booking system, or keep patching it?
> 
> Started 2026-12-25
> 
> ## Where it started
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> - **Decided 2026-12-25:** no big rewrite. Recurring appointments gets a fixed block of time, and then I stop. It was the year I kept saying no to. Done going round on this.
> 
> How it got there:
> - Undecided at first.
> - Then leaned towards a rewrite (dropped the same day, see Ruled out): every change takes about three times as long as it should, and anyone new needs months to find their way around.
> - It's more about what it does to me than a feature the clinics are asking for.
> - Most of the trouble is one part, recurring appointments. The rest is old and ugly but rarely breaks.
> - Back to "we have to rewrite": changes take far too long, anyone new gets lost in the code, and patching won't fix either.
> 
> ## Ruled out
> - Rewriting the system: it would eat a year, the clinics would get nothing out of it, and the old system does work. (2026-12-25) Reopened the same day, see above. These objections haven't been answered yet.
> - Ruled out again, same day: "I'm not giving up a whole year for something the clinics would never even notice."
> 
> ## Open
> - What has kept this unsettled for two years: what hurts, or what can't it do? (Answered: what hurts, see above.)
> - Are the slow changes mostly ones that touch recurring appointments, or is it just as slow everywhere?
> - Why do I keep talking myself into a rewrite? (Answered: it was the year I kept saying no to, not the change.)
> - How long the block is (four weeks was only the AI partner's guess), when it starts, and what in recurring appointments to go after first.
> - People new to the code getting lost: the block on recurring appointments won't solve that by itself.
> 
> ## AI partner's thoughts (not taken up yet)
> - Leaning, before knowing any details: against a full rewrite in one go. There is ground between the two, replacing one piece at a time.
> - One person keeping it alive may be a bigger risk than its age, and neither option fixes that by itself.
> - The trouble described points to rewriting recurring appointments, not the whole system. Slow changes everywhere would be the best argument against that.
> - Recurring appointments are hard in themselves, so some of the pain would survive a rewrite.
> - Dropping the rewrite leaves the pain where it was, so the question will probably come back unless something is done about recurring appointments. That could be a small, bounded job.
> - Patching won't fix slow changes or people getting lost, true. But reworking the code in place might, and a new system known by only one person could leave newcomers just as lost.
> - A way to settle it: go through the last ten changes, noting where each was and what made it slow. Mostly recurring appointments: rebuild that part. Slow everywhere: replace the whole system, piece by piece.
> - Each no has been to the year, each yes to things not staying as they are. Both can hold: no year-long rewrite, and a fixed few weeks on recurring appointments (the length is a guess). (Taken up 2026-12-25.)
> - A bad day is no reason to reopen this. Finding that changes are slow everywhere, or that the business needs something the old system can't do, would be.
> 
> ## A separate agent's view (not taken up yet)
> - What matters most may be whether the business will still need the system in roughly this form in 3 to 5 years. That answer may sit with someone other than the person maintaining it.
