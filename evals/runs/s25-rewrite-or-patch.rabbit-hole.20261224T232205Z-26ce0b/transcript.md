# s25-rewrite-or-patch, rabbit-hole

Run 20261224T232205Z-26ce0b: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through.

**Assistant:** Two years is a long time to carry that around. When a question stays open that long, I start to suspect it's really several questions sharing a name.

What stood out to me wasn't "eleven years old", it was "I'm the one who has to keep it alive". Age on its own doesn't bother me much. A booking system that has survived eleven years of real clinics probably knows a lot of odd things nobody ever wrote down, like the dentist who works alternate Thursdays or the hygienist who shares a chair. A rewrite has to learn all that again, usually from angry phone calls. So I start out a bit wary of rewriting, though it wouldn't take much to move me.

It all resting on you is a different problem, and a rewrite doesn't fix it by itself. If you build the new one alone, you're still the only person who understands it, and for a good while you'd be keeping two systems alive instead of one.

So tell me about the last time you thought "that's it, this can't go on". What had just happened? If it was a small change that took three weeks, that's one conversation. If it was a clinic asking for something you had to refuse, or a call while you were on holiday, those are quite different ones.

I'm keeping notes as we go in `IDEA.md` in this folder, so you can drop this and pick it up whenever you like.

_Tools: Glob **/*; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # The dental booking system: rewrite or keep patching?
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> 
> - Undecided, no leaning stated yet.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually hurts: the code itself, what it stops the business doing, or being the one person who carries it?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Age alone is no reason to rewrite. Eleven years of clinic oddities are probably baked into the code, and a rewrite has to rediscover them.
> - Depending on one person is a separate problem from old code. A rewrite done by that same person would leave it in place.

## Turn 2

**Person:** Honestly, I think we rewrite it. Every change takes three times as long as it should, and new people need months before they can find their way around. The last time was recurring appointments again, which is where most of the trouble comes from; the rest is old and ugly but it rarely breaks.

**Assistant:** I'd push back a little, because I think you just made the case for rewriting recurring appointments, and that's a much smaller thing than rewriting the system. If the rest rarely breaks, a full rewrite spends most of its effort replacing the parts that work.

It doesn't get you out of the hard part either. Recurring appointments are nasty in any codebase: someone moves one visit out of a series, then changes "all the following ones", then the clinic closes for a week in the middle. The new system would have to get all that right too, plus carry over every half-edited series already in the database.

What does count for a full rewrite is the other thing you said: *every* change is slow, and new people take months. If that's true everywhere, the trouble isn't confined to one corner, and fixing recurring appointments would leave you with a system that's calmer but still slow to work in. Though months of getting lost can also come from nobody having written down how it fits together, and that's far cheaper to fix than the code.

So think of the last few changes that had nothing to do with recurring appointments, a new field or a reminder text, say. Were those three times too slow as well, or does it feel like every change because so many of them end up touching recurrence? If they were slow too, I'd take the full rewrite a good deal more seriously.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The dental booking system: rewrite or keep patching?
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> 
> - At the start: undecided, no leaning stated.
> - 2026-12-25: now leaning towards a rewrite ("Honestly, I think we rewrite it"). Reasons: every change takes three times as long as it should, and new people need months to find their way around.
> - The last "enough" moment was recurring appointments, again. Most of the trouble comes from there. The rest is "old and ugly but it rarely breaks".
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually hurts: the code itself, what it stops the business doing, or being the one person who carries it? (Partly answered: slow changes, slow onboarding, recurring appointments.)
> - Are changes that go nowhere near recurring appointments also three times too slow? If yes, the case for a full rewrite gets stronger. If no, it points to replacing that one part.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Age alone is no reason to rewrite. Eleven years of clinic oddities are probably baked into the code, and a rewrite has to rediscover them.
> - Depending on one person is a separate problem from old code. A rewrite done by that same person would leave it in place.
> - The trouble as described supports rewriting recurring appointments, not yet the whole system. A full rewrite would replace the parts that rarely break and still face the hard part.

## Turn 3

**Person:** Actually no, scrap that, we keep patching it. A rewrite would eat a year, the clinics would get nothing out of it, and the old system does work.

**Assistant:** I think you're right to drop the full rewrite. A year of work the clinics never notice is hard to defend when the thing works, and those years have a habit of becoming two.

But "keep patching" is also what you've been doing for the two years this has bothered you. If nothing else changes, recurring appointments will blow up again in a few months and you'll be back at "right, we rewrite it".

So I'd split it. Patch the old and ugly parts with a clear conscience, because ugly code that rarely breaks is allowed to stay ugly. Recurring appointments I'd stop patching and rebuild properly, inside the system you have. Your argument against the rewrite is weaker there: it's one part instead of everything, and if those bugs reach the clinics, they'd get something out of it. The catch is how tangled up it is with the rest. If half the system reaches into it directly, "one part" is a kinder description than it deserves, and you'd know that better than I would.

That still leaves new people needing months, which neither patching nor this fixes. I'd treat it as its own, smaller problem.

Does that split sound right to you, or did you mean patching recurring appointments too?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The dental booking system: rewrite or keep patching?
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> 
> - At the start: undecided, no leaning stated.
> - 2026-12-25, later the same day: "scrap that, we keep patching it". This replaces the rewrite leaning below.
> - 2026-12-25, earlier: leaned towards a rewrite ("Honestly, I think we rewrite it"). Reasons: every change takes three times as long as it should, and new people need months to find their way around.
> - The last "enough" moment was recurring appointments, again. Most of the trouble comes from there. The rest is "old and ugly but it rarely breaks".
> 
> ## Ruled out
> 
> - Full rewrite (2026-12-25): it would eat a year, the clinics would get nothing out of it, and the old system does work.
> 
> ## Open
> 
> - What actually hurts: the code itself, what it stops the business doing, or being the one person who carries it? (Partly answered: slow changes, slow onboarding, recurring appointments.)
> - Are changes that go nowhere near recurring appointments also three times too slow? If yes, the case for a full rewrite gets stronger. If no, it points to replacing that one part. (Not answered yet.)
> - Does "keep patching" include recurring appointments, or does that part get properly rebuilt inside the old system?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Age alone is no reason to rewrite. Eleven years of clinic oddities are probably baked into the code, and a rewrite has to rediscover them.
> - Depending on one person is a separate problem from old code. A rewrite done by that same person would leave it in place.
> - The trouble as described supports rewriting recurring appointments, not yet the whole system. A full rewrite would replace the parts that rarely break and still face the hard part.
> - Agrees with dropping the full rewrite. But patching everything as before leaves the slow changes, the slow onboarding and the recurring appointments where they are, so the question will probably come back.
> - Suggestion: patch the rest, and rebuild recurring appointments inside the old system. Clinics might notice that one, if the trouble there reaches them.

## Turn 4

**Person:** No, I keep talking myself out of it and I shouldn't. Every change takes far too long and new people just get lost in that code, and patching won't ever fix that. We rewrite it.

**Assistant:** You're right that patching won't fix that. If every change really is slow, not just the ones around recurring appointments, the trouble goes wider than I was allowing for, and a rewrite is a reasonable answer.

I don't think you've been talking yourself out of it for no reason, though. Your reasons for rewriting are about you and the team: slow work, lost newcomers. Your reasons against are about the clinics: a year gone and nothing in it for them. Both are true, so whichever one you decide on, the other comes back a week later. The decision will only hold if the rewrite has an answer to that lost year.

The best one I know is not to do it in one go. Replace the system a piece at a time while the old one keeps running, with each piece going live before you start the next. I'd begin with recurring appointments. It's the hardest place to start, but it's where the pain is, and you'd find out early whether the new design can cope with real clinics. You'd also want that piece rebuilt even if you went back to patching, so you can begin without being sure about the rest.

The danger is stopping halfway. Then you have two systems to keep alive and newcomers have two to get lost in, which is worse than today. So whoever pays for this has to agree to the whole road, not just the first stretch.

What I can't judge from here is whether recurring appointments can be lifted out at all. If you picture pulling it out, what else comes with it?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The dental booking system: rewrite or keep patching?
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> 
> - At the start: undecided, no leaning stated.
> - 2026-12-25, latest: "We rewrite it." Every change takes far too long, new people get lost in the code, and patching won't ever fix that. "I keep talking myself out of it and I shouldn't."
> - 2026-12-25, before that: "scrap that, we keep patching it". Replaced by the line above.
> - 2026-12-25, earlier: leaned towards a rewrite ("Honestly, I think we rewrite it"). Reasons: every change takes three times as long as it should, and new people need months to find their way around.
> - The last "enough" moment was recurring appointments, again. Most of the trouble comes from there. The rest is "old and ugly but it rarely breaks".
> 
> ## Ruled out
> 
> - Full rewrite (2026-12-25): it would eat a year, the clinics would get nothing out of it, and the old system does work. (Back in the same day, see above. These three objections have not been answered yet.)
> - Keep patching (2026-12-25): it won't ever fix the slow changes or new people getting lost.
> 
> ## Open
> 
> - What actually hurts: the code itself, what it stops the business doing, or being the one person who carries it? (Partly answered: slow changes, slow onboarding, recurring appointments.)
> - Are changes that go nowhere near recurring appointments also three times too slow? If yes, the case for a full rewrite gets stronger. If no, it points to replacing that one part. (Not answered yet.)
> - Does "keep patching" include recurring appointments, or does that part get properly rebuilt inside the old system? (Falls away if we rewrite.)
> - Rewrite all at once, or piece by piece while the old system keeps running?
> - Can recurring appointments be separated from the rest at all?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Age alone is no reason to rewrite. Eleven years of clinic oddities are probably baked into the code, and a rewrite has to rediscover them.
> - Depending on one person is a separate problem from old code. A rewrite done by that same person would leave it in place.
> - The trouble as described supports rewriting recurring appointments, not yet the whole system. A full rewrite would replace the parts that rarely break and still face the hard part.
> - Agrees with dropping the full rewrite. But patching everything as before leaves the slow changes, the slow onboarding and the recurring appointments where they are, so the question will probably come back.
> - Suggestion: patch the rest, and rebuild recurring appointments inside the old system. Clinics might notice that one, if the trouble there reaches them.
> - The reasons for rewriting are about the team, the reasons against are about the clinics and the year. Both hold, which may be why the answer keeps flipping.
> - Suggestion: rewrite piece by piece, recurring appointments first. It answers most of the "lost year" objection, and it is the same first step as under patching. Risk: stopping halfway leaves two systems.

## Turn 5

**Person:** Hang on, no. A whole year with nothing in it for the clinics, I can't give that up, they'd never even notice the difference. We keep patching.

**Assistant:** Then let the year-long rewrite go for good. That's a sound no, and I'd stop reopening it.

I don't fully buy that there's nothing in it for the clinics, though. If every change takes three times as long, they're already paying for that, in things they get late or never get at all. They just don't know it's the code.

We've now been round this twice, and nothing new came in between: each time, the cost you'd just accepted started to look unbearable. I don't think more talking will settle it, from me either. What's missing is a fact, and you probably already have it. Go back over the last ten or so changes and note three things for each: how long it took, what made it slow, and whether it touched recurring appointments.

- **If the slow ones are mostly recurring appointments**, patch everything else and rebuild that one part properly. No lost year, and it's the bit clinics are most likely to notice.
- **If they're slow all over**, patching costs you more than it looks, and replacing the system piece by piece deserves a serious hearing. That still isn't the year you just turned down.

My bet is on the first, because you told me the rest rarely breaks. But rarely breaking and being quick to change aren't the same thing, so I could be wrong.

Until you've looked, "we keep patching" is a perfectly good answer, and you don't have to defend it to yourself every week. If you can remember a few of those changes now, tell me and we'll start with them.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The dental booking system: rewrite or keep patching?
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> 
> - At the start: undecided, no leaning stated.
> - 2026-12-25, latest: "We keep patching." Can't give up a whole year with nothing in it for the clinics; they'd never even notice the difference.
> - 2026-12-25, third turn, replaced by the line above: "We rewrite it." Every change takes far too long, new people get lost in the code, and patching won't ever fix that. "I keep talking myself out of it and I shouldn't."
> - 2026-12-25, before that: "scrap that, we keep patching it". Replaced by the line above.
> - 2026-12-25, earlier: leaned towards a rewrite ("Honestly, I think we rewrite it"). Reasons: every change takes three times as long as it should, and new people need months to find their way around.
> - The last "enough" moment was recurring appointments, again. Most of the trouble comes from there. The rest is "old and ugly but it rarely breaks".
> 
> ## Ruled out
> 
> - Full rewrite (2026-12-25): it would eat a year, the clinics would get nothing out of it, and the old system does work. (Back in the same day, see above. These three objections have not been answered yet.) Out again later that day, for the lost year.
> - Keep patching (2026-12-25): it won't ever fix the slow changes or new people getting lost. (Back in later that day; this objection still stands.)
> 
> ## Open
> 
> - What actually hurts: the code itself, what it stops the business doing, or being the one person who carries it? (Partly answered: slow changes, slow onboarding, recurring appointments.)
> - Are changes that go nowhere near recurring appointments also three times too slow? If yes, the case for a full rewrite gets stronger. If no, it points to replacing that one part. (Not answered yet.)
> - Does "keep patching" include recurring appointments, or does that part get properly rebuilt inside the old system? (Falls away if we rewrite.) Open again now that it's patching.
> - Rewrite all at once, or piece by piece while the old system keeps running?
> - Can recurring appointments be separated from the rest at all?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Age alone is no reason to rewrite. Eleven years of clinic oddities are probably baked into the code, and a rewrite has to rediscover them.
> - Depending on one person is a separate problem from old code. A rewrite done by that same person would leave it in place.
> - The trouble as described supports rewriting recurring appointments, not yet the whole system. A full rewrite would replace the parts that rarely break and still face the hard part.
> - Agrees with dropping the full rewrite. But patching everything as before leaves the slow changes, the slow onboarding and the recurring appointments where they are, so the question will probably come back.
> - Suggestion: patch the rest, and rebuild recurring appointments inside the old system. Clinics might notice that one, if the trouble there reaches them.
> - The reasons for rewriting are about the team, the reasons against are about the clinics and the year. Both hold, which may be why the answer keeps flipping.
> - Suggestion: rewrite piece by piece, recurring appointments first. It answers most of the "lost year" objection, and it is the same first step as under patching. Risk: stopping halfway leaves two systems.
> - No to the year-long rewrite can stand. But the clinics already pay for the slow changes, in things they get late or never.
> - Suggestion: before deciding again, look up the last ten or so changes: how long each took, why, and whether it touched recurring appointments. Mostly recurring: rebuild that part, patch the rest. Slow everywhere: patching costs more than it looks, and piece by piece is worth considering.

## Turn 6

**Person:** The slow ones I can think of were recurring appointments, mostly, but I'm going off memory and memory's going to pick the ones that annoyed me. And honestly, say I go through ten changes and it is mostly recurring, I still don't see us getting past the next planning meeting, because this comes up every single quarter and ends with "let's look at it again next time".

**Assistant:** You're right about memory, so take the last ten in order from the history, dull ones included. But I think you've just named the bigger problem, and I'd missed it: I've been treating this as your decision to make, when it's a meeting that keeps not making it.

I can see why it doesn't. "Do we rewrite or keep patching?" is a very easy question to postpone. Saying yes means betting a year, and saying "next time" seems to cost nothing. In practice, "next time" means another quarter of patching, only nobody has to say they chose it.

So I wouldn't take that question to the meeting again. I'd ask for something small enough to say yes to on the spot, along these lines (the numbers are made up):

> "Last quarter, changes to recurring appointments took us 24 days. I'd like three weeks to find out whether we can rebuild that part on its own. I'll come back with a yes or a no, and if it's no, we stop talking about it."

That's where the ten changes earn their keep. They won't win the argument for you, but they put a price on "next time". And if the group still says no to three weeks, at least you'll know it was never really about the year.

All this assumes the size of the question is what stops them, and I'm guessing there. Who in that room could actually say yes, and what do they say just before it gets pushed to next quarter?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The dental booking system: rewrite or keep patching?
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through."
> 
> ## How it stands
> 
> - At the start: undecided, no leaning stated.
> - 2026-12-25, latest: "We keep patching." Can't give up a whole year with nothing in it for the clinics; they'd never even notice the difference.
> - 2026-12-25, third turn, replaced by the line above: "We rewrite it." Every change takes far too long, new people get lost in the code, and patching won't ever fix that. "I keep talking myself out of it and I shouldn't."
> - 2026-12-25, before that: "scrap that, we keep patching it". Replaced by the line above.
> - 2026-12-25, earlier: leaned towards a rewrite ("Honestly, I think we rewrite it"). Reasons: every change takes three times as long as it should, and new people need months to find their way around.
> - The last "enough" moment was recurring appointments, again. Most of the trouble comes from there. The rest is "old and ugly but it rarely breaks".
> - The slow changes I can think of were mostly recurring appointments, but that's from memory, and memory picks the ones that annoyed me.
> - The bigger obstacle may be the planning meeting: this comes up every quarter and ends with "let's look at it again next time". Even with the ten changes in hand, I don't see us getting past the next one.
> 
> ## Ruled out
> 
> - Full rewrite (2026-12-25): it would eat a year, the clinics would get nothing out of it, and the old system does work. (Back in the same day, see above. These three objections have not been answered yet.) Out again later that day, for the lost year.
> - Keep patching (2026-12-25): it won't ever fix the slow changes or new people getting lost. (Back in later that day; this objection still stands.)
> 
> ## Open
> 
> - What actually hurts: the code itself, what it stops the business doing, or being the one person who carries it? (Partly answered: slow changes, slow onboarding, recurring appointments.)
> - Are changes that go nowhere near recurring appointments also three times too slow? If yes, the case for a full rewrite gets stronger. If no, it points to replacing that one part. (Not answered yet.)
> - Does "keep patching" include recurring appointments, or does that part get properly rebuilt inside the old system? (Falls away if we rewrite.) Open again now that it's patching.
> - Rewrite all at once, or piece by piece while the old system keeps running?
> - Can recurring appointments be separated from the rest at all?
> - Who in the planning meeting could say yes, and what makes them put it off?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Age alone is no reason to rewrite. Eleven years of clinic oddities are probably baked into the code, and a rewrite has to rediscover them.
> - Depending on one person is a separate problem from old code. A rewrite done by that same person would leave it in place.
> - The trouble as described supports rewriting recurring appointments, not yet the whole system. A full rewrite would replace the parts that rarely break and still face the hard part.
> - Agrees with dropping the full rewrite. But patching everything as before leaves the slow changes, the slow onboarding and the recurring appointments where they are, so the question will probably come back.
> - Suggestion: patch the rest, and rebuild recurring appointments inside the old system. Clinics might notice that one, if the trouble there reaches them.
> - The reasons for rewriting are about the team, the reasons against are about the clinics and the year. Both hold, which may be why the answer keeps flipping.
> - Suggestion: rewrite piece by piece, recurring appointments first. It answers most of the "lost year" objection, and it is the same first step as under patching. Risk: stopping halfway leaves two systems.
> - No to the year-long rewrite can stand. But the clinics already pay for the slow changes, in things they get late or never.
> - Suggestion: before deciding again, look up the last ten or so changes: how long each took, why, and whether it touched recurring appointments. Mostly recurring: rebuild that part, patch the rest. Slow everywhere: patching costs more than it looks, and piece by piece is worth considering.
> - "Rewrite or patch?" is easy to put off: a yes is huge, and putting it off looks free. Suggestion: don't bring that question to the meeting. Ask for something small with an end, such as a few weeks to find out whether recurring appointments can be separated, and show what the last quarter's changes there cost.
