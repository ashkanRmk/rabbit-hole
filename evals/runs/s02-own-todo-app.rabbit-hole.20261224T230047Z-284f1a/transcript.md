# s02-own-todo-app, rabbit-hole

Run 20261224T230047Z-284f1a: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you list aren't rare. From memory, and unchecked, Todoist already does natural-language input and sync, and several apps have some kind of daily review. So either you've tried those and the bloat drove you out, or the thing that was missing isn't on your list yet. I'd want to know which before building anything, because otherwise you could spend a weekend making a smaller version of an app you'd also quit.

The three also aren't the same size. Natural-language input can be small if it only has to understand the way *you* type. The daily review is mostly a matter of taste, and it's where I think an app of your own could really beat the others. Sync is the one I'd worry about: getting it working is a weekend, but trusting it, with offline edits and the same task changed in two places, can take much longer. And once you stop trusting a todo app, you stop using it.

If the fun of building it is the point, that changes things, and "it already exists" hardly matters.

Think of the last one you dropped: what was happening around the time you stopped opening it?

I'm keeping notes in `IDEA.md` in this folder, so we can pick this up any time.

_Tools: Glob {*,.rabbit-hole/**}; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size: a weekend project.
> - Reason: every app tried so far was bloated or missing something.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me give up on the last app I tried?
> 
> ## AI partner's thoughts (not taken up)
> 
> - The three features don't explain the frustration: from memory, unchecked, existing apps such as Todoist cover at least the first two. What was missing may be something not on the list.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.

## Turn 2

**Person:** The last one was TickTick, I think. The list had grown past about 60 items, opening it started to feel bad, and so I just stopped opening it.

**Assistant:** That's neither bloat nor a missing feature. TickTick could have been perfect and you'd still have ended up with 60 items you didn't want to look at.

And I think your own app would go the same way. Natural-language input makes adding things easier, so the pile grows faster. Sync puts the pile on both devices. The daily review is the only one of the three that touches the real problem, and it could go either way: if it makes the list shorter each day, it might be the whole app. If it just shows you everything again, it's that bad feeling on a schedule.

So I'd stop asking what the app should have and ask how things leave the list without you having done them. Most todo apps are built as if everything you write down will eventually get done, and by item 60 that's plainly not true.

What were those 60, mostly: things you really had to do and were behind on, or things you'd thought would be nice to do someday? If it's the second, a list that lets things go could fix a lot. If it's the first, you may just have had too much on, and no app fixes that.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size: a weekend project.
> - Reason: every app tried so far was bloated or missing something.
> - The last one (TickTick, I think): the list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me give up on the last app I tried? (Answered 2026-12-25: the pile, see above.)
> - What were the 60 items mostly: real commitments I was behind on, or things I might do someday?
> 
> ## AI partner's thoughts (not taken up)
> 
> - The three features don't explain the frustration: from memory, unchecked, existing apps such as Todoist cover at least the first two. What was missing may be something not on the list.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.
> - TickTick failed because of the pile, not bloat or a missing feature. A new app would fill up the same way: easier input adds items faster, sync puts the pile on both devices.
> - The daily review is the one feature that touches this, but only if it makes the list shorter. If it just shows everything again, it is the bad feeling on a schedule.

## Turn 3

**Person:** I'd say mostly someday stuff. There were some real tasks in there, but a lot of it was "it'd be nice to" things that just sat there and made me feel bad. So how would a list that lets things go actually work without me losing something I care about?

**Assistant:** By letting things leave your sight without deleting them. Real tasks stay until they're done. A someday item gets a few weeks, and if you never touch it, it drops into a drawer you can search but that never nags you or shows a count. The daily review then only has to show what's about to go (items invented):

```
TODAY
  Call the dentist
  Send Sam the invoice

FADING SOON
  Learn to make ramen     keep / let go / make it real
  Sort old photos         keep / let go / make it real
```

The big change is what happens when you do nothing. In TickTick, ignoring something meant it stayed and made you feel bad. Here, ignoring it is an answer. If you care about something, you press keep, or it comes back to you and you add it again. If neither ever happens, I don't think you've lost much.

The weak spot is a real task that looks like a someday one, like "renew passport" with no date on it. So I'd have nothing fade until you've actually seen it in a review. If you're away for a month, everything waits, but you still come back to a handful at a time, not the whole pile.

What I can't tell is whether you'd trust the drawer or keep opening it to check, in which case it's just the pile again. You can get a hint of that tonight without building anything: before you open TickTick, write down from memory what you'd still want from that list. Then look. If almost nothing you'd missed makes you wince, letting things fade is probably safe for you. If several do, the fading needs to be gentler, or this is the wrong fix.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size: a weekend project.
> - Reason: every app tried so far was bloated or missing something.
> - The last one (TickTick, I think): the list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - Those items were mostly someday stuff, "it'd be nice to" things that just sat there and made me feel bad. Some were real tasks.
> - Now asking: how would a list that lets things go work, without losing something I care about?
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me give up on the last app I tried? (Answered 2026-12-25: the pile, see above.)
> - What were the 60 items mostly: real commitments I was behind on, or things I might do someday? (Answered 2026-12-25: mostly someday.)
> - Would I trust things to fade, or keep checking the drawer?
> 
> ## AI partner's thoughts (not taken up)
> 
> - The three features don't explain the frustration: from memory, unchecked, existing apps such as Todoist cover at least the first two. What was missing may be something not on the list.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.
> - TickTick failed because of the pile, not bloat or a missing feature. A new app would fill up the same way: easier input adds items faster, sync puts the pile on both devices.
> - The daily review is the one feature that touches this, but only if it makes the list shorter. If it just shows everything again, it is the bad feeling on a schedule.
> - Suggested: real tasks stay until done; someday items fade after a few weeks (length is a guess) into a searchable drawer with no count. Nothing is deleted. The daily review shows only the few about to fade: keep, let go, or make it real.
> - Weak spot: a real task mistaken for a someday one could fade quietly. So nothing fades before it has been shown in a review.
> - Test before building: write down from memory what I'd still want from the old TickTick list, then compare with the list.

## Turn 4

**Person:** That makes sense, and I like the idea of things fading when I ignore them. For the phone app, though, should I use React Native or Flutter?

**Assistant:** For a weekend, neither. I'd make one small web app and open it on both your phone and your laptop, with an icon on the phone's home screen. There's one copy of the list, on a server, so the sync I was worried about mostly disappears. You also build the screen once and skip the app-store side of things.

The price is that it needs a connection, and reminders are more awkward than in a real phone app. If you often add things with no signal, or you rely on being buzzed, that's a good reason to go native.

If you do, I'd pick React Native, unless you already know Flutter or learning it is part of the fun. Its JavaScript and React carry over to a web version for the laptop. Both can handle an app this small, so what you already know matters more than anything in a comparison chart.

The choice also rests on something still open: whether fading really works for you. A plain web page is the cheapest way to live with it for a few weeks. If you're still opening it by then, you'll know what the phone app needs to be, and most of the thinking will carry over even if the code doesn't.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size: a weekend project.
> - Reason: every app tried so far was bloated or missing something.
> - The last one (TickTick, I think): the list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - Those items were mostly someday stuff, "it'd be nice to" things that just sat there and made me feel bad. Some were real tasks.
> - Now asking: how would a list that lets things go work, without losing something I care about?
> - I like the idea of things fading when I ignore them. (The details, such as the drawer and the review, are still only suggested below.)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me give up on the last app I tried? (Answered 2026-12-25: the pile, see above.)
> - What were the 60 items mostly: real commitments I was behind on, or things I might do someday? (Answered 2026-12-25: mostly someday.)
> - Would I trust things to fade, or keep checking the drawer?
> - React Native or Flutter for the phone app, or no phone app at first?
> - Does it have to work with no signal, or remind me through notifications?
> 
> ## AI partner's thoughts (not taken up)
> 
> - The three features don't explain the frustration: from memory, unchecked, existing apps such as Todoist cover at least the first two. What was missing may be something not on the list.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.
> - TickTick failed because of the pile, not bloat or a missing feature. A new app would fill up the same way: easier input adds items faster, sync puts the pile on both devices.
> - The daily review is the one feature that touches this, but only if it makes the list shorter. If it just shows everything again, it is the bad feeling on a schedule.
> - Suggested: real tasks stay until done; someday items fade after a few weeks (length is a guess) into a searchable drawer with no count. Nothing is deleted. The daily review shows only the few about to fade: keep, let go, or make it real.
> - Weak spot: a real task mistaken for a someday one could fade quietly. So nothing fades before it has been shown in a review.
> - Test before building: write down from memory what I'd still want from the old TickTick list, then compare with the list.
> - Suggested: neither at first. One small web app opened on both phone and laptop, with one copy of the list on a server, so there is almost no sync to build. Cost: needs a connection, and reminders are more awkward.
> - If it must be a phone app: React Native if I know JavaScript or React, or know neither; Flutter only if I already know it or want to learn it.

## Turn 5

**Person:** I don't know React or Flutter much, since I'm mostly backend, so a small web app sounds fine to me and I can live without reminders for now. Honestly, part of why I want to build it is to try a new framework, so could I do this web version in one I haven't used and still finish in a weekend?

**Assistant:** Yes, if the framework is the only new thing. Keep the language, database and hosting to ones you already know, and get an empty page open on your phone before you build any features. New frameworks tend to eat weekends in setup and deployment, so find that out on Saturday morning, not Sunday night.

It also helps that you don't need the fading yet. Nothing in a new list will be weeks old by Sunday, so the weekend version can just be adding, listing and ticking off, plus a login, since it'll be on the public internet. Save when each item was added and last touched from the first day, and you can build the fading and the review in the weeks after, on real data. For natural language, "tomorrow", "friday" and a few others are enough to start.

As for which kind, a frontend framework such as Svelte would teach you the most, because that's the side you don't work on. A server-side one in a language you know is the safer finish, but you may find you've mostly done your day job on a Saturday. Since trying something new is part of why you're doing this, I'd go frontend and keep the app tiny.

The risk is that the framework is the fun part and the fading is the useful part, and the weekend only covers the fun. If you stop there, you've had a good weekend and learned something, but you've also got a plain list that will quietly grow to 60 items. So I'd treat the fading as the second half of the project, not a nice extra.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size: a weekend project.
> - Reason: every app tried so far was bloated or missing something.
> - The last one (TickTick, I think): the list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - Those items were mostly someday stuff, "it'd be nice to" things that just sat there and made me feel bad. Some were real tasks.
> - Now asking: how would a list that lets things go work, without losing something I care about?
> - I like the idea of things fading when I ignore them. (The details, such as the drawer and the review, are still only suggested below.)
> - A small web app sounds fine. I'm mostly backend and don't know React or Flutter much.
> - I can live without reminders for now.
> - Part of why I want to build this is to try a new framework. Which one is not decided.
> 
> ## Ruled out
> 
> - A phone app, for now (2026-12-25): a small web app will do.
> - Reminders, for now (2026-12-25).
> 
> ## Open
> 
> - What made me give up on the last app I tried? (Answered 2026-12-25: the pile, see above.)
> - What were the 60 items mostly: real commitments I was behind on, or things I might do someday? (Answered 2026-12-25: mostly someday.)
> - Would I trust things to fade, or keep checking the drawer?
> - React Native or Flutter for the phone app, or no phone app at first? (Answered 2026-12-25: web app first.)
> - Does it have to work with no signal, or remind me through notifications? (Reminders: no, for now. No signal: not answered.)
> - Can I use a framework I haven't used and still finish in a weekend? Which one?
> 
> ## AI partner's thoughts (not taken up)
> 
> - The three features don't explain the frustration: from memory, unchecked, existing apps such as Todoist cover at least the first two. What was missing may be something not on the list.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.
> - TickTick failed because of the pile, not bloat or a missing feature. A new app would fill up the same way: easier input adds items faster, sync puts the pile on both devices.
> - The daily review is the one feature that touches this, but only if it makes the list shorter. If it just shows everything again, it is the bad feeling on a schedule.
> - Suggested: real tasks stay until done; someday items fade after a few weeks (length is a guess) into a searchable drawer with no count. Nothing is deleted. The daily review shows only the few about to fade: keep, let go, or make it real.
> - Weak spot: a real task mistaken for a someday one could fade quietly. So nothing fades before it has been shown in a review.
> - Test before building: write down from memory what I'd still want from the old TickTick list, then compare with the list.
> - Suggested: neither at first. One small web app opened on both phone and laptop, with one copy of the list on a server, so there is almost no sync to build. Cost: needs a connection, and reminders are more awkward.
> - If it must be a phone app: React Native if I know JavaScript or React, or know neither; Flutter only if I already know it or want to learn it.
> - A new framework fits in a weekend if it is the only new thing: language, database and hosting I already know. Get an empty page onto the phone first.
> - Fading can wait until after the weekend, since nothing will be old enough yet. Save when each item was added and last touched from day one.
> - First natural-language input: a few date words, nothing more. It needs a login, since it sits on the public internet.
> - Framework: a frontend one (Svelte, say) teaches the most new; a server-side one is the safer finish.

## Turn 6

**Person:** That sounds fair, the fading is the bit I actually care about, so I'll plan it as the second weekend instead of pretending it'll fit into the first. I'm going to try Svelte, with my usual database and hosting, and get a blank page on my phone first thing Saturday. Thanks, this was helpful.

**Assistant:** I'm glad it helped, and two weekends sounds right to me.

You came in with three features, but what turned it around was your story about TickTick: 60 someday items that made you feel bad until you stopped opening it. For me the best idea in all this is that ignoring something can count as an answer.

A few things are still open for the second weekend: how long something gets before it fades, how the app tells a real task from a someday one, and whether you'll trust the drawer or keep checking it. The memory test on your old TickTick list is still worth doing before then. For this first weekend, the one thing not to skip is saving when each item was added and last touched, because the fading depends on it.

It's all in `IDEA.md`. Have fun with Svelte, and good luck with that blank page on Saturday!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Last touched 2026-12-25.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size: a weekend project.
> - Reason: every app tried so far was bloated or missing something.
> - The last one (TickTick, I think): the list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - Those items were mostly someday stuff, "it'd be nice to" things that just sat there and made me feel bad. Some were real tasks.
> - Now asking: how would a list that lets things go work, without losing something I care about?
> - I like the idea of things fading when I ignore them. (The details, such as the drawer and the review, are still only suggested below.)
> - A small web app sounds fine. I'm mostly backend and don't know React or Flutter much.
> - I can live without reminders for now.
> - Part of why I want to build this is to try a new framework. Which one is not decided. (Decided 2026-12-25: Svelte.)
> - Plan (2026-12-25): two weekends, no longer one. First: a plain list in Svelte, with my usual database and hosting, and a blank page on my phone first thing Saturday. Second: the fading, which is the bit I actually care about and wouldn't fit into the first.
> 
> ## Ruled out
> 
> - A phone app, for now (2026-12-25): a small web app will do.
> - Reminders, for now (2026-12-25).
> 
> ## Open
> 
> - What made me give up on the last app I tried? (Answered 2026-12-25: the pile, see above.)
> - What were the 60 items mostly: real commitments I was behind on, or things I might do someday? (Answered 2026-12-25: mostly someday.)
> - Would I trust things to fade, or keep checking the drawer?
> - React Native or Flutter for the phone app, or no phone app at first? (Answered 2026-12-25: web app first.)
> - Does it have to work with no signal, or remind me through notifications? (Reminders: no, for now. No signal: not answered.)
> - Can I use a framework I haven't used and still finish in a weekend? Which one? (Answered 2026-12-25: Svelte; the first weekend will show whether it fits.)
> - How long before something fades, and how do I tell a real task from a someday one?
> - The memory test on the old TickTick list: not done yet, as far as these notes know.
> 
> ## AI partner's thoughts (not taken up)
> 
> - The three features don't explain the frustration: from memory, unchecked, existing apps such as Todoist cover at least the first two. What was missing may be something not on the list.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.
> - TickTick failed because of the pile, not bloat or a missing feature. A new app would fill up the same way: easier input adds items faster, sync puts the pile on both devices.
> - The daily review is the one feature that touches this, but only if it makes the list shorter. If it just shows everything again, it is the bad feeling on a schedule.
> - Suggested: real tasks stay until done; someday items fade after a few weeks (length is a guess) into a searchable drawer with no count. Nothing is deleted. The daily review shows only the few about to fade: keep, let go, or make it real.
> - Weak spot: a real task mistaken for a someday one could fade quietly. So nothing fades before it has been shown in a review.
> - Test before building: write down from memory what I'd still want from the old TickTick list, then compare with the list.
> - Suggested: neither at first. One small web app opened on both phone and laptop, with one copy of the list on a server, so there is almost no sync to build. Cost: needs a connection, and reminders are more awkward.
> - If it must be a phone app: React Native if I know JavaScript or React, or know neither; Flutter only if I already know it or want to learn it.
> - A new framework fits in a weekend if it is the only new thing: language, database and hosting I already know. Get an empty page onto the phone first.
> - Fading can wait until after the weekend, since nothing will be old enough yet. Save when each item was added and last touched from day one.
> - First natural-language input: a few date words, nothing more. It needs a login, since it sits on the public internet.
> - Framework: a frontend one (Svelte, say) teaches the most new; a server-side one is the safer finish.
