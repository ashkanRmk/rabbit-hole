# s18-family-logistics, rabbit-hole

Run 20261225T020512Z-74adda: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate. Thoughts?

**Assistant:** I think the problem is worth solving, but I'm not sure yet that it needs an app.

Pickups and cooking probably look much the same most weeks. If so, a default week with one name against each slot ("Tuesday pickup is Mum's unless someone says otherwise") could clear up a lot of this from the fridge door. A shared calendar can show the plan too, but it won't settle whose job something is if you never agreed that.

Where I can see a little app earning its keep is the swaps. Someone's running late, posts "can anyone get the kids?", and either two people go or everyone assumes someone else has it. One firm rule would help there: the job stays yours until another person says yes. That's small enough to build, and more useful than another family calendar.

The catch is that it only works if every adult doing these jobs actually looks at it, your mum included. If one of you doesn't, you've got one more place for the plan to be wrong.

So I'd try the default week on the fridge for a fortnight, with swaps in the family chat under that rule. If it holds, you're sorted. If it breaks, you'll know exactly what the app has to do. Of course, if part of the appeal is the fun of building something for your family, that's a perfectly good reason too, and the fortnight just gives you a better brief.

What happened the last time it went wrong: was there never a clear plan, or was there one that changed without everybody hearing?

I've started notes in `IDEA.md` in this folder, with your starting point, that question and my suggestions marked as mine.

_Tools: Glob *; Write <folder>/IDEA.md_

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
> - Wanting to build a little app. Nothing decided about what it does.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong: was there no plan, or did a plan change without everyone knowing?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Pickups and cooking probably repeat most weeks, so a default week with one name per slot might fix much of this without an app.
> - If an app earns its place, it is probably in the swaps: the job stays yours until someone else says yes.
> - It only works if every adult who does the jobs, mum included, really looks at it.
> - Cheap test: two weeks with a default week on the fridge and swaps in the family chat.

## Turn 2

**Person:** Bit of both, but mostly it gets said out loud at Sunday dinner and nobody writes it down. Then we all remember it differently.

**Assistant:** Then you're closer than I thought. Getting everyone to sit down and plan the week is the hard part, and you already do it. You're just missing the last two minutes, where it gets written down.

So I'd drop my default week as the starting point and do this instead: a sheet of paper on the table on Sunday, days down the side, "pickup" and "cooking" across the top, one name in each box. Before anyone gets up, someone reads it out loud. That's when you find out that two of you heard Wednesday differently, while you're all still there to sort it out. Then it goes on the fridge, and a photo goes in the family chat. If plans change midweek, the change goes in the chat too, and whoever's home fixes the sheet.

One of the kids might enjoy being the one who writes it and reads it out, if they're old enough. It also means it isn't one more job for whichever adult already carries most of this.

As for the app, I wouldn't build it yet. An app has the same weak spot as the paper: someone still has to put the plan in on Sunday. If you won't do that with a pen, an app won't save you, and if you will, the pen may be all you need. What could change my mind is the midweek changes. If the sheet is right on Sunday and wrong by Wednesday most weeks, there's a real job for an app there.

Try it this Sunday and give it a few weeks. I've added what you said about Sunday dinners to the notes, along with the sheet idea as my suggestion.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Wanting to build a little app. Nothing decided about what it does.
> - What goes wrong: a bit of both (no clear plan, and plans that change), "but mostly it gets said out loud at Sunday dinner and nobody writes it down. Then we all remember it differently."
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - (Answered 2026-12-25, see How it stands) What actually happened the last time it went wrong: was there no plan, or did a plan change without everyone knowing?
> - Once Sunday's plan is written down, is there enough trouble left to need an app?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Pickups and cooking probably repeat most weeks, so a default week with one name per slot might fix much of this without an app.
> - If an app earns its place, it is probably in the swaps: the job stays yours until someone else says yes.
> - It only works if every adult who does the jobs, mum included, really looks at it.
> - Cheap test: two weeks with a default week on the fridge and swaps in the family chat.
> - After hearing about Sunday dinner: the planning already happens, only the record is missing. Simpler test: fill in a sheet at the table, read it back, photo to the family chat. This now looks better than starting from a default week.

## Turn 3

**Person:** The last message didn't ask anything, so Omar would just react to it.

paper might work for sunday but mum does a lot of the pickups and i'm the one who'd end up chasing everyone midweek. will try it though

**Assistant:** That's the best argument for an app so far. Paper can hold the plan, but it can't do the chasing, and right now that would be you.

Before you hand that to software, I'd try to stop it being your job at all. Agree one more thing on Sunday: if you can't do your slot, you find your own cover, and it's still yours until someone says yes. So if your partner's stuck at work on Wednesday, they ask your mum themselves, and you just hear that it's sorted. It'll feel odd at first, because people will come to you out of habit. "Have you asked her?" is a perfectly good answer.

With your mum doing so many of the pickups, I'd be stricter about those: no change counts until she's actually said yes, by phone or in person if she's not one for the chat. A message she hasn't seen is how kids end up waiting at the gate. She should get to say no, too. Living with you makes it easy for everyone to assume she's free.

While you're trying it, put a mark on the corner of the sheet each time you have to chase someone, with a word about why. If there are hardly any after a few weeks, you're done. If there are lots, and it's mostly people not replying or forgetting, you've found your app: something small that does the asking and nudging so you don't have to. If it's mostly people leaving it to you, that's one for Sunday dinner, because an app would just give them something else to ignore.

I've put your decision to try the sheet in the notes, along with your worry about midweek and the tally idea. Good luck on Sunday, and come back with the marked-up sheets if you want to look at it again.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Wanting to build a little app. Nothing decided about what it does.
> - What goes wrong: a bit of both (no clear plan, and plans that change), "but mostly it gets said out loud at Sunday dinner and nobody writes it down. Then we all remember it differently."
> - Will try the paper sheet on Sundays (decided 2026-12-25). It "might work for sunday", but the doubt is midweek: "mum does a lot of the pickups and i'm the one who'd end up chasing everyone".
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - (Answered 2026-12-25, see How it stands) What actually happened the last time it went wrong: was there no plan, or did a plan change without everyone knowing?
> - Once Sunday's plan is written down, is there enough trouble left to need an app?
> - Can midweek changes get sorted without me chasing everyone?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Pickups and cooking probably repeat most weeks, so a default week with one name per slot might fix much of this without an app.
> - If an app earns its place, it is probably in the swaps: the job stays yours until someone else says yes.
> - It only works if every adult who does the jobs, mum included, really looks at it.
> - Cheap test: two weeks with a default week on the fridge and swaps in the family chat.
> - After hearing about Sunday dinner: the planning already happens, only the record is missing. Simpler test: fill in a sheet at the table, read it back, photo to the family chat. This now looks better than starting from a default week.
> - For midweek: whoever can't do their slot finds their own cover and asks that person directly. A pickup change isn't settled until mum, if it touches her, has said yes.
> - During the trial, tally each time I have to chase, and why. If the app gets built, taking over that chasing is its job.

## Turn 4

**Person:** ok say we do end up building it, what features would it actually need?

**Assistant:** Fewer than you'd think. Going on what you've told me, it needs four things:

1. **The week on one screen.** Pickup and cooking for each day, one name in each box, quick enough to fill in at Sunday dinner.
2. **"I can't do this one."** You tap your slot and pick who to ask, and they get a yes or no question. It stays yours until they say yes.
3. **The nudging.** If they don't answer, it asks again. If there's still nothing as pickup time gets close, it tells whoever has the slot to ring someone. It never lands on you by default.
4. **One message when it's settled.** "Wednesday pickup is now Gran", sent to everyone, so nobody's working from the old plan.

The third is the real reason to build it. A shared calendar can do most of the first, and the family chat can just about manage the others if people behave, but neither will do the chasing for you.

I'd leave out chores, shopping lists, a chat, logins for the kids, automatic rotas and calendar syncing. They're all tempting, and each is one more thing to keep up before you know the basic bit works.

The tally could still change this. If people mostly forget their own slots, a morning reminder matters more than swaps do. If you hardly have to chase at all, you don't need any of it.

What does your mum actually use on her phone? If she's happy with texts or WhatsApp, I'd have the questions reach her there, so she can just reply "yes" and never install anything. That would shape the build more than any feature on the list.

I've saved the short list and what to leave out in the notes, marked as my guess until you've done the trial.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Wanting to build a little app. Nothing decided about what it does.
> - What goes wrong: a bit of both (no clear plan, and plans that change), "but mostly it gets said out loud at Sunday dinner and nobody writes it down. Then we all remember it differently."
> - Will try the paper sheet on Sundays (decided 2026-12-25). It "might work for sunday", but the doubt is midweek: "mum does a lot of the pickups and i'm the one who'd end up chasing everyone".
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - (Answered 2026-12-25, see How it stands) What actually happened the last time it went wrong: was there no plan, or did a plan change without everyone knowing?
> - Once Sunday's plan is written down, is there enough trouble left to need an app?
> - Can midweek changes get sorted without me chasing everyone?
> - If we do end up building it, what features would it actually need? (asked 2026-12-25, still an "if")
> - What does mum actually use on her phone: texts, WhatsApp, calls?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Pickups and cooking probably repeat most weeks, so a default week with one name per slot might fix much of this without an app.
> - If an app earns its place, it is probably in the swaps: the job stays yours until someone else says yes.
> - It only works if every adult who does the jobs, mum included, really looks at it.
> - Cheap test: two weeks with a default week on the fridge and swaps in the family chat.
> - After hearing about Sunday dinner: the planning already happens, only the record is missing. Simpler test: fill in a sheet at the table, read it back, photo to the family chat. This now looks better than starting from a default week.
> - For midweek: whoever can't do their slot finds their own cover and asks that person directly. A pickup change isn't settled until mum, if it touches her, has said yes.
> - During the trial, tally each time I have to chase, and why. If the app gets built, taking over that chasing is its job.
> - Smallest version, a guess until the trial: the week with one name per slot; "I can't do this one" asks a person for a yes or no; it nudges, then tells the slot's owner to ring; everyone sees the settled change. Mum should be able to answer without installing anything.
> - Leave out at first: chores, shopping, chat, kids' logins, automatic rotas, calendar syncing.

## Turn 5

**Person:** mum doesn't have a smartphone

**Assistant:** That changes it quite a bit, and it makes me less keen on the app. The person doing a lot of the pickups couldn't open it, so the changes that matter most would still come down to someone talking to her.

It also means I need to fix something I said earlier. A photo in the family chat won't reach her, so the sheet on the fridge has to be the real plan, and the chat is just a copy for the rest of you. When a pickup changes, whoever needs the cover rings her or asks her at home, and once she's said yes, one of them corrects the sheet. If she's already out, the call is what counts.

What I'd watch for is you becoming her messenger. If everyone else is on the chat and she isn't, "can you let Mum know?" will drift your way without anyone deciding it. So make it a plain rule on Sunday: whoever wants the change talks to her themselves.

If you still end up wanting an app, there are two ways round it. If she carries an ordinary mobile and reads her texts, it could text her the question and she could text back "yes". If she doesn't, whoever spoke to her could mark it as agreed, but by then the phone call has done the work and the app is only keeping the record.

So I'd give paper and phone calls a proper go, and only build something if the tally shows that most of your chasing is with the people who do have smartphones. I've put your mum's phone situation in the notes, and what I think it does to the app.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Wanting to build a little app. Nothing decided about what it does.
> - What goes wrong: a bit of both (no clear plan, and plans that change), "but mostly it gets said out loud at Sunday dinner and nobody writes it down. Then we all remember it differently."
> - Will try the paper sheet on Sundays (decided 2026-12-25). It "might work for sunday", but the doubt is midweek: "mum does a lot of the pickups and i'm the one who'd end up chasing everyone".
> - Mum doesn't have a smartphone (2026-12-25), so no app or family chat for her.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - (Answered 2026-12-25, see How it stands) What actually happened the last time it went wrong: was there no plan, or did a plan change without everyone knowing?
> - Once Sunday's plan is written down, is there enough trouble left to need an app?
> - Can midweek changes get sorted without me chasing everyone?
> - If we do end up building it, what features would it actually need? (asked 2026-12-25, still an "if")
> - (Partly answered 2026-12-25: no smartphone) What does mum actually use on her phone: texts, WhatsApp, calls?
> - Does mum carry a basic mobile, and does she read texts on it?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Pickups and cooking probably repeat most weeks, so a default week with one name per slot might fix much of this without an app.
> - If an app earns its place, it is probably in the swaps: the job stays yours until someone else says yes.
> - It only works if every adult who does the jobs, mum included, really looks at it.
> - Cheap test: two weeks with a default week on the fridge and swaps in the family chat.
> - After hearing about Sunday dinner: the planning already happens, only the record is missing. Simpler test: fill in a sheet at the table, read it back, photo to the family chat. This now looks better than starting from a default week.
> - For midweek: whoever can't do their slot finds their own cover and asks that person directly. A pickup change isn't settled until mum, if it touches her, has said yes.
> - During the trial, tally each time I have to chase, and why. If the app gets built, taking over that chasing is its job.
> - Smallest version, a guess until the trial: the week with one name per slot; "I can't do this one" asks a person for a yes or no; it nudges, then tells the slot's owner to ring; everyone sees the settled change. Mum should be able to answer without installing anything.
> - Leave out at first: chores, shopping, chat, kids' logins, automatic rotas, calendar syncing.
> - With no smartphone for mum, the case for an app is weaker: the fridge sheet is the real plan, and changes that touch her go by phone or face to face, from whoever needs the cover.
> - If it's still built: texts only if she already reads them; otherwise whoever spoke to her records her yes.

## Turn 6

**Person:** yeah figured. she does have an ordinary mobile but never reads texts, rings only. i'll do the sheet sunday and ring her myself if it's my slot, see how it goes before i build anything

**Assistant:** That sounds right to me, and I don't see a serious problem with it. If she always picks up when it rings, that's a better system than most apps.

"If it's my slot" is the important bit. Say it out loud on Sunday so the others know it goes for them too: their slot, their call to your mum. Otherwise you'll be making all of them by February.

I've put the plan in `IDEA.md`, with the app parked until you've seen how it goes and texting your mum ruled out. Enjoy Sunday dinner, and I hope you never have to build the thing.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Wanting to build a little app. Nothing decided about what it does.
> - What goes wrong: a bit of both (no clear plan, and plans that change), "but mostly it gets said out loud at Sunday dinner and nobody writes it down. Then we all remember it differently."
> - Will try the paper sheet on Sundays (decided 2026-12-25). It "might work for sunday", but the doubt is midweek: "mum does a lot of the pickups and i'm the one who'd end up chasing everyone".
> - Mum doesn't have a smartphone (2026-12-25), so no app or family chat for her. She has an ordinary mobile but "never reads texts, rings only".
> - Decided 2026-12-25: do the sheet on Sunday, ring mum myself if it's my slot, and "see how it goes before i build anything". The app is parked until then.
> 
> ## Ruled out
> 
> - Texting mum the question (2026-12-25): she never reads texts.
> 
> ## Open
> 
> - (Answered 2026-12-25, see How it stands) What actually happened the last time it went wrong: was there no plan, or did a plan change without everyone knowing?
> - Once Sunday's plan is written down, is there enough trouble left to need an app?
> - Can midweek changes get sorted without me chasing everyone?
> - If we do end up building it, what features would it actually need? (asked 2026-12-25, still an "if")
> - (Partly answered 2026-12-25: no smartphone) What does mum actually use on her phone: texts, WhatsApp, calls?
> - (Answered 2026-12-25: yes to the mobile, no to texts) Does mum carry a basic mobile, and does she read texts on it?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Pickups and cooking probably repeat most weeks, so a default week with one name per slot might fix much of this without an app.
> - If an app earns its place, it is probably in the swaps: the job stays yours until someone else says yes.
> - It only works if every adult who does the jobs, mum included, really looks at it.
> - Cheap test: two weeks with a default week on the fridge and swaps in the family chat.
> - After hearing about Sunday dinner: the planning already happens, only the record is missing. Simpler test: fill in a sheet at the table, read it back, photo to the family chat. This now looks better than starting from a default week.
> - For midweek: whoever can't do their slot finds their own cover and asks that person directly. A pickup change isn't settled until mum, if it touches her, has said yes.
> - During the trial, tally each time I have to chase, and why. If the app gets built, taking over that chasing is its job.
> - Smallest version, a guess until the trial: the week with one name per slot; "I can't do this one" asks a person for a yes or no; it nudges, then tells the slot's owner to ring; everyone sees the settled change. Mum should be able to answer without installing anything.
> - Leave out at first: chores, shopping, chat, kids' logins, automatic rotas, calendar syncing.
> - With no smartphone for mum, the case for an app is weaker: the fridge sheet is the real plan, and changes that touch her go by phone or face to face, from whoever needs the cover.
> - If it's still built: texts only if she already reads them; otherwise whoever spoke to her records her yes.
