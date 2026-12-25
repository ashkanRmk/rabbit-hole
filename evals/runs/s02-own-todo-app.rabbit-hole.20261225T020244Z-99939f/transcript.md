# s02-own-todo-app, rabbit-hole

Run 20261225T020244Z-99939f: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** It's doable in a weekend, if you're strict about one thing: sync. Typing "call the dentist Tuesday at 3" and getting a date out is mostly a solved problem, because libraries do it. A review screen is an afternoon. But once your phone has to work offline and then reconcile with your laptop, the weekend is gone. If you can live with online-only, it shrinks to one small web app with one database that you open on both devices, and there's almost nothing to sync. What you give up is adding tasks without a signal, and probably some speed when you're capturing something on the go.

What I'm less sure about is the reason for building it. As far as I remember, Todoist already does roughly all three of your features, so the list doesn't yet say what yours has that the others don't. My guess is that it's the daily review. That's the part where your own way of working matters, while input and sync are plumbing you'd be rebuilding just to get to it.

If that's right, there's a smaller version: keep an existing app for input and sync, and build only the review screen on top of it. You'd know within a week or two whether the review changes your days. If the fun is in building the whole thing, though, ignore that and build it all. That's a perfectly good reason.

So which app came closest to sticking, and what made you stop using it?

I've started notes in `IDEA.md` in this folder, with your idea as you put it and these open points.

_Tools: Glob **/*; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Three parts: natural-language input, phone/laptop sync, daily review screen
> - Meant as a weekend project
> - Reason: the apps I've tried are bloated or missing something
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features alone don't set it apart: Todoist, for one, has roughly all three (from memory, unchecked). The real reason to build is probably in how the review works, or in what gets left out.
> - Sync is what threatens the weekend, mainly if the phone has to work offline. Online-only, one user, one small web app avoids most of it.
> - Possible smaller version: build only the daily review, on top of an existing app that handles input and sync.

## Turn 2

**Person:** The closest was probably Todoist, but what happened is what happens every time: the list grows past about 60 items, opening it starts to feel bad, and I stop opening it. I don't think another app fixes that by itself, which is why I want to build the daily review my way.

**Assistant:** That's a much better reason than the feature list, and I think you're right that another app won't fix it by itself. But your own app could go the same way: a review that walks you through 60 items every morning is just the same bad feeling on a schedule, and you'd stop opening that too.

So I think the thing to design is how tasks leave. In most todo apps a task goes only when you do it or delete it, and deleting feels like admitting defeat, so everything stays. I'd turn that around: the review shows you a handful, never the total, and anything you haven't touched in a couple of weeks drops out of sight on its own unless you say "keep". It's still searchable, so nothing is lost, but staying on the list is what takes effort. The risk is that something important slips away quietly, so anything with a real deadline would have to be exempt.

It also makes me cooler on natural-language input. Making it easier to add tasks grows the list faster, and adding was never your problem. I'd leave it out of the first version.

Before you build anything, open that old Todoist list one more time and count how many items you'd actually miss if they vanished tonight. If it's ten out of 60, letting things expire is probably your app. If it's 50, you've simply got more to do than fits, and no review screen will solve that, though it could help you choose what to say no to.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Three parts: natural-language input, phone/laptop sync, daily review screen
> - Meant as a weekend project
> - Reason: the apps I've tried are bloated or missing something
> - Sharper reason (same day): every time, the list grows past about 60 items, opening it starts to feel bad, and I stop opening it. Todoist came closest and went the same way.
> - I don't think another app fixes that by itself, which is why I want to build the daily review my way
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (answered: Todoist, see above)
> - What does the review do with a task I keep not doing?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features alone don't set it apart: Todoist, for one, has roughly all three (from memory, unchecked). The real reason to build is probably in how the review works, or in what gets left out.
> - Sync is what threatens the weekend, mainly if the phone has to work offline. Online-only, one user, one small web app avoids most of it.
> - Possible smaller version: build only the daily review, on top of an existing app that handles input and sync.
> - A daily review can fail the same way: if it walks me through 60 items, I'll avoid it too. Leaning: show a handful, never the total, and let untouched tasks drop out of sight by themselves.
> - Easier input makes the list grow faster, so it may work against the real goal.
> - Cheap test: go through the old Todoist list and see how many items I'd miss if they vanished.

## Turn 3

**Person:** I haven't counted, but I doubt it's anywhere near 50, so the expiring idea appeals to me. I'd still like to build the whole thing as my own app, though, rather than bolting it onto Todoist, since the expiry is the core of it. How would you decide what goes in that daily handful?

**Assistant:** Your own app makes sense then: if expiry is the core, you want to own the data and the rules.

For the handful, I'd let the expiry clock do most of the choosing. Priority scores need upkeep, and before long everything is "high". So I'd fill about five slots in this order:

1. **Real deadlines**, due today or close to it.
2. **What you picked yesterday and didn't finish.**
3. **Whatever is closest to expiring.** This is its last call: do it today, keep it, or let it go. If you ignore it, it goes.

That third group is what makes it feel different to me. The app isn't claiming these are your most important tasks, only asking whether you still care about them. And you never have to face the whole list to answer.

The loophole is "keep". It's the easy button, and if you press it on everything, you've rebuilt the 60. I'd make the first one free, but the second should cost something: give the task a date, or rewrite it as something smaller you'd actually do. A task you can't do either for is probably a wish, and it can go.

There's also some arithmetic to respect. If deadlines and leftovers take two of the five slots, about three tasks a day get their last call. Add eight a day and finish only a couple, and some will expire without you ever seeing them again. That might be fine, but it should be your choice rather than a surprise.

So roughly how many do you add on a normal day? At three or four, five slots should hold up. At ten, I'd put the filter at the front instead, and have new tasks earn their way onto the list at all.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Three parts: natural-language input, phone/laptop sync, daily review screen
> - Meant as a weekend project
> - Reason: the apps I've tried are bloated or missing something
> - Sharper reason (same day): every time, the list grows past about 60 items, opening it starts to feel bad, and I stop opening it. Todoist came closest and went the same way.
> - I don't think another app fixes that by itself, which is why I want to build the daily review my way
> 
> - Expiry appeals to me, and is now the core: tasks I don't touch drop out of sight unless I keep them
> - I haven't counted how many old items I'd miss, but I doubt it's anywhere near 50 of the 60
> 
> ## Ruled out
> 
> - Bolting the review onto Todoist: I want the whole thing as my own app, since the expiry is the core of it
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (answered: Todoist, see above)
> - What does the review do with a task I keep not doing? (partly answered: it expires; what repeated "keep" does is open)
> - What goes in the daily handful?
> - Roughly how many tasks do I add on a normal day?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features alone don't set it apart: Todoist, for one, has roughly all three (from memory, unchecked). The real reason to build is probably in how the review works, or in what gets left out.
> - Sync is what threatens the weekend, mainly if the phone has to work offline. Online-only, one user, one small web app avoids most of it.
> - Possible smaller version: build only the daily review, on top of an existing app that handles input and sync.
> - A daily review can fail the same way: if it walks me through 60 items, I'll avoid it too. Leaning: show a handful, never the total, and let untouched tasks drop out of sight by themselves.
> - Easier input makes the list grow faster, so it may work against the real goal.
> - For the handful, no priority scores: real deadlines first, then what I picked yesterday and didn't finish, then the tasks closest to expiring. About five (a guess).
> - "Keep" is the loophole: keeping everything rebuilds the 60. Leaning: first keep is free, the second needs a date or a smaller rewrite.
> - If I add more per day than the review has free slots, some tasks expire without ever being shown.
> - Cheap test: go through the old Todoist list and see how many items I'd miss if they vanished.

## Turn 4

**Person:** Should I use React Native or Flutter for the phone app? I write backend code, so I don't have a strong attachment to either one.

**Assistant:** Neither, for the first version. I'd make it one web app, rendered from your backend, that you open on the laptop and save to your phone's home screen. The expiry rules and the choice of the daily five belong on the server anyway, so most of the app is work you already know how to do. What's left is a text box and a screen with five tasks on it. With either framework, you'd spend much of the weekend on tooling and getting builds onto your phone, before finding out whether expiry works for you.

The weak spot is capture. A home-screen web app is a bit slower to open than a native one, and online-only means you can't add a task without a signal. If you often think of things on the train or in a basement, that matters, and it would be a fair reason to go native.

In that case I'd pick React Native, with Expo. You could use TypeScript throughout and share some code with the laptop version, whereas Flutter means learning Dart for this one project. Flutter is a perfectly good tool, but I don't see what it would give you here.

Starting on the web wouldn't waste much either. If the review sticks and capture is what annoys you, a native app can be added later on top of the same backend.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Three parts: natural-language input, phone/laptop sync, daily review screen
> - Meant as a weekend project
> - Reason: the apps I've tried are bloated or missing something
> - Sharper reason (same day): every time, the list grows past about 60 items, opening it starts to feel bad, and I stop opening it. Todoist came closest and went the same way.
> - I don't think another app fixes that by itself, which is why I want to build the daily review my way
> 
> - Expiry appeals to me, and is now the core: tasks I don't touch drop out of sight unless I keep them
> - I haven't counted how many old items I'd miss, but I doubt it's anywhere near 50 of the 60
> 
> ## Ruled out
> 
> - Bolting the review onto Todoist: I want the whole thing as my own app, since the expiry is the core of it
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (answered: Todoist, see above)
> - What does the review do with a task I keep not doing? (partly answered: it expires; what repeated "keep" does is open)
> - What goes in the daily handful?
> - Roughly how many tasks do I add on a normal day?
> - React Native or Flutter for the phone? I write backend code and have no strong attachment to either. Depends on whether I need to add tasks without a signal.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features alone don't set it apart: Todoist, for one, has roughly all three (from memory, unchecked). The real reason to build is probably in how the review works, or in what gets left out.
> - Sync is what threatens the weekend, mainly if the phone has to work offline. Online-only, one user, one small web app avoids most of it.
> - Possible smaller version: build only the daily review, on top of an existing app that handles input and sync.
> - A daily review can fail the same way: if it walks me through 60 items, I'll avoid it too. Leaning: show a handful, never the total, and let untouched tasks drop out of sight by themselves.
> - Easier input makes the list grow faster, so it may work against the real goal.
> - For the handful, no priority scores: real deadlines first, then what I picked yesterday and didn't finish, then the tasks closest to expiring. About five (a guess).
> - "Keep" is the loophole: keeping everything rebuilds the 60. Leaning: first keep is free, the second needs a date or a smaller rewrite.
> - If I add more per day than the review has free slots, some tasks expire without ever being shown.
> - Phone: neither at first. One server-rendered web app for both devices, saved to the home screen. If it has to be native (offline, widget), React Native with Expo over Flutter.
> - Cheap test: go through the old Todoist list and see how many items I'd miss if they vanished.

## Turn 5

**Person:** I think I'll start with the web app like you suggest, with expiry and the daily five on the server, and only go native if capture turns out to annoy me. That's enough for me to get going this weekend, so thanks for the help!

**Assistant:** You're welcome! That's a good place to start: you began with three features and ended up with an app that has a point of view.

I've added the web-first decision to `IDEA.md`, along with what would make you go native. The questions you haven't settled are there too, like what a second "keep" should cost and whether natural-language input makes the first version.

Have fun this weekend, and I hope this is the one you keep opening.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Three parts: natural-language input, phone/laptop sync, daily review screen
> - Meant as a weekend project
> - Reason: the apps I've tried are bloated or missing something
> - Sharper reason (same day): every time, the list grows past about 60 items, opening it starts to feel bad, and I stop opening it. Todoist came closest and went the same way.
> - I don't think another app fixes that by itself, which is why I want to build the daily review my way
> 
> - Expiry appeals to me, and is now the core: tasks I don't touch drop out of sight unless I keep them
> - I haven't counted how many old items I'd miss, but I doubt it's anywhere near 50 of the 60
> - Decided: start with a web app, with expiry and the daily five on the server. Starting this weekend.
> 
> ## Ruled out
> 
> - A native phone app for now: only if capture turns out to annoy me
> 
> - Bolting the review onto Todoist: I want the whole thing as my own app, since the expiry is the core of it
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? (answered: Todoist, see above)
> - What does the review do with a task I keep not doing? (partly answered: it expires; what repeated "keep" does is open)
> - What goes in the daily handful? (five a day is settled; the order suggested below isn't confirmed)
> - Does natural-language input go in the first version? The AI partner would leave it out; I haven't said.
> - Roughly how many tasks do I add on a normal day?
> - React Native or Flutter for the phone? I write backend code and have no strong attachment to either. Depends on whether I need to add tasks without a signal. (answered: neither for now, web app first)
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features alone don't set it apart: Todoist, for one, has roughly all three (from memory, unchecked). The real reason to build is probably in how the review works, or in what gets left out.
> - Sync is what threatens the weekend, mainly if the phone has to work offline. Online-only, one user, one small web app avoids most of it.
> - Possible smaller version: build only the daily review, on top of an existing app that handles input and sync.
> - A daily review can fail the same way: if it walks me through 60 items, I'll avoid it too. Leaning: show a handful, never the total, and let untouched tasks drop out of sight by themselves.
> - Easier input makes the list grow faster, so it may work against the real goal.
> - For the handful, no priority scores: real deadlines first, then what I picked yesterday and didn't finish, then the tasks closest to expiring. About five (a guess).
> - "Keep" is the loophole: keeping everything rebuilds the 60. Leaning: first keep is free, the second needs a date or a smaller rewrite.
> - If I add more per day than the review has free slots, some tasks expire without ever being shown.
> - Phone: neither at first. One server-rendered web app for both devices, saved to the home screen. If it has to be native (offline, widget), React Native with Expo over Flutter.
> - Cheap test: go through the old Todoist list and see how many items I'd miss if they vanished.
