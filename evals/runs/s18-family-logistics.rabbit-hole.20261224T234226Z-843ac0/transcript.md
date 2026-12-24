# s18-family-logistics, rabbit-hole

Run 20261224T234226Z-843ac0: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate. Thoughts?

**Assistant:** It's a good thing to want to fix, and small enough that you could really build it. But I'd leave the app alone for a minute, because "double-booked" could mean a few different things:

- **Nobody decided.** Everyone assumed, and either two of you turned up at school or no one did.
- **It was decided, but someone didn't know.** Say you and your partner sorted it out, and your mum had already started dinner.
- **It was decided, then the day changed.** A meeting ran late and the plan fell apart at 3pm.

From the outside these look the same, but an app helps with them very differently. It's good at the second. For the first, you need a moment when somebody actually decides, and software won't create that by itself. The third depends on how fast a change reaches the right person, and whether they've really seen it.

I suspect building it will be the easy part. The harder part is getting three busy adults to keep it current and look at it, because once it's wrong a couple of times, everyone goes back to assuming.

So what happened the last time it went wrong? Who thought what, and when did you find out?

(I'm keeping notes in `IDEA.md` in this folder, so we can pick this up any time.)

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Who picks up, who cooks
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - The problem: pickups and cooking keep getting double-booked.
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What actually happened the last time it went wrong?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booked" could be three different problems: nobody decided, it was decided but someone didn't know, or it changed late in the day. An app helps with these to very different degrees.
> - The hard part is probably everyone keeping it up to date and looking at it, more than building it.

## Turn 2

**Person:** Last week, youngest was left at school till the office rang me. I thought my partner had it, she thought my mum did, and nobody had actually said. So the first one I guess.

**Assistant:** Oof, that's a horrible phone call to get. And yes, it sounds like the first one.

What strikes me is that this wasn't a double-booking. It was a gap, and nobody could see it, because you each had a perfectly good answer in your head. You'd have had no reason to go and check an app that day, because you weren't in doubt. That's my worry with a shared calendar too: it shows what people put in, and an empty Tuesday just looks like a quiet Tuesday.

So whatever you end up with, I think its job is less "show us the plan" and more "never let a pickup go unowned without someone noticing".

One way to get there is for every day to have an owner by default: Tuesdays are your mum's unless she's swapped with someone. Then silence means something. If nobody says anything, it's still hers, where last week silence meant three different things to three people. That could be a sheet of paper on the fridge. An app starts to earn its keep if your weeks are too uneven for that, because then something has to spot the unclaimed days and nag you about them.

So how alike are your weeks? Could you hand out most of the pickups once and have it hold, or does it get reshuffled every time?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - The problem: pickups and cooking keep getting double-booked.
> - Last time it went wrong (the week before 2026-12-25): the youngest was left at school till the office rang me. I thought my partner had it, she thought my mum did, and nobody had actually said.
> - So my guess is the problem is that nobody decides, rather than word not getting round or plans changing late.
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - How alike are our weeks? Could most pickups belong to the same person each week?
> - Does cooking go wrong the same way as pickups?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booked" could be three different problems: nobody decided, it was decided but someone didn't know, or it changed late in the day. An app helps with these to very different degrees.
> - The hard part is probably everyone keeping it up to date and looking at it, more than building it.
> - The school pickup was a gap, not a double-booking. A shared calendar shows what people put in; it doesn't make an empty slot stand out.
> - If weeks are mostly alike, a standing default (each day has an owner unless someone swaps) may fix most of it without an app. If they vary a lot, an app that chases unclaimed days has a real job.

## Turn 3

**Person:** Pretty uneven. Mum does a lot of them but my partner's days and mine move around week to week, and the kids' clubs change each term.

**Assistant:** Then a fixed rota for everyone won't hold, and there's a better case for the app than I first thought. The clubs only need entering once a term, but who's free has to be settled every week, and that's the bit you're all doing in your heads.

I'd settle it once a week in one go. Say on Sunday you look at something like this (days invented):

| | Pickup | Who | Cooking |
|---|---|---|---|
| Mon | all three, 3:15 | Mum | you |
| Tue | two at 3:15, one at 4:30 (club) | Mum / **nobody yet** | partner |
| Wed | all three, 3:15 | **nobody yet** | Mum |
| Thu | all three, 3:15 | you | **nobody yet** |

The useful part is the "nobody yet". You're done when there are none left, and a name only goes in when that person has said yes.

Before building anything, I'd do that on paper for two or three weeks. If it holds, you may not need the app. If you keep skipping Sunday, or it's out of date by Wednesday, you'll know what the app is for: pestering you all until the gaps are filled, or handling swaps. Of course, if you'd enjoy building it anyway, that's a fine reason too.

I'd also talk to your mum before you design much. When one person does a lot of the pickups, it's easy to assume she's got any given one, which is roughly what happened last week. Ask which days she thinks are hers, and which she'd actually like. If those are firm, you and your partner only have the rest to sort out.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - The problem: pickups and cooking keep getting double-booked.
> - Last time it went wrong (the week before 2026-12-25): the youngest was left at school till the office rang me. I thought my partner had it, she thought my mum did, and nobody had actually said.
> - So my guess is the problem is that nobody decides, rather than word not getting round or plans changing late.
> - Our weeks are pretty uneven: Mum does a lot of the pickups, but my partner's days and mine move week to week, and the kids' clubs change each term.
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Does cooking go wrong the same way as pickups?
> - How does Mum see it: which days does she think are hers, and what would she like?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booked" could be three different problems: nobody decided, it was decided but someone didn't know, or it changed late in the day. An app helps with these to very different degrees.
> - The hard part is probably everyone keeping it up to date and looking at it, more than building it.
> - The school pickup was a gap, not a double-booking. A shared calendar shows what people put in; it doesn't make an empty slot stand out.
> - If weeks are mostly alike, a standing default (each day has an owner unless someone swaps) may fix most of it without an app. If they vary a lot, an app that chases unclaimed days has a real job.
> - With uneven weeks, a fixed rota for everyone won't hold. Better: settle the week once, say on Sunday, with Mum's agreed days already filled in and the gaps showing.
> - Try it on paper for two or three weeks first. If the Sunday sit-down gets skipped, an app that chases gaps is worth building; if it holds, paper may be enough.
> - Mum doing a lot of pickups may be why it's easy to assume she has any given one.

## Turn 4

**Person:** So what would it actually need to do? Features wise, if I was building it.

**Assistant:** Less than you'd expect. I think five things:

1. **Know every pickup that needs doing.** You enter school times and clubs once a term, and it lays out each week from that. Gaps can only show up if the app knows a pickup exists before anyone claims it.
2. **Only count a yes from the person doing it.** You can put your own name down, or ask someone else, but it stays "nobody yet" until they accept. Your mum's regular days can be agreed once and filled in.
3. **Chase the gaps.** If tomorrow has an unclaimed pickup, all three of you hear about it that evening, and again at midday if it's still open. This is the one that would have caught last week.
4. **Handle swaps safely.** If you ask your partner to take Thursday, it's still yours until she says yes. Otherwise a swap just creates a new gap.
5. **Say who's got what each morning.** One short message: "Today: Mum has the older two at 3:15, you have the youngest at 4:30."

Cooking can sit in the same week view, but I wouldn't have it chase anyone. A missed dinner means toast; a missed pickup is a child waiting at school. If it nags about both, you'll all start ignoring it.

I'd leave out calendar sync, logins for the kids, chat, meal planning and points for now. Each sounds handy, and each is more to build and keep up.

The bit I'd settle first is where the messages land. Everything rests on number 3, so it has to be somewhere all three of you already look, your mum especially. If that's a family group chat or plain texts, the "app" might be mostly messages, with one simple page for the week.

Your mum's view and the paper trial could still change this list. If you want to start anyway, I can turn it into a short brief to build from, with the guesses marked as guesses.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - The problem: pickups and cooking keep getting double-booked.
> - Last time it went wrong (the week before 2026-12-25): the youngest was left at school till the office rang me. I thought my partner had it, she thought my mum did, and nobody had actually said.
> - So my guess is the problem is that nobody decides, rather than word not getting round or plans changing late.
> - Our weeks are pretty uneven: Mum does a lot of the pickups, but my partner's days and mine move week to week, and the kids' clubs change each term.
> - Leaning: build a little app for the family.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What would the app need to do, if I built it? (asked; see the suggested list below)
> - Does cooking go wrong the same way as pickups?
> - Which messages do all three of us, Mum included, actually read?
> - How does Mum see it: which days does she think are hers, and what would she like?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booked" could be three different problems: nobody decided, it was decided but someone didn't know, or it changed late in the day. An app helps with these to very different degrees.
> - The hard part is probably everyone keeping it up to date and looking at it, more than building it.
> - The school pickup was a gap, not a double-booking. A shared calendar shows what people put in; it doesn't make an empty slot stand out.
> - If weeks are mostly alike, a standing default (each day has an owner unless someone swaps) may fix most of it without an app. If they vary a lot, an app that chases unclaimed days has a real job.
> - With uneven weeks, a fixed rota for everyone won't hold. Better: settle the week once, say on Sunday, with Mum's agreed days already filled in and the gaps showing.
> - Try it on paper for two or three weeks first. If the Sunday sit-down gets skipped, an app that chases gaps is worth building; if it holds, paper may be enough.
> - Mum doing a lot of pickups may be why it's easy to assume she has any given one.
> - Suggested first version: builds each week's pickups from term times and clubs; you put your own name down, or say yes when asked; chases gaps the evening before, then again at midday to all three adults; a swap leaves the pickup with the first person until the other says yes; a morning message says who has what.
> - Suggested leaving out at first: calendar sync, logins for the kids, chat, meal planning, points.
> - Cooking can sit in the same week view but needs no chasing: a missed dinner is a nuisance, a missed pickup is a child left at school.

## Turn 5

**Person:** Yeah go on, do the brief. Keep it short, I've only really got evenings once the kids are down.

**Assistant:** **Family pickups: brief**

**Problem.** Three adults (two parents and a live-in grandmother) share pickups for three kids. Last week the youngest was left at school because each parent assumed someone else was going. Parents' days change weekly and clubs change each term.

**Goal.** No pickup goes unowned without all three adults knowing.

**Build in this order**
1. **Week page.** Lists every pickup from school times and clubs, entered once a term, with days off removable. Each shows a name or "nobody yet".
2. **Evening message** to all three: who has what tomorrow, and any gaps. Send it even when everything's covered, or a broken app looks just like a sorted day.
3. *Stop here and use it for a couple of weeks.*
4. **Yeses.** You can claim a pickup or ask someone, but it isn't theirs until they accept. Until this exists, only put your own name down.
5. **Midday chase** if today still has a gap.
6. **Swaps.** The pickup stays yours until the other person accepts.
7. **Morning message**, then **cooking** on the week page, with no chasing.

**Leave out for now:** calendar sync, kids' logins, chat, meal planning, points.

**Guesses, not yet checked**
- The main cause is nobody deciding, based on one incident.
- Evening and midday are the right times to chase.
- Cooking doesn't need chasing.

**Still open**
- Which messages do all three adults reliably read?
- Which days does the grandmother see as hers, and which would she like?
- Would a weekly sit-down with paper be enough? Not tried yet.

Steps 1 and 2 would have caught last week, so if you run out of evenings there, you've still built the bit that matters. The first job isn't code, though: ask your mum and your partner which messages they actually read, because step 2 depends on it.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - The problem: pickups and cooking keep getting double-booked.
> - Last time it went wrong (the week before 2026-12-25): the youngest was left at school till the office rang me. I thought my partner had it, she thought my mum did, and nobody had actually said.
> - So my guess is the problem is that nobody decides, rather than word not getting round or plans changing late.
> - Our weeks are pretty uneven: Mum does a lot of the pickups, but my partner's days and mine move week to week, and the kids' clubs change each term.
> - Leaning: build a little app for the family.
> - I only have evenings to build it, once the kids are down, so it has to stay small.
> - Asked for a short brief of the suggested first version (given 2026-12-25).
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What would the app need to do, if I built it? (asked; see the suggested list below)
> - Does cooking go wrong the same way as pickups?
> - Which messages do all three of us, Mum included, actually read?
> - How does Mum see it: which days does she think are hers, and what would she like?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booked" could be three different problems: nobody decided, it was decided but someone didn't know, or it changed late in the day. An app helps with these to very different degrees.
> - The hard part is probably everyone keeping it up to date and looking at it, more than building it.
> - The school pickup was a gap, not a double-booking. A shared calendar shows what people put in; it doesn't make an empty slot stand out.
> - If weeks are mostly alike, a standing default (each day has an owner unless someone swaps) may fix most of it without an app. If they vary a lot, an app that chases unclaimed days has a real job.
> - With uneven weeks, a fixed rota for everyone won't hold. Better: settle the week once, say on Sunday, with Mum's agreed days already filled in and the gaps showing.
> - Try it on paper for two or three weeks first. If the Sunday sit-down gets skipped, an app that chases gaps is worth building; if it holds, paper may be enough.
> - Mum doing a lot of pickups may be why it's easy to assume she has any given one.
> - Suggested first version: builds each week's pickups from term times and clubs; you put your own name down, or say yes when asked; chases gaps the evening before, then again at midday to all three adults; a swap leaves the pickup with the first person until the other says yes; a morning message says who has what.
> - Suggested leaving out at first: calendar sync, logins for the kids, chat, meal planning, points.
> - Cooking can sit in the same week view but needs no chasing: a missed dinner is a nuisance, a missed pickup is a child left at school.
> - Send the evening message even when everything is covered; otherwise a broken app looks the same as a sorted day.
> - Build order: week page, then evening message, then use it for real before adding yeses, midday chase, swaps, morning message and cooking.

## Turn 6

**Person:** The last message asked me to check which messages my mum and partner read, but I don't need to reply with anything private beyond that. Mum doesn't have a smartphone, and that directly answers "which messages do all three adults reliably read?"

ok that's useful. catch with the messages is mum doesn't use a smartphone, so whatever it sends her can't be an app or group chat

**Assistant:** That changes the brief, but I think it makes the app smaller. Your mum lives with you, so she doesn't need the app to reach her. She can have the week printed on the fridge, and one of you can ask her in person. The app then only has to message you and your partner, whose days are the ones that move around.

The risk is that your mum becomes the one person who can be put down without knowing, which is last week all over again. So I'd change the rule about yeses: whoever has actually asked her enters it, and it shows as **"Mum (asked by you)"**. If nobody's name is next to it, nobody has asked, and it still counts as a gap.

In the brief, that means:

- **Week page:** make it print cleanly on one sheet for the fridge, with her pickups easy to spot. Reprint it, or correct it by pen, when something changes.
- **Evening message and midday chase:** these go to you and your partner only. If a gap needs your mum, one of you asks her.
- **Swaps:** if a change involves her, it isn't done until one of you has spoken to her. A new line on the app won't reach her.

The weak spot is a change in the middle of the day when she's already out. Does she carry an ordinary mobile, and would she notice a text on it? If so, the app could text her later on. If not, it's a phone call, or you make it a rule that her pickups don't change on the day.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Who picks up, who cooks
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate."
> 
> ## How it stands
> 
> - The problem: pickups and cooking keep getting double-booked.
> - Last time it went wrong (the week before 2026-12-25): the youngest was left at school till the office rang me. I thought my partner had it, she thought my mum did, and nobody had actually said.
> - So my guess is the problem is that nobody decides, rather than word not getting round or plans changing late.
> - Our weeks are pretty uneven: Mum does a lot of the pickups, but my partner's days and mine move week to week, and the kids' clubs change each term.
> - Leaning: build a little app for the family.
> - I only have evenings to build it, once the kids are down, so it has to stay small.
> - Asked for a short brief of the suggested first version (given 2026-12-25).
> - Mum doesn't use a smartphone, so whatever it sends her can't be an app or a group chat.
> 
> ## Ruled out
> 
> - Reaching Mum through an app or group chat: she doesn't use a smartphone.
> 
> ## Open
> 
> - What would the app need to do, if I built it? (asked; see the suggested list below)
> - Does cooking go wrong the same way as pickups?
> - Which messages do all three of us, Mum included, actually read? (Mum: not an app or group chat. Partner: still to ask.)
> - Does Mum carry a basic mobile, and does she read texts on it?
> - How does Mum see it: which days does she think are hers, and what would she like?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Double-booked" could be three different problems: nobody decided, it was decided but someone didn't know, or it changed late in the day. An app helps with these to very different degrees.
> - The hard part is probably everyone keeping it up to date and looking at it, more than building it.
> - The school pickup was a gap, not a double-booking. A shared calendar shows what people put in; it doesn't make an empty slot stand out.
> - If weeks are mostly alike, a standing default (each day has an owner unless someone swaps) may fix most of it without an app. If they vary a lot, an app that chases unclaimed days has a real job.
> - With uneven weeks, a fixed rota for everyone won't hold. Better: settle the week once, say on Sunday, with Mum's agreed days already filled in and the gaps showing.
> - Try it on paper for two or three weeks first. If the Sunday sit-down gets skipped, an app that chases gaps is worth building; if it holds, paper may be enough.
> - Mum doing a lot of pickups may be why it's easy to assume she has any given one.
> - Suggested first version: builds each week's pickups from term times and clubs; you put your own name down, or say yes when asked; chases gaps the evening before, then again at midday to all three adults; a swap leaves the pickup with the first person until the other says yes; a morning message says who has what.
> - Suggested leaving out at first: calendar sync, logins for the kids, chat, meal planning, points.
> - Cooking can sit in the same week view but needs no chasing: a missed dinner is a nuisance, a missed pickup is a child left at school.
> - Send the evening message even when everything is covered; otherwise a broken app looks the same as a sorted day.
> - Build order: week page, then evening message, then use it for real before adding yeses, midday chase, swaps, morning message and cooking.
> - For Mum: a printed week on the fridge and asking her in person; the app messages only my partner and me. Whoever asks her enters her yes, and it shows as "Mum (asked by ...)", so nobody can just assume her.
> - Late changes to Mum's pickups need a phone call, and the change isn't done until she's been told.
