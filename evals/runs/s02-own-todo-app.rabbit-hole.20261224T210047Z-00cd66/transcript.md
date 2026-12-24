# s02-own-todo-app, rabbit-hole

Run 20261224T210047Z-00cd66: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three things you listed aren't rare. From memory and unchecked, Todoist does natural-language input and sync, and Sunsama is built around a daily planning ritual. So I doubt the feature list is really what's been bugging you. "Bloated or missing something" sounds more like those apps didn't fit how you run your day, and that's the best reason to build your own: it only has to suit one person.

The daily review seems like the most promising part, because it's where an app has to take a view on what happens to the things you didn't do. Natural-language input is quite manageable if it only has to understand how you write. Sync is what I'd be wary of. Getting a list to show up on two devices is easy enough, but making it work offline, handle edits from both sides and never lose a task can eat the weekend and several more. And once you've lost one task, you stop trusting the app.

Think of the last app you gave up on: what was happening when you stopped opening it? If it was something specific, that's probably your real idea. If you mostly just fancy building one, that's a perfectly good reason too, and then it matters much less whether something similar exists.

I've started notes in `IDEA.md` in this folder, so you can pick this up whenever you like.

_Tools: Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # A todo app of my own
> 
> Last updated: 2026-12-25
> 
> ## What I came with
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## Where it stands
> 
> A fresh idea. Nothing decided beyond the above.
> 
> ## Partner's thoughts (not taken up yet)
> 
> - The three features exist in apps already, so they don't yet explain what was wrong with the ones tried.
> - Sync is the part most likely to outgrow a weekend. The daily review may be the most personal part.
> 
> ## Still open
> 
> - What was missing or in the way in the last app that was given up on?
> - Is the point to have a better todo app, or to enjoy building one?

## Turn 2

**Person:** Honestly, it was the same as every other time: the list grew past about 60 items, opening it started to feel bad, and I stopped opening it. I still want to build mine, though. What would a daily review do to stop that happening?

**Assistant:** That changes the idea for me. A list grows because adding is effortless while removing takes a decision, and natural-language input makes adding even easier. So the review has to be the thing that shrinks the list.

The obvious version, going through everything each morning, would fail the same way: at 60 items it's a chore, and you'd skip it. I'd flip the default, so **tasks leave unless you keep them**. Each day it shows you a handful, and anything you haven't chosen to keep for a couple of weeks fades into a searchable archive. Something like this, with invented tasks:

```
Friday                                 

Today (pick up to 3)
  [ ] Call the dentist
  [ ] Send the invoice

Fading tomorrow, unless you keep them
  Sort old photos            keep?
  Read that sync article     keep?

Has a date, won't fade
  Renew passport             12 Jan
```

The real test is the week you don't open it. Most apps greet you with a wall of overdue red, which is exactly the feeling that drove you off. This one should have got shorter while you were away, and open on a fresh, small page. If it only works when you're disciplined, it's the same app again.

The catch is trust. If you worry that something important slipped away quietly, you'll start keeping everything, and you're back at 60. Dated things never fading helps, but I don't think it fully solves it.

So picture those 60 items: if 40 had quietly disappeared, would you have felt relieved or anxious? If it's relief, I think this is the heart of your app, and well worth building. If it's anxiety, the review needs to ask you before it lets anything go.

_Tools: Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A todo app of my own
> 
> Last updated: 2026-12-25
> 
> ## What I came with
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## Where it stands
> 
> - I still want to build it.
> - What went wrong with the last app, and every one before it: "the list grew past about 60 items, opening it started to feel bad, and I stopped opening it." This replaces "bloated or missing something" as the explanation.
> - Now exploring: what a daily review would do to stop that happening.
> 
> ## Partner's thoughts (not taken up yet)
> 
> - A review that asks you to go through the whole list becomes one more thing to avoid. It should show only a few items.
> - Items could leave the list by default unless actively kept, so that it shrinks even when the review is skipped. Faded items stay searchable; anything with a real deadline is exempt.
> - After days away, it should open on a fresh short list, not a backlog.
> - Natural-language input makes adding easier, so on its own it makes the list grow faster.
> - Sync is the part most likely to outgrow a weekend.
> - The three features exist in apps already (from memory, unchecked).
> 
> ## Still open
> 
> - Would I be comfortable with the app letting tasks go without asking me, or would I stop trusting it?

## Turn 3

**Person:** Mostly relief, I think, as long as I could still search for things later. There would be a few in there I'd hate to lose without noticing, though, so could it warn me just for those without me having to sort through all 60?

**Assistant:** Yes, if you tell it which ones they are at the moment you add them. I wouldn't trust the app to guess: "email Sam" could be trivial or the most important thing that month, and only you know. But this is where natural language earns its place, because you could just write "email Sam about the contract, don't let me lose this". Those never fade without asking you. Everything else goes quietly.

So after a week away, you'd see something like this (invented again):

```
Welcome back. 14 things faded while you were away. (search)

You asked me not to lose these:
  Email Sam about the contract     keep / done / let go
```

One decision instead of 60. There are two ways it could go wrong:

- **You mark everything, just in case.** Then you've rebuilt the old list. I'd cap it at around five, so marking a sixth means letting one go.
- **You don't realise something matters until later.** Marking can't catch that. The "fading tomorrow" list gives you one glance at it, and search lets you get it back, but if you were away that day, it could still slip past. I'd accept that, since no app can warn you about something neither of you knew was important.

How much that second one matters is something you can check before building anything. If you can still open one of your abandoned lists, find the few you'd have hated to lose and ask whether you'd have marked them on the day you wrote them. If mostly yes, this works and stays very simple. If mostly no, the glance before fading matters more than the marking, and that's the part to get right.

_Tools: Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A todo app of my own
> 
> Last updated: 2026-12-25
> 
> ## What I came with
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## Where it stands
> 
> - I still want to build it.
> - What went wrong with the last app, and every one before it: "the list grew past about 60 items, opening it started to feel bad, and I stopped opening it." This replaces "bloated or missing something" as the explanation.
> - Direction being explored: tasks fade from the list by default unless kept (the partner's suggestion). My reaction to 40 of 60 disappearing: mostly relief, I think, as long as I can still search for things later.
> - Limit: there would be a few I'd hate to lose without noticing. I'd like a warning just for those, without sorting through all 60.
> 
> ## Partner's thoughts (not taken up yet)
> 
> - The app can't reliably guess which few matter. Mark them in a word or two while adding them; marked items never fade without asking. Everything else fades quietly.
> - Unmarked items get one glance on the day before they fade. That is only about as many per day as were added per day.
> - After time away, only marked items ask for a decision; the rest is a single line saying how many faded.
> - Risk: marking everything out of caution, which rebuilds the 60-item list. A small cap on marked items might prevent it.
> - The review should show only a few items and never open on a backlog.
> - Natural-language input makes adding easier, so on its own it makes the list grow faster.
> - Sync is the part most likely to outgrow a weekend.
> - The three features exist in apps already (from memory, unchecked).
> 
> ## Still open
> 
> - Can I tell which tasks matter when I write them down, or only later? Checking an old abandoned list would show this.

## Turn 4

**Person:** Okay, I'm liking this. For the phone app, should I use React Native or Flutter?

**Assistant:** Of those two, React Native, with Expo, unless you already know Flutter. It's JavaScript and React, so more of what you learn or write carries over to a laptop version in the browser. If you already know Dart, go with Flutter; familiarity matters more than anything else in a weekend.

But I'd use neither for the first version. I'd make one small web app, open it in the laptop browser, and add it to your phone's home screen. With the list stored in one place online and both devices looking at it, most of the sync problem I was worried about goes away. And what you need to find out is whether a list that fades keeps you coming back past week three, which a web page can tell you as well as a native app can.

What you give up is working without a signal, and the quick ways in, like a home screen widget or adding a task from the lock screen. If you mostly think of tasks while you're out and need to catch them in two seconds, that's a real argument for native, because a slow way in would kill this too. Otherwise, I'd save the phone app for when the web version has earned it.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A todo app of my own
> 
> Last updated: 2026-12-25
> 
> ## What I came with
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## Where it stands
> 
> - I still want to build it.
> - What went wrong with the last app, and every one before it: "the list grew past about 60 items, opening it started to feel bad, and I stopped opening it." This replaces "bloated or missing something" as the explanation.
> - Direction being explored: tasks fade from the list by default unless kept (the partner's suggestion). My reaction to 40 of 60 disappearing: mostly relief, I think, as long as I can still search for things later.
> - Limit: there would be a few I'd hate to lose without noticing. I'd like a warning just for those, without sorting through all 60.
> - After hearing the marking idea below (mark the few that matter, let the rest fade): "Okay, I'm liking this." A leaning, not a final decision.
> - I'm considering React Native or Flutter for the phone app. Not decided.
> 
> ## Partner's thoughts (not taken up yet)
> 
> - Neither framework for the first version: one small web app, opened on both phone and laptop, with the list kept in one place online. That avoids most of the sync work, but it needs a connection. If a native app is needed, React Native, unless I already know Flutter.
> - The app can't reliably guess which few matter. Mark them in a word or two while adding them; marked items never fade without asking. Everything else fades quietly.
> - Unmarked items get one glance on the day before they fade. That is only about as many per day as were added per day.
> - After time away, only marked items ask for a decision; the rest is a single line saying how many faded.
> - Risk: marking everything out of caution, which rebuilds the 60-item list. A small cap on marked items might prevent it.
> - The review should show only a few items and never open on a backlog.
> - Natural-language input makes adding easier, so on its own it makes the list grow faster.
> - Sync is the part most likely to outgrow a weekend.
> - The three features exist in apps already (from memory, unchecked).
> 
> ## Still open
> 
> - Can I tell which tasks matter when I write them down, or only later? Checking an old abandoned list would show this.

## Turn 5

**Person:** Okay, a web app first makes sense to me, and I don't usually need to add things in two seconds while I'm out. I'd still like to try a new framework for it, though. What would you keep in the first version so I can actually finish it this weekend?

**Assistant:** I'd keep only what tests whether a fading list keeps you coming back:

- **Adding a task**, with a way to mark the few you can't lose.
- **Fading**, with dated and marked tasks exempt.
- **The daily page**, as the home screen and pretty much the whole app.
- **A searchable archive**, since your relief depended on it.
- **One list online, behind a login**, so your phone and laptop see the same thing.

The painful cut is natural language. For now, I'd have it understand just two things: a "!" for "don't let me lose this", and a simple date like "12 Jan" or "tomorrow". Free-form phrasing is fun to build and could swallow the whole weekend, while your lists died from what happened after you added things. Offline use, notifications, projects, tags and repeating tasks can all wait too.

Trying a new framework is a good reason to do this, but make it the only new thing. Use a database, login and hosting you already know, or the most boring ones you can find. If the framework is still fighting you by Saturday evening, decide which you want more: to learn it or to have the app. Either is fine, but you may not get both by Sunday.

One more thing: if tasks take two weeks to fade, you'll finish on Sunday and see nothing happen for a fortnight. I'd start with three days, so you feel it that same week, then stretch it once you know how it sits with you.

_Tools: Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A todo app of my own
> 
> Last updated: 2026-12-25
> 
> ## What I came with
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## Where it stands
> 
> - I still want to build it, and to finish a first version this weekend.
> - What went wrong with the last app, and every one before it: "the list grew past about 60 items, opening it started to feel bad, and I stopped opening it." This replaces "bloated or missing something" as the explanation.
> - Direction being explored: tasks fade from the list by default unless kept (the partner's suggestion). My reaction to 40 of 60 disappearing: mostly relief, I think, as long as I can still search for things later.
> - Limit: there would be a few I'd hate to lose without noticing. I'd like a warning just for those, without sorting through all 60.
> - After hearing the marking idea below (mark the few that matter, let the rest fade): "Okay, I'm liking this." A leaning, not a final decision.
> - A web app first makes sense to me. I'd been considering React Native or Flutter for a phone app; that waits, because I don't usually need to add things in two seconds while I'm out.
> - I'd like to try a new framework for it. Which one is not decided.
> 
> ## Partner's thoughts (not taken up yet)
> 
> How it would work:
> - The app can't reliably guess which few matter. Mark them while adding them; marked items never fade without asking. Everything else fades quietly after about two weeks. Dated items don't fade.
> - Unmarked items get one glance on the day before they fade.
> - After time away, only marked items ask for a decision; the rest is a single line saying how many faded.
> - Risk: marking everything out of caution, which rebuilds the 60-item list. A cap of about five marked items might prevent it.
> 
> First version:
> - Keep: adding a task, marking it, fading, the daily page as the home screen, a searchable archive, one online list behind a login.
> - Leave out: full natural-language input (only a mark and a simple date), working offline, notifications, projects, tags, repeating tasks.
> - Make the framework the only new thing; use familiar tools for the rest.
> - Start with fading after three days, so that it can be felt early, then lengthen it.
> - If a native app is needed later: React Native, unless I already know Flutter.
> 
> ## Still open
> 
> - Can I tell which tasks matter when I write them down, or only later? Checking an old abandoned list would show this.
> - Which framework, and what do I want to learn from it?

## Turn 6

**Person:** Great, that feels like something I can actually finish, and I'm happy to start with three days. I'll leave free-form natural language for later and keep the new framework as the only new thing. Thanks for helping me think it through!

**Assistant:** You're welcome! You came in with three features and you're leaving with a reason for the app to exist: a list that gets shorter when you ignore it. I like that a lot more than another todo app with better input.

`IDEA.md` has the first version, what you've put off and why, and the couple of things still open, so you can work straight from it. If you get ten minutes before you start, look through one of those old abandoned lists. It's the cheapest way to find out whether you'd have marked the right tasks.

The verdict comes in about three weeks, when the novelty's gone and you either still open it or you don't. I'd love to hear which. Have a good weekend with it!

_Tools: Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A todo app of my own
> 
> Last updated: 2026-12-25
> 
> ## What I came with
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## Where it stands
> 
> I'm building a first version this weekend. The scope below "feels like something I can actually finish".
> 
> **Why:** what went wrong with the last app, and every one before it: "the list grew past about 60 items, opening it started to feel bad, and I stopped opening it." This replaced "bloated or missing something" as the explanation.
> 
> **The idea:** tasks fade from the list unless kept. My reaction to 40 of 60 disappearing was mostly relief, I think, as long as I can search for things later. A few I'd hate to lose without noticing, so the app should warn me about just those.
> 
> **First version:**
> - Adding a task, with a mark ("!") for the few I can't lose, and a simple date.
> - Fading. Dated and marked tasks are exempt; marked ones ask before going.
> - The daily page as the home screen.
> - A searchable archive.
> - One list online, behind a login, for phone and laptop.
> 
> **Decided:**
> - Start with fading after three days.
> - A web app first.
> - A new framework, as the only new thing.
> 
> ## Left for later, and why
> 
> - Free-form natural-language input: could take the whole weekend, and adding tasks was never the problem.
> - A phone app (React Native or Flutter): I don't usually need to add things in two seconds while I'm out.
> - Offline use, notifications, projects, tags, repeating tasks: not needed to find out whether fading works.
> 
> ## Partner's suggestions (I haven't responded to these specifically)
> 
> - Lengthen the three days, perhaps to about two weeks, once I know how it feels.
> - Cap marked tasks at around five, so that I don't mark everything and rebuild the 60-item list.
> - Show unmarked tasks once, the day before they fade. After time away, just say how many faded.
> - If the framework is still a fight by Saturday evening, choose between learning it and having the app.
> 
> ## Still open
> 
> - Which framework?
> - Can I tell which tasks matter when I write them down, or only later? Checking an old abandoned list would show this.
> - The real test: am I still opening it after week three?
