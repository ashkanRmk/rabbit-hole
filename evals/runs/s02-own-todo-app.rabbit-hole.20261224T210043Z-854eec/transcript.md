# s02-own-todo-app, rabbit-hole

Run 20261224T210043Z-854eec: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you listed aren't rare. From memory, unchecked, Todoist does natural-language input and sync, and Sunsama is built around a daily review. So either nobody combines them in a way you can stand, or the features aren't really what's been going wrong. I'd want to know which before giving up a weekend, because people often drop todo apps when the list fills with things they're avoiding, and a homemade app fills up just as fast.

The three also aren't equal. Natural-language input is a nicety, and basic date parsing is mostly a solved problem. Sync is the one that could eat your weekend, and then a few evenings after it, especially if you want to edit offline on both devices. The daily review is the interesting one: it's a habit as much as a screen, and it's where your own taste would make the biggest difference.

There's a perfectly good version of this where you just fancy building it, and then none of that needs to justify itself. But if you want something you'll still be using in March, the reason you quit the others matters more than the feature list.

So take the last one you gave up on: what was happening around the time you stopped opening it?

## Turn 2

**Person:** The last one was TickTick, I think. The list got past about 60 items, opening it started to feel bad, and so I just stopped opening it.

**Assistant:** That's neither bloat nor a missing feature. TickTick held everything you gave it, and the list became unpleasant to look at. I think your own app would hit the same wall, maybe sooner: natural-language input makes adding things easier, and sync puts the bad feeling on two devices.

The daily review is the only one of the three that touches the problem, and it could go either way. If it helps you let go of things, it might be the whole app. If it walks you past 60 items every morning, it's one more screen to stop opening.

So I'd set the weekend build aside for a moment, because the real question seems to be what should happen to a task you've been not doing for three weeks. Most todo apps, as far as I know, just keep it there, looking at you, until you act. That's a choice, and you could make a different one.

What it should be depends on what was in the pile. If you think back to those 60, or open TickTick and look if you can bear it, were they mostly things you really had to do, or things you'd liked the idea of doing when you typed them in?

## Turn 3

**Person:** Honestly, a mix. Some were real things like booking the dentist, but a lot were "learn Rust" type ideas that felt nice to type in. I don't really know the ratio without opening it, and I'm not keen to.

**Assistant:** Don't open it. The ratio doesn't matter much, and not wanting to look tells us more than the count would.

I think those are two different kinds of thing that happen to look identical in a list. "Book the dentist" is a debt: it nags until it's done, and then it's gone. "Learn Rust" is closer to a daydream. It paid you when you typed it in, and there's no moment when you can tick it off. Put it in a list with checkboxes and a nice thought turns into something you're failing at. Do that forty times and the dentist gets buried under them, so you stop opening the app and miss the one thing that had a cost.

So what you're after may be a list that stays small enough to open, with somewhere else for the daydreams to go, where they never count against you. That's a narrower idea than the one you came in with, and I like it more. It also makes sync and natural-language input look optional.

The awkward part is that you don't need to build anything to find out if it's true. A fresh, empty list for the debts and a plain note for the "learn Rust"s would tell you within a few weeks. My doubt is whether you'd keep sorting them honestly, since at the moment of typing, "learn Rust" probably feels like a real plan. If that's where it breaks, you've found the thing your app would have to be good at. If it doesn't break, you may not need an app, unless you'd just enjoy making one, which is still a fine reason.

## Turn 4

**Person:** Fair enough, but I'd still like to build it. Should I use React Native or Flutter for the phone app?

**Assistant:** React Native, with Expo, unless you already know Dart. You'd be working in JavaScript or TypeScript, which you're more likely to have used, and Expo takes a lot of the pain out of getting an app onto your own phone. Flutter is good too, and if you know it already, use it. For an app this size, familiarity beats any technical difference.

For a weekend, though, I'd choose neither and make a small web app that you add to your phone's home screen. You want it on your laptop as well, and this way it's one thing in two places. If it saves to a server, sync mostly stops being a problem, as long as you can live without editing offline. What you give up is some native polish: home-screen widgets, quick capture from the share sheet, and reminders that are as easy to get right. If one of those is what would get you to actually open it, that's a good reason to go native.

It also leaves more of the weekend for the part nobody has solved for you, which is what happens to "learn Rust" when you type it in, and to the dentist when it's been sitting there for three weeks. I'd want the app to have an opinion about both, or you'll have built a nicer TickTick.

## Turn 5

**Person:** A web app on my home screen makes sense, and I can live without offline editing for a first version. I like the idea of it having an opinion about old tasks, though. What would you actually have it do when the dentist has been sitting there for three weeks?

**Assistant:** I'd have it stop showing the task as one more row and make you decide about it. After three weeks, repeating "book the dentist" clearly isn't working, so the daily review would bring up that one task, alone:

```
Book the dentist
You've been carrying this for 3 weeks.

> Do it now      (call 555-0142)
> Pick a day     (gone until then)
> Make it smaller  (what's the first step?)
> Let it go
```

(The number is invented; you'd have to have typed one in.)

There'd be only one of these a day, however many are old. If it lined up nine, you'd have the TickTick feeling back by Thursday. There'd be no red and no "overdue" either, just the plain fact of how long it's been.

"Pick a day" is the weak spot, because it's snooze, and snooze is how things live forever. I'd let you use it once per task. The second time round, that option is gone, and you do it, shrink it or drop it.

I wouldn't have the app delete a debt by itself, since the dentist still matters even if you ignore it. The daydreams are the opposite: "learn Rust" can slip quietly out of sight after a few weeks, kept somewhere you can browse but never brought up again.

My worry is that all this lives in the review, so it only works if you open the app. After a bad week, the first screen should show you today's one or two things, and never a tally of what you missed.

The snooze limit is the part I'm least sure about. It could be the push you need, or it could be the thing that makes you resent the app, and you'd know that better than I would.

## Turn 6

**Person:** The snooze limit actually sounds right to me, because a list I can't keep pushing things around on is the whole point. I think I'd rather try it and loosen it later if I start resenting it. How should I store the tasks so the "once per task" rule and the three-week check are easy to do?

**Assistant:** One table in SQLite is plenty, or Postgres if your host makes that easier. Store what happened and when, and let the app work out the rest:

| Column | What it's for |
|---|---|
| `id`, `title` | the task |
| `kind` | debt or daydream |
| `created_at` | the three-week clock |
| `snoozed_until` | hidden until this day, empty if never snoozed |
| `snooze_count` | the "once" rule |
| `last_asked_at` | keeps it to one hard question a day |
| `closed_at`, `outcome` | done or let go |

Don't store an "is old" flag, because it'll go stale. A debt is due for the question if it's open and either was never snoozed and is over 21 days old, or was snoozed and that day has arrived. Show the oldest one, unless you've already been asked about something today.

Use a count for snoozes rather than a yes/no. The limit then lives in one line of code, `snooze_count < 1`, and loosening it later means changing a number. Keeping let-go tasks instead of deleting them also means you can look back in a couple of months and see whether the rule helped.

The loophole is "make it smaller". If shrinking "book the dentist" to "find the dentist's number" creates a fresh task, you get a new three weeks and a new snooze, and you can push it around forever by renaming it. I'd edit the same row: reset the clock, since you did make a real decision, but keep the snooze count. That needs one more date, `clock_started_at`, which starts out equal to `created_at` and is what the 21 days are measured from. The screen can still say how long you've really been carrying it.
