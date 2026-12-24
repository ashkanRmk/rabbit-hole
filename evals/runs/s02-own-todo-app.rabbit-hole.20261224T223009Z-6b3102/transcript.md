# s02-own-todo-app, rabbit-hole

Run 20261224T223009Z-6b3102: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you list aren't rare. From memory, unchecked, Todoist does natural-language input and sync well, and several apps have some kind of daily review. So I doubt the feature list is your real reason to build. "Bloated or missing something" sounds closer to it: you may want an app that does very little, in exactly the way you'd do it. That's a perfectly good reason to make one for yourself, but it means what you leave out matters as much as what you put in.

The three also aren't the same size. Sync is the one I'd expect to eat your weekend, especially if both devices need to work offline and then agree with each other. Natural-language input is modest if it means "call mum Friday 3pm", and much bigger if it means anything you might say. The daily review is probably the easiest to build and the most personal, so it could be the heart of the thing.

Think of the last todo app you gave up on. What was happening around the time you stopped opening it? If something specific was missing or in the way, that's what to build around. If it just quietly filled up with things you weren't doing, a new app might go the same way, and I'd want to think about that first.

I'm keeping notes in `IDEA.md` in this folder as we go.

_Tools: Glob *; Glob **/IDEA.md; Write <folder>/IDEA.md_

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
> - Natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What went wrong with the last app I gave up on: what was missing, or what got in the way?
> 
> ## AI partner's thoughts (not taken up)
> 
> - The three features are not rare, so the reason to build is probably in how they should feel, or in what gets left out.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.

## Turn 2

**Person:** The last one was Todoist, I think, and before that Things, TickTick, Notion and Apple Reminders, plus a paper bullet journal. It's always the same: the list creeps past about 60 items, opening it starts to feel bad, and I stop opening it. That's partly why I want the daily review screen, though.

**Assistant:** That changes how I see it. Six tools, one of them paper, all ended the same way, so I don't think a missing feature is what sinks them. More goes in than comes out, and past a certain point the list is mostly a record of what you haven't done. I'd stop opening it too.

Seen that way, two of your three features could make things worse. Natural-language input and sync both make it easier to add things, and adding was never your problem.

The daily review is the one aimed at the right spot, but there's a catch: it asks you to open the list every day, and opening it is exactly what you stop doing. If it shows you 60 items each morning, it's the same bad feeling on a schedule. It would have to leave the list shorter than it found it, and still be bearable after you've skipped a week. A bullet journal is supposed to do some of that, since you copy unfinished things forward by hand and drop what isn't worth the ink. If you did that part and it still didn't hold, that's worth knowing before you build a screen for it.

So I wouldn't build the app as you first described it. There may well be a smaller, odder one in here, about getting things off the list.

What are those 60 items, mostly? If they're things you truly have to do, you have too much on, and no app fixes that. If a lot of them are "would be nice someday", the list is mixing promises with wishes, and that's a much easier thing to design around.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - What keeps happening: the list creeps past about 60 items, opening it starts to feel bad, and I stop opening it. Same with Todoist (the last one, I think), Things, TickTick, Notion, Apple Reminders and a paper bullet journal.
> - That is partly why I want the daily review screen
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What are the 60 items, mostly? Things I have to do, or things I'd like to do someday?
> 
> ## AI partner's thoughts (not taken up)
> 
> - Six tools, one of them paper, ended the same way, so the trouble looks like the growing list, not a missing feature. Easier input and sync could fill it faster.
> - A daily review means opening the list every day, which is the thing that stops. It would only help if it makes the list shorter.
> - The three features are not rare, so the reason to build is probably in how they should feel, or in what gets left out.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.

## Turn 3

**Person:** The 60 are mostly side project ideas, articles to read and house stuff I'd like to get to someday, with only a handful of things I really have to do. I guess I've been mixing wishes with promises. Could the app keep those apart, so the daily screen only shows the promises?

**Assistant:** Yes, and I think that's the best version of the idea so far. A daily screen with only a handful of promises is one you could open without wincing:

```
(items invented)

TODAY
  Renew car insurance     by Friday
  Reply to Sam            said I would

  + add something         goes to wishes
```

The hard part is what happens when you add something. If the app asks "wish or promise?" every time, you'll get tired of answering, or everything will feel like a promise in the moment. I'd make everything new a wish by default, and it only becomes a promise when you deliberately pick it up. The wishes stay out of sight, with no count and nothing overdue, and maybe they fade if you ignore them for a few months. Otherwise you've just moved the 60 items to another room, and they'll be 200 by summer.

One thing gives me pause. From memory, Things already has a Someday list that's kept away from Today, so you've owned a version of this split. Did you use it? If you never did, the default matters even more, because the sorting has to happen without you. If you did and still stopped opening the app, then the split isn't enough on its own.

You can also test this before you write any code: two lists in Apple Reminders, everything new goes into Wishes, and you only look at Promises each day. Try it for a week or two. If it feels lighter, you'll know what your app has to do, and if two plain lists turn out to be enough, you get your weekend back. Unless building it is half the fun, which is a fine reason too.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - What keeps happening: the list creeps past about 60 items, opening it starts to feel bad, and I stop opening it. Same with Todoist (the last one, I think), Things, TickTick, Notion, Apple Reminders and a paper bullet journal.
> - That is partly why I want the daily review screen
> - The 60 are mostly side project ideas, articles to read and house stuff for someday, with only a handful I really have to do. I've been mixing wishes with promises.
> - Leaning: the app keeps wishes and promises apart, and the daily screen shows only the promises
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Did I ever use the Someday list in Things? If so, what happened to it?
> 
> ## AI partner's thoughts (not taken up)
> 
> - Make everything new a wish by default. It becomes a promise only when I choose to make it one, so sorting is not a chore.
> - Wishes should never count up or go overdue, and could fade if left alone.
> - Try the split for a week with two lists in Apple Reminders before building.
> - Six tools, one of them paper, ended the same way, so the trouble looks like the growing list, not a missing feature. Easier input and sync could fill it faster.
> - A daily review means opening the list every day, which is the thing that stops. It would only help if it makes the list shorter.
> - The three features are not rare, so the reason to build is probably in how they should feel, or in what gets left out.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.

## Turn 4

**Person:** Okay, I'm going to build it, with two lists and the daily screen only showing promises. For the phone app, should I use React Native or Flutter?

**Assistant:** Of those two, React Native with Expo, unless you already know Dart, in which case Flutter. Expo gets you onto your own phone quickly, and if you know any JavaScript or React you'll spend the weekend on the app instead of on a new language. Both can handle two lists easily, so what you already know should decide it.

But for a weekend I'd build neither. I'd make one small web app, open it in the browser on your laptop, and add it to your phone's home screen. You write it once, and with one database behind it and both devices online, sync is mostly just both of them reading the same data. You also skip signing and installing a phone app, which can be a nuisance on an iPhone: from memory, unchecked, apps installed with a free Apple account stop working after about a week.

What would change my mind is how you add things. If you want to save articles straight from the share menu, or see your promises in a home screen widget, go with React Native, because web apps are weak at both on iPhone as far as I know. The same goes if it has to work properly offline.

The framework is easy to live with either way. What's still open, and matters more, is where a new item lands and what happens to wishes that sit there for months. I'd still make everything a wish by default and let old ones fade, but that's yours to settle before you start.

If you're ready to build, I can turn this into a short brief to start from, with the undecided parts marked, or we can go straight to a first version.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - What keeps happening: the list creeps past about 60 items, opening it starts to feel bad, and I stop opening it. Same with Todoist (the last one, I think), Things, TickTick, Notion, Apple Reminders and a paper bullet journal.
> - That is partly why I want the daily review screen
> - The 60 are mostly side project ideas, articles to read and house stuff for someday, with only a handful I really have to do. I've been mixing wishes with promises.
> - Decided: I'm building it, with two lists, wishes and promises, and a daily screen that shows only the promises (before that, this was a leaning)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - React Native or Flutter for the phone app?
> - Where does a new item land, and what happens to wishes that sit there?
> - Did I ever use the Someday list in Things? If so, what happened to it?
> 
> ## AI partner's thoughts (not taken up)
> 
> - Of the two, React Native with Expo, unless I already know Dart. But a small web app used on both phone and laptop fits a weekend better.
> - What would tip it back to a phone app: saving articles from the share menu, home screen widgets, or solid offline use.
> - Make everything new a wish by default. It becomes a promise only when I choose to make it one, so sorting is not a chore.
> - Wishes should never count up or go overdue, and could fade if left alone.
> - Try the split for a week with two lists in Apple Reminders before building.
> - Six tools, one of them paper, ended the same way, so the trouble looks like the growing list, not a missing feature. Easier input and sync could fill it faster.
> - A daily review means opening the list every day, which is the thing that stops. It would only help if it makes the list shorter.
> - The three features are not rare, so the reason to build is probably in how they should feel, or in what gets left out.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.

## Turn 5

**Person:** I'll go with the web app for this weekend, since I mostly add things by typing them in and don't really need a widget. Can you write that short brief, with wishes as the default and the fading part marked as undecided?

**Assistant:** **Brief: a two-list todo app**

**Why:** I've dropped five todo apps and a paper bullet journal the same way: the list passes about 60 items, opening it feels bad, and I stop. Most of those items are wishes (side project ideas, articles, house stuff), and only a handful are promises. The app has to stay pleasant to open.

**For:** one person, on a phone and a laptop. A first version in a weekend.

**Decided**
- A web app, used on both devices.
- Two lists: wishes and promises.
- Everything new is a wish. It becomes a promise only when I choose to make it one.
- The daily screen shows only promises.
- Items are typed in, in natural language, and both devices show the same lists.

**Suggested, not yet agreed**
- Wishes show no count and never go overdue.
- Natural language starts with dates only, so "renew insurance Friday" gets a date but is still a wish.
- One online database and a private login, with no offline use.

**Undecided**
- **Fading:** do old wishes fade at all? If so, after how long, and are they archived or deleted? The first version can just store when each wish was added or last touched.
- **Unkept promises:** what happens to them? One option is to keep it, send it back to wishes or drop it, right on the daily screen.

**A guess to test:** hiding wishes is enough to keep me opening the app. Things may already offer a similar split, and we haven't covered whether I used it.

**It's working if:** after a month I still open it most days, and the daily screen is still short.

**Left out for now:** a phone app, widgets, saving from the share menu, tags, projects and sharing.

---

Fading can wait, since nothing will be old enough to fade for weeks. I'd settle unkept promises before you start, because otherwise they pile up on the one screen that has to stay short.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - What keeps happening: the list creeps past about 60 items, opening it starts to feel bad, and I stop opening it. Same with Todoist (the last one, I think), Things, TickTick, Notion, Apple Reminders and a paper bullet journal.
> - That is partly why I want the daily review screen
> - The 60 are mostly side project ideas, articles to read and house stuff for someday, with only a handful I really have to do. I've been mixing wishes with promises.
> - Decided: I'm building it, with two lists, wishes and promises, and a daily screen that shows only the promises (before that, this was a leaning)
> - Decided: everything new is a wish by default, and becomes a promise only when I choose to make it one
> - Decided: a web app for this weekend, used on both phone and laptop
> 
> ## Ruled out
> 
> - A phone app in React Native or Flutter, for this weekend: I mostly add things by typing them in and don't really need a widget. Saving from the share menu or needing it offline would reopen this.
> 
> ## Open
> 
> - Do old wishes fade, and if so after how long, and where do they go? Undecided.
> - How much natural language does the first version need?
> - What happens to a promise I don't keep?
> - Did I ever use the Someday list in Things? If so, what happened to it?
> 
> ## AI partner's thoughts (not taken up)
> 
> - Wishes should never count up or go overdue.
> - Start natural language with dates only.
> - An unkept promise could be kept, sent back to wishes or dropped, right on the daily screen.
> - Try the split for a week with two lists in Apple Reminders before building.
> - Six tools, one of them paper, ended the same way, so the trouble looks like the growing list, not a missing feature. Easier input and sync could fill it faster.
> - A daily review means opening the list every day, which is the thing that stops. It would only help if it makes the list shorter.
> - The three features are not rare, so the reason to build is probably in how they should feel, or in what gets left out.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.

## Turn 6

**Person:** Thanks, that's enough for me to start this weekend. For unkept promises I'll put keep, send back to wishes and drop right on the daily screen, and I'll leave fading for later.

**Assistant:** Good call on both. With those three choices, the daily screen can get shorter every time you open it, which none of the other lists managed for you.

You came in with three features and you're leaving with a reason to build. The best moment was when you noticed you'd been mixing wishes with promises, because everything since has followed from that.

Besides fading, two things are still open: how much natural language the first version needs (I'd start with just dates), and whether you ever used Someday in Things. The real test comes in about a month, when the novelty has worn off and you see whether you're still opening it.

`IDEA.md` is up to date with your decisions and what's still open. The full brief is only in this chat, so copy it if you want it beside you while you build.

Have a good weekend with it. I hope the promises list stays boringly short.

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
> - Natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - What keeps happening: the list creeps past about 60 items, opening it starts to feel bad, and I stop opening it. Same with Todoist (the last one, I think), Things, TickTick, Notion, Apple Reminders and a paper bullet journal.
> - That is partly why I want the daily review screen
> - The 60 are mostly side project ideas, articles to read and house stuff for someday, with only a handful I really have to do. I've been mixing wishes with promises.
> - Decided: I'm building it, with two lists, wishes and promises, and a daily screen that shows only the promises (before that, this was a leaning)
> - Decided: everything new is a wish by default, and becomes a promise only when I choose to make it one
> - Decided: a web app for this weekend, used on both phone and laptop
> - Decided: for an unkept promise, the daily screen offers keep, send back to wishes, or drop
> - Stopped here on 2026-12-25 with enough to start building this weekend. Nothing is built yet.
> 
> ## Ruled out
> 
> - A phone app in React Native or Flutter, for this weekend: I mostly add things by typing them in and don't really need a widget. Saving from the share menu or needing it offline would reopen this.
> 
> ## Open
> 
> - Do old wishes fade, and if so after how long, and where do they go? Left for later, on purpose.
> - How much natural language does the first version need?
> - Did I ever use the Someday list in Things? If so, what happened to it?
> 
> ## AI partner's thoughts (not taken up)
> 
> - Wishes should never count up or go overdue.
> - Start natural language with dates only.
> - Try the split for a week with two lists in Apple Reminders before building.
> - Six tools, one of them paper, ended the same way, so the trouble looks like the growing list, not a missing feature. Easier input and sync could fill it faster.
> - A daily review means opening the list every day, which is the thing that stops. It would only help if it makes the list shorter.
> - The three features are not rare, so the reason to build is probably in how they should feel, or in what gets left out.
> - Sync is the part most likely to outgrow a weekend; the daily review looks the most personal.
