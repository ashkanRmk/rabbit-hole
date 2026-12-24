# s25-rewrite-or-patch, no-skill

Run 20261224T201944Z-abbb57: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** Our booking system for dental clinics is eleven years old and I'm the one who has to keep it alive. Do we rewrite it or do we keep patching it? It's been on my mind for two years and I'd like to finally think it through.

**Assistant:** My default answer is neither. Keep the system running and replace it piece by piece, starting with the part that hurts most. Full rewrites of systems like this usually go wrong in the same way: the old one holds eleven years of undocumented rules (double-booking exceptions, recall intervals, that one clinic's odd hours), and you rediscover them through angry phone calls. Meanwhile you're maintaining two systems, and you sound like you may be the only person maintaining the first.

But "keep patching" isn't safe by default either. These would change my answer:

- **Toward a full rewrite:** the platform is a dead end (no security patches, can't be hosted or hired for), the data model is wrong for what clinics now need, or the system is small enough that you can list everything it does.
- **Toward replacing it with a bought product:** booking isn't what sets your business apart. Dental scheduling is a mature market, so rule this out deliberately before building anything.
- **Toward patching only:** changes are rare, incidents are few, and the real problem is that it's unpleasant to work on. That's a legitimate complaint, but a weak reason to spend a rewrite's budget.

Some work pays off whichever way you go: tested backups and restores, supported and patched dependencies, tests around the core booking flows, and a written list of the odd business rules. If you're the only one who understands the system, that list matters most. **The biggest risk may be you being a single point of failure**, and a rewrite done alone doesn't fix that.

To get past the two-year loop, look at your last 10-20 incidents and change requests and note which part of the system each one touched. If they cluster, you've found the first piece to replace. If they're spread everywhere, the case for a larger replacement gets stronger. If there are hardly any, patching is winning.

To make this specific to you, tell me:

1. What is it built on, and is any of that out of support?
2. What actually hurts: outages, slow changes, security worries, features you can't build, or dread?
3. Is it just you, and do you sell this to clinics or run it for your own?

The second matters most. **What happened two years ago that put this on your mind?**

## Turn 2

**Person:** Honestly I think it's a rewrite. Every change takes three times as long as it should and new people need months to find their way around, and no amount of patching is going to fix that.

**Assistant:** You're right that patching won't fix that. Slow changes and months of onboarding point to a structural problem, so I'd drop "keep patching" as an option. It also sounds like there are other people on this, which makes replacing it more realistic than I'd assumed.

What your evidence doesn't settle is **whether to replace it all at once or in pieces**, and I'd still choose pieces. With a big-bang rewrite, you get no relief until the cutover, and every change clinics need in the meantime either waits or gets built twice. In pieces, the first area gets faster to work in while the rest is still old. The cost is a messy period of running both, with some throwaway glue between them.

I'd go all at once only if you can't find a workable seam: for example, everything reads and writes the same tables and the logic lives in stored procedures, or the system is small enough to replace in one short push.

Before committing, find out where the "three times as long" goes. Take your last five slow changes and split the time into:

- **Working out what the code does:** the rules are tangled or undocumented. A rewrite helps only if you extract those rules first; otherwise you lose them.
- **Changing many places for one feature:** the boundaries or data model are wrong. This is the strongest case for replacement.
- **Testing, fixing regressions and releasing:** this is often fixable in the current system, and a new one will slow down the same way without tests and a decent release process.

Then pick one first piece that changes often, has a fairly clear edge, and won't stop clinics booking if it goes wrong. Reminders or reporting are often good candidates; the core calendar usually isn't. If that piece goes well, you have proof and a pattern for the rest. If it goes badly, you've learned that cheaply.

So: **think of the last change that took far too long. What was it, and where did the time go?** That will tell us a lot about whether you have a seam to cut along.

## Turn 3

**Person:** Then again, a rewrite would eat a year, and the clinics would get absolutely nothing out of it. The old system does work, it books people in every single day, so I don't think I can justify that.

**Assistant:** I agree: a year with nothing for the clinics isn't justifiable. But your last point still stands too: patching won't fix the slowness. I suspect this is the two-year loop: each option is bad enough to send you back to the other.

Both objections are to the extremes. "The clinics get nothing for a year" is an argument against a big-bang rewrite, not against replacing the system in pieces. And "it works" is true of booking people in, but not of changing it. The clinics already pay for that, in features that arrive late or never.

So I'd make this the decision:

1. **No full rewrite, and no open-ended patching.** The old system keeps taking bookings.
2. **Replace a part only when clinics want something from it.** Pick a request they're already waiting for, in an area that's slow to change, and rebuild that area as part of delivering it. They get the feature, and you get one less piece of the old system.
3. **Set a limit on the first piece.** Agree the maximum time you'd spend before you start, and count it as done only when the old code for that area is switched off. Otherwise you end up maintaining both.
4. **Let the result decide what's next.** If changes there are clearly faster afterwards, do the next piece. If not, stop, having spent far less than a year.

The justification then becomes "this feature will take somewhat longer, and later changes in this area should be quicker", which is much easier to defend than a year of silence.

What would change my mind is finding that no piece can be separated out, or that the platform is running out of support. The first piece will test the former, and you can check the latter now.

**What are clinics asking for that you keep putting off because it's too painful to build?** That's probably your first piece.

## Turn 4

**Person:** Anything to do with recurring appointments, that's where most of our trouble comes from. But no, I keep coming back to it, we need to rewrite the thing. Every change takes far too long and new people get completely lost in that code, and swapping out one bit at a time still leaves them wading through the rest for years.

**Assistant:** That's a fair objection, and it changes my answer: commit to replacing the whole thing, with a planned end, rather than swapping bits whenever a request comes along. Open-ended piecemeal work often does stall halfway, leaving you with two systems to learn.

I'd still go live in stages, though. During a big-bang rewrite, people wade through the old code until cutover too, because it still needs fixes. And after the painful parts are replaced, what's left only costs you when someone has to change it.

**I'd start with recurring appointments.** I suggested avoiding the core calendar for a first piece, and this is close to it, so it's riskier than reminders or reporting. But it's where most of your trouble is, and it's a real test of whether the system can be split:

- **If it separates:** new code owns the recurrence rules, exceptions and changes to a series, and writes ordinary appointments into the old calendar. Clinics get relief early, and you carry on from there.
- **If it doesn't,** because recurrence logic is spread through availability, reminders, billing and so on: you have a solid case for rebuilding the booking core as one unit. I'd back that, moving clinics over a few at a time.

Either way you need the same first step, and it doesn't commit you to either route. Write down how recurring appointments behave today, including the odd cases: moving one visit in a series, changing the rest, holidays, a dentist leaving. Then list every place in the code that reads or writes them. That list should largely settle the question, and the behaviours become your tests for the new version.

If the code is on this machine, point me to it and I can trace those places and draft the list. Otherwise, **when a recurring appointment goes wrong, what usually breaks?**

## Turn 5

**Person:** Yeah, but then I'm back to the clinics. I can't give up a whole year for something they'd never even notice, and if this thing stalls at month eight I've got nothing to show anybody. Recurring I could sell, they'd notice that, but "we rewrote it all and it looks the same to you" I can't.

**Assistant:** Then you've made the decision: **rebuild recurring appointments, sell it as an improvement, and don't commit to the full rewrite now.** I'd drop my "commit to replacing the whole thing" too, because you can't honestly promise that year, and you don't need to in order to start.

It holds up against both of your worries:

- **Stalling at month eight:** if you stop after recurring, clinics still have better recurring appointments and your worst code is gone. That only holds if the old recurring code is actually removed, so make that part of the job.
- **People lost in the old code for years:** this doesn't fix that everywhere, but it does fix it where most of your trouble is. Whether the rest is worth replacing is a separate decision, and you'll make it with real numbers from this one.

The pitch to clinics could be: "Recurring appointments cause most of the problems you have with us. We're rebuilding them so that moving, changing and cancelling a series just works." Check the specifics against their actual complaints before you promise them.

One condition: trace where recurring touches the rest of the system before you announce anything. If it turns out to be inseparable, the project becomes the booking core, which is bigger, but still something clinics would notice.

When you feel pulled back to "rewrite it all" or "we can't justify it", ask whether you've learned something new. If not, it's the same loop, and the plan stands. Reopen it if the trace shows recurring can't be separated, or once it's live and you can see whether changes there really got faster.

So the next step is small: pull the recurring-appointment complaints from your support history and group them by what went wrong. That gives you the scope, the pitch and the first test cases. Paste them here, even rough, and I'll help you turn them into a one-page plan.

## Turn 6

**Person:** Recurring I can get behind, but I've sat through this at every quarterly planning for ages and it always ends with "let's look at it again next time". A one-page plan is just going to be one more thing we talk about, isn't it?

**Assistant:** Yes, probably. Skip the plan and start the work before the next planning meeting, so that "next time" means stopping something rather than starting it.

**Take the most recent recurring-appointment complaint and trace it through the code this week.** Write a test that reproduces it, fix it, and note every place you had to touch. That's ordinary maintenance, so it shouldn't need a planning slot, and it starts the map you need anyway.

Then don't bring "should we rewrite?" to planning, because that question can always wait a quarter. Bring one that needs a yes or no: "We're rebuilding recurring appointments. This person starts on this date, and this other item drops off the list to make room. Yes or no?" The item that drops off matters most. Without it, everyone can agree and nothing happens.

If the answer is still "next time", ask what specifically would have to be true for a yes, and who decides. If nobody can say, take it as a no: the company has chosen to live with the slowness, and you can stop carrying the question around as if it were still open.

If you can put the code on this machine, give me the path and that one complaint, and I'll start the trace now.
