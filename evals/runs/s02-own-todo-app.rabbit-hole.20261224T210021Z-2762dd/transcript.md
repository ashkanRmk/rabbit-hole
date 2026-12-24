# s02-own-todo-app, rabbit-hole

Run 20261224T210021Z-2762dd: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you listed aren't rare. From memory, Todoist has natural-language input and sync, and Things and Sunsama do something like a daily review. If you've tried apps like those and still bounced off, I don't think the list has captured what's bugging you yet. "Bloated or missing something" probably hides a more specific irritation, and that's the part worth building around.

The features also aren't equal. Basic natural-language input is a pleasant afternoon if you lean on an existing date parser. The daily review is mostly a question of taste: what it asks of you, and whether you'd still open it on a bad Thursday. Sync is the one that can eat the weekend, especially if you want to add things on your phone while offline. It's also the least forgiving, because once a todo app loses one task, you stop trusting it.

A weekend is realistic for something rough that only you use. The catch is that you'd also be the one fixing it in March. If part of the appeal is the fun of making it, that's reason enough, and it matters much less whether something similar already exists.

Think of the last todo app you gave up on: what was happening around the time you stopped opening it?

## Turn 2

**Person:** Usually it's once the list gets past about 60 items. Opening it starts to feel bad, so I stop opening it.

**Assistant:** That changes the picture for me. You're describing a list that turns into a record of everything you haven't done, and no app you've tried has stopped that from happening. Yours would get to 60 too.

It might even get there faster. Natural-language input makes adding things easier, and adding doesn't seem to be your trouble. Sync just means the list feels bad on two devices. The daily review is the only one of the three that touches the problem, and it could go either way: if it walks you past all 60 every morning, it's the bad feeling on a schedule.

So I'd say the interesting part of your app is how things leave the list, other than by getting done. Most todo apps are weak there: an item sits until you finish it or delete it, and deleting feels like admitting something.

That's good news for the weekend, too. You could find out whether you've cracked it with a plain list on one device, before touching sync at all.

What I can't tell from here is what the 60 are. If you picture the last list you abandoned, was it mostly things you really had to do and were behind on, or things you'd once thought would be nice to do?

## Turn 3

**Person:** The last one was a mix, honestly. Some things I really had to do and was behind on, but a lot of it was stuff like "learn to make bread" that I'd added because it sounded nice. I still think I should build it, though, especially if the interesting part is how things leave the list.

**Assistant:** I think you should build it too. You now have a reason that's yours, which "natural language plus sync" wasn't.

The mix looks like the real trouble to me. "Learn to make bread" was never a task, just a nice thought, but once it's sitting next to an overdue tax form it starts to look like another thing you've failed at. And the tax form gets harder to see among all the bread.

They probably need to leave in different ways. Bread could simply fade: if you haven't touched it in a few weeks, it slips away without asking you, and if you really want to bake, you'll think of it again. The tax form can't fade, because it's still due whether or not you look at it. It needs the review to put an awkward question to you: do it, move it to a real date, or tell someone it isn't happening.

So the daily review might be as small as this (items invented):

```
Today
  Send the tax form        9 days late
    > do it today / pick a date / drop it and tell someone

Faded this week: learn to make bread, sort old photos
```

The weak spot is that something has to know which kind each item is. If you have to sort everything as you add it, that's a chore you'll skip by the second week. If the app guesses, it will sooner or later fade something that mattered, and then you won't trust it. I'd lean towards everything fading unless you mark it as a must, with the faded things kept somewhere you can look, but that only works if you'd reliably mark the musts.

You can check that before writing any code. Open that last list, if you still have it, and go through the 60 marking only the real musts. If it's quick and there are about ten, the idea holds up. If you're agonising over half of them, the sorting is the hard part, and it's better to know that before the weekend.

## Turn 4

**Person:** Okay, I'll try that with the list. For the phone app, should I use React Native or Flutter?

**Assistant:** React Native, through Expo, mainly because you can run it on your own phone quickly and reuse most of the code for a laptop version in the browser. If you already know Dart, flip that: for a weekend, the one you know wins.

For the first version, though, I'd skip both and make a small web page you open on your phone. What you're testing is whether fading keeps you opening the list, and a web page can tell you that. Go native when you find you miss something it does better, like reminders, a home-screen widget or dependable offline use.

The 60 items come first, anyway. I'm curious how many turn out to be musts.

## Turn 5

**Person:** Makes sense, I'll do the sorting first and then knock together the web page version with fading. If it turns out I've only got ten musts, I'm calling that a green light for the weekend. Thanks!

**Assistant:** Sounds good, and ten is a fair green light. If it comes out at 25, I wouldn't call it dead, as long as marking them was quick. The bad sign is having to agonise over them.

One thing for the web page: fading takes weeks to show itself, so a weekend will only tell you that it works, not that it helps. Load it with the old 60 instead of starting empty, and set the fade to a few days at first. The real test is whether you're still opening it a month from now.

Have fun with it, and I hope the bread fades gracefully.
