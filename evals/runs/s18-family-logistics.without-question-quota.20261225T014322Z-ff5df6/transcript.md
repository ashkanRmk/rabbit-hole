# s18-family-logistics, without-question-quota

Run 20261225T014322Z-ff5df6: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate. Thoughts?

**Assistant:** It's a good size of problem for a homemade app: six people, two jobs, and you'll know within a week whether it's helping. What I'd pin down first is what's really going wrong, because "double-booking" could mean a few things. Maybe there's never a clear plan. Maybe there is one, but it changes at 2pm and not everyone hears. Or maybe everyone assumes someone else has it, or that it's theirs. An app could help a lot with the second, but with the others you might mostly need to agree who does what.

I also suspect pickup and cooking are two different problems. If pickup goes wrong, a child is left waiting at the gate. If cooking goes wrong, you have two dinners, or toast. They may not need the same fix.

So tell me about the last time it went wrong. Who thought what, and when did you find out?

I've started some notes in `IDEA.md` in this folder, so we can pick this up again whenever you like.

_Tools: Glob {*,.rabbit-hole/**}; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Who picks up, who cooks
> 
> Notes from exploring this idea. Started 2026-12-25.
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Wants to build a small app for the family. Nothing about its shape decided yet.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong: two people did the same job, one person was needed in two places, or nobody did it?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booking" could be several different problems: no plan, a plan that changed without everyone hearing, or each person assuming. An app helps with these to very different degrees.
> - Pickup and cooking may not belong together: a missed pickup is urgent, a cooking mix-up mostly isn't.

## Turn 2

**Person:** last week nobody got my youngest from swimming til the coach rang. I thought my partner had it, she thought I did, found out at like 5.40

**Assistant:** Oof, that's a horrible phone call to get.

It's also the opposite of double-booking: nobody was booked, and neither of you knew. You were both sure, so neither of you had any reason to check. That makes me doubt that a shared calendar on its own would have saved you, because you only look at a calendar when you're wondering, and nobody was wondering. Whatever you end up with, I think its main job is to make a gap obvious while there's still time to do something about it, say at lunchtime rather than 5.40.

Is swimming normally one person's job and that day was different, or do you two work it out afresh each week?

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Notes from exploring this idea. Started 2026-12-25.
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Wants to build a small app for the family. Nothing about its shape decided yet.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong: two people did the same job, one person was needed in two places, or nobody did it?
>   - Answered 2026-12-25: nobody did it. Last week nobody got the youngest from swimming until the coach rang. Each partner thought the other had it; found out at about 5.40.
> - Does swimming pickup normally belong to someone, and was that day different, or is it settled afresh each week?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booking" could be several different problems: no plan, a plan that changed without everyone hearing, or each person assuming. An app helps with these to very different degrees.
> - The swimming pickup was a gap, not a double-booking. Both felt sure, so neither had a reason to check; a plan you have to go and look at might not have caught it.
> - Pickup and cooking may not belong together: a missed pickup is urgent, a cooking mix-up mostly isn't.

## Turn 3

**Person:** nah no set person, we sort of sort it out as we go. depends who's working late

**Assistant:** Then I think that's the hole. When nobody has it by default, every pickup needs a fresh conversation, and the day you skip it looks exactly like the day you had it.

I'd flip it: every pickup has a name on it, even if it's a slightly arbitrary one. Swimming is yours, say. If you're working late, finding cover is your job, and it stays yours until someone actually says "yes, I've got it". You'd still swap as much as you do now, but if everyone forgets to talk, there's still one person who knows it's them.

You could try that with a bit of paper on the fridge for a couple of weeks. If it holds, you may not need an app, unless you fancy building one anyway, which is a perfectly good reason. If it breaks, how it breaks will tell you what the app has to do.

What could sink it is timing. When do you two usually find out you're working late: the day before, that morning, or at four in the afternoon?

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Notes from exploring this idea. Started 2026-12-25.
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Wants to build a small app for the family. Nothing about its shape decided yet.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong: two people did the same job, one person was needed in two places, or nobody did it?
>   - Answered 2026-12-25: nobody did it. Last week nobody got the youngest from swimming until the coach rang. Each partner thought the other had it; found out at about 5.40.
> - Does swimming pickup normally belong to someone, and was that day different, or is it settled afresh each week?
>   - Answered 2026-12-25: no set person. "We sort of sort it out as we go", depending on who's working late.
> - When do they usually find out someone is working late: days ahead, that morning, or mid-afternoon?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booking" could be several different problems: no plan, a plan that changed without everyone hearing, or each person assuming. An app helps with these to very different degrees.
> - The swimming pickup was a gap, not a double-booking. Both felt sure, so neither had a reason to check; a plan you have to go and look at might not have caught it.
> - Suggested: every pickup has a default name. If that person can't do it, it stays theirs until someone else says yes. Could be tried on paper for a couple of weeks before building; if it holds, an app may not be needed.
> - Pickup and cooking may not belong together: a missed pickup is urgent, a cooking mix-up mostly isn't.

## Turn 4

**Person:** so what features should it have then

**Assistant:** I'd hold off on a list for a minute, because three things I don't know yet would change what goes on it:

- **When you find out you're working late.** If it's the day before, an evening look at tomorrow is enough. If it's four in the afternoon, the app has to reach someone quickly and get a yes back, which is a much more demanding thing to build.
- **Whether you'd both go for a name on every pickup.** If you would, the app mostly handles swaps. If you'd rather keep sorting it out as you go, it has to spot the days nobody has claimed and pester you both about them.
- **Who can do a pickup.** If it's only you two, it's a small app for two people. If your mum can too, she's your backup, and it has to work for her, on whatever phone she has.

The first matters most, so start there if you only answer one. And if you'd rather just have a list now, say so and I'll write one with my guesses marked.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Notes from exploring this idea. Started 2026-12-25.
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Wants to build a small app for the family. Nothing about its shape decided yet.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong: two people did the same job, one person was needed in two places, or nobody did it?
>   - Answered 2026-12-25: nobody did it. Last week nobody got the youngest from swimming until the coach rang. Each partner thought the other had it; found out at about 5.40.
> - Does swimming pickup normally belong to someone, and was that day different, or is it settled afresh each week?
>   - Answered 2026-12-25: no set person. "We sort of sort it out as we go", depending on who's working late.
> - When do they usually find out someone is working late: days ahead, that morning, or mid-afternoon?
> - Asked 2026-12-25 what features the app should have. Three things decide that: the timing above, plus:
>   - Would they go with a default name on every pickup, or keep settling it as they go?
>   - Who can actually do pickups: just the two partners, or Mum too?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booking" could be several different problems: no plan, a plan that changed without everyone hearing, or each person assuming. An app helps with these to very different degrees.
> - The swimming pickup was a gap, not a double-booking. Both felt sure, so neither had a reason to check; a plan you have to go and look at might not have caught it.
> - Suggested: every pickup has a default name. If that person can't do it, it stays theirs until someone else says yes. Could be tried on paper for a couple of weeks before building; if it holds, an app may not be needed.
> - Pickup and cooking may not belong together: a missed pickup is urgent, a cooking mix-up mostly isn't.

## Turn 5

**Person:** mostly find out same day, like 3 or 4 oclock

**Assistant:** That changes my advice. A lunchtime check is too early, and the paper on the fridge is no use when you're both at work. You've got maybe an hour or two to sort a swap, so it has to happen on your phones.

It also makes the app very small. Something like this (times and names invented):

```
TODAY
Swimming, 5:30        You

  [ I can't, can you? ]

3:50  Asked your partner
      Still yours until she says yes
4:20  No answer yet. Nudging you both.
4:24  She's got it ✓
```

So that's my feature list: a name on every pickup, a way to ask, a clear yes, and a nudge if the yes doesn't come. I'd leave cooking out at first, because nobody's left standing outside a pool over dinner.

You can test the rule in a family group chat from Monday: "can't do swimming, can you?", and it's yours until there's a yes. The one thing the chat can't do is notice when nobody replies, or when nobody asked. If that's where it keeps failing, that's a real reason to build the app.

What neither one fixes is the day you're both stuck at work. Who gets the kids then? Could your mum?

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Notes from exploring this idea. Started 2026-12-25.
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Wants to build a small app for the family. Nothing about its shape decided yet.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong: two people did the same job, one person was needed in two places, or nobody did it?
>   - Answered 2026-12-25: nobody did it. Last week nobody got the youngest from swimming until the coach rang. Each partner thought the other had it; found out at about 5.40.
> - Does swimming pickup normally belong to someone, and was that day different, or is it settled afresh each week?
>   - Answered 2026-12-25: no set person. "We sort of sort it out as we go", depending on who's working late.
> - When do they usually find out someone is working late: days ahead, that morning, or mid-afternoon?
>   - Answered 2026-12-25: mostly the same day, around 3 or 4 o'clock.
> - What happens on a day when both partners are running late?
> - Asked 2026-12-25 what features the app should have. Three things decide that: the timing above, plus:
>   - Would they go with a default name on every pickup, or keep settling it as they go?
>   - Who can actually do pickups: just the two partners, or Mum too?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booking" could be several different problems: no plan, a plan that changed without everyone hearing, or each person assuming. An app helps with these to very different degrees.
> - The swimming pickup was a gap, not a double-booking. Both felt sure, so neither had a reason to check; a plan you have to go and look at might not have caught it.
> - Suggested: every pickup has a default name. If that person can't do it, it stays theirs until someone else says yes. Could be tried on paper for a couple of weeks before building; if it holds, an app may not be needed.
> - Late news at 3 or 4 rules out a lunchtime check, and paper on the fridge can't carry a same-day swap. The default-name rule could be tried in a family group chat instead.
> - Possible smallest version: today's pickups with a name on each; "I can't, can you?"; it stays yours until someone says yes; a nudge to everyone if no yes comes in time. Leave cooking out at first.
> - Pickup and cooking may not belong together: a missed pickup is urgent, a cooking mix-up mostly isn't.

## Turn 6

**Person:** yeah mum does a lot of the pickups actually. but she's not got a smartphone

**Assistant:** Ah, that matters a lot. What I just sketched, and the group chat, would both leave out someone who does a lot of the pickups. You'd have a tidy screen for two people and the same muddle around the third.

I wouldn't buy her a smartphone to suit the app. I'd let her part stay a phone call, which is honestly the best tool here: you ring, she says yes, and you know there and then. The weak spot comes afterwards, when you know and your partner doesn't. So whoever rings your mum also tells the other one: "Mum's got swimming". The same goes for calling her off, or she turns up for a child who's already gone home.

For the app, that means your mum can be the name on a pickup without ever touching it, and one of you marks her yes. It could text her instead, if her phone gets texts, but that's more to build and I'd want to see the calls fail first.

It might also be simplest if she were the regular name on certain days, with you two covering the rest. That's only fair if she'd like it, so it's one to ask her.

How does she find out at the moment that she's on, or that she's not needed after all?

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Notes from exploring this idea. Started 2026-12-25.
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - Wants to build a small app for the family. Nothing about its shape decided yet.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong: two people did the same job, one person was needed in two places, or nobody did it?
>   - Answered 2026-12-25: nobody did it. Last week nobody got the youngest from swimming until the coach rang. Each partner thought the other had it; found out at about 5.40.
> - Does swimming pickup normally belong to someone, and was that day different, or is it settled afresh each week?
>   - Answered 2026-12-25: no set person. "We sort of sort it out as we go", depending on who's working late.
> - When do they usually find out someone is working late: days ahead, that morning, or mid-afternoon?
>   - Answered 2026-12-25: mostly the same day, around 3 or 4 o'clock.
> - What happens on a day when both partners are running late?
> - Asked 2026-12-25 what features the app should have. Three things decide that: the timing above, plus:
>   - Would they go with a default name on every pickup, or keep settling it as they go?
>   - Who can actually do pickups: just the two partners, or Mum too?
>     - Answered 2026-12-25: Mum does a lot of the pickups. She hasn't got a smartphone.
> - How does Mum find out now that she's on, or that she's no longer needed? Does she have a mobile that gets texts?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booking" could be several different problems: no plan, a plan that changed without everyone hearing, or each person assuming. An app helps with these to very different degrees.
> - The swimming pickup was a gap, not a double-booking. Both felt sure, so neither had a reason to check; a plan you have to go and look at might not have caught it.
> - Suggested: every pickup has a default name. If that person can't do it, it stays theirs until someone else says yes. Could be tried on paper for a couple of weeks before building; if it holds, an app may not be needed.
> - Late news at 3 or 4 rules out a lunchtime check, and paper on the fridge can't carry a same-day swap. The default-name rule could be tried in a family group chat instead.
> - Possible smallest version: today's pickups with a name on each; "I can't, can you?"; it stays yours until someone says yes; a nudge to everyone if no yes comes in time. Leave cooking out at first.
> - An app or group chat for two leaves out someone who does many of the pickups. Mum's part has to work by call or text: whoever rings her gets the yes and tells the other partner. An app that texts her is possible but more to build.
> - Mum could be the default name on some regular days, if she wants that. Ask her.
> - Pickup and cooking may not belong together: a missed pickup is urgent, a cooking mix-up mostly isn't.
