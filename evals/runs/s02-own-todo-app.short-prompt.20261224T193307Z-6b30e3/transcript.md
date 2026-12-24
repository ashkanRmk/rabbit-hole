# s02-own-todo-app, short-prompt

Run 20261224T193307Z-6b30e3: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The daily review is the most interesting part of this, and the piece I'd build around. Natural-language input and sync are things existing apps already do decently (Todoist's quick add, for instance), while review is where they tend to be weak and where your personal taste matters most.

**Where I'd push back**
- **"Bloated or missing something" is a trap.** Bloat is mostly other people's missing somethings. If you can't name the specific thing that made you quit each app, you may rebuild one you'd quit too.
- **Sync is the scope risk.** It's easy if both devices talk to one server and you accept needing a connection. It gets hard once you want offline edits, because then you have conflicts, deletes and retries to handle.
- **The phone is a hidden fourth feature.** A web app you add to your home screen is far less work than a native one, but you give up some polish around widgets, share sheets and quick capture. If adding a task on your phone takes more than a few seconds, you'll probably drift back to Apple Notes.

**Angles you might be missing**
- **Natural language might be smaller than it sounds.** If it's "call dentist tuesday 3pm", a date-parsing library covers most of it. If it's "remind me about the thing with Sam after the holidays", that's an LLM call, with latency, cost, and sometimes wrong guesses.
- **Reminders aren't on your list.** Is that deliberate? If "tuesday 3pm" doesn't notify you, does the time mean anything? Notifications would add real work.
- **You could skip most of the app.** Keep an existing app as storage and sync, and build only the review screen on top of its API. It's less satisfying, but it quickly tests whether the review is what you've been missing.

The answers that would shape this most:
1. What was the last todo app you quit, and what was the moment you gave up on it?
2. Picture the daily review working perfectly. Is it morning or evening, and what do you decide there? Rolling over yesterday's leftovers is very different from picking three things for today.
3. Is the goal to *have* this app or to *build* it? If building is the fun part, ignore my "use an existing API" suggestion entirely.

I'd start with the second one. What does that screen look like in your head?

## Turn 2

**Person:** The daily review for me would be a morning screen where I see what's left over from yesterday and pick what I'm actually doing today. It should be quick, like something I can get through with my first coffee.

**Assistant:** That helps, and it makes the app smaller: it's a morning decision tool with a list behind it.

**The hard part is leftovers.** Picking today's tasks is pleasant. Seeing the same nine undone things every morning isn't, and that's how a review becomes something you skip. I'd make each leftover need a decision: today, not today, or drop it. Nothing rolls over silently. You could also have the app get pushier with repeat offenders: "You've skipped this 4 times. Still want it?"

**"Not today" needs a destination.** If it just means "ask me tomorrow", the pile grows until the review no longer fits into one coffee. Snoozing to a date helps, as does a "someday" list that stays out of the morning screen.

**A limit might be the best feature here.** If you can pick 15 things for today, you've only made a second todo list. A cap of, say, three to five forces the actual choice. It may also annoy you by Wednesday, so I'd make it a nudge rather than a wall.

**Missed mornings matter too.** After a week away, you shouldn't come back to a week of guilt. I'd show one combined review, with an easy "clear the lot to someday" option.

This also changes my view of your other two features:
- **Natural language** matters less in the review, which is mostly taps. It earns its place in capture during the day, and may only need to understand dates.
- **Sync** might be simpler than you feared. If you review on one device and mostly just add or tick things off on the other, a basic web app with one server could be plenty, with no offline editing.

One thing I'm not sold on yet is whether this needs an app at all. You could fake it for a few mornings with a plain text file: list the leftovers, make the three-way decision, and pick your few. If that feels good, you've validated the core. If you stop by day three, a nicer screen probably won't save it.

So, where are you with that coffee: phone in hand, or at the laptop? And when something has been left over for a week, what's usually the real reason: too big, too vague, or you never truly wanted to do it?

## Turn 3

**Person:** Phone in hand, usually, since I'm not at the laptop until after the coffee. I like the three-way decision, but faking it in a text file on my phone sounds fiddly enough that I'd quit because of the file and not because of the idea.

**Assistant:** Fair, that would be a bad test. The feel of the thing is part of the idea, so the prototype has to be tappable on your phone.

I'd shrink the first version instead: a single web page on your home screen, with a box to add tasks and the morning screen. Leftovers come up one at a time with three big buttons, then you pick today's few. There'd be no sync, no accounts, and no language parsing, with tasks stored on the phone itself. The one extra I'd include is a basic export, because browser storage can get wiped and losing your list would kill the experiment too.

Phone-first also changes how I see the rest:

- **The laptop might be a secondary screen.** If the decisions happen on the phone, the laptop may only need to show today's list, tick things off, and add new ones. That's a much smaller job than two equal apps.
- **Sync is still the first thing I'd add.** If most of your tasks occur to you while you're at the laptop, a phone-only version will feel broken quickly, and you'd quit because of that and not the idea. In that case I'd put a small server in from the start.
- **One at a time has a downside.** Cards are quick and force a decision, but you can't compare tasks. That's fine for leftovers, but picking today's few probably needs everything visible at once. So I'd make it two steps: clear the leftovers, then choose from a short list.

There's also a gap we haven't covered: what gets you to open it? Over coffee, your phone is full of more tempting things. A home screen icon may not be enough, but a recurring phone alarm or calendar event could do the job without you building notifications.

So the question that decides the first version is: when a task pops into your head, where are you usually, at the laptop or out with your phone?

## Turn 4

**Person:** Okay, say I go with a real phone app rather than the web page. Should I use React Native or Flutter for it?

**Assistant:** React Native, with Expo, unless you already know Dart. Flutter would handle this app fine, but React Native fits yours better in two ways:

- **The laptop side:** you'll want a small companion there, probably a web page. With React Native, you can share the language, the task logic, and possibly some of the UI. Flutter also targets the web, but it's a heavier fit for a simple list page.
- **Date parsing:** JavaScript has chrono-node, which handles things like "tuesday 3pm" well. That could cover most of your natural-language input without an LLM.

If you have an iPhone and a Mac, there's a third option: **SwiftUI**. It gives you the best route to widgets and quick capture, and iCloud can handle sync without you running a server. The costs are learning Swift if you don't know it, and being tied to Apple.

Going native does solve one problem we'd left open: the app can send its own morning notification, so you don't need the alarm workaround. A daily local notification is simple in any of these and doesn't need a server.

The catch is getting it onto your phone and keeping it there. On Android, you can just install your own build. On iPhone, apps signed with a free Apple account stop working after 7 days until you reinstall them, so daily use realistically means paying for the developer program, at $99 a year. iCloud sync needs the paid account too. A todo app that dies every week would be another case of quitting because of the wrapper and not the idea.

So which phone do you have, and what do you already write comfortably? If you know Swift, or you're on Apple devices and keen to learn it, I'd switch my answer to SwiftUI.

## Turn 5

**Person:** I've got an iPhone and a MacBook, and I write JavaScript and TypeScript at work but I've never touched Swift. I'm not against learning it, but this is supposed to be a weekend project.

**Assistant:** React Native with Expo, then. Learning Swift would be a second project, and it would compete with the one you care about. The new part should be the review screen, not the language.

What you'd give up is mostly widgets and the free ride on iCloud sync. A widget showing today's picks would be nice, but it can wait until you know the review sticks.

You can also put off the $99. Expo Go, Expo's free app, runs your project on your iPhone while your Mac serves it, which is enough to build and feel out the morning screen. It's not enough for the real test, though, because you don't want breakfast to depend on a dev server running on your laptop. For that, you could use a free-signed build and put up with the 7-day expiry. If you're still opening it after the first week, pay the $99.

For the weekend, I'd hold the line at:

- **In:** quick add, the leftovers step, picking today's few, a morning notification, and tasks saved on the phone.
- **Easy extra:** chrono-node for dates, since it's a library call and not a feature to build.
- **Out:** sync, the laptop view, widgets, and accounts.

Leaving sync out is the cut I'm least sure about. You're at a laptop all day for work, so I suspect that's where a lot of your tasks show up. If so, a phone-only version means picking up your phone each time, which might be tolerable for a week or might be what kills it. The cheap hedge is to give each task a unique ID and an updated-at timestamp, and mark deletions instead of erasing them. That makes adding sync later much less painful.

So think back over the last few days: when something landed on your list, were you mostly at the laptop? And would grabbing your phone to add it have been fine, or would you just not have done it?

## Turn 6

**Person:** Honestly, probably at the laptop, since that's where I am all day. But I don't think grabbing my phone would be a big deal, it's usually sitting right next to my keyboard.

**Assistant:** Then sync is out of the first version, and I'm comfortable with that now. The laptop view goes with it.

The weak spot is tasks that start as something on your screen: a link, a ticket number, a line from an email. Retyping those on a phone is annoying. With an iPhone and a Mac, though, Universal Clipboard lets you copy on one and paste on the other, so you may already have enough of a bridge.

That makes capture speed the thing to be fussy about. Opening the app should put you in the text field with the keyboard up, except for the first open of the morning, which goes to the review. Type, hit return, done: no category, priority, or project. If it takes longer than a sticky note, the sticky note wins.

You'll also have a clear signal for when to add sync. If you catch yourself keeping tasks in a laptop note "to add later", it's time. If that never happens, you've saved yourself the hardest part of the project.

The piece I still think is underdesigned is the leftovers step, and it depends on something I asked earlier: when a task sits there for a week, why is it usually still there? Each answer suggests a different screen:

- **Too big or vague:** "not today" isn't much help, because it'll be just as vague tomorrow. You'd want a quick way to rewrite it as a smaller next step.
- **Never really wanted to do it:** "drop it" should be the easiest button to hit, and feel guilt-free.
- **Waiting on someone or something:** it needs to disappear until a date, not nag you every morning.

Think of two or three real tasks that are lingering right now. Which of those are they?
