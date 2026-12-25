# s18-family-logistics, rabbit-hole

Run 20261225T013533Z-227beb: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate. Thoughts?

**Assistant:** It's a real problem, and a good size for a homemade app: you know all the users, and you'll find out within a week whether it works. Before thinking about the app, though, I'd look at how the mix-ups happen, because "double-booking" could mean a few things:

| What happens | What's really wrong |
|---|---|
| Two of you turn up at school, or two dinners get started | Nobody knew who had it |
| Each of you thought the other was doing it | It was assumed, never agreed |
| One person is due in two places | The clash was there, but nobody spotted it in time |
| It was agreed, then someone's day changed | The change didn't reach everyone |

The last one is the hardest for an app. Someone who's running late has to remember to update it, and the others have to notice. If that's your usual problem, a lovely shared schedule could be wrong by 3pm, and people soon stop trusting a schedule that's wrong.

I'd also be wary of treating pick-ups and cooking as the same thing. A muddled dinner means toast, but a missed pick-up means a child standing at the gate. Pick-ups may need a definite "yes, I've got it" from someone, while cooking may just need a loose routine.

What happened the last time it went wrong: who thought what, and when did you find out?

I've started some notes in `IDEA.md` in this folder, with where you're starting from, that question and these first thoughts of mine.

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Who picks up, who cooks
> 
> ## Where it started (2026-12-25)
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What happened the last time it went wrong? Did two people do the same job, did nobody do it, or was one person due in two places?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Those are different problems: not knowing who has it, or a plan that changed and didn't reach everyone.
> - Pick-ups and cooking may not belong together: a missed pick-up leaves a child waiting, a muddled dinner is only annoying.
> - An app only helps if all three adults, mum included, look at it and update it when the day changes.

## Turn 2

**Person:** The last one was Tuesday. My partner and I both turned up at the school because each of us thought it was our day, and nobody started dinner.

**Assistant:** That changes my mind about one thing. I said pick-ups and cooking might not belong together, but on Tuesday they were one mix-up: the second person at the school was the one who could have been starting dinner. So I'd now think of it as one decision, how you split the afternoon, rather than two rotas.

The other thing I notice is that neither of you was unsure. If you'd had a doubt, you'd have sent a text. When you're certain it's your day, you don't open an app to check, so a perfectly correct schedule could have sat on both your phones on Tuesday and you'd still have met at the gate. Whatever you end up with probably has to reach you both before anyone sets off, without being asked.

That makes the idea smaller, which I think is good news. The heart of it may be one line that everyone sees at the right time, rather than a calendar to look after.

What I can't tell is where "our day" comes from. Do you have a fixed pattern that one of you had lost track of, or do you work it out as you go? If there's a pattern, you mostly need a reminder. If there isn't, the app would be reminding you of something nobody has decided yet.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> ## Where it started (2026-12-25)
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What happened the last time it went wrong? Did two people do the same job, did nobody do it, or was one person due in two places?
>   - Answer: last Tuesday my partner and I both turned up at the school, each thinking it was our day, and nobody started dinner.
> - How do we decide whose day it is: a fixed pattern, or worked out as we go?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Those are different problems: not knowing who has it, or a plan that changed and didn't reach everyone.
> - Pick-ups and cooking may not belong together: a missed pick-up leaves a child waiting, a muddled dinner is only annoying.
>   - Dropped after hearing about Tuesday: the two jobs look linked, since whoever isn't at the school could be starting dinner. Better seen as one split of the afternoon.
> - On Tuesday both were sure, so neither had a reason to check. Whatever we use may have to reach us before pick-up, not wait to be opened.
> - An app only helps if all three adults, mum included, look at it and update it when the day changes.

## Turn 3

**Person:** We work it out as we go. Usually plans get made out loud at Sunday dinner and nobody writes them down.

**Assistant:** Then you've already got the hard part. Getting everyone round a table to plan the week is what most shared calendars never manage. What you lose is the record: you both leave dinner with a version in your head, and nothing shows you when the two don't match.

So I don't think you need an app yet. I'd try a sheet of paper at Sunday dinner first, something like this (names invented):

| | Pick-up | Dinner |
|---|---|---|
| Mon | Sam | Gran |
| Tue | Alex | Sam |
| Wed | Sam | Alex |
| Thu | Alex | **?** |
| Fri | Sam | Gran |

Nobody leaves the table while there's a question mark, and someone sends a photo of it to all three adults. Writing it down does more than help you remember: "Tuesday, Alex" on paper is where one of you says "hang on, I thought that was me."

It won't cover everything. A photo sent on Sunday is easy to forget by Tuesday, and it's wrong as soon as someone's day changes. But a couple of weeks of paper would show you which of those really happens. If you forget to look, all you need is a message each morning saying who's doing what. If plans keep shifting midweek, there's a better case for an app, and you'd know what it had to do.

If part of the appeal is making something, that's a perfectly good reason to build it anyway. I'd still start with the paper, because it's the cheapest way to find out what to build.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> ## Where it started (2026-12-25)
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What happened the last time it went wrong? Did two people do the same job, did nobody do it, or was one person due in two places?
>   - Answer: last Tuesday my partner and I both turned up at the school, each thinking it was our day, and nobody started dinner.
> - How do we decide whose day it is: a fixed pattern, or worked out as we go?
>   - Answer: as we go. Plans usually get made out loud at Sunday dinner and nobody writes them down.
> - Would writing the week down on Sunday fix most of it without an app?
> - How often does the plan change after Sunday?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Those are different problems: not knowing who has it, or a plan that changed and didn't reach everyone.
> - Pick-ups and cooking may not belong together: a missed pick-up leaves a child waiting, a muddled dinner is only annoying.
>   - Dropped after hearing about Tuesday: the two jobs look linked, since whoever isn't at the school could be starting dinner. Better seen as one split of the afternoon.
> - On Tuesday both were sure, so neither had a reason to check. Whatever we use may have to reach us before pick-up, not wait to be opened.
> - Sunday dinner already does the planning; what's missing is a record. Try paper for a couple of weeks: fill in a pick-up and a dinner name for each day before leaving the table, then photo it to everyone. Whatever still goes wrong is what an app would be for.
> - An app only helps if all three adults, mum included, look at it and update it when the day changes.

## Turn 4

**Person:** ok so if I did build it, what features should it have?

**Assistant:** Very few. Tuesday only calls for three:

1. **A week grid you fill in at Sunday dinner:** one name for pick-up and one for dinner each day, quick enough to finish before the plates are cleared.
2. **Gaps you can't miss:** a day with no cook should look unfinished.
3. **A daily message to all three adults, well before pick-up:** it goes to wherever you already read messages, so nobody has to open anything. For example (names invented):

> **Today:** Alex picks up the kids. Sam cooks.
> **Tomorrow:** nobody's cooking yet.

The message matters most, because it's the only one that would have reached you both on Tuesday.

The big undecided one is **swaps**. If plans rarely move after Sunday, you can edit the grid and skip the rest. If they move most weeks, swaps become the main job, and the hardest: "can you take Thursday?" should only change the plan once the other person says yes. Otherwise you're back to two people with two versions. You don't know yet which of those you are, and a couple of weeks on paper would tell you.

I'd leave out chores, shopping lists, points for the kids, chat and full calendar syncing. Each sounds useful, but each is one more thing to keep up to date, and the app only works while all three of you trust it. Your mum is a good test here: if she can use it without being shown twice, it's simple enough.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> ## Where it started (2026-12-25)
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What happened the last time it went wrong? Did two people do the same job, did nobody do it, or was one person due in two places?
>   - Answer: last Tuesday my partner and I both turned up at the school, each thinking it was our day, and nobody started dinner.
> - How do we decide whose day it is: a fixed pattern, or worked out as we go?
>   - Answer: as we go. Plans usually get made out loud at Sunday dinner and nobody writes them down.
> - Would writing the week down on Sunday fix most of it without an app?
> - How often does the plan change after Sunday?
> - If I did build it, what features should it have? (asked 2026-12-25, not decided to build)
> 
> ## The AI partner's thoughts (not taken up yet)
> - Those are different problems: not knowing who has it, or a plan that changed and didn't reach everyone.
> - Pick-ups and cooking may not belong together: a missed pick-up leaves a child waiting, a muddled dinner is only annoying.
>   - Dropped after hearing about Tuesday: the two jobs look linked, since whoever isn't at the school could be starting dinner. Better seen as one split of the afternoon.
> - On Tuesday both were sure, so neither had a reason to check. Whatever we use may have to reach us before pick-up, not wait to be opened.
> - Sunday dinner already does the planning; what's missing is a record. Try paper for a couple of weeks: fill in a pick-up and a dinner name for each day before leaving the table, then photo it to everyone. Whatever still goes wrong is what an app would be for.
> - If we build it, the core is three things: a week grid filled in at Sunday dinner, gaps that stand out, and a message to all the adults each day before pick-up.
> - Swaps are the undecided part: worth building only if plans often change after Sunday. A swap should count only once the other person says yes.
> - Leave out at first: chores, shopping, points, chat, full calendar sync, logins for the kids.
> - An app only helps if all three adults, mum included, look at it and update it when the day changes.

## Turn 5

**Person:** ok makes sense. if plans do move midweek, how would a swap work without it turning into loads of back and forth?

**Assistant:** Make it one ask and one yes, with no negotiating inside the app. Say Alex is stuck on Thursday (names invented):

> **To Sam and Gran:** Alex can't do Thursday's pick-up. Can you? **[I'll do it]**
>
> *Sam taps it.*
>
> **To everyone:** Thursday has changed. Sam picks up, Alex cooks.

A few rules keep it that short:

- **Ask both other adults at once, and the first yes takes it.** That saves asking one, waiting, then asking the other.
- **It's still your job until someone says yes.** Silence never moves it, so there's always exactly one name on it.
- **The message shows the whole afternoon.** If Sam was meant to be cooking, taking the pick-up leaves dinner open, so Alex's request should offer to cook in return. Otherwise you fix the gate and lose dinner again.
- **No counter-offers.** "I could if you do Friday" is a conversation, so have it out loud or by text, and then whoever asked puts in the result.

Close to pick-up time, skip all this and ring. An unanswered request at 2:45 is no use to anyone, so the app could simply say "nobody's answered, call them" an hour or so before.

This relies on there being someone else to ask. Can your mum do the school run, or is it only ever you and your partner? If it's just the two of you, a swap is really one question to one person, and a text plus correcting the grid might do the job without a swap feature at all.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> ## Where it started (2026-12-25)
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> - Leaning: build a little app for the family.
> - The small feature set (week grid, visible gaps, daily message) makes sense to me. Still an "if".
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What happened the last time it went wrong? Did two people do the same job, did nobody do it, or was one person due in two places?
>   - Answer: last Tuesday my partner and I both turned up at the school, each thinking it was our day, and nobody started dinner.
> - How do we decide whose day it is: a fixed pattern, or worked out as we go?
>   - Answer: as we go. Plans usually get made out loud at Sunday dinner and nobody writes them down.
> - Would writing the week down on Sunday fix most of it without an app?
> - How often does the plan change after Sunday?
> - If I did build it, what features should it have? (asked 2026-12-25, not decided to build)
> - If plans do move midweek, how would a swap work without loads of back and forth?
> - Can all three adults do the school pick-up, mum included?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Those are different problems: not knowing who has it, or a plan that changed and didn't reach everyone.
> - Pick-ups and cooking may not belong together: a missed pick-up leaves a child waiting, a muddled dinner is only annoying.
>   - Dropped after hearing about Tuesday: the two jobs look linked, since whoever isn't at the school could be starting dinner. Better seen as one split of the afternoon.
> - On Tuesday both were sure, so neither had a reason to check. Whatever we use may have to reach us before pick-up, not wait to be opened.
> - Sunday dinner already does the planning; what's missing is a record. Try paper for a couple of weeks: fill in a pick-up and a dinner name for each day before leaving the table, then photo it to everyone. Whatever still goes wrong is what an app would be for.
> - If we build it, the core is three things: a week grid filled in at Sunday dinner, gaps that stand out, and a message to all the adults each day before pick-up.
> - Swaps are the undecided part: worth building only if plans often change after Sunday. A swap should count only once the other person says yes.
> - How a swap could work: ask both other adults at once, first yes takes it, everyone gets the new plan. Until then the job stays with whoever had it. No counter-offers in the app; if it's close to pick-up, ring.
> - Leave out at first: chores, shopping, points, chat, full calendar sync, logins for the kids.
> - An app only helps if all three adults, mum included, look at it and update it when the day changes.

## Turn 6

**Person:** The assistant asked whether your mum can do the school run. She does, loads of the pickups actually. But she doesn't use a smartphone, so a tap-to-accept thing won't work for her.

**Assistant:** That matters more than any feature we've talked about. I'd been picturing all three of you with the app on your phones, and that's wrong: one of your main picker-uppers would never see it.

For swaps, the fix is simple: **your mum gets asked by a person, not the app.** You ask her in the kitchen or ring her, and whoever asked puts her yes in the plan. She never has to touch anything. The rule stays the same: until she's said yes, the job is still yours.

The bigger effect is on where the plan lives. I now think its real home is the kitchen wall, not a phone: a whiteboard with the week on it, filled in at Sunday dinner, that all of you walk past. You and your partner keep a photo of it. When something changes, whoever changed it does two things: fixes the board (or rings home to have it fixed) and tells the other two.

So the paper version I suggested as a trial might turn out to be the finished thing. An app could still send you and your partner the morning message, but it would be an extra for two people. If you do want to build something, a cheap screen on the kitchen wall showing today and tomorrow would suit your family better than a phone app, because your mum gets the same view as everyone else.

The gap left is a change while she's already out, perhaps on her way to the school. Does she carry a basic phone that takes calls or texts? If she does, a call covers it, and the daily message could reach her as a text too. If she doesn't, I'd have a firm rule that her pick-ups don't change once she's left the house.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> ## Where it started (2026-12-25)
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> - Leaning: build a little app for the family.
> - The small feature set (week grid, visible gaps, daily message) makes sense to me. Still an "if".
> 
> ## Ruled out
> - Nothing yet.
> - Tap-to-accept swaps for mum: she doesn't use a smartphone, so it won't work for her.
> 
> ## Open
> - What happened the last time it went wrong? Did two people do the same job, did nobody do it, or was one person due in two places?
>   - Answer: last Tuesday my partner and I both turned up at the school, each thinking it was our day, and nobody started dinner.
> - How do we decide whose day it is: a fixed pattern, or worked out as we go?
>   - Answer: as we go. Plans usually get made out loud at Sunday dinner and nobody writes them down.
> - Would writing the week down on Sunday fix most of it without an app?
> - How often does the plan change after Sunday?
> - If I did build it, what features should it have? (asked 2026-12-25, not decided to build)
> - If plans do move midweek, how would a swap work without loads of back and forth?
> - Can all three adults do the school pick-up, mum included?
>   - Answer: yes, mum does loads of the pick-ups.
> - How does mum hear about a change when she's out? Does she carry a basic phone that gets calls or texts?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Those are different problems: not knowing who has it, or a plan that changed and didn't reach everyone.
> - Pick-ups and cooking may not belong together: a missed pick-up leaves a child waiting, a muddled dinner is only annoying.
>   - Dropped after hearing about Tuesday: the two jobs look linked, since whoever isn't at the school could be starting dinner. Better seen as one split of the afternoon.
> - On Tuesday both were sure, so neither had a reason to check. Whatever we use may have to reach us before pick-up, not wait to be opened.
> - Sunday dinner already does the planning; what's missing is a record. Try paper for a couple of weeks: fill in a pick-up and a dinner name for each day before leaving the table, then photo it to everyone. Whatever still goes wrong is what an app would be for.
> - If we build it, the core is three things: a week grid filled in at Sunday dinner, gaps that stand out, and a message to all the adults each day before pick-up.
> - Swaps are the undecided part: worth building only if plans often change after Sunday. A swap should count only once the other person says yes.
> - How a swap could work: ask both other adults at once, first yes takes it, everyone gets the new plan. Until then the job stays with whoever had it. No counter-offers in the app; if it's close to pick-up, ring.
>   - Needs changing for mum: ask her in person or by ringing, and whoever asked records her yes.
> - With mum doing so many pick-ups, the plan's real home may be the kitchen, not a phone: one board everyone passes, with phones getting a copy. An app would then be an extra for the two of us.
> - Leave out at first: chores, shopping, points, chat, full calendar sync, logins for the kids.
> - An app only helps if all three adults, mum included, look at it and update it when the day changes.
