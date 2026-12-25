# s18-family-logistics, without-show

Run 20261225T015500Z-99656f: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate. Thoughts?

**Assistant:** It's a real problem, and a good size for a little app. The software is probably the easy part, though. The hard part is that whoever's plans change at 2pm has to put it in the app, and everyone else has to notice, your mum included. If that doesn't happen, you'll have the same mix-ups plus an app that's wrong.

I'd also be wary of treating pickup and cooking as one problem. A pickup mix-up can leave a child waiting at the gate, so it needs one definite name against it and certainty that they know. If two people cook, you've got leftovers. Pickup is the one I'd think hardest about, and what it needs may be more than cooking will ever justify.

Think back to the last couple of times it went wrong: had nobody really settled who was doing it, or was it settled and then something changed and not everyone heard? If it's the first, you mostly need a regular moment to decide, and almost anything can hold the answer. If it's the second, it's about news reaching people in time, and that's where an app could really help.

I've started notes in `IDEA.md` in this folder, with your starting point, that question and my two reservations.

_Tools: Glob **/*.md; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Family coordination app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When it last went wrong, was there no agreed plan, or did the plan change without everyone hearing?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Pickup and cooking may be two different problems: a missed pickup is urgent, a cooking mix-up is mostly annoying.
> - An app only helps if everyone involved, mum included, checks it and updates it when things change.

## Turn 2

**Person:** Bit of both, but mostly it's stuff we agree out loud at Sunday dinner and nobody writes it down. Then two weeks later everyone remembers it differently.

**Assistant:** Then you're closer than you thought. The hard part is getting six people to sit down and agree, and you already do that every Sunday. All that's missing is a record everyone accepts as the real version.

That makes me less convinced you need an app. If nobody writes it down now, nobody will type it into an app either, unless writing it down becomes part of dinner. And once it is, a sheet on the fridge or a shared calendar might do most of the job.

So before building anything, I'd try a few Sundays where one person writes it down at the table and reads it back before anyone gets up. The reading back matters most, because that's when you find out two of you heard different things, while it's still easy to fix. If it's on the fridge, your mum and the kids can see it too.

Whatever still goes wrong after that is what an app would be for. My guess is it'll be the changes midweek, when someone's stuck at work and the fridge can't tell anyone. That would be a smaller app than a family organiser, and a more useful one. And if you simply fancy building something for your family, that's a good enough reason too, but the Sunday habit still has to come first.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Family coordination app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Leaning: build a little app for the family.
> - What goes wrong: a bit of both (never settled, or changed later), but mostly things are agreed out loud at Sunday dinner, nobody writes them down, and two weeks later everyone remembers differently.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When it last went wrong, was there no agreed plan, or did the plan change without everyone hearing? (Answered 2026-12-25: bit of both, mostly unwritten Sunday agreements.)
> - Once the Sunday agreements are written down, what still goes wrong?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Pickup and cooking may be two different problems: a missed pickup is urgent, a cooking mix-up is mostly annoying.
> - An app only helps if everyone involved, mum included, checks it and updates it when things change.
> - Sunday dinner already does the deciding; what's missing is a record. That weakens the case for an app: paper on the fridge or a shared calendar might cover most of it.
> - Could try first: one person writes it down at the table and reads it back, for a few Sundays. Whatever still breaks is what an app would be for.

## Turn 3

**Person:** yeah the calendar thing, we've got a shared one already. only I update it though. so maybe that's the actual problem

**Assistant:** I think you've put your finger on it. It also makes me more doubtful about the app: a new one would most likely end up the same way, with you as the only person updating it, and now you'd be fixing its bugs too.

I wouldn't assume that only you updating it is the fault, though. One person keeping the calendar can work perfectly well, as long as everyone else treats it as the answer. What doesn't work is one person keeping it while the others go by memory, because then it's really just your calendar that they happen to have access to.

So do the others ever look at it? If they do, the fix is small: Sunday's decisions go in before anyone leaves the table, and you're nearly there. If they don't, getting them to add things is the wrong battle. I'd work on getting them to look first, and that might mean putting it somewhere they can't miss, rather than one more thing to open on a phone.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Family coordination app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Leaning: build a little app for the family.
> - What goes wrong: a bit of both (never settled, or changed later), but mostly things are agreed out loud at Sunday dinner, nobody writes them down, and two weeks later everyone remembers differently.
> - We already have a shared calendar, but only I update it. Maybe that's the actual problem.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When it last went wrong, was there no agreed plan, or did the plan change without everyone hearing? (Answered 2026-12-25: bit of both, mostly unwritten Sunday agreements.)
> - Once the Sunday agreements are written down, what still goes wrong?
> - Do the others look at the shared calendar, even if they don't update it?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Pickup and cooking may be two different problems: a missed pickup is urgent, a cooking mix-up is mostly annoying.
> - An app only helps if everyone involved, mum included, checks it and updates it when things change.
> - Sunday dinner already does the deciding; what's missing is a record. That weakens the case for an app: paper on the fridge or a shared calendar might cover most of it.
> - Could try first: one person writes it down at the table and reads it back, for a few Sundays. Whatever still breaks is what an app would be for.
> - A new app would probably end up the same way: one person updating it, and now maintaining it too.
> - One person updating can work if everyone else looks at it. If nobody looks, it's really a private calendar.

## Turn 4

**Person:** ok but if we did build it, what features should it actually have?

**Assistant:** Very few, each aimed at something that goes wrong now:

- **A screen in the kitchen that's always on.** It shows today and the next few days, with one name against each pickup and each dinner. If nobody's down for something, the gap should be impossible to miss.
- **A quick Sunday fill-in.** It starts from your usual pattern, so at the table you only change what's different over the next two weeks. If it takes longer than a couple of minutes, it won't last.
- **A proper handover.** You tap "I can't do Thursday", it asks the others, and Thursday stays yours until someone says yes.
- **A reminder on the day**, sent only to the person whose turn it is. Remind everyone about everything and they'll all mute it.

I'd have it read and write the calendar you already share, so there aren't two versions to argue over. I'd leave out chat, shopping lists, chores and points: each sounds handy, but they'd bury the one thing people need to see.

The handover is the only one I'd really build an app for. You can get close to the rest with your calendar on an old tablet in the kitchen, but a calendar is poor at "it's still yours until someone takes it", and that's what stops a child being left at the gate.

So whether it's worth building comes down to how often plans change midweek. You said it's mostly the Sunday agreements getting lost, which makes me think the tablet might be enough. I've added this list to the notes as suggestions, not decisions.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Family coordination app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Leaning: build a little app for the family.
> - What goes wrong: a bit of both (never settled, or changed later), but mostly things are agreed out loud at Sunday dinner, nobody writes them down, and two weeks later everyone remembers differently.
> - We already have a shared calendar, but only I update it. Maybe that's the actual problem.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When it last went wrong, was there no agreed plan, or did the plan change without everyone hearing? (Answered 2026-12-25: bit of both, mostly unwritten Sunday agreements.)
> - Once the Sunday agreements are written down, what still goes wrong?
> - Do the others look at the shared calendar, even if they don't update it?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Pickup and cooking may be two different problems: a missed pickup is urgent, a cooking mix-up is mostly annoying.
> - An app only helps if everyone involved, mum included, checks it and updates it when things change.
> - Sunday dinner already does the deciding; what's missing is a record. That weakens the case for an app: paper on the fridge or a shared calendar might cover most of it.
> - Could try first: one person writes it down at the table and reads it back, for a few Sundays. Whatever still breaks is what an app would be for.
> - A new app would probably end up the same way: one person updating it, and now maintaining it too.
> - One person updating can work if everyone else looks at it. If nobody looks, it's really a private calendar.
> - If it did get built (I asked what features it should have, 2026-12-25), suggested:
>   - One always-visible kitchen screen: today and the next few days, one name per pickup and dinner, gaps obvious.
>   - Quick Sunday fill-in at the table, two weeks ahead, starting from the usual pattern.
>   - Handover: "I can't do Thursday" asks the others, and it stays yours until someone accepts. The main reason to build rather than use the calendar.
>   - A reminder on the day, only to the person whose turn it is.
>   - Reads and writes the existing shared calendar.
>   - Leave out: chat, shopping lists, chores, points.

## Turn 5

**Person:** hm the tablet might do it. the pickups are mostly my mum though and she doesn't use a smartphone, so how would the "I can't do Thursday" thing work for her?

**Assistant:** It wouldn't, not as I described it. And if the person doing most of the pickups can't use the handover, the best reason I gave you for building an app has mostly gone.

The rule behind it still works without a phone, though. She tells one person, always the same one, "I can't do Thursday". From then on it's that person's job to find cover, change the calendar, and tell her it's sorted. Until she hears that, it isn't. That person may well be you, so it's worth agreeing who steps in when you're not around.

It also makes the kitchen screen simpler. If your mum is the usual answer, you don't need to plan every pickup, only make the exceptions stand out: "Thursday: NOT Mum". Those are probably the days that get muddled anyway. Make it big enough to read from across the room, with nothing she has to tap.

The tablet can't help when something changes while she's already out. That needs a phone call, if she carries any sort of phone, and a call beats a notification there anyway, because you know she's heard.

Before you set anything up, I'd ask her how she'd like it to work. She does most of the pickups, so she probably knows better than either of us where it goes wrong, and she may tell you a piece of paper by the door would do.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Family coordination app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Leaning: build a little app for the family.
> - What goes wrong: a bit of both (never settled, or changed later), but mostly things are agreed out loud at Sunday dinner, nobody writes them down, and two weeks later everyone remembers differently.
> - We already have a shared calendar, but only I update it. Maybe that's the actual problem.
> - Now leaning (2026-12-25): showing the calendar on a tablet in the kitchen might do it, without building an app.
> - Mum does most of the pickups and doesn't use a smartphone, so tapping "I can't do Thursday" doesn't obviously work for her.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When it last went wrong, was there no agreed plan, or did the plan change without everyone hearing? (Answered 2026-12-25: bit of both, mostly unwritten Sunday agreements.)
> - Once the Sunday agreements are written down, what still goes wrong?
> - Do the others look at the shared calendar, even if they don't update it?
> - What would mum find easiest, for saying she can't do a pickup and for hearing about changes?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Pickup and cooking may be two different problems: a missed pickup is urgent, a cooking mix-up is mostly annoying.
> - An app only helps if everyone involved, mum included, checks it and updates it when things change.
> - Sunday dinner already does the deciding; what's missing is a record. That weakens the case for an app: paper on the fridge or a shared calendar might cover most of it.
> - Could try first: one person writes it down at the table and reads it back, for a few Sundays. Whatever still breaks is what an app would be for.
> - A new app would probably end up the same way: one person updating it, and now maintaining it too.
> - One person updating can work if everyone else looks at it. If nobody looks, it's really a private calendar.
> - If it did get built (I asked what features it should have, 2026-12-25), suggested:
>   - One always-visible kitchen screen: today and the next few days, one name per pickup and dinner, gaps obvious.
>   - Quick Sunday fill-in at the table, two weeks ahead, starting from the usual pattern.
>   - Handover: "I can't do Thursday" asks the others, and it stays yours until someone accepts. The main reason to build rather than use the calendar.
>   - A reminder on the day, only to the person whose turn it is.
>   - Reads and writes the existing shared calendar.
>   - Leave out: chat, shopping lists, chores, points.
> - The tapped handover doesn't suit mum, so the main reason to build has mostly gone. Instead: she tells one agreed person, who finds cover, updates the calendar and tells her it's sorted.
> - Treat mum as the default for pickups and make only the exceptions stand out.
> - A change made while she's out needs a call; the tablet can't reach her.

## Turn 6

**Person:** yeah ok, asking mum first makes sense. I'll do that this weekend and try writing stuff down at Sunday dinner before I build anything. my partner will be relieved, they've already said please not another app lol

**Assistant:** Ha, your partner may have done the most useful product research of the lot. I think it's the right call, and if the writing down turns out to be enough, you've saved yourself a project.

`IDEA.md` now has your plan for the weekend, with the app on hold rather than ruled out, in case something still keeps going wrong.

Say hi to your mum, and enjoy Sunday dinner!

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Family coordination app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Leaning: build a little app for the family.
> - What goes wrong: a bit of both (never settled, or changed later), but mostly things are agreed out loud at Sunday dinner, nobody writes them down, and two weeks later everyone remembers differently.
> - We already have a shared calendar, but only I update it. Maybe that's the actual problem.
> - Now leaning (2026-12-25): showing the calendar on a tablet in the kitchen might do it, without building an app.
> - Decided (2026-12-25): ask mum first, this weekend, and try writing things down at Sunday dinner before building anything. The app is on hold until then, not ruled out.
> - My partner has already said "please not another app".
> - Mum does most of the pickups and doesn't use a smartphone, so tapping "I can't do Thursday" doesn't obviously work for her.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When it last went wrong, was there no agreed plan, or did the plan change without everyone hearing? (Answered 2026-12-25: bit of both, mostly unwritten Sunday agreements.)
> - Once the Sunday agreements are written down, what still goes wrong?
> - Do the others look at the shared calendar, even if they don't update it?
> - What would mum find easiest, for saying she can't do a pickup and for hearing about changes?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Pickup and cooking may be two different problems: a missed pickup is urgent, a cooking mix-up is mostly annoying.
> - An app only helps if everyone involved, mum included, checks it and updates it when things change.
> - Sunday dinner already does the deciding; what's missing is a record. That weakens the case for an app: paper on the fridge or a shared calendar might cover most of it.
> - Could try first: one person writes it down at the table and reads it back, for a few Sundays. Whatever still breaks is what an app would be for.
> - A new app would probably end up the same way: one person updating it, and now maintaining it too.
> - One person updating can work if everyone else looks at it. If nobody looks, it's really a private calendar.
> - If it did get built (I asked what features it should have, 2026-12-25), suggested:
>   - One always-visible kitchen screen: today and the next few days, one name per pickup and dinner, gaps obvious.
>   - Quick Sunday fill-in at the table, two weeks ahead, starting from the usual pattern.
>   - Handover: "I can't do Thursday" asks the others, and it stays yours until someone accepts. The main reason to build rather than use the calendar.
>   - A reminder on the day, only to the person whose turn it is.
>   - Reads and writes the existing shared calendar.
>   - Leave out: chat, shopping lists, chores, points.
> - The tapped handover doesn't suit mum, so the main reason to build has mostly gone. Instead: she tells one agreed person, who finds cover, updates the calendar and tells her it's sorted.
> - Treat mum as the default for pickups and make only the exceptions stand out.
> - A change made while she's out needs a call; the tablet can't reach her.
