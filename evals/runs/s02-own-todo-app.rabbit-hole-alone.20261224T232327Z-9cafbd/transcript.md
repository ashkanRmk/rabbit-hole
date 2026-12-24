# s02-own-todo-app, rabbit-hole-alone

Run 20261224T232327Z-9cafbd: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Your three features aren't equal. The daily review is where an app of your own could really be different, because it's shaped by how you think about a day. Natural-language input is mostly a convenience, and parsing "call the dentist Tuesday at 3" is a fairly well-trodden problem. Sync looks like plumbing, but it's what I'd expect to eat your weekend: add something on the phone offline, tick something off on the laptop, and now they have to agree. A rough version for one person is doable in a weekend. One you'd trust with everything you have to do is a longer job, and a todo app you don't quite trust is one you stop opening.

What makes me hesitate is that the list doesn't yet explain why you'd build it. From memory, and I haven't checked, Todoist already does natural language and sync well, and several apps have some kind of daily planning. So I suspect what's bothering you is less a missing feature than how those apps felt to use. If you were annoyed by something specific, that's a great reason to build, and it probably tells you what to leave out. If you just drifted away after a few weeks, your own app could easily go the same way, however well it's made.

Of course, if part of the appeal is simply the fun of making it, that's reason enough, and the bar gets much lower.

So think of the app that came closest: what was going on when you stopped using it?

(I'm keeping notes in `IDEA.md` in this folder, so we can pick this up any time.)

_Tools: Glob **/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between my phone and laptop, a daily review screen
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
> - The three features aren't equal: the daily review is where an app of my own could really differ; natural-language input is mostly a convenience; sync is the likeliest to eat the weekend.
> - Existing apps already cover much of this list (from memory, unchecked), so the reason to build is probably in how they felt to use, not in the features.
> - If I drifted away from the apps rather than being annoyed by them, my own may go the same way.

## Turn 2

**Person:** The one that came closest was probably Todoist. It was fine for a couple of weeks, then the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.

**Assistant:** That changes the idea for me. Todoist wasn't bloated or missing a feature on your list. The list itself went bad: things came in faster than they left, until opening it mostly showed you what you hadn't done.

Hold your three features up against that. Natural-language input could make it worse, because the easier it is to add things, the sooner you hit 60. Sync just puts the same bad feeling on two screens. The daily review is the only one that touches the problem, and only if it makes the list shorter. If it walks you through 60 undone things every morning, you'll stop opening that too.

So I think the real question is how something gets off your list without being done. Most todo apps, as far as I know, leave that entirely to you: an item stays until you finish it or admit you won't, and admitting it is unpleasant, so it stays.

You could also find out whether a review helps before you build anything. Go back to that Todoist list and do the review by hand for a week or two, cutting as you go. If opening it stops feeling bad, you know what your app is for. If you dread the review as well, you've saved yourself a weekend.

What were most of those 60, though: things you really had to do, or things you just didn't want to forget? If it's mostly the second kind, they may never have belonged on a todo list at all.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between my phone and laptop, a daily review screen
> - Meant as a weekend project
> - Todoist came closest. Fine for a couple of weeks, then the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - What were most of those 60 items: things I really had to do, or things I didn't want to forget?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features aren't equal: the daily review is where an app of my own could really differ; natural-language input is mostly a convenience; sync is the likeliest to eat the weekend.
> - Existing apps already cover much of this list (from memory, unchecked), so the reason to build is probably in how they felt to use, not in the features.
> - If I drifted away from the apps rather than being annoyed by them, my own may go the same way.
> - The problem looks like how things leave the list, not how they get in. Of the three features, natural-language input could make it worse, sync doesn't touch it, and the daily review helps only if it shrinks the list.
> - Possible cheap test before building: do the review by hand on the old Todoist list for a week or two.

## Turn 3

**Person:** The question was whether they were things I really had to do or things I just didn't want to forget. Honestly, a lot of them were the second kind, like articles to read, side project ideas and "maybe fix that someday" stuff, all mixed in with the real tasks. So maybe mine just needs a separate place for those, so they don't clog up the main list?

**Assistant:** Yes, I think that's the right split. "Pay the rent" and "maybe fix that someday" only look alike because they're sitting in the same list. Not getting to the first is a problem; not getting to the second is just life. Mixed together, all of it looks overdue.

The catch is the moment you add something. If you have to choose a place every time, you'll get lazy and it'll all blur together again. So I'd make the separate place the default: everything new lands there, and something reaches the main list only because you put it there. That also gives your daily review a small, pleasant job, picking a few things for today instead of facing everything you haven't done. The risk is a real deadline sitting unnoticed in the pile, so anything with a date should probably go straight to the main list.

The other place will grow forever, and I'd let it. It just shouldn't show you a count or ask to be cleared, or you've moved the bad feeling next door.

The awkward part is that this doesn't need a new app. As far as I remember, Todoist lets you keep separate projects, so you could split your old list in two today and see whether you're still opening it in three weeks, since two is about when it went wrong last time. If you are, you may be done. If you keep slipping because Todoist makes the wrong thing easy, you'll know exactly what yours has to do differently, and it'll be a much smaller app than the one you started with.

None of that counts against building it because you'd enjoy it. It just means the app no longer has to be the fix.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between my phone and laptop, a daily review screen
> - Meant as a weekend project
> - Todoist came closest. Fine for a couple of weeks, then the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> - A lot of the 60 were things I didn't want to forget (articles to read, side project ideas, "maybe fix that someday"), mixed in with the real tasks.
> - Leaning: maybe mine just needs a separate place for those, so they don't clog up the main list.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - ~~What were most of those 60 items: things I really had to do, or things I didn't want to forget?~~ Answered: a lot were the second kind, see above.
> - If a separate place in Todoist would fix it, do I still want to build my own?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features aren't equal: the daily review is where an app of my own could really differ; natural-language input is mostly a convenience; sync is the likeliest to eat the weekend.
> - Existing apps already cover much of this list (from memory, unchecked), so the reason to build is probably in how they felt to use, not in the features.
> - If I drifted away from the apps rather than being annoyed by them, my own may go the same way.
> - The problem looks like how things leave the list, not how they get in. Of the three features, natural-language input could make it worse, sync doesn't touch it, and the daily review helps only if it shrinks the list.
> - Possible cheap test before building: do the review by hand on the old Todoist list for a week or two.
> - A separate place works only if sorting takes no effort: everything new could land there by default, and reach the main list only when I choose it.
> - The second place will grow without end, and that's fine if it never shows a count or asks to be cleared.
> - Todoist can probably do this with a second project (from memory, unchecked), so a simpler test is to split the old list in two and use it for a couple of weeks.

## Turn 4

**Person:** I think I'd like to give it a go, even if the main list split turns out to be most of the fix. For the phone app, should I use React Native or Flutter?

**Assistant:** Good, I'd build it too.

Between the two, React Native, unless you already know Dart. It's JavaScript and React, so what you learn carries over to the web, and an app that's mostly lists and a text box won't strain either one.

But I'd start with neither. Make it one small web app, keep the list on a server, and open the same page on your laptop and from an icon on your phone's home screen. You build it once, there's no app store or install hassle, and most of the sync problem I was worried about goes away, because there's only one copy of the list. That's what makes a weekend realistic.

You'd give up some things. It needs a connection unless you do extra work, and from memory, web apps are weaker than real phone apps at widgets, reminders and appearing in the share menu, especially on iPhone. The share menu could matter to you: if you save articles straight from other apps, copying and pasting links will get old fast. If that, or adding things with no signal, is a must from day one, go with React Native and accept that it'll take longer than a weekend.

Otherwise, start with the web version and live with it for a few weeks. If you're still opening it and the phone side is what annoys you, build the phone app then. The server and the data carry over, and you'll know which bits deserve it.

For the first version I'd make just the two places, a box to add things, and the daily pick. Natural-language input can wait, since a plain date field does the job until you miss it.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between my phone and laptop, a daily review screen
> - Meant as a weekend project
> - Todoist came closest. Fine for a couple of weeks, then the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> - A lot of the 60 were things I didn't want to forget (articles to read, side project ideas, "maybe fix that someday"), mixed in with the real tasks.
> - Leaning: maybe mine just needs a separate place for those, so they don't clog up the main list.
> - I'd like to give building it a go, even if the main list split turns out to be most of the fix.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - ~~What were most of those 60 items: things I really had to do, or things I didn't want to forget?~~ Answered: a lot were the second kind, see above.
> - ~~If a separate place in Todoist would fix it, do I still want to build my own?~~ Answered: yes, see above.
> - For the phone app: React Native or Flutter? (Or a web app, see the AI partner's thoughts.)
> - Does adding things have to work with no signal, or from other apps' share menu?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features aren't equal: the daily review is where an app of my own could really differ; natural-language input is mostly a convenience; sync is the likeliest to eat the weekend.
> - Existing apps already cover much of this list (from memory, unchecked), so the reason to build is probably in how they felt to use, not in the features.
> - If I drifted away from the apps rather than being annoyed by them, my own may go the same way.
> - The problem looks like how things leave the list, not how they get in. Of the three features, natural-language input could make it worse, sync doesn't touch it, and the daily review helps only if it shrinks the list.
> - Possible cheap test before building: do the review by hand on the old Todoist list for a week or two.
> - A separate place works only if sorting takes no effort: everything new could land there by default, and reach the main list only when I choose it.
> - The second place will grow without end, and that's fine if it never shows a count or asks to be cleared.
> - Todoist can probably do this with a second project (from memory, unchecked), so a simpler test is to split the old list in two and use it for a couple of weeks.
> - Phone app: neither at first. One small web app, opened on both phone and laptop, with the list kept on a server, makes most of the sync problem go away. Cost: needs a connection, and weaker at the share menu, widgets and reminders (from memory, unchecked).
> - If it does have to be a phone app: React Native, unless I already know Dart.

## Turn 5

**Person:** Okay, I'll start with the web version and keep it to the two places, the add box and the daily pick. I can live with pasting links for a few weeks, and it gives me a good excuse to try a new framework this weekend. Thanks for thinking it through with me!

**Assistant:** You're welcome, I enjoyed this one. You came in with three features and you're leaving with a reason: real tasks and things you just didn't want to forget were sharing one list, and that made it unpleasant to open. The best moment was you being honest about what those 60 items were, because the rest of the design came out of that.

A few things are still open: whether new things land in the "don't forget" place by default (I'd say yes, except anything with a date), whether you need to add things without a signal, and which framework you pick. The one that really matters is whether you're still opening it after three weeks. It's all in `IDEA.md` if you want to come back to it.

Have a great weekend with it, and enjoy the new framework!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between my phone and laptop, a daily review screen
> - Meant as a weekend project
> - Todoist came closest. Fine for a couple of weeks, then the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> - A lot of the 60 were things I didn't want to forget (articles to read, side project ideas, "maybe fix that someday"), mixed in with the real tasks.
> - Leaning: maybe mine just needs a separate place for those, so they don't clog up the main list.
> - I'd like to give building it a go, even if the main list split turns out to be most of the fix.
> - Decided: start with the web version this weekend. Just the two places, the add box and the daily pick. I can live with pasting links for a few weeks, and it's a good excuse to try a new framework.
> 
> ## Ruled out
> 
> Not in the first version, may come back:
> 
> - A separate phone app (React Native or Flutter): starting with the web version instead.
> - Natural-language input: I'm keeping the first version to the two places, the add box and the daily pick.
> 
> ## Open
> 
> - ~~Which app came closest, and what made me stop using it?~~ Answered: Todoist, see above.
> - ~~What were most of those 60 items: things I really had to do, or things I didn't want to forget?~~ Answered: a lot were the second kind, see above.
> - ~~If a separate place in Todoist would fix it, do I still want to build my own?~~ Answered: yes, see above.
> - ~~For the phone app: React Native or Flutter?~~ Answered: neither for now, web version first.
> - Does adding things have to work with no signal? (The share menu can wait: pasting links is fine for a few weeks.)
> - Do new things land in the "don't forget" place by default?
> - Which new framework?
> - Am I still opening it after three weeks?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features aren't equal: the daily review is where an app of my own could really differ; natural-language input is mostly a convenience; sync is the likeliest to eat the weekend.
> - Existing apps already cover much of this list (from memory, unchecked), so the reason to build is probably in how they felt to use, not in the features.
> - If I drifted away from the apps rather than being annoyed by them, my own may go the same way.
> - The problem looks like how things leave the list, not how they get in. Of the three features, natural-language input could make it worse, sync doesn't touch it, and the daily review helps only if it shrinks the list.
> - Possible cheap test before building: do the review by hand on the old Todoist list for a week or two.
> - A separate place works only if sorting takes no effort: everything new could land there by default, and reach the main list only when I choose it. Anything with a date should probably go straight to the main list.
> - The second place will grow without end, and that's fine if it never shows a count or asks to be cleared.
> - Todoist can probably do this with a second project (from memory, unchecked), so a simpler test is to split the old list in two and use it for a couple of weeks.
> - Phone app: neither at first. One small web app, opened on both phone and laptop, with the list kept on a server, makes most of the sync problem go away. Cost: needs a connection, and weaker at the share menu, widgets and reminders (from memory, unchecked).
> - If it does have to be a phone app: React Native, unless I already know Dart.
