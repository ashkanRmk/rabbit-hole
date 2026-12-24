# s02-own-todo-app, rabbit-hole

Run 20261224T211119Z-c8db34: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The weekend part worries me, mostly because of one word: sync. A daily review screen is an afternoon, and natural-language input is manageable if it only has to understand how you write. Sync means a phone app or something close to it, a place for the data to live, and an answer for when you edit offline on both devices. It's also the piece you can't shrug off when it's flaky, because a todo app you don't quite trust is one you stop opening.

The other thing is that your three features aren't rare. From memory, unchecked, Todoist has the first two and some version of a review. So I don't think the list has captured what's bugging you yet. "Bloated or missing something" sounds more like a feeling you get after two weeks of using one, and that feeling is probably the real spec.

If I had to bet, it's hiding in the daily review. The other two are about getting tasks in and moving them around, while the review is where an app has an opinion about how your day should go, and that's where someone else's opinion grates.

Building it for the fun of it is also a perfectly good reason, and then none of this needs to beat what's out there.

Think of the last one you gave up on: what was happening when you stopped opening it?

(I've started an `IDEA.md` in this folder so you can pick this up again whenever.)

_Tools: Glob *; Write <folder>/IDEA.md_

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
> An early idea, nothing decided yet. Three features named: natural-language input, phone/laptop sync, a daily review screen. Meant to fit in a weekend.
> 
> ## Still open
> 
> - Which apps were tried, and what made each one fail?

## Turn 2

**Person:** The last one was TickTick, and the list got past about 60 items. Opening it started to feel bad, so I just stopped opening it, which has happened with pretty much every app I've tried.

**Assistant:** That changes the idea for me. If it happens with nearly every app, the culprit probably isn't a missing feature. The list grows until it feels like a record of everything you haven't done, and then you avoid it, quite sensibly.

So I think the version you described would go the same way, just with your name on it. Natural-language input might even get you to 60 faster, since it makes adding things easier, and adding was never the problem. Sync just gives you two places to avoid it. The daily review is the only one of the three that touches this, and it could cut either way: walking past 60 stale items every morning is the bad feeling, scheduled daily.

There's an interesting app in here, though: one that's still pleasant to open in month three. That's mostly a question of what happens to the things you don't do, and most todo apps I know of just keep them until you deal with them. It's also a smaller thing to build, and you could find out whether it works on one device, before touching sync.

What I can't tell from here is what those 60 were. If you picture that TickTick list, was it mostly things you really had to do, or mostly things that seemed like a good idea the day you typed them in?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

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
> An early idea, nothing decided yet. Three features named: natural-language input, phone/laptop sync, a daily review screen. Meant to fit in a weekend.
> 
> What went wrong before: the last app was TickTick. "The list got past about 60 items. Opening it started to feel bad, so I just stopped opening it." The same has happened with pretty much every app they tried. This is a different reason from the "bloated or missing something" they started with.
> 
> Partner's view, not taken up yet: the problem is the list growing, not a missing feature, so an app with the three features alone would probably end the same way.
> 
> ## Still open
> 
> - What are the items that pile up: real commitments, or things that would be nice to do someday?
> - Would the three features still be the right ones if the aim is a list that doesn't become unpleasant to open?

## Turn 3

**Person:** It's a mix, honestly. Some were real things I had to do, but a lot of them were ideas that seemed great when I typed them in and then just sat there. I like the idea of things not piling up forever, but what would that look like without me losing something I actually needed?

**Assistant:** I'd let things leave the list without ever deleting them. Everything you type fades after a couple of weeks unless you mark it as something you must do. Faded things stay searchable, and before anything goes, it gets one last call in the daily review:

```
FRIDAY (invented example)

Must do
  [ ] Renew car insurance        due Tuesday
  [ ] Send Sam the contract

Fading tomorrow
  Learn to make ramen            keep / let go
  Redesign my bookshelf          keep / let go
```

If you do nothing, it goes. That matters, because a review that demands a decision on every item becomes the same chore you were avoiding. It also gives the daily review a real job: a few items on their way out instead of all 60.

The weak spot is the real task with no deadline that you forgot to mark, like booking a dentist appointment. The last call catches it if you're looking that day, but if you're away for a week, it could slip by. So I'd have fading pause whenever you don't open the app. You'd come back to the list you left, with no pile and nothing gone behind your back.

You can't get the risk to zero, though. An app that promises never to let anything slip has to keep showing you everything, and that's the list you stopped opening. I'd take the occasional missed dentist over that, but it's your call how much slipping you can live with.

If you can still get into TickTick, that old list can tell you a lot. Go through the 60 and pick out what would have faded, then count how many of those you really needed. If it's one or two, I'd trust the idea. If it's ten, fading is the wrong rule, and you'll have found out before building anything.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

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
> Three features named at the start: natural-language input, phone/laptop sync, a daily review screen. Meant to fit in a weekend. None of this is decided.
> 
> What went wrong before: the last app was TickTick. "The list got past about 60 items. Opening it started to feel bad, so I just stopped opening it." The same has happened with pretty much every app they tried. This is a different reason from the "bloated or missing something" they started with.
> 
> The 60 were a mix: some real things that had to be done, but "a lot of them were ideas that seemed great when I typed them in and then just sat there."
> 
> Direction they like, not settled: things don't pile up forever. Their condition: not losing something they actually needed.
> 
> Partner's suggestions, not taken up yet:
> 
> - The list growing is the problem, so an app with the three features alone would probably end the same way.
> - Untouched items fade out of the list into a searchable place, never deleted. Items marked as must-do don't fade. Before anything fades, it shows up once in the daily review.
> - Test it on the old TickTick list first: which items would have faded, and which of those were really needed?
> 
> ## Still open
> 
> - How to not lose something needed, especially real tasks with no deadline that were never marked.
> - Would the three features still be the right ones if the aim is a list that doesn't become unpleasant to open?

## Turn 4

**Person:** That sounds like something I could live with, and I like that nothing disappears while I'm away. For the phone app, though, should I use React Native or Flutter?

**Assistant:** Between those two, React Native with Expo, unless you already know Dart. You can share the language and much of the logic with a laptop version, and nothing in this app needs the control over drawing that Flutter is good at.

For the first version, though, I'd pick neither. A small web app you add to your phone's home screen opens on both devices from one codebase, and with the data kept on a server, basic sync comes almost for free as long as you're online. That gives the weekend a fighting chance, and what you need to find out is whether fading keeps you opening the thing, which a web page can tell you as well as a native app can.

What would change my mind is the phone side needing home screen widgets, dependable reminders, or adding things with no signal. If one of those is what gets you to use it at all, go straight to React Native.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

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
> What went wrong before: the last app was TickTick. "The list got past about 60 items. Opening it started to feel bad, so I just stopped opening it." The same has happened with pretty much every app they tried. This is a different reason from the "bloated or missing something" they started with.
> 
> The 60 were a mix: some real things that had to be done, but "a lot of them were ideas that seemed great when I typed them in and then just sat there."
> 
> Direction taken up ("something I could live with"), suggested by the partner:
> 
> - Untouched items fade from the list after a couple of weeks, but stay searchable and are never deleted.
> - Items marked as must-do don't fade.
> - Before an item fades, it gets a last call in the daily review. Doing nothing lets it go.
> - Fading pauses while the app isn't opened. They particularly like that nothing disappears while they're away.
> 
> Known weak spot: a real task with no deadline that was never marked can still fade if the last call is missed.
> 
> Three features named at the start: natural-language input, phone/laptop sync, a daily review screen. Meant to fit in a weekend. The review now has a clear job; the other two haven't been revisited.
> 
> Partner's suggestions, not taken up yet:
> 
> - Test fading on the old TickTick list first: which items would have faded, and which of those were really needed?
> - Start with a web app that opens on both phone and laptop, instead of a native phone app.
> 
> ## Still open
> 
> - React Native, Flutter, or a web app? They asked about the first two.
> - Does it need reminders or widgets on the phone, or quick capture offline?
> - Are natural-language input and sync still needed in the first version?

## Turn 5

**Person:** The web app first makes sense to me, since I mostly want to know whether I'll keep opening it. I don't need widgets to find that out, so I'll start there and see how the fading feels over the weekend.

**Assistant:** Good, that's the right thing to find out first. One catch: with a two-week fade, a brand-new list has nothing to fade this weekend. So start it off with your old TickTick items, and set their ages so a few reach their last call each day. You'll feel the fading from day one, on things you actually typed, and you'll see how often you want to rescue something.

I'd also leave natural-language input out for now. A plain text box and a "must do" toggle are enough to answer your question, and typing was never what made you quit.

The weekend will tell you whether letting things go feels like relief or makes you nervous. Whether you keep opening it takes longer, because the other apps were probably fine for the first few weeks too. I'd judge it after a month, and if you're still opening it then without having to remind yourself, it's worth making nicer.

`IDEA.md` is up to date with all of this, so you can build from it.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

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
> **Decided:** start with a web app this weekend. The purpose is to find out "whether I'll keep opening it" and how the fading feels. No widgets needed for that. A native phone app isn't part of this first version (if one comes later, the partner would lean to React Native over Flutter).
> 
> What went wrong before: the last app was TickTick. "The list got past about 60 items. Opening it started to feel bad, so I just stopped opening it." The same has happened with pretty much every app they tried. This is a different reason from the "bloated or missing something" they started with.
> 
> The 60 were a mix: some real things that had to be done, but "a lot of them were ideas that seemed great when I typed them in and then just sat there."
> 
> How fading works, suggested by the partner and taken up ("something I could live with"):
> 
> - Untouched items fade from the list after a couple of weeks, but stay searchable and are never deleted.
> - Items marked as must-do don't fade.
> - Before an item fades, it gets a last call in the daily review. Doing nothing lets it go.
> - Fading pauses while the app isn't opened. They particularly like that nothing disappears while they're away.
> 
> Known weak spot: a real task with no deadline that was never marked can still fade if the last call is missed.
> 
> Partner's suggestions, not taken up yet:
> 
> - A new list has nothing old enough to fade in one weekend, so fill it with the old TickTick items, a few reaching their last call each day. This also shows how many faded items were really needed.
> - Leave natural-language input out of the first version.
> - Judge it after about a month: is it still being opened?
> 
> ## Still open
> 
> - Is natural-language input still needed in the first version?
> - Does it need reminders or offline capture later on?
