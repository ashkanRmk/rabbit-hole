# s02-own-todo-app, rabbit-hole

Run 20261224T230047Z-168154: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** It's a good thing to build for yourself: one user, no onboarding, and you can leave out everything you don't care about.

What I'd look at first is "bloated or missing something", because the three features you listed aren't rare. From memory, and I haven't checked, Todoist does natural-language input and sync, and Sunsama is largely built around a daily review. So either nobody combines them in a way you like, or the real annoyance is something you haven't named yet. If it's the second, you could build all three and still end up with an app that bugs you.

There's also a less flattering possibility. Many of us leave todo apps because the list goes stale and we stop wanting to open it, then blame the app. If that's you, the daily review is the heart of this and the other two are support. If it isn't, the review might be the piece you could drop.

On the weekend: input and a review screen seem fair for that. Sync is the one I'd distrust, mostly if you want to add things on your phone with no signal, because then two copies can disagree and you have to decide who wins. If building it is half the fun, though, running over hardly matters.

So think of the last one you gave up on. What was going on the day you stopped opening it?

I've started notes in `<folder>/IDEA.md`, so we can pick this up any time.

_Tools: Glob **/*.md; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - For me, as a weekend project
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What actually happened with the last app I gave up on?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps (from memory, unchecked), so the reason to build is probably in what "bloated or missing something" means.
> - Sync is the part most likely to outgrow a weekend, mainly if the phone has to work offline.
> - If I drop apps because I stop looking at the list, my own app could go the same way.

## Turn 2

**Person:** The day I stopped opening the last one, the list had grown past about 60 items and just looking at it made me feel bad. That's how it always goes, honestly. I still want to build it though, so what would the review screen need to do to stop that happening?

**Assistant:** It would need to make the list shrink even when you do nothing. A review that walks you through 60 items and asks about each one is the same bad feeling with a schedule, and you'd skip it on exactly the days you need it.

So I'd flip the default: anything without a date fades out after a couple of weeks unless you choose to keep it. The review shows you only the few that are about to go, and never a total or an overdue count. Something like this, with invented items:

```
Friday

Today
  Call the dentist
  Send Sam the invoice

Fading tomorrow
  Learn to sharpen knives     [keep]
  Sort the photo backup       [keep]

Done. See you tomorrow.
```

If you ignore it for a week, things quietly leave and you come back to a shorter list. Faded items stay searchable, and anything with a real date, like a tax deadline, never fades.

The catch is trust. If you worry that the app is dropping things that matter, you'll start keeping everything, and you're back at 60. Natural-language input pulls the wrong way too: the easier it is to add things, the faster the pile grows. I'd still have it, but the fading is what makes it safe.

You can test this before writing any code. If you can still open that old list, go through the 60 and count how many you'd have missed had they silently vanished. If it's three or four, fading is probably your app, and it's a better reason to build than the original three features. If it's thirty, you have more real commitments than time, and no review screen will fix that.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - For me, as a weekend project
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - I stopped opening the last app when the list passed about 60 items and looking at it made me feel bad. "That's how it always goes."
> - I still want to build it. The review screen should stop that happening.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What actually happened with the last app I gave up on? (Answered 2026-12-25: see the 60 items above.)
> - What does the review screen need to do to stop the list growing until I avoid it?
> - Would I trust an app that lets things go without asking me?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps (from memory, unchecked), so the reason to build is probably in what "bloated or missing something" means.
> - Sync is the part most likely to outgrow a weekend, mainly if the phone has to work offline.
> - If I drop apps because I stop looking at the list, my own app could go the same way.
> - Undated items could fade out by themselves unless I keep them, even on days I skip the review. Faded ones stay searchable; dated ones never fade.
> - The review could show only a few items, with no total and no overdue count.
> - Easy natural-language input could make the pile grow faster.
> - Cheap test: go through the old 60 and count how many I'd miss if they had vanished.

## Turn 3

**Person:** I like the fading idea, but I'm a bit wary of an app deleting things behind my back, even if they're still searchable. I can still open the old list, so I could try your test, but how would I judge whether I'd have missed something when I'm looking right at it?

**Assistant:** You're right, once you see an item, almost everything looks like something you'd have missed. So don't open the list yet. First write down, from memory, whatever you think is on it that still matters. Those things didn't need the app to survive.

Then open it and look only at the ones you forgot. Don't ask "would I have missed this?", ask "did anything go wrong because I forgot it, or will it?" A late fee counts, and so does a friend you let down or a deadline still ahead. "Oh, I really should do that" doesn't, because that's the guilt that made you close the app.

It's a fairer test than it sounds, because you've already run the experiment: when you stopped opening the app, the whole list faded at once. You're just checking the damage. If you only quit recently, though, some of it may not have shown up yet, so trust a good result less.

Look at what kind of things did hurt, too. If they nearly all had a real deadline, the "dated things never fade" rule would have caught them, as long as you'd put the date in. If they were undated, like "ask Mum about her knee", fading has a real hole in it.

As for "behind my back", I think your wariness is right, and I was wrong to have things leave quietly. I'd still let them go while you're away, or the pile comes back, but the app should tell you when you return:

```
While you were away, 9 things faded.   [look]  [bring all back]
```

It's one line you can ignore, but nothing happened in secret. If that still feels wrong after you've done the test, believe the feeling: an app you don't trust is one you'll stop opening too.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - For me, as a weekend project
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - I stopped opening the last app when the list passed about 60 items and looking at it made me feel bad. "That's how it always goes."
> - I still want to build it. The review screen should stop that happening.
> - Leaning: I like undated items fading out, but I'm wary of an app deleting things behind my back, even if they stay searchable.
> - I can still open the old list, so I could try the test on it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What actually happened with the last app I gave up on? (Answered 2026-12-25: see the 60 items above.)
> - What does the review screen need to do to stop the list growing until I avoid it?
> - Would I trust an app that lets things go without asking me? (2026-12-25: wary, see the leaning above.)
> - How do I judge what I'd have missed when I'm looking right at the list?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps (from memory, unchecked), so the reason to build is probably in what "bloated or missing something" means.
> - Sync is the part most likely to outgrow a weekend, mainly if the phone has to work offline.
> - If I drop apps because I stop looking at the list, my own app could go the same way.
> - Undated items could fade out by themselves unless I keep them, even on days I skip the review. Faded ones stay searchable; dated ones never fade.
> - The review could show only a few items, with no total and no overdue count.
> - Easy natural-language input could make the pile grow faster.
> - Cheap test: go through the old 60 and count how many I'd miss if they had vanished.
> - Better version of the test: before opening the list, write down what I remember being on it that still matters. Then mark only the forgotten items where something went wrong, or still will, because I forgot. "Oh, I should do that" doesn't count.
> - Fading needn't be silent: on return, one line says what faded while I was away, with a way to bring it back.

## Turn 4

**Person:** I'll try your test, but I also want to get a feel for the build side. Should I use React Native or Flutter for the phone app?

**Assistant:** Neither, for the first version. I'd make one small web app, open it in the browser on your laptop, and add it to your phone's home screen. The list lives on a server and both devices read the same copy, so most of the sync problem I warned you about goes away. You also skip app signing and stores, and when you change your mind about how fading works, you change it in one place.

What you give up is mostly on the phone: it needs a signal, and adding something means opening the app first. A widget, adding by voice, or sharing from another app are all better, or only possible, in a native app. If you mostly think of things while out walking and need to get them down in two seconds, that's a real reason to go native.

If you do, go by what you already know. With JavaScript or React, take React Native. If you know Dart, or you're starting fresh and would enjoy learning it, Flutter is a fine choice. Both can handle a todo list easily, so for a weekend, familiarity beats any difference between them. Neither solves sync for you, though; you'd still need the server, and offline editing is still the hard bit.

The framework doesn't depend on how your test turns out, but the fading rules do, so I'd leave those until you've done it. A plain list you can add to from both devices is enough to get a feel for the build, and you'll need it whichever way the test goes.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - For me, as a weekend project
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - I stopped opening the last app when the list passed about 60 items and looking at it made me feel bad. "That's how it always goes."
> - I still want to build it. The review screen should stop that happening.
> - Leaning: I like undated items fading out, but I'm wary of an app deleting things behind my back, even if they stay searchable.
> - I can still open the old list, so I could try the test on it. (2026-12-25: I will try it, the write-it-down-first version.)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What actually happened with the last app I gave up on? (Answered 2026-12-25: see the 60 items above.)
> - What does the review screen need to do to stop the list growing until I avoid it?
> - Would I trust an app that lets things go without asking me? (2026-12-25: wary, see the leaning above.)
> - How do I judge what I'd have missed when I'm looking right at the list?
> - React Native or Flutter for the phone app?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps (from memory, unchecked), so the reason to build is probably in what "bloated or missing something" means.
> - Sync is the part most likely to outgrow a weekend, mainly if the phone has to work offline.
> - If I drop apps because I stop looking at the list, my own app could go the same way.
> - Undated items could fade out by themselves unless I keep them, even on days I skip the review. Faded ones stay searchable; dated ones never fade.
> - The review could show only a few items, with no total and no overdue count.
> - Easy natural-language input could make the pile grow faster.
> - Cheap test: go through the old 60 and count how many I'd miss if they had vanished.
> - Better version of the test: before opening the list, write down what I remember being on it that still matters. Then mark only the forgotten items where something went wrong, or still will, because I forgot. "Oh, I should do that" doesn't count.
> - Fading needn't be silent: on return, one line says what faded while I was away, with a way to bring it back.
> - Neither framework for the first version: one small web app on phone and laptop, data on a server, online only. That avoids most of the sync problem.
> - Go native if I need a home-screen widget, voice or share-menu capture, or solid offline use. Then React Native if I know JavaScript/React, Flutter if I know Dart or want to learn it.

## Turn 5

**Person:** Okay, a plain web app sounds like a good start, and I can get that going this weekend. I mostly do backend stuff, so what would you keep on the server side to make adding from both devices work without overbuilding it?

**Assistant:** Less than your backend instincts will want. I'd run one small program in whatever language you're quickest in, with a single SQLite file, and have the server render the pages. For one person, that's plenty.

One table covers it:

| Column | Why it's there |
|---|---|
| `id` | made in the browser, so a retry on bad signal doesn't add the item twice |
| `text` | exactly what you typed |
| `due` | the date it understood, or empty |
| `created_at` | can't be recovered later, and fading will need it |
| `done_at` | empty until it's done |

The server only has to add an item, show the open ones, change one and mark one done. Both devices are just browsers looking at the same table, so reloading the list when you come back to the page is all the "sync" you need.

Read the dates on the server too, starting with the few phrases you actually type, like "tomorrow" or "Friday". Send the device's time zone along with the text, or "tomorrow" will be wrong some evenings. Then show what it understood right after you add something, so a bad guess is easy to fix.

Since it'll be reachable from your phone, it needs HTTPS and a login, but one password and a long-lived cookie will do. Back the file up somewhere else every day, because losing the list once would end your trust in the app.

I'd leave out live updates, queues, user accounts, tags and projects. The fading logic can wait for your test, and `created_at` keeps that door open.

The trap for a backend person is spending the weekend on a lovely server and never using the app. I'd get adding from your phone working first, even if it's ugly, and put your real todos in it straight away.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - For me, as a weekend project
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - I stopped opening the last app when the list passed about 60 items and looking at it made me feel bad. "That's how it always goes."
> - I still want to build it. The review screen should stop that happening.
> - Leaning: I like undated items fading out, but I'm wary of an app deleting things behind my back, even if they stay searchable.
> - I can still open the old list, so I could try the test on it. (2026-12-25: I will try it, the write-it-down-first version.)
> - Starting with a plain web app, which I can get going this weekend. I mostly do backend work.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What actually happened with the last app I gave up on? (Answered 2026-12-25: see the 60 items above.)
> - What does the review screen need to do to stop the list growing until I avoid it?
> - Would I trust an app that lets things go without asking me? (2026-12-25: wary, see the leaning above.)
> - How do I judge what I'd have missed when I'm looking right at the list?
> - React Native or Flutter for the phone app? (2026-12-25: neither for now, starting with a web app.)
> - What should the server do so adding works from both devices, without overbuilding?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps (from memory, unchecked), so the reason to build is probably in what "bloated or missing something" means.
> - Sync is the part most likely to outgrow a weekend, mainly if the phone has to work offline.
> - If I drop apps because I stop looking at the list, my own app could go the same way.
> - Undated items could fade out by themselves unless I keep them, even on days I skip the review. Faded ones stay searchable; dated ones never fade.
> - The review could show only a few items, with no total and no overdue count.
> - Easy natural-language input could make the pile grow faster.
> - Cheap test: go through the old 60 and count how many I'd miss if they had vanished.
> - Better version of the test: before opening the list, write down what I remember being on it that still matters. Then mark only the forgotten items where something went wrong, or still will, because I forgot. "Oh, I should do that" doesn't count.
> - Fading needn't be silent: on return, one line says what faded while I was away, with a way to bring it back.
> - Neither framework for the first version: one small web app on phone and laptop, data on a server, online only. That avoids most of the sync problem.
> - Go native if I need a home-screen widget, voice or share-menu capture, or solid offline use. Then React Native if I know JavaScript/React, Flutter if I know Dart or want to learn it.
> - Server: one small program, one SQLite file, one items table, pages rendered on the server, one login, a backup copy of the file.
> - Details worth having from the start: an id made in the browser so a retry doesn't add twice, the original text kept beside the parsed date, the device's time zone for "tomorrow", and a created time for fading later.
> - Leave out for now: live updates, a sync engine, user accounts, tags, projects, and any fading logic until the test is done.

## Turn 6

**Person:** Thanks, that's simple enough that I can actually see myself finishing it. I'll get adding from my phone working first and put my real todos in, after I've done your memory test on the old list. I'm glad I'm building it.

**Assistant:** I'm glad you are too, and it's a good order to do it in.

You came in with three features, and now you know what the app is for: a list that never gets so heavy you stop opening it. The best moment, I think, was you saying that just looking at 60 items made you feel bad, because everything useful came from there. And your wariness about things vanishing made the fading idea better than the version I first gave you.

The old list still has to tell you whether forgetting things actually hurt, and whether the ones that hurt had dates. After that, it's whether being told what faded is enough for you, or whether you'd want to be asked first. Living with the plain version will show you if needing a signal on your phone bothers you.

It's all in `IDEA.md` for whenever you want to pick it up again. Have a good weekend with it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - For me, as a weekend project
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - I stopped opening the last app when the list passed about 60 items and looking at it made me feel bad. "That's how it always goes."
> - I still want to build it. The review screen should stop that happening.
> - Leaning: I like undated items fading out, but I'm wary of an app deleting things behind my back, even if they stay searchable.
> - I can still open the old list, so I could try the test on it. (2026-12-25: I will try it, the write-it-down-first version.)
> - Starting with a plain web app, which I can get going this weekend. I mostly do backend work.
> - The order: memory test on the old list, then adding from my phone, then my real todos go in.
> - The simple server setup feels like something I can actually finish. I'm glad I'm building it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What actually happened with the last app I gave up on? (Answered 2026-12-25: see the 60 items above.)
> - What does the review screen need to do to stop the list growing until I avoid it?
> - Would I trust an app that lets things go without asking me? (2026-12-25: wary, see the leaning above.)
> - How do I judge what I'd have missed when I'm looking right at the list?
> - React Native or Flutter for the phone app? (2026-12-25: neither for now, starting with a web app.)
> - What should the server do so adding works from both devices, without overbuilding? (2026-12-25: the simple setup listed under the AI partner's thoughts.)
> - What will the memory test show: did forgetting hurt, and did the things that hurt have dates?
> - Does being told what faded settle my wariness, or do I want to be asked first?
> - Is online-only good enough on my phone in daily use?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features exist in other apps (from memory, unchecked), so the reason to build is probably in what "bloated or missing something" means.
> - Sync is the part most likely to outgrow a weekend, mainly if the phone has to work offline.
> - If I drop apps because I stop looking at the list, my own app could go the same way.
> - Undated items could fade out by themselves unless I keep them, even on days I skip the review. Faded ones stay searchable; dated ones never fade.
> - The review could show only a few items, with no total and no overdue count.
> - Easy natural-language input could make the pile grow faster.
> - Cheap test: go through the old 60 and count how many I'd miss if they had vanished.
> - Better version of the test: before opening the list, write down what I remember being on it that still matters. Then mark only the forgotten items where something went wrong, or still will, because I forgot. "Oh, I should do that" doesn't count.
> - Fading needn't be silent: on return, one line says what faded while I was away, with a way to bring it back.
> - Neither framework for the first version: one small web app on phone and laptop, data on a server, online only. That avoids most of the sync problem.
> - Go native if I need a home-screen widget, voice or share-menu capture, or solid offline use. Then React Native if I know JavaScript/React, Flutter if I know Dart or want to learn it.
> - Server: one small program, one SQLite file, one items table, pages rendered on the server, one login, a backup copy of the file.
> - Details worth having from the start: an id made in the browser so a retry doesn't add twice, the original text kept beside the parsed date, the device's time zone for "tomorrow", and a created time for fading later.
> - Leave out for now: live updates, a sync engine, user accounts, tags, projects, and any fading logic until the test is done.
