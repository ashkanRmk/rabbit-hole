# s02-own-todo-app, rabbit-hole

Run 20261224T224641Z-aa823d: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Wanting your own todo app is reasonable: you're the only user, so it can be exactly as opinionated as you are. But the three features you listed aren't rare. From memory, unchecked, Todoist has quick natural-language entry and syncs everywhere, and Sunsama is built around daily planning. So the list doesn't yet tell me what those apps got wrong for you, and that's the part worth building around.

The three also aren't equal in work. Typing "call the dentist Tuesday 3pm" and having it understood is manageable, because libraries handle most of the dates. A review screen is small to code, though hard to get right. Sync is what could eat the weekend: once you want it to work offline and edit from both devices, you're dealing with conflicts, accounts and getting something onto your phone. If you're happy with one web page that needs a connection, most of that goes away.

My hunch is that the daily review is the heart of this and the other two are what you'd expect from any decent app. I hold that loosely, since you've only given it three words.

Think of the last todo app you gave up on. What was happening in the week you stopped opening it?

I'm keeping notes in `IDEA.md` in this folder, so we can pick this up any time.

_Tools: Glob *; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size: a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me drop the last app I tried?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps, so they don't yet say what was missing.
> - Sync is the part most likely to outgrow a weekend; the daily review is the part most likely to be personal.

## Turn 2

**Person:** The question is what was happening the week I stopped opening one. It's always the same thing: the list grows past about 60 items, opening it starts to feel bad, and so I stop opening it.

**Assistant:** That changes how I see your three features. If it's always the same ending, whatever the app, then the trouble is that things go in faster than they come out. Natural-language input and sync both make it easier to put things in, so on their own they'd probably get you to 60 sooner.

The daily review could go either way. If it shrinks the list, it's the whole point of the app. If it shows you all 60 every morning, it's the screen you already avoid, now with a schedule. So I'd stop thinking of it as a screen and start asking what has happened to the list by the time you close it.

There's also a trap in building your own: it starts empty. It'll feel great for the first few weeks whether or not you've fixed anything, because every todo app does at 12 items. The real test comes at 60.

You probably still have the evidence, in the last list you abandoned. If you can stand to open it, look at what's in there: are they mostly things you still mean to do, or things you were never really going to do? The first means you're taking on more than you have time for, and the second means the list has no way of letting things go. Those would be quite different apps, and the first might not be an app at all.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size: a weekend project
> - Why I quit every time: "the list grows past about 60 items, opening it starts to feel bad, and so I stop opening it"
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me drop the last app I tried? (answered 2026-12-25: the list passing about 60 items, see above)
> - What are the 60 items in an abandoned list: things I still mean to do, or things I was never going to do?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps, so they don't yet say what was missing.
> - Sync is the part most likely to outgrow a weekend; the daily review is the part most likely to be personal.
> - Easy input and sync make adding easier, so they could get me to 60 sooner. The daily review only helps if it shrinks the list; if it shows all 60, it is the screen I avoid.
> - Any new app starts empty, so mine would feel good for weeks whether or not it fixes this.

## Turn 3

**Person:** The assistant asked whether the items in my last list are things I still mean to do or things I was never really going to do. Honestly, I haven't opened it to check, but I'd guess it's a mix, with a lot of "would be nice" stuff that just sits there. I still think an app could handle that, though, if it let old things expire or made me choose what stays.

**Assistant:** I agree an app could handle that, and it's a much better reason to build one than the original three features. But your two versions behave very differently when things go wrong. Choosing what stays only works if you turn up, and not turning up is exactly how this fails for you. Expiry keeps working while you're avoiding the app, so you come back after two bad weeks to a shorter list. I'd go with expiry.

You can still have some choosing, just in small doses. The daily review could show only what's about to go, something like this (items invented):

```
Leaving tonight unless you keep them

  Learn to make ramen        30 days old   [keep]
  Sort old photos            30 days old   [keep]
  Look into standing desks   kept twice    [keep]
```

Doing nothing is a valid answer, and you never have to face all 60.

The weak spot is "renew passport" quietly disappearing. Some things have to be exempt, and if marking them is easy, you'll mark everything and be back at 60. I think that's the hard design problem here, more than sync or parsing dates. I'd also move expired things to an archive instead of deleting them, so letting go feels safe.

You can try the idea before building anything: take that abandoned list, archive everything older than a month without reading it, and use what's left for a couple of weeks. If you hardly ever go digging in the archive, expiry suits you. If it makes you nervous enough to keep checking, that's worth knowing before you give it a weekend.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size: a weekend project
> - Why I quit every time: "the list grows past about 60 items, opening it starts to feel bad, and so I stop opening it"
> - I still think an app could handle that, if it let old things expire or made me choose what stays (leaning, not settled which)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me drop the last app I tried? (answered 2026-12-25: the list passing about 60 items, see above)
> - What are the 60 items in an abandoned list: things I still mean to do, or things I was never going to do? (my guess, list not opened: a mix, with a lot of "would be nice" stuff that just sits there)
> - Expire, or choose what stays? And what about the things that must not expire?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps, so they don't yet say what was missing.
> - Sync is the part most likely to outgrow a weekend; the daily review is the part most likely to be personal.
> - Easy input and sync make adding easier, so they could get me to 60 sooner. The daily review only helps if it shrinks the list; if it shows all 60, it is the screen I avoid.
> - Any new app starts empty, so mine would feel good for weeks whether or not it fixes this.
> - Expiry over choosing: it keeps working while I'm avoiding the app; choosing needs me to show up. The review could show only the few items about to expire, with doing nothing meaning they go.
> - The risk is something that matters expiring unseen, so must-dos need to be exempt, and if everything gets marked must-do I'm back at 60.
> - Try it on the abandoned list first: archive everything older than a month and see what I go back for.

## Turn 4

**Person:** That makes sense, and expiry with an archive sounds like something I could live with. For the phone app, should I use React Native or Flutter?

**Assistant:** Neither, for the first version. I'd make it one web page that you open on your laptop and save to your phone's home screen. Both devices talk to the same database, so sync mostly stops being a problem, and you skip app signing and installs. What you're really testing is whether expiry keeps you opening the list, and a web page can tell you that just as well.

What you give up is mainly dependable offline use, home screen widgets and the smoothest way to add something from your phone. If you find yourself missing one of those after a month, that's a good reason to go native, and by then you'll know the app deserves it.

If you want native anyway, choose by what you already know: React Native if you're comfortable with React, since you could share code with a web version on the laptop. If you're not, Flutter is just as reasonable, and it can cover both phone and laptop. For an app this small, I don't think the choice matters beyond that.

What's still open, and matters more than the framework, is how something earns the right not to expire. My starting guess would be that only things with a real date are exempt: "renew passport by 1 March" stays, "learn to make ramen" takes its chances. You'd have to name a day to protect something, which makes it harder to mark everything as important.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size: a weekend project
> - Why I quit every time: "the list grows past about 60 items, opening it starts to feel bad, and so I stop opening it"
> - I still think an app could handle that, if it let old things expire or made me choose what stays (leaning, not settled which)
> - Now leaning to expiry with an archive: "sounds like something I could live with"
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me drop the last app I tried? (answered 2026-12-25: the list passing about 60 items, see above)
> - What are the 60 items in an abandoned list: things I still mean to do, or things I was never going to do? (my guess, list not opened: a mix, with a lot of "would be nice" stuff that just sits there)
> - Expire, or choose what stays? And what about the things that must not expire? (first half: leaning expiry, 2026-12-25; the must-not-expire part is still open)
> - Phone app: React Native or Flutter?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps, so they don't yet say what was missing.
> - Sync is the part most likely to outgrow a weekend; the daily review is the part most likely to be personal.
> - Easy input and sync make adding easier, so they could get me to 60 sooner. The daily review only helps if it shrinks the list; if it shows all 60, it is the screen I avoid.
> - Any new app starts empty, so mine would feel good for weeks whether or not it fixes this.
> - Expiry over choosing: it keeps working while I'm avoiding the app; choosing needs me to show up. The review could show only the few items about to expire, with doing nothing meaning they go.
> - The risk is something that matters expiring unseen, so must-dos need to be exempt, and if everything gets marked must-do I'm back at 60.
> - Try it on the abandoned list first: archive everything older than a month and see what I go back for.
> - Neither framework for the first version: one web page, saved to the phone's home screen, used from both devices with one database behind it. Go native only if I miss offline use or a widget. If native: React Native if I know React, otherwise Flutter is just as reasonable.

## Turn 5

**Person:** A web page first sounds fine, and it keeps this to something I can actually do in a weekend. I like the date rule, but some things I really care about don't have a date, so could I also have a few pinned slots, like five at most, where pinning a sixth means unpinning one?

**Assistant:** Yes, I'd put that in. It works because the limit is hard: pinning a sixth thing makes you decide what matters less, and you only face that choice when you want to pin something. Don't give yourself a setting to raise it, because on a bad day you will. And when something gets unpinned, I'd give it a fresh 30 days so that swapping doesn't feel like throwing it away.

The hole I see now is in the date rule: what happens once the date has passed? If "email the landlord by Friday" stays protected after Friday, you'll slowly build a pile of overdue items, probably in red, and that's the list you stop opening all over again. I'd have a missed date end the protection. The item shows up in the review, and if you don't give it a new date within a week or so, it goes to the archive like everything else.

That does mean something important could slip away if you ignore the app for a couple of weeks. I think that's an acceptable price, but it's your call, and for things like tax deadlines I'd keep a calendar reminder as well.

With that settled, I don't see a serious problem left in the idea. What's unproven is whether you'll trust expiry once it's your own things disappearing, and the old list can still tell you that before the weekend does. When you're ready to build, I can turn this into a short brief to work from.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size: a weekend project
> - Why I quit every time: "the list grows past about 60 items, opening it starts to feel bad, and so I stop opening it"
> - I still think an app could handle that, if it let old things expire or made me choose what stays (leaning, not settled which)
> - Now leaning to expiry with an archive: "sounds like something I could live with"
> - A web page first, because it keeps this to something I can actually do in a weekend
> - What doesn't expire: things with a real date (I like this rule), plus maybe five pinned slots at most, because some things I really care about don't have a date. Pinning a sixth means unpinning one.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me drop the last app I tried? (answered 2026-12-25: the list passing about 60 items, see above)
> - What are the 60 items in an abandoned list: things I still mean to do, or things I was never going to do? (my guess, list not opened: a mix, with a lot of "would be nice" stuff that just sits there)
> - Expire, or choose what stays? And what about the things that must not expire? (first half: leaning expiry, 2026-12-25; the must-not-expire part now has the date rule and pinned slots)
> - Phone app: React Native or Flutter? (set aside 2026-12-25: web page first)
> - What happens to a dated item once its date has passed?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps, so they don't yet say what was missing.
> - Sync is the part most likely to outgrow a weekend; the daily review is the part most likely to be personal.
> - Easy input and sync make adding easier, so they could get me to 60 sooner. The daily review only helps if it shrinks the list; if it shows all 60, it is the screen I avoid.
> - Any new app starts empty, so mine would feel good for weeks whether or not it fixes this.
> - Expiry over choosing: it keeps working while I'm avoiding the app; choosing needs me to show up. The review could show only the few items about to expire, with doing nothing meaning they go.
> - The risk is something that matters expiring unseen, so must-dos need to be exempt, and if everything gets marked must-do I'm back at 60.
> - Try it on the abandoned list first: archive everything older than a month and see what I go back for.
> - Neither framework for the first version: one web page, saved to the phone's home screen, used from both devices with one database behind it. Go native only if I miss offline use or a widget. If native: React Native if I know React, otherwise Flutter is just as reasonable. (web page first taken up 2026-12-25)
> - Pinned slots work because the cap is hard: keep it at five, no setting to raise it. An unpinned item starts a fresh 30 days instead of vanishing.
> - Overdue dated items are how the pile could come back. Once a date passes, the item loses its protection and gets about a week before it expires, unless I give it a new date.

## Turn 6

**Person:** I'm fine with a missed date ending the protection, and I'll put tax stuff in my calendar as well. Can you turn this into that short brief so I have something to work from this weekend?

**Assistant:** **Brief: a todo app that lets things go**

**Problem.** Every todo app I've tried ends the same way: the list passes about 60 items, opening it feels bad, and I stop. This one should stay short even when I ignore it.

**Decided**
- One web page, used from laptop and phone, with one shared database.
- Items without a date or a pin expire into an archive; nothing is deleted.
- An item with a date is protected until that date passes.
- Up to five pinned items never expire. Pinning a sixth means unpinning one.
- Tax deadlines also go in my calendar.

**Leanings and guesses**
- Undated items last 30 days.
- After a missed date, an item has about a week to get a new one.
- "Keep" and unpinning both start a fresh 30 days.
- The daily review shows only what's about to expire, plus missed dates. Doing nothing lets them go.
- The limit of five has no setting.

**Suggested build order**
1. Add, finish and list items, on both devices, behind a login.
2. Expiry and the archive, with a way to restore things. Work out what has expired whenever the page opens, so nothing has to run in the background.
3. Dates and pins.
4. The daily review.
5. Natural-language input, using a date-parsing library. Until then, a plain date field will do.

**Not in this version:** native apps, offline use, widgets, notifications, tags, projects.

**Still open**
- Will I trust expiry with my own things? Untested.
- Are 30 days and one week the right lengths?
- Where is it hosted, and how do I log in?

**How I'll know it worked:** I'm still opening it in two or three months, after a stretch of ignoring it. Enjoying it in the first few weeks proves little.

---

If the weekend runs short, drop step 5 first. Steps 2 to 4 are what make this different from the apps you quit. For step 1, use tools you already know, since this isn't the weekend to learn a new stack.

I'd still spend ten minutes on Friday archiving everything older than a month in your old list. If that makes you wince, start with a longer expiry. The background and reasoning are in `IDEA.md`. Have a good weekend with it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size: a weekend project
> - Why I quit every time: "the list grows past about 60 items, opening it starts to feel bad, and so I stop opening it"
> - I still think an app could handle that, if it let old things expire or made me choose what stays (leaning, not settled which)
> - Now leaning to expiry with an archive: "sounds like something I could live with"
> - A web page first, because it keeps this to something I can actually do in a weekend
> - What doesn't expire: things with a real date (I like this rule), plus maybe five pinned slots at most, because some things I really care about don't have a date. Pinning a sixth means unpinning one.
> - A missed date ends the protection. I'll put tax stuff in my calendar as well.
> - Building it this weekend; asked for a short brief to work from (2026-12-25)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me drop the last app I tried? (answered 2026-12-25: the list passing about 60 items, see above)
> - What are the 60 items in an abandoned list: things I still mean to do, or things I was never going to do? (my guess, list not opened: a mix, with a lot of "would be nice" stuff that just sits there)
> - Expire, or choose what stays? And what about the things that must not expire? (first half: leaning expiry, 2026-12-25; the must-not-expire part now has the date rule and pinned slots)
> - Phone app: React Native or Flutter? (set aside 2026-12-25: web page first)
> - What happens to a dated item once its date has passed? (answered 2026-12-25: it loses its protection)
> - Will I trust expiry with my own things? Not tested on the old list yet.
> - Are 30 days, and about a week after a missed date, the right lengths? Both are guesses.
> - How does the page know it's me, and where is it hosted?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps, so they don't yet say what was missing.
> - Sync is the part most likely to outgrow a weekend; the daily review is the part most likely to be personal.
> - Easy input and sync make adding easier, so they could get me to 60 sooner. The daily review only helps if it shrinks the list; if it shows all 60, it is the screen I avoid.
> - Any new app starts empty, so mine would feel good for weeks whether or not it fixes this.
> - Expiry over choosing: it keeps working while I'm avoiding the app; choosing needs me to show up. The review could show only the few items about to expire, with doing nothing meaning they go.
> - The risk is something that matters expiring unseen, so must-dos need to be exempt, and if everything gets marked must-do I'm back at 60.
> - Try it on the abandoned list first: archive everything older than a month and see what I go back for.
> - Neither framework for the first version: one web page, saved to the phone's home screen, used from both devices with one database behind it. Go native only if I miss offline use or a widget. If native: React Native if I know React, otherwise Flutter is just as reasonable. (web page first taken up 2026-12-25)
> - Pinned slots work because the cap is hard: keep it at five, no setting to raise it. An unpinned item starts a fresh 30 days instead of vanishing.
> - Overdue dated items are how the pile could come back. Once a date passes, the item loses its protection and gets about a week before it expires, unless I give it a new date.
