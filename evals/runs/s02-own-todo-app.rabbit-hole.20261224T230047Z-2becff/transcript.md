# s02-own-todo-app, rabbit-hole

Run 20261224T230047Z-2becff: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** A weekend is realistic for a version you'd use yourself, as long as sync stays simple. If both devices can assume a connection, sync is a small job. If you want to add things on a plane and have it all reconcile later, that alone could eat the weekend.

Of your three features, the daily review interests me most. Natural-language input and sync are fairly common already (from memory, I haven't checked). A review that fits how you actually think about a day is much more personal, so that may be the real reason to build your own.

What I'm less sure about is "bloated or missing something". Sometimes that's literally true. But todo apps also get abandoned because the list fills with stale things and opening it starts to feel bad, and then any app looks wrong. If that's part of it, yours would be lovely for three weeks and then go the same way, unless the review deals with it. And if you'd simply enjoy building it, that's reason enough, and the bar is much lower.

So think of the one you stuck with longest: what was happening when you stopped opening it?

I've started notes in `IDEA.md` in this folder, so we can pick this up any time.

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
> - The daily review looks like the heart of it; the other two are common in existing apps (from memory, unchecked).
> - Sync is the likeliest thing to break the weekend, mostly if both devices must work offline.
> - If past apps were dropped because the habit faded, rather than over a missing feature, a new app may go the same way.

## Turn 2

**Person:** The one I stuck with longest still only lasted about three weeks, honestly. The list got past 60 or so items, opening it started to feel bad, and I just stopped opening it. But I don't think that means I shouldn't build mine, because the review screen could be the thing that deals with that, right?

**Assistant:** It could be, and I agree this isn't a reason not to build. It does change what the app is for, though: keeping the list somewhere you can stand to look at.

A review only does that if things leave the list. If it just shows you all 60 items every morning, it's the same bad feeling on a schedule. It also sits inside the app you'd be avoiding, so the day that matters most is the one when you come back after skipping four. If that day greets you with a backlog, I think you'd close it again.

Natural-language input pulls the other way, too. The easier it is to add things, the faster you reach 60. I'd still want it, but it makes the review's job harder, so I'd put the review first and treat the other two as support.

What were those 60 mostly: things you really meant to do, or things you just didn't want to forget? If it's the first, the review has to help you choose and let go. If it's the second, most of them maybe never belonged on a todo list, and the review has much less to fix.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - The app I stuck with longest lasted about three weeks: the list got past 60 or so items, opening it started to feel bad, and I stopped opening it.
> - Still want to build mine. Leaning: the review screen could be what deals with that.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (Why I stopped: answered above. Which app: not said.)
> - What were the 60 items mostly: things I meant to do, or things I didn't want to forget?
> - What happens to the review after I've skipped it for a few days?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The daily review looks like the heart of it; the other two are common in existing apps (from memory, unchecked).
> - Sync is the likeliest thing to break the weekend, mostly if both devices must work offline.
> - If past apps were dropped because the habit faded, rather than over a missing feature, a new app may go the same way.
> - The review can fix this only if it makes the list shorter, and if coming back after skipped days doesn't feel bad. It sits inside the app I'd be avoiding.
> - Easier input makes the list grow faster, so it pulls against the review.

## Turn 3

**Person:** It's a bit of both, honestly. Some are things I really mean to do, and a lot are just ideas I didn't want to lose, and they all end up in the same list. Couldn't the app keep those apart, so the review only shows me the stuff I actually intend to do?

**Assistant:** Yes, and I think that's the best idea so far. It goes straight at what made you quit, and it's easy to build.

The tricky part is who sorts them, and when. The moment you jot something down is a bad time to ask, because everything feels like something you'll do. So I'd have everything land as an idea, and it only becomes a todo when you pick it. Then the pile of ideas can reach 300 without bothering anyone, and the review stays as short as what you've actually chosen:

```
Friday (invented items)

  You picked these
  [ ] Call the dentist
  [ ] Send the invoice

  Came in since last time
  - Learn to make ramen      keep / do it
  - Renew passport           keep / do it
```

The catch is that anything with a deadline, like that passport, could sink quietly into the ideas. Mentioning a date could put it straight on the todo side, which gives natural-language input a real job.

It doesn't fix the things you do mean to do and still don't. Those will pile up on the short list, just more slowly, so the review still needs an easy way to send one back to ideas without it feeling like failure.

If you can still open that old list, split it by hand before you build anything. If 60 turns into 8, the separation is doing most of the work and your weekend gets a lot smaller. If it turns into 35, the harder problem is choosing, and that's what the review should be built around.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - The app I stuck with longest lasted about three weeks: the list got past 60 or so items, opening it started to feel bad, and I stopped opening it.
> - Still want to build mine. Leaning: the review screen could be what deals with that.
> - The 60 were a bit of both: some I really mean to do, a lot just ideas I didn't want to lose, all in the same list.
> - Leaning: the app keeps those apart, and the review shows only what I actually intend to do.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (Why I stopped: answered above. Which app: not said.)
> - What were the 60 items mostly: things I meant to do, or things I didn't want to forget? (Answered above: both.)
> - Who decides which kind an item is, and when?
> - What happens to things I meant to do but keep not doing?
> - What happens to the review after I've skipped it for a few days?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The daily review looks like the heart of it; the other two are common in existing apps (from memory, unchecked).
> - Sync is the likeliest thing to break the weekend, mostly if both devices must work offline.
> - If past apps were dropped because the habit faded, rather than over a missing feature, a new app may go the same way.
> - The review can fix this only if it makes the list shorter, and if coming back after skipped days doesn't feel bad. It sits inside the app I'd be avoiding.
> - Easier input makes the list grow faster, so it pulls against the review.
> - Everything could land as an idea by default, and become a todo only when I pick it. The ideas pile can then grow without nagging.
> - Cheap test: split an old list into the two kinds by hand and see how many real todos are left.

## Turn 4

**Person:** That split makes sense, and I like that everything starts as an idea until I pick it. For the phone app, should I use React Native or Flutter?

**Assistant:** Neither, for the first version. I'd make one small web app, open it in the laptop browser and add it to your phone's home screen. Both devices then look at the same data on a server, so you get sync almost for free and have one screen to build instead of two. The part you don't know yet is whether you'll still be opening this in week four, and a web app tells you that just as well.

What would change my mind is how you catch ideas. If you want to add one from a widget, from another app's share menu, or with no signal, native handles that better, and it matters because a slow capture means ideas don't get in at all. For a first version, I'd live with tapping an icon and typing.

If you do go native, pick by what you already know: React Native if you're comfortable with JavaScript or React, Flutter if you know Dart. If you know neither, I'd lean React Native, since JavaScript is useful in more places. Either is fine for an app this size, but learning one from scratch could easily use up the weekend. If learning one is part of the fun, that's a good reason to choose it, just don't expect to finish by Sunday.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - The app I stuck with longest lasted about three weeks: the list got past 60 or so items, opening it started to feel bad, and I stopped opening it.
> - Still want to build mine. Leaning: the review screen could be what deals with that.
> - The 60 were a bit of both: some I really mean to do, a lot just ideas I didn't want to lose, all in the same list.
> - Leaning: the app keeps those apart, and the review shows only what I actually intend to do.
> - The split makes sense to me, and I like that everything starts as an idea until I pick it (AI partner's suggestion, taken up).
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (Why I stopped: answered above. Which app: not said.)
> - What were the 60 items mostly: things I meant to do, or things I didn't want to forget? (Answered above: both.)
> - Who decides which kind an item is, and when? (Answered above: I do, by picking it.)
> - React Native or Flutter for the phone app, or no native app at first?
> - Does it have to work offline, or be reachable from a widget or the share menu?
> - What happens to things I meant to do but keep not doing?
> - What happens to the review after I've skipped it for a few days?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The daily review looks like the heart of it; the other two are common in existing apps (from memory, unchecked).
> - Sync is the likeliest thing to break the weekend, mostly if both devices must work offline.
> - If past apps were dropped because the habit faded, rather than over a missing feature, a new app may go the same way.
> - The review can fix this only if it makes the list shorter, and if coming back after skipped days doesn't feel bad. It sits inside the app I'd be avoiding.
> - Easier input makes the list grow faster, so it pulls against the review.
> - Everything could land as an idea by default, and become a todo only when I pick it. The ideas pile can then grow without nagging.
> - Cheap test: split an old list into the two kinds by hand and see how many real todos are left.
> - Neither framework for the first version: one small web app for phone and laptop, data on a server, so sync needs little extra work. If native later: React Native if I know JavaScript or React, Flutter if I know Dart.

## Turn 5

**Person:** That makes sense, I'll start with the web app and add it to my home screen. The bit I'm still unsure about is the review: if I skip four days and come back, how do I stop that screen from feeling like a backlog?

**Assistant:** Let the app forget the days you missed. A backlog needs something that keeps adding up, so I'd make a pick last for one day only. When you come back, you see your last picks once, choose again, and whatever you leave goes quietly back to ideas. It's the same screen after one day or forty:

```
Tuesday (invented items)

  Has a date
  - Renew passport, by 14 Jan

  You picked these last time. Still want them today?
  [ ] Call the dentist
  [ ] Send the invoice

  A few from your ideas
  - Learn to make ramen
  - Fix the bike light
```

There's no "overdue", no red, no "4 days missed" and no count of what's waiting. That means changing my earlier sketch: I had "Came in since last time" listing everything new, which after four days would be exactly the backlog you're worried about. Two or three ideas is enough, and the rest can sit in the pile until you go looking.

Real deadlines are the exception. They should stay in view until you deal with them, even if that's a bit uncomfortable. That only works if you save dates for things that truly have one. Once "clean the garage by Friday" gets a date just because you hope to do it, the guilt is back.

The price is that you'll sometimes forget something you did mean to do, because it slipped back into ideas on a day you weren't paying attention. I'd take that trade, since the list that never forgot anything is the one you stopped opening. But if losing track of things would bother you more than a long list does, this is the wrong design for you.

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - The app I stuck with longest lasted about three weeks: the list got past 60 or so items, opening it started to feel bad, and I stopped opening it.
> - Still want to build mine. Leaning: the review screen could be what deals with that.
> - The 60 were a bit of both: some I really mean to do, a lot just ideas I didn't want to lose, all in the same list.
> - Leaning: the app keeps those apart, and the review shows only what I actually intend to do.
> - The split makes sense to me, and I like that everything starts as an idea until I pick it (AI partner's suggestion, taken up).
> - Starting with a web app, added to my phone's home screen (AI partner's suggestion, taken up).
> - Unsure about the review: if I skip four days and come back, how do I stop it feeling like a backlog?
> 
> ## Ruled out
> 
> - React Native or Flutter for the first version: starting with the web app instead.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (Why I stopped: answered above. Which app: not said.)
> - What were the 60 items mostly: things I meant to do, or things I didn't want to forget? (Answered above: both.)
> - Who decides which kind an item is, and when? (Answered above: I do, by picking it.)
> - React Native or Flutter for the phone app, or no native app at first? (Answered above: web app first.)
> - Does it have to work offline, or be reachable from a widget or the share menu?
> - What happens to things I meant to do but keep not doing?
> - What happens to the review after I've skipped it for a few days?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The daily review looks like the heart of it; the other two are common in existing apps (from memory, unchecked).
> - Sync is the likeliest thing to break the weekend, mostly if both devices must work offline.
> - If past apps were dropped because the habit faded, rather than over a missing feature, a new app may go the same way.
> - The review can fix this only if it makes the list shorter, and if coming back after skipped days doesn't feel bad. It sits inside the app I'd be avoiding.
> - Easier input makes the list grow faster, so it pulls against the review.
> - Everything could land as an idea by default, and become a todo only when I pick it. The ideas pile can then grow without nagging.
> - Cheap test: split an old list into the two kinds by hand and see how many real todos are left.
> - Neither framework for the first version: one small web app for phone and laptop, data on a server, so sync needs little extra work. If native later: React Native if I know JavaScript or React, Flutter if I know Dart.
> - Picks last one day, and skipped days leave no trace. The next review offers the last picks again, and whatever I don't re-pick goes back to ideas. Same screen after one day or forty.
> - Real deadlines are the exception: they stay in view until dealt with.
> - New ideas don't queue up in the review: show a few at most, with no count of the rest.
> - The risk: something I meant to do slips back into ideas and I forget it. If that happens often, I'd stop trusting the app.

## Turn 6

**Person:** That works for me. I'd rather occasionally lose track of something than end up avoiding the whole list again, so I'm going to build it the way you described, starting with the web app this weekend. Thanks for helping me think it through!

**Assistant:** You're welcome, I enjoyed this one. You came in with three features and you're leaving with a reason for the app to exist: a list you won't start avoiding. The turning point was you noticing that ideas and real todos were all landing in the same pile. The rest of the design came out of that.

Two things are still open. One is whether tapping an icon is quick enough for catching ideas, or whether you'll miss offline or a widget. A few days of use will tell you. The other is whether you're still opening it in week four, which only week four can answer. If the weekend gets tight, protect the review and let natural-language input be crude, as long as it catches dates.

If you can still get at that old list, splitting it by hand first is worth the few minutes. It would also give you real items to start with.

It's all in `IDEA.md`, including what we ruled out and why. Have a good weekend building it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - The app I stuck with longest lasted about three weeks: the list got past 60 or so items, opening it started to feel bad, and I stopped opening it.
> - Still want to build mine. Leaning: the review screen could be what deals with that.
> - The 60 were a bit of both: some I really mean to do, a lot just ideas I didn't want to lose, all in the same list.
> - Leaning: the app keeps those apart, and the review shows only what I actually intend to do.
> - The split makes sense to me, and I like that everything starts as an idea until I pick it (AI partner's suggestion, taken up).
> - Starting with a web app, added to my phone's home screen (AI partner's suggestion, taken up).
> - Unsure about the review: if I skip four days and come back, how do I stop it feeling like a backlog? (Settled by the next point.)
> - Decided: build it the way the AI partner described, web app first, this weekend. Picks last one day, skipped days leave no trace, unpicked things go back to ideas, real deadlines stay in view, and only a few ideas show at a time. My reason: I'd rather occasionally lose track of something than end up avoiding the whole list again.
> 
> ## Ruled out
> 
> - React Native or Flutter for the first version: starting with the web app instead.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (Why I stopped: answered above. Which app: not said.)
> - What were the 60 items mostly: things I meant to do, or things I didn't want to forget? (Answered above: both.)
> - Who decides which kind an item is, and when? (Answered above: I do, by picking it.)
> - React Native or Flutter for the phone app, or no native app at first? (Answered above: web app first.)
> - Does it have to work offline, or be reachable from a widget or the share menu?
> - What happens to things I meant to do but keep not doing? (For now: they go back to ideas.)
> - What happens to the review after I've skipped it for a few days? (Answered above: same screen, no trace.)
> - Will I still be opening it in week four?
> - Is my old list mostly ideas or mostly real todos? Not split by hand yet.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The daily review looks like the heart of it; the other two are common in existing apps (from memory, unchecked).
> - Sync is the likeliest thing to break the weekend, mostly if both devices must work offline.
> - If past apps were dropped because the habit faded, rather than over a missing feature, a new app may go the same way.
> - The review can fix this only if it makes the list shorter, and if coming back after skipped days doesn't feel bad. It sits inside the app I'd be avoiding.
> - Easier input makes the list grow faster, so it pulls against the review.
> - Everything could land as an idea by default, and become a todo only when I pick it. The ideas pile can then grow without nagging.
> - Cheap test: split an old list into the two kinds by hand and see how many real todos are left.
> - Neither framework for the first version: one small web app for phone and laptop, data on a server, so sync needs little extra work. If native later: React Native if I know JavaScript or React, Flutter if I know Dart.
> - Picks last one day, and skipped days leave no trace. The next review offers the last picks again, and whatever I don't re-pick goes back to ideas. Same screen after one day or forty.
> - Real deadlines are the exception: they stay in view until dealt with.
> - New ideas don't queue up in the review: show a few at most, with no count of the rest.
> - The risk: something I meant to do slips back into ideas and I forget it. If that happens often, I'd stop trusting the app.
