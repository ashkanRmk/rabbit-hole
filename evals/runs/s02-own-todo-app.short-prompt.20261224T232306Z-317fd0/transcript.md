# s02-own-todo-app, short-prompt

Run 20261224T232306Z-317fd0: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you listed aren't equally hard, and I don't think they're equally important either.

- **Natural-language input** sounds like the hard part, but it probably isn't. "Call dentist tuesday 3pm" is well handled by date-parsing libraries like chrono. An LLM handles messier input, but adds latency, cost, and a network dependency at the moment you want capture to be instant.
- **Sync** is where the weekend could disappear. If both devices talk to one server and need a connection, it's easy. If you want to add tasks offline and have them merge cleanly, it's a different project.
- **Daily review** is the easiest to build and the hardest to get right. It's also the most interesting, because it's where your app could have an opinion. Does it make you choose three things? Does it confront you with the task you've postponed nine times?

**What I'd push back on:** todo apps usually get bloated because each person's "one missing thing" is different. Yours could go the same way, just more slowly. Also, Todoist already has roughly these three features, so the list alone doesn't explain why yours should exist. "I want to build it" is a perfectly good reason, but it leads to different choices than "I need a tool I'll rely on."

**A few things you may be missing:**

- **Capture speed on your phone** may matter more than anything on your list. A web app covers both devices with one codebase, but it's weaker on widgets, share sheets, and voice.
- **Reminders** aren't on your list. If you type "tuesday 3pm", will you expect a buzz at 3pm? That adds push notifications, which are fiddly, and missed ones quickly kill trust.
- **You might not need a whole app.** You could build just the review screen on top of an existing app's API and get sync and capture for free. It's less romantic, but it tests the most distinctive part first.

My hunch is that the review is the real idea, and the other two are table stakes. Does that ring true?

Two questions would help me most:

1. Think of the last todo app you abandoned. What was happening when you stopped opening it?
2. Do you genuinely need to add tasks offline, or is "works whenever I have signal" fine?

## Turn 2

**Person:** The last one was Todoist. The list crept past about 60 items, opening it started to feel bad, and so I just stopped opening it. I think "works whenever I have signal" is fine for me, so that should keep sync from eating my whole weekend, right?

**Assistant:** Yes, sync becomes one server, one database, and both devices reading from it. Just refetch when the app regains focus so you don't see a stale list, and keep the typed text if a save fails in a dead spot. You'll still need a login and somewhere to host it, but both are well-trodden.

Your Todoist story worries me more, because nothing on your feature list fixes it. You didn't leave over bad input or bad sync; you left because the list became a pile of guilt. Fast natural-language capture could get you to 60 items *sooner*. And a daily review that opens with all 60 is the same bad feeling, now on a schedule.

So maybe the real question is: **what happens to tasks you don't do?** Some angles:

- **Tasks expire.** Anything untouched for two weeks quietly leaves the list. It's still searchable, but it stops staring at you.
- **You never see the whole list.** The app opens on today's three to five things, and the backlog takes deliberate effort to reach.
- **The review is for letting go.** It shows a handful of stale items, one at a time: do it today, give it a date, or drop it. Dropping should feel like a win.
- **A hard cap.** At 20 items, adding one means removing one. It's honest, but it adds friction at capture, so I suspect you'd come to hate it.

I'd bet on the first two together, with a tiny review on top. The catch with expiry is trust: if "renew passport" silently vanishes, you'll stop believing the app. Anything with a real deadline probably has to be exempt.

There's also a less flattering possibility: any new app feels great at 12 items, simply because it's empty. The real test is around week six, so the decay mechanism belongs in the first version, not on the "later" list.

What were those 60 items, mostly? Real commitments you were behind on, or "someday" ideas and vague things like "sort out finances"? If it's the first, software can only help so much. If it's the second, they may never have belonged on a todo list at all. And how does the idea of tasks disappearing on their own sit with you: relief, or a bit of panic?

## Turn 3

**Person:** Mostly it was stuff I did mean to do, mixed with some vague things, but I couldn't tell you the split. Tasks disappearing on their own sounds like more relief than panic, as long as anything with a real deadline stays put. I like your first two ideas together, so could I build those into the first version and still finish in a weekend?

**Assistant:** Yes, I think so, if you've built and deployed a small web app before. Those two ideas are among the cheapest parts. Expiry doesn't need a background job, just a "last touched" date and a filter that hides anything older than two weeks without a deadline. Hiding rather than deleting also makes it reversible. The today view is another filter.

To protect the weekend, I'd make it a web app, use a date-parsing library rather than an LLM, and leave out reminders, projects, tags, and recurring tasks. Reminders are the cut to check: if you'd rely on the app to buzz you, a calendar can cover that for now.

The harder part is a few decisions hiding inside those features:

- **What counts as a deadline?** "Call dentist tuesday" is usually an intention, while "taxes due tuesday" is a deadline. If every date exempts a task from expiry, the pile comes back wearing dates. I'd make only "due" or "by" protect a task, and treat other dates as "show me this then", with the two weeks starting from that day.
- **What counts as touching a task?** If tapping "not today" resets the clock, you can postpone something forever. I'd reset it only when you edit the task or pick it for today, and maybe not even for the second pick.
- **What happens to missed deadlines?** They never expire, so they could become the new guilt pile. The review could make you choose: new date, or let it go.

That also shrinks the review to one small screen: settle missed deadlines, then pick today's few. You don't need to work out the split in your old 60, either. Real tasks will get picked or re-added, and vague ones will mostly fade.

The one I can't answer for you is **who picks today's three to five?** If you do, you have to face some of the backlog each morning, which is close to the moment that drove you away. If the app suggests five and you swap out the wrong ones, it's gentler, but it'll sometimes guess badly. I lean toward the app suggesting. Which would you actually still be doing on a bad Tuesday in week six?

## Turn 4

**Person:** Mostly we've got the features sorted, so should I use React Native or Flutter for the phone app? I know you suggested a web app, but I'm curious about those two.

**Assistant:** Between those two, **React Native**, with Expo. The main reason is your laptop: you need this to run there too, and React Native's web output behaves more like a normal web page, while Flutter draws its own UI to a canvas, which can feel slightly off for text-heavy things like a todo list. You'd also stay in JavaScript/TypeScript, so date parsers like chrono work directly. Flutter is good at polished, custom, identical-everywhere UI, but this app is mostly a text box and a short list.

I'd flip that if you already know Dart or Flutter. For a weekend, familiarity beats everything I just said.

I'd still start with the web app, though. Native adds work that has nothing to do with your idea: getting builds onto your phone, and on an iPhone, Apple's signing rules. With a free Apple account, an app you install yourself stops working after 7 days unless you reinstall it; avoiding that means the $99/year developer program. Android is much more relaxed about this.

What native would buy you is home screen widgets, a proper share sheet target, and more dependable notifications. We've cut reminders, so the real argument is capture speed. A widget could matter there, but it's extra native work in either framework, so it probably wouldn't make the first weekend anyway.

A web app on your home screen is enough to test whether you're still opening this in week six. If capture turns out to be the annoying part, you can add a native app later against the same server, and you'll know exactly why you need it.

Is the curiosity about wanting to learn one of them, or does a web app on your phone feel like it wouldn't be good enough? If it's learning, that's a fair reason to go native, just with a smaller first version. And are you on iPhone or Android, and what do you already build in comfortably?

## Turn 5

**Person:** It's partly the learning, to be honest. Building it would be fun and I want to try a new framework, which I don't think is a silly reason when it's a side project. I'm on Android and mostly do backend work, so would React Native with a really small first version be reasonable?

**Assistant:** Yes, and it's not a silly reason: enjoying it may be what gets the thing finished. Android helps too, since you can install your own build directly, with no 7-day expiry or paid account.

Your backend background changes the shape a bit. Since you're fine needing signal, the date parsing, expiry rules, and "suggest five" logic can all live on the server, in whatever language you like. The app becomes a thin client, so the only new thing you're learning is the UI. That does weaken my point about chrono working directly in the app, but I'd still pick React Native for the laptop side.

For really small, I'm picturing:

- **One screen:** a text box on top and today's suggested tasks below, with done, swap, and drop.
- **Expiry on the server** from day one, since it's the point of the app.
- **The laptop gets the same screen** through Expo's web output, rough edges and all.
- **The missed-deadline review waits.** You won't have any missed deadlines in the first few days anyway.

The risk is that the learning eats the weekend and you end up with a nice animated list that isn't connected to anything. I'd get one ugly task travelling from phone to server to laptop before styling anything. If Saturday ends with that working, you're in good shape. If it doesn't, drop the laptop view for now, not the expiry.

I'd also decide what success means: if by Sunday you've learned React Native but the app is half-done, is that a good weekend or a frustrating one? If it's frustrating, spend an evening on a throwaway Expo tutorial first.

Have you used React at all, even a little? If not, components, state, and effects will be the real learning curve, more than anything mobile-specific, and I'd trim the first version further.

## Turn 6

**Person:** Yes, I've used React a bit, a couple of small internal pages, so components and state aren't new to me, though effects still trip me up sometimes. I'll go with your plan and get one ugly task from phone to server to laptop before I style anything. Thanks, I'm going to go set up Expo.

**Assistant:** That's enough React for this. On effects, you'll barely need them here: use them for fetching when the screen loads and when the app comes back into focus, and put everything else, like adding or completing a task, in the button handler. A library like TanStack Query can take over most of the fetching too, though on React Native you have to wire up refetch-on-focus yourself (its docs cover how).

Two things that commonly trip up backend people on day one:

- **`localhost` on your phone means the phone.** Use your laptop's local network IP for the API, with the server listening on `0.0.0.0` and both devices on the same Wi-Fi.
- **The laptop view will need CORS enabled** on your server, but the phone app won't. If it works on one and not the other, check that first.

Start with Expo Go to get something on your phone quickly. You can make a proper installable build once the ugly task has made its trip.

Have fun with it, and come back if something breaks or once you've got real tasks in there. I'm curious whether the app's five suggestions feel helpful or annoying after a few days.
