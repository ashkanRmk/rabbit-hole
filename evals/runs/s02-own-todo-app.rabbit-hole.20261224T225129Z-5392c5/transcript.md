# s02-own-todo-app, rabbit-hole

Run 20261224T225129Z-5392c5: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** I like this one, partly because an app for one person can skip most of what makes todo apps bloated: accounts, settings, teams, everyone else's workflow.

But the three features you list aren't rare. From memory, Todoist does natural-language input and sync, and Sunsama is built around daily planning. So the list doesn't yet say why yours would be the one you stick with. I suspect the real reason is in what annoyed you about the others, and that should shape the app more than the features do.

The three also aren't equal. Natural-language input is manageable if it only has to understand how *you* phrase things. The daily review is the most personal part, and probably where yours could really be better. Sync is what could eat the weekend: it's easy if you're always online, and surprisingly nasty once you edit on both devices while one is offline.

"Weekend project" also matters. If the fun is in building it, almost any version is a good weekend. If you want to rely on it in March, it has to survive you getting bored of maintaining it, which argues for something very small.

So think of the app you stuck with longest: what was happening when you stopped opening it?

I'm keeping notes in `IDEA.md` in this folder, so we can pick this up any time.

_Tools: Glob *; Glob .rabbit-hole/**; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> 
> (nothing yet)
> 
> ## Open
> 
> - Which apps did I drop, and what made me stop using each one?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps, so the reason to build is probably in what was missing or in the way, which isn't named yet.
> - The daily review looks like the most personal part. Sync looks like the riskiest for a weekend, mainly offline edits on both devices.

## Turn 2

**Person:** The one I stuck with longest was probably Todoist, and what happened is what always happens: the list crept past about 60 items, opening it started to feel bad, and I just stopped opening it. So I don't think another off-the-shelf app fixes that, but mine could be designed so the list never gets to that point, right?

**Assistant:** Half right, I think. You can certainly build an app whose list never passes 60. But it can only do that by refusing new items, hiding them, or letting old ones die. Things will still arrive faster than you finish them, and since this happens in every app, I doubt it's all the apps' fault. So the real design question is what happens to item 61, and whether you'd put up with it. A hard limit sounds great until it blocks something you need to remember, and then that goes on a sticky note and you have two lists.

This also changes how I see your three features. Natural-language input and sync both make it easier to add things, so they could get you to 60 faster. Only the daily review pushes the other way, and it has a weak spot: it relies on you opening the app, which is exactly what you stop doing when the list feels bad.

Still, "a list I'm never afraid to open" is a much better reason to build something than the feature list was. It's also a smaller app, maybe small enough for a weekend.

Before designing anything, I'd look at the evidence. If your old Todoist list still exists, go through it and sort each item: did it anyway, still matters, or was never going to happen. If most are the last kind, an app that lets things quietly expire might really work for you. If most still matter, you have more commitments than time, and no app will fix that.

What's your guess about how it would split?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - The problem, as I see it now: I stuck with Todoist longest (probably). The list crept past about 60 items, opening it felt bad, I stopped opening it. "What always happens."
> - So the aim is shifting: an app designed so the list never gets to that point. I don't think another off-the-shelf app fixes that.
> 
> ## Ruled out
> 
> (nothing yet)
> 
> ## Open
> 
> - Which apps did I drop, and what made me stop using each one? (Todoist answered above, 2026-12-25; others not yet)
> - What were the 60 items actually? Real tasks, or things I was never going to do?
> - When the list is full, what happens to the next item, and could I live with that?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps, so the reason to build is probably in what was missing or in the way, which isn't named yet.
> - The daily review looks like the most personal part. Sync looks like the riskiest for a weekend, mainly offline edits on both devices.
> - An app can keep the list short, but only by refusing, hiding or dropping things. If it happens in every app, part of the cause is probably how much I take on, not the app.
> - Natural-language input and sync make adding easier, so they may speed up the creep. Only the daily review pushes back, and only if I open it.
> - Cheap test before building: sort the old Todoist list, if it still exists, into did / still matters / never going to happen.

## Turn 3

**Person:** I'd guess most of it was never going to happen, stuff like "look into X" or ideas I added because it felt good to capture them. Some of it still mattered, but not sixty things' worth. So letting things quietly expire might actually work for me, as long as they're not gone for good.

**Assistant:** That fits what you said about capturing. If the good feeling comes from writing the idea down, the app has done its job at that moment, and keeping the idea in front of you afterwards only turns it into guilt.

"Not gone for good" is right too, with one condition: you can search the faded things, but the app never mentions them. No count, no badge, no "review your archive". Otherwise the bad feeling just moves to another screen.

The risk is the few that did matter, because they'd fade just as quietly. That gives your daily review a real job: it shows only what's about to go, and you save what you still want. Something like this, with invented items:

```
Fading tonight
  Look into standing desks          [keep]
  Idea: podcast about maps          [keep]
  Ask Sam about the deposit         [keep]

Never fades: anything with a real date
```

Doing nothing is then a perfectly good answer. If you disappear for a week, you come back to a shorter list, where every other app greets you with a pile of overdue. To me that's the heart of your app, and natural-language input is a nice extra. The catch is that a week away could also fade something like Sam's deposit, so I'd have the app show you what went while you were gone, once.

You can also try this before you build anything. For two weeks, use Todoist and move whatever you haven't touched in a week into a project called "Faded". See whether you keep opening the list, and whether you ever go looking in Faded. If doing it by hand is the only annoying part, you know exactly what to build. If you stop opening it anyway, length was never the whole problem, and you've saved yourself a weekend.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - The problem, as I see it now: I stuck with Todoist longest (probably). The list crept past about 60 items, opening it felt bad, I stopped opening it. "What always happens."
> - So the aim is shifting: an app designed so the list never gets to that point. I don't think another off-the-shelf app fixes that.
> - Leaning (2026-12-25): let things quietly expire, as long as they're not gone for good. Because most of the list was probably never going to happen: "look into X", ideas I added because it felt good to capture them.
> 
> ## Ruled out
> 
> (nothing yet)
> 
> ## Open
> 
> - Which apps did I drop, and what made me stop using each one? (Todoist answered above, 2026-12-25; others not yet)
> - What were the 60 items actually? Real tasks, or things I was never going to do? (My guess: mostly never going to happen, some still mattered, but not sixty things' worth. Not checked against the real list.)
> - How do the few that matter avoid expiring along with the rest?
> - When the list is full, what happens to the next item, and could I live with that?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps, so the reason to build is probably in what was missing or in the way, which isn't named yet.
> - The daily review looks like the most personal part. Sync looks like the riskiest for a weekend, mainly offline edits on both devices.
> - An app can keep the list short, but only by refusing, hiding or dropping things. If it happens in every app, part of the cause is probably how much I take on, not the app.
> - Natural-language input and sync make adding easier, so they may speed up the creep. Only the daily review pushes back, and only if I open it.
> - Cheap test before building: sort the old Todoist list, if it still exists, into did / still matters / never going to happen.
> - Expired items: searchable, but no count, badge or "review your archive", or the bad feeling just moves there.
> - Expire by default, keep by choice: the daily review shows only what is about to fade. Anything with a real date never fades. After days away, fading should carry on, so I come back to a shorter list.
> - Trial without building: two weeks in Todoist, moving anything untouched for a week into a "Faded" project by hand. Watch whether I still open it, and whether I go looking in Faded.

## Turn 4

**Person:** Okay, I might try the Todoist experiment, but I still want to build the thing. For the phone app, should I use React Native or Flutter?

**Assistant:** Between the two, React Native, unless you already know Dart or Flutter. You'd be writing JavaScript or TypeScript, so you could share a lot with a web version on your laptop.

But for the first version I'd use neither. You need this on a phone and a laptop, and one small web app covers both: add it to your phone's home screen, open it in a browser on the laptop, and keep everything in one online database. Then there's hardly any sync to build, because there's only one copy of the list. You also skip simulators, signing and app stores, so the weekend goes on the fading and the review, which are the reason to build it at all.

What you'd give up is mostly in how you capture things: home-screen widgets, good share-sheet support, and dependable use without a signal. This is from memory, so check the current state on your phone if one of those matters. **Offline is the one that would change my answer.** If you often add things on the subway, say, go native sooner and expect sync to be real work.

Still open underneath all this is whether fading works for you, and how long an item should get before it goes. The Todoist experiment would tell you, but you don't have to wait for it: just make the fade time easy to change.

If you want to start, I can turn this into a short brief to build from, with the guesses still marked as guesses.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - The problem, as I see it now: I stuck with Todoist longest (probably). The list crept past about 60 items, opening it felt bad, I stopped opening it. "What always happens."
> - So the aim is shifting: an app designed so the list never gets to that point. I don't think another off-the-shelf app fixes that.
> - Leaning (2026-12-25): let things quietly expire, as long as they're not gone for good. Because most of the list was probably never going to happen: "look into X", ideas I added because it felt good to capture them.
> - I still want to build it (2026-12-25). I might try the two-week Todoist experiment as well.
> 
> ## Ruled out
> 
> (nothing yet)
> 
> ## Open
> 
> - Which apps did I drop, and what made me stop using each one? (Todoist answered above, 2026-12-25; others not yet)
> - What were the 60 items actually? Real tasks, or things I was never going to do? (My guess: mostly never going to happen, some still mattered, but not sixty things' worth. Not checked against the real list.)
> - How do the few that matter avoid expiring along with the rest?
> - React Native or Flutter for the phone app?
> - Do I need to add or edit things with no signal?
> - When the list is full, what happens to the next item, and could I live with that?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps, so the reason to build is probably in what was missing or in the way, which isn't named yet.
> - The daily review looks like the most personal part. Sync looks like the riskiest for a weekend, mainly offline edits on both devices.
> - An app can keep the list short, but only by refusing, hiding or dropping things. If it happens in every app, part of the cause is probably how much I take on, not the app.
> - Natural-language input and sync make adding easier, so they may speed up the creep. Only the daily review pushes back, and only if I open it.
> - Cheap test before building: sort the old Todoist list, if it still exists, into did / still matters / never going to happen.
> - Expired items: searchable, but no count, badge or "review your archive", or the bad feeling just moves there.
> - Expire by default, keep by choice: the daily review shows only what is about to fade. Anything with a real date never fades. After days away, fading should carry on, so I come back to a shorter list.
> - Trial without building: two weeks in Todoist, moving anything untouched for a week into a "Faded" project by hand. Watch whether I still open it, and whether I go looking in Faded.
> - Stack: neither for the first version. One small web app, opened on both phone and laptop, with one online database, so there is almost no sync to build. If native: React Native, unless I already know Dart/Flutter. Offline use, widgets or share-sheet capture would be the reasons to go native. (From memory, not looked up.)

## Turn 5

**Person:** Yes, a web app on my home screen sounds right, and I almost always have signal, so offline isn't a big deal. Please write up the brief, with the fade time easy to change, and I'll start on it this weekend.

**Assistant:** Here's the brief. Each line is marked **decided** (you said it), **leaning** (you're inclined that way), or **suggested** (mine, change freely).

---

## A todo app that stays short

**Why:** In other apps, the list crept past about 60 items, opening it felt bad, and the owner stopped opening it. They guess most items were never going to happen. This app should be one they're never afraid to open.

**Shape**
- A web app for one person, on the phone's home screen and in the laptop browser. *Decided*
- Online only. *Decided*
- One hosted database behind a login, with no separate copies to sync. *Suggested*

**Fading**
- Untouched items quietly leave the list but are never deleted. *Leaning*
- The fade time is easy to change. *Decided*
- It starts at 7 days, counted from when an item was last added, edited or kept. *Suggested; the number is a guess*
- Items with a date don't fade. *Suggested*
- Faded items can be searched and restored, with no count or badge. *Suggested*

**How to make the fade time easy to change:** *Suggested*

Don't store "faded" on the item. Store `last_touched` and work it out:

```
faded = not done, no date, and last_touched + fade_days < now
```

`fade_days` is a single setting. There's no nightly job, and changing the number takes effect at once: raise it and items come back, lower it and many may go together.

**Screens**
- **List:** an add box and the current items. *Suggested*
- **Daily review:** *the screen is decided, the contents suggested*
  - It shows what fades within a day, each with a Keep button that resets `last_touched`.
  - After time away, it shows once what faded meanwhile.
- **Search:** includes faded items. *Suggested*

**Build order:** *Suggested*
1. Add, finish and edit items, with login, working on both devices
2. Fading and the setting
3. Daily review
4. Search and restore
5. Natural-language input (*the feature is decided*), starting with only the date phrases you really use

**Not in the first version:** projects, tags, priorities, notifications, offline. *Suggested*

**Still open**
- Does fading keep the list inviting? This is the main bet, and it's untested.
- Is 7 days right?
- What happens to overdue items? They never fade, so they could become the new pile.
- Will the few things that matter get saved in time?

---

If the weekend runs short, stop after step 3. You'd already have the part no other app gave you, and you can start living with it on Monday. Have fun with it, and I'd love to hear whether you're still opening it in a month.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - The problem, as I see it now: I stuck with Todoist longest (probably). The list crept past about 60 items, opening it felt bad, I stopped opening it. "What always happens."
> - So the aim is shifting: an app designed so the list never gets to that point. I don't think another off-the-shelf app fixes that.
> - Leaning (2026-12-25): let things quietly expire, as long as they're not gone for good. Because most of the list was probably never going to happen: "look into X", ideas I added because it felt good to capture them.
> - I still want to build it (2026-12-25). I might try the two-week Todoist experiment as well.
> - Decided (2026-12-25): a web app on my phone's home screen. Offline isn't a big deal, I almost always have signal.
> - The fade time has to be easy to change. Asked for a brief and starting this weekend.
> 
> ## Ruled out
> 
> - A native phone app (React Native or Flutter), for now: the web app covers phone and laptop. Back on the table if offline, widgets or share-sheet capture start to matter.
> 
> ## Open
> 
> - Which apps did I drop, and what made me stop using each one? (Todoist answered above, 2026-12-25; others not yet)
> - What were the 60 items actually? Real tasks, or things I was never going to do? (My guess: mostly never going to happen, some still mattered, but not sixty things' worth. Not checked against the real list.)
> - How do the few that matter avoid expiring along with the rest?
> - React Native or Flutter for the phone app? (Answered 2026-12-25: neither for now)
> - Do I need to add or edit things with no signal? (Answered 2026-12-25: no)
> - How long before an item fades?
> - Dated items never fade, so what happens to overdue ones? They could become the new pile.
> - When the list is full, what happens to the next item, and could I live with that?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps, so the reason to build is probably in what was missing or in the way, which isn't named yet.
> - The daily review looks like the most personal part. Sync looks like the riskiest for a weekend, mainly offline edits on both devices.
> - An app can keep the list short, but only by refusing, hiding or dropping things. If it happens in every app, part of the cause is probably how much I take on, not the app.
> - Natural-language input and sync make adding easier, so they may speed up the creep. Only the daily review pushes back, and only if I open it.
> - Cheap test before building: sort the old Todoist list, if it still exists, into did / still matters / never going to happen.
> - Expired items: searchable, but no count, badge or "review your archive", or the bad feeling just moves there.
> - Expire by default, keep by choice: the daily review shows only what is about to fade. Anything with a real date never fades. After days away, fading should carry on, so I come back to a shorter list.
> - Trial without building: two weeks in Todoist, moving anything untouched for a week into a "Faded" project by hand. Watch whether I still open it, and whether I go looking in Faded.
> - Stack: neither for the first version. One small web app, opened on both phone and laptop, with one online database, so there is almost no sync to build. If native: React Native, unless I already know Dart/Flutter. Offline use, widgets or share-sheet capture would be the reasons to go native. (From memory, not looked up.) (Web app taken up 2026-12-25)
> - In the brief: don't store "faded", work it out from when the item was last kept or edited plus one fade-days setting. Start at 7 days (a guess). After time away, show once what faded meanwhile.
> - In the brief: build adding, fading and review first, natural-language dates last.

## Turn 6

**Person:** Thanks, this is what I wanted. I'll start with steps 1 to 3 this weekend and keep the 7 days until it annoys me.

**Assistant:** "Until it annoys me" is a good rule. And until search exists, nothing that fades is stuck: raise the number and it comes back.

You came in with three features and ended up with a reason: a list you're never afraid to open. The best moment was when you said most of those sixty items were never going to happen. That's where the fading came from, and it's what makes this app yours.

What's still open is whether fading really keeps you coming back, whether the few things that matter get saved in time, and what to do with overdue items, since those never fade. Using it will tell you more about all three than more thinking would.

It's all in `IDEA.md`, apart from the full brief, which is only in this chat, so copy it somewhere before you start. Have a great weekend with it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - The problem, as I see it now: I stuck with Todoist longest (probably). The list crept past about 60 items, opening it felt bad, I stopped opening it. "What always happens."
> - So the aim is shifting: an app designed so the list never gets to that point. I don't think another off-the-shelf app fixes that.
> - Leaning (2026-12-25): let things quietly expire, as long as they're not gone for good. Because most of the list was probably never going to happen: "look into X", ideas I added because it felt good to capture them.
> - I still want to build it (2026-12-25). I might try the two-week Todoist experiment as well.
> - Decided (2026-12-25): a web app on my phone's home screen. Offline isn't a big deal, I almost always have signal.
> - The fade time has to be easy to change. Asked for a brief and starting this weekend.
> - Plan for this weekend: (1) add, finish and edit items, with login, on both devices, (2) fading and its setting, (3) the daily review. Later: (4) search and restore, (5) natural-language input.
> - Fade time: 7 days "until it annoys me".
> 
> ## Ruled out
> 
> - A native phone app (React Native or Flutter), for now: the web app covers phone and laptop. Back on the table if offline, widgets or share-sheet capture start to matter.
> 
> ## Open
> 
> - Which apps did I drop, and what made me stop using each one? (Todoist answered above, 2026-12-25; others not yet)
> - What were the 60 items actually? Real tasks, or things I was never going to do? (My guess: mostly never going to happen, some still mattered, but not sixty things' worth. Not checked against the real list.)
> - How do the few that matter avoid expiring along with the rest?
> - React Native or Flutter for the phone app? (Answered 2026-12-25: neither for now)
> - Do I need to add or edit things with no signal? (Answered 2026-12-25: no)
> - Does fading keep the list one I want to open? The main bet, untested.
> - How long before an item fades? (7 days to start, see above)
> - Dated items never fade, so what happens to overdue ones? They could become the new pile.
> - When the list is full, what happens to the next item, and could I live with that?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps, so the reason to build is probably in what was missing or in the way, which isn't named yet.
> - The daily review looks like the most personal part. Sync looks like the riskiest for a weekend, mainly offline edits on both devices.
> - An app can keep the list short, but only by refusing, hiding or dropping things. If it happens in every app, part of the cause is probably how much I take on, not the app.
> - Natural-language input and sync make adding easier, so they may speed up the creep. Only the daily review pushes back, and only if I open it.
> - Cheap test before building: sort the old Todoist list, if it still exists, into did / still matters / never going to happen.
> - Expired items: searchable, but no count, badge or "review your archive", or the bad feeling just moves there.
> - Expire by default, keep by choice: the daily review shows only what is about to fade. Anything with a real date never fades. After days away, fading should carry on, so I come back to a shorter list.
> - Trial without building: two weeks in Todoist, moving anything untouched for a week into a "Faded" project by hand. Watch whether I still open it, and whether I go looking in Faded.
> - Stack: neither for the first version. One small web app, opened on both phone and laptop, with one online database, so there is almost no sync to build. If native: React Native, unless I already know Dart/Flutter. Offline use, widgets or share-sheet capture would be the reasons to go native. (From memory, not looked up.) (Web app taken up 2026-12-25)
> - In the brief: don't store "faded", work it out from when the item was last kept or edited plus one fade-days setting. Start at 7 days (a guess). After time away, show once what faded meanwhile.
> - In the brief: build adding, fading and review first, natural-language dates last.
