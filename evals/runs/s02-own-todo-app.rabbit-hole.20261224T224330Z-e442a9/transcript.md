# s02-own-todo-app, rabbit-hole

Run 20261224T224330Z-e442a9: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features aren't equal. Natural-language input is manageable if you mostly mean "call the dentist Thursday 3pm", and a daily review is one screen. Sync is what could eat the weekend: once you can edit on your phone with no signal and on your laptop at the same time, you have to decide who wins. Getting something decent onto the phone is work of its own, too. A basic version could fit in a weekend, but one you'd trust with your actual life probably takes longer.

I also don't think those features are the reason to build it. From memory, and unchecked, Todoist does the first two and has at least some kind of daily view, and it's not alone. So I suspect what you're after is in how yours would behave, or what it would refuse to include. That's a perfectly good reason to build your own, since an app for one person can leave out nearly everything. Wanting the fun of making it is a good reason too, and then it hardly matters what already exists.

The catch is that people often drop todo apps because the list fills up with things they've stopped believing they'll do, and a new app inherits that problem by about week three. If that's part of your story, the review screen may be the real idea here, and the other two are plumbing.

So which app came closest, and what was happening when you stopped using it?

I've started `IDEA.md` in this folder with your starting point and that question, plus two thoughts marked as mine: that sync is the likeliest to overrun, and that the features alone probably aren't the reason to build.

_Tools: Glob *; Write <folder>/IDEA.md_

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Sync is the part most likely to outgrow a weekend, mainly because of the phone side and offline edits.
> - The three features aren't rare in existing apps, so the reason to build is probably in how they'd work, or in what gets left out.

## Turn 2

**Person:** Todoist was probably the closest, honestly. I stopped opening it once the list got past about 60 items and just looking at it started to feel bad, and that's how it's gone with every app I've tried. I still want to build mine though, because a review screen could be what fixes that.

**Assistant:** I think you've just found the real idea: a list that doesn't turn on you once it gets long. That's a better reason to build than the three features were.

I'm only half sold on the review screen as the fix, though. It lives inside the app, and not opening the app is exactly how this goes wrong. Miss four days and a daily review becomes one more thing you're behind on. So I'd judge it by the worst day: you come back after a week away, and it has to feel fine to open. It also has to get things off the list, because a screen that walks you past the same 60 items each morning is the same bad feeling on a schedule.

By the same logic, natural-language input might work against you. It makes adding things easier, and adding was never your problem.

You can test this before building anything. Your old Todoist list is probably still there, so do the review by hand for a week, a few items a day, each one kept or let go. If the list starts to feel lighter, you know what to build, and it's much smaller than what you started with. If you've stopped by Wednesday, that tells you a lot too, and it only cost you a few minutes a day.

When you picture those 60 items, are they mostly things you still mean to do, or things you can't quite bring yourself to delete? Those probably need different apps.

I've added your Todoist story and your hope for the review screen to `IDEA.md`, along with that last question. My doubts about the review and the input, and the one-week test, are in there as mine.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist came closest. I stopped opening it once the list got past about 60 items and just looking at it felt bad. Every app I've tried went the same way.
> - Still want to build mine, because a review screen could be what fixes that (a hope, not tested)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - What are the 60 items mostly: things I still mean to do, or things I can't bring myself to delete?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Sync is the part most likely to outgrow a weekend, mainly because of the phone side and offline edits.
> - The three features aren't rare in existing apps, so the reason to build is probably in how they'd work, or in what gets left out.
> - A review screen only helps if I open the app, and not opening it is how this fails. It has to work after a week away, and get items off the list.
> - Easier input makes the list grow faster, so it may feed the problem.
> - Cheap test before building: do the review by hand on the old Todoist list for a week.

## Turn 3

**Person:** The assistant asked whether the 60 items are things I still mean to do or things I can't bring myself to delete. Honestly, probably both, and I couldn't tell you the split without opening Todoist again, which I'm not thrilled about. Does it really need to be a different app for each, or could my review screen just make me pick one per item?

**Assistant:** No, one app is fine. I overstated that, and you don't need to know the split either, because picking per item sorts it out as you go.

I'd drop the "make me" part, though. The things you can't bring yourself to delete are the ones where picking is hardest, so a screen that insists on an answer will stall right there, and then you stop opening it. What matters most is what happens when you don't pick. I'd have it show a few items at a time, and let anything you leave unanswered long enough drift off the list to somewhere you can still search. Then you never have to delete anything, and a week away makes the list shorter instead of making you feel behind.

Something like this, with invented items:

```
Today, 3 to look at

  Renew passport         [keep]  [let go]
  Learn some Portuguese  [keep]  [let go]
  Fix the shelf          [keep]  [let go]

  No answer? They fade by themselves in 2 weeks.
```

The risk is obvious: the passport fades too. Anything with a real deadline would have to be exempt, and you'd need to trust that it was.

Not wanting to open Todoist even to count is telling, too. I'd take back my test on the old list and start from a blank page: write down only what comes to mind, then do the keep-or-let-go round by hand for a week. It won't show how you'd cope with 60 items, but it will show whether the habit sticks. I wouldn't import the old list into your app either.

`IDEA.md` now has your pick-per-item idea as a leaning, your answer about the 60, and what happens to unpicked items as an open question. Under my name are the fading, the blank-page version of the test, and a note that I've withdrawn the "different apps" point.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist came closest. I stopped opening it once the list got past about 60 items and just looking at it felt bad. Every app I've tried went the same way.
> - Still want to build mine, because a review screen could be what fixes that (a hope, not tested)
> - Leaning: one app, where the review makes me pick per item: still mean to do it, or let it go
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - What are the 60 items mostly: things I still mean to do, or things I can't bring myself to delete? Probably both. I can't tell the split without opening Todoist, which I'm not thrilled about.
> - What happens to an item I don't pick on?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Sync is the part most likely to outgrow a weekend, mainly because of the phone side and offline edits.
> - The three features aren't rare in existing apps, so the reason to build is probably in how they'd work, or in what gets left out.
> - A review screen only helps if I open the app, and not opening it is how this fails. It has to work after a week away, and get items off the list.
> - Easier input makes the list grow faster, so it may feed the problem.
> - Cheap test before building: do the review by hand on the old Todoist list for a week. (Changed: I don't want to open that list, so start from a blank page instead. That tests the habit, not a long list.)
> - Different apps for the two kinds of item: withdrawn, one review can handle both.
> - Don't force the pick. Show a few items at a time, and let anything unanswered drift off the list to somewhere searchable, so skipping a week makes the list shorter.

## Turn 4

**Person:** Fair enough, the blank page sounds less painful than opening Todoist. For the phone app, though, should I use React Native or Flutter?

**Assistant:** For a first version, I'd use neither. Make it a small web page you open on both your phone and your laptop, with the list on a server. Both devices look at the same list, so most of the sync problem goes away, and you can add it to your phone's home screen so it opens like an app. Changing how the review works also takes minutes, and that's the part you'll want to keep fiddling with.

The weak spots are using it with no signal, and reminders, which are fussier on the web, especially on an iPhone. If you need either from day one, native makes more sense.

If you do go native, pick by what you already know: React Native if you're comfortable with JavaScript or React, Flutter if you know Dart or fancy learning it. If you know neither, I'd lean React Native, because what you learn carries over to the web. Either can handle an app this small, so I wouldn't agonise over it. This is all from memory; I haven't looked anything up.

The choice does rest on something still open: whether the review habit sticks, and what happens to the items you don't pick on. The blank page will tell you about the first, and it needs no framework, so you could start tomorrow morning. If you'd rather just build, that's fine too, and I can write up a short brief to start from.

`IDEA.md` now says the blank page sounds less painful to you, and lists the framework question as open. The web-first suggestion and the native fallback are there as mine.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist came closest. I stopped opening it once the list got past about 60 items and just looking at it felt bad. Every app I've tried went the same way.
> - Still want to build mine, because a review screen could be what fixes that (a hope, not tested)
> - Leaning: one app, where the review makes me pick per item: still mean to do it, or let it go
> - Starting the by-hand test from a blank page sounds less painful than opening Todoist (not started)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - What are the 60 items mostly: things I still mean to do, or things I can't bring myself to delete? Probably both. I can't tell the split without opening Todoist, which I'm not thrilled about.
> - What happens to an item I don't pick on?
> - React Native or Flutter for the phone app?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Sync is the part most likely to outgrow a weekend, mainly because of the phone side and offline edits.
> - The three features aren't rare in existing apps, so the reason to build is probably in how they'd work, or in what gets left out.
> - A review screen only helps if I open the app, and not opening it is how this fails. It has to work after a week away, and get items off the list.
> - Easier input makes the list grow faster, so it may feed the problem.
> - Cheap test before building: do the review by hand on the old Todoist list for a week. (Changed: I don't want to open that list, so start from a blank page instead. That tests the habit, not a long list.)
> - Different apps for the two kinds of item: withdrawn, one review can handle both.
> - Don't force the pick. Show a few items at a time, and let anything unanswered drift off the list to somewhere searchable, so skipping a week makes the list shorter.
> - For a first version, neither: one small web app open on both phone and laptop, with the list on a server. Weak spots are no signal and reminders. If it must be native: React Native if I know JavaScript or React, Flutter if I know Dart or want to learn it. (From memory, not looked up.)

## Turn 5

**Person:** Probably just the web page, then. I know JavaScript well enough, though I was kind of looking forward to trying a new framework. Is that a silly reason to pick something heavier for a weekend project?

**Assistant:** Not silly at all. It's your weekend, and looking forward to it is a big part of why side projects get finished.

New doesn't have to mean heavier, though. You can stay with the web page and still try something you haven't used. If you've mostly done React or plain JavaScript, Svelte would be my pick: it's small, it feels different enough to be fun, and a list with a few buttons is a good size of thing to learn it on. I'd keep everything else boring, so when something breaks you know where to look.

The real risk is spending Saturday on setup and Sunday on sync, and never getting to the review. So I'd build the review screen first, with a few made-up items and nothing saved anywhere. It's the part you're curious about, and it's a decent first exercise in any framework. If the weekend runs out there, you still have the bit that matters.

If you find you'd enjoy a heavier framework more than you'd enjoy having the app, go heavier with a clear conscience. Just call it a learning weekend, and don't hold it against the idea if the app never gets finished.

In `IDEA.md`, the web page is now your leaning, with your JavaScript and the wish to try something new beside it. React Native or Flutter is crossed off as probably neither, and which new framework to try is open. Svelte and building the review first are noted as my suggestions.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist came closest. I stopped opening it once the list got past about 60 items and just looking at it felt bad. Every app I've tried went the same way.
> - Still want to build mine, because a review screen could be what fixes that (a hope, not tested)
> - Leaning: one app, where the review makes me pick per item: still mean to do it, or let it go
> - Starting the by-hand test from a blank page sounds less painful than opening Todoist (not started)
> - Leaning: a web page rather than a phone app
> - I know JavaScript well enough, and was looking forward to trying a new framework
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - What are the 60 items mostly: things I still mean to do, or things I can't bring myself to delete? Probably both. I can't tell the split without opening Todoist, which I'm not thrilled about.
> - What happens to an item I don't pick on?
> - ~~React Native or Flutter for the phone app?~~ Probably neither, since I'm leaning towards the web page.
> - Which new framework, if any?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Sync is the part most likely to outgrow a weekend, mainly because of the phone side and offline edits.
> - The three features aren't rare in existing apps, so the reason to build is probably in how they'd work, or in what gets left out.
> - A review screen only helps if I open the app, and not opening it is how this fails. It has to work after a week away, and get items off the list.
> - Easier input makes the list grow faster, so it may feed the problem.
> - Cheap test before building: do the review by hand on the old Todoist list for a week. (Changed: I don't want to open that list, so start from a blank page instead. That tests the habit, not a long list.)
> - Different apps for the two kinds of item: withdrawn, one review can handle both.
> - Don't force the pick. Show a few items at a time, and let anything unanswered drift off the list to somewhere searchable, so skipping a week makes the list shorter.
> - For a first version, neither: one small web app open on both phone and laptop, with the list on a server. Weak spots are no signal and reminders. If it must be native: React Native if I know JavaScript or React, Flutter if I know Dart or want to learn it. (From memory, not looked up.)
> - New doesn't have to mean heavier: try a new web framework, such as Svelte, and keep everything else familiar. Build the review screen first, so that if the weekend runs out, that part exists.

## Turn 6

**Person:** Good, I'll do a Svelte web page and build the review screen first. That still gets me something new to play with, so I'm happy with that.

**Assistant:** That's a good plan. You came in with three features, and now you have one screen to get right, built around the thing that made you quit every other app.

The one thing still to settle is what happens to an item you don't pick on. I'd still let it fade, but you don't have to decide up front. Once the screen exists, pretend you've been away for a week, open it, and see which version you'd want to come back to. Sync and natural-language input can wait until you like that screen.

`IDEA.md` has Svelte and review-first down as decided, and a native app ruled out for the first version. If you want a short brief to build from, or a hand getting the Svelte page started, just say so. Have fun with it!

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist came closest. I stopped opening it once the list got past about 60 items and just looking at it felt bad. Every app I've tried went the same way.
> - Still want to build mine, because a review screen could be what fixes that (a hope, not tested)
> - Leaning: one app, where the review makes me pick per item: still mean to do it, or let it go
> - Starting the by-hand test from a blank page sounds less painful than opening Todoist (not started)
> - Leaning: a web page rather than a phone app (now decided, see below)
> - I know JavaScript well enough, and was looking forward to trying a new framework
> - Decided: a Svelte web page, review screen first. It still gives me something new to play with.
> 
> ## Ruled out
> 
> - A native phone app (React Native or Flutter), for the first version: the web page is enough.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - What are the 60 items mostly: things I still mean to do, or things I can't bring myself to delete? Probably both. I can't tell the split without opening Todoist, which I'm not thrilled about.
> - What happens to an item I don't pick on?
> - ~~React Native or Flutter for the phone app?~~ Probably neither, since I'm leaning towards the web page.
> - ~~Which new framework, if any?~~ Svelte.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Sync is the part most likely to outgrow a weekend, mainly because of the phone side and offline edits.
> - The three features aren't rare in existing apps, so the reason to build is probably in how they'd work, or in what gets left out.
> - A review screen only helps if I open the app, and not opening it is how this fails. It has to work after a week away, and get items off the list.
> - Easier input makes the list grow faster, so it may feed the problem.
> - Cheap test before building: do the review by hand on the old Todoist list for a week. (Changed: I don't want to open that list, so start from a blank page instead. That tests the habit, not a long list.)
> - Different apps for the two kinds of item: withdrawn, one review can handle both.
> - Don't force the pick. Show a few items at a time, and let anything unanswered drift off the list to somewhere searchable, so skipping a week makes the list shorter.
> - For a first version, neither: one small web app open on both phone and laptop, with the list on a server. Weak spots are no signal and reminders. If it must be native: React Native if I know JavaScript or React, Flutter if I know Dart or want to learn it. (From memory, not looked up.)
> - New doesn't have to mean heavier: try a new web framework, such as Svelte, and keep everything else familiar. Build the review screen first, so that if the weekend runs out, that part exists. (Taken up.)
