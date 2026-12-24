# s02-own-todo-app, rabbit-hole

Run 20261224T212328Z-90c702: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Of your three features, the daily review interests me most. Natural-language input and sync are conveniences, and plenty of apps already have both. A review screen is where you decide what a todo list is *for*: what you see each morning or evening, what it makes you decide, and what happens to the thing you've dodged for nine days. That's personal enough that building your own makes sense.

Sync is what I'd worry about in a weekend project. It looks like one line on the list, but it brings offline edits, conflicts, and getting something onto your phone at all. It's also the part you'd have to keep working afterwards, because a todo app you can't trust is one you stop opening. Language input is easier, as long as you're only parsing the way *you* type.

"Bloated or missing something" could also mean two different things. Maybe no app fits how you work, and yours would. Or maybe each one felt great for two weeks, then the list filled with stale tasks and opening it became unpleasant. In that case your own app would probably go the same way, unless the review screen is what fixes it. And if part of the appeal is simply that it'd be fun to build, that's a perfectly good reason, and then none of this matters as much.

So think of the last one you gave up on: what was happening around the time you stopped opening it?

## Turn 2

**Person:** It was about the same as every other time. The list grew past about 60 items, opening it started to feel bad, and I stopped opening it.

**Assistant:** That changes the idea for me. The app didn't lack a feature. The list became a pile of things you hadn't done, and you did the sensible thing and stopped looking at it. Natural-language input would probably make that worse, since the easier it is to add things, the sooner you hit 60. Sync just puts the pile on your phone too.

So I'd stop thinking of this as a todo app with a review screen. The review is the idea, and the question is how things *leave* the list without you doing them. Most apps give you two exits, done or deleted, and deleting feels like admitting defeat, so everything stays. I suspect a lot of your 60 were never really tasks, just things you thought of once and didn't want to lose.

My doubt is about the daily part. A review that walks you through 60 stale items is the same bad feeling, now on a schedule. It only helps if it stays short and still works after you've skipped a week, because you will skip a week.

You can also find out whether this holds up before building anything: take that last abandoned list, if you still have it, and go through it once. If most of it can go and you feel relieved, you're onto something. If you can't bring yourself to drop things even then, a nicer screen won't do it for you, and I'd skip the app.

## Turn 3

**Person:** I don't really want to skip the app, though. I can see the point about stuff needing a way off the list, but how would that work so the review stays short and doesn't turn into the same guilt pile every morning?

**Assistant:** Then let things leave by themselves. Every item fades after, say, two weeks unless you actively keep it. Right now, doing nothing means the item stays and nags you. Flip that, and doing nothing clears it. Faded items go somewhere searchable, so nothing is lost, but the app never shows you a count of them.

The morning screen then only needs to show a few things, however many exist underneath (items invented):

```
Friday

Fixed date
  Car insurance, due Monday

Fading today
  Look into standing desks      [keep]
  Reply to Sam about the trip   [keep]

Pick up to three for today
  > _
```

You're done in a minute, and ignoring the screen is a valid answer. Skip a week and you come back to the same short screen, with no backlog of missed reviews, because the fading carried on without you. If a lot faded while you were away, it says so in one quiet line you can open or ignore.

Two details matter. Things with real consequences, like the insurance, must never fade, so anything with a date stays until you deal with it. And "keep" should cost a little more each time. By the third keep, I'd have it ask you to pick a day or let it go, otherwise you'll tap keep on everything and rebuild the pile.

The weak spot is trust. If you worry that something important will slip away undated, you'll start keeping a second list somewhere else, and then this one is dead. I think the searchable archive is enough to prevent that, but only you know whether you'd feel relieved or anxious watching 40 items disappear.

It also makes the weekend more realistic: fading and this one screen are the app. Language input can wait, and so can proper sync if one simple web page opens on both devices.

## Turn 4

**Person:** That fading idea is nice, and it actually makes me want to build it more. For the phone app, should I use React Native or Flutter?

**Assistant:** Neither, for this one. I'd make it a web page you add to your phone's home screen. The whole app is one short screen and a text box, so native buys you little, and the same page works on your laptop. With both devices talking to one small server, most of the sync problem goes away too. The catch is that you need a connection, unless you do extra work for offline.

A native app also brings chores that have nothing to do with your idea. If you're on an iPhone, for example, an app you install yourself with a free Apple account stops working after about a week and has to be reinstalled, as far as I remember (I haven't checked that lately). That's a silly way to lose a todo app.

I'd change my mind if you want a home screen widget, or adding things offline is a must. Then I'd pick React Native with Expo, mostly because JavaScript is easier to share with a web version on the laptop. If you already know Flutter well, use Flutter; familiarity matters more than the difference between them.

The widget is the one I'd think about. You stopped opening the last app, and a widget shows you today's three things without you having to open anything. I'd still start with the web page, because the first thing to learn is whether fading feels like relief, and you can find that out without a widget.

## Turn 5

**Person:** I think I'll do the web page first, then, and leave the widget until I know the fading actually feels like relief. It's a weekend project, so I'd rather not spend half of it fighting app installs. Thanks, this gave me a much clearer idea of what I'm building.

**Assistant:** Good call. One thing to watch: with a two-week fade, you won't feel anything for two weeks. I'd set it to three or four days at first and load in your old list, if you still have it, so things start disappearing within the week. Then notice whether you're relieved, or whether you go digging in the archive to check on things. If you keep digging, change the fading before you add anything else.

If you'd like, I can save a short note of what you've settled and what's still open, so you have it when you sit down to build. Have fun with it!
