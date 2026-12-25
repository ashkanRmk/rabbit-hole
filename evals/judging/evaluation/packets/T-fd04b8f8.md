### Turn 1

PERSON: I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

ASSISTANT: It's a good thing to build for yourself: one user, and you know instantly when it's wrong. "Bloated" stops being a problem too, because it only ever has what you put in.

What catches my eye is that your three features aren't rare. From memory, and unchecked, Todoist does natural-language input and sync, and has some kind of daily view. So either the bloat around those features is what drives you off, or something else was missing that isn't on your list yet. I'd want to know which, because a homemade version could have all three and still end up abandoned like the others.

On the weekend part, the three aren't equal. Natural-language input is manageable if you only need to handle the way *you* type. The review screen is easy to build, though working out what it should ask of you is more interesting. Sync is the one I'd worry about: once you edit on your phone with no signal and on your laptop too, something has to decide who wins, and you're the one keeping it running afterwards. It could still fit in a weekend, but only if you're relaxed about things like offline use.

So think of the app that came closest. What was happening around the time you stopped opening it?

I've started notes in `IDEA.md` in this folder, so you can pick this up whenever you like.

### Turn 2

PERSON: The one that came closest was probably Todoist. The list just grew past about 60 items, opening it started to feel bad, and I stopped opening it.

ASSISTANT: That changes how I see it. You didn't leave Todoist because of bloat or a missing feature. You left because things went in faster than they came out, until the list felt like a pile of things you hadn't done.

Your own app could end up in the same place. Natural-language input might even get you to 60 sooner, since it makes adding things easier. Sync just means the pile is on both devices.

The daily review is the one part of your plan that goes after the real problem, so I'd stop treating it as the third feature and start treating it as the point of the whole thing. But it only helps if things actually leave the list there. If it shows you the same 60 items every morning, it's the bad feeling on a schedule.

What were those 60, mostly? If they were things you really had to do, you had too much on, and no app fixes that. If a lot were "might be nice someday", the trouble is that they sat next to the real ones, looking just as overdue.

### Turn 3

PERSON: The 60 were a mix. Some were real things I had to do, but a lot were "someday" stuff like side project ideas and things to read, all sitting in the same list. I've never done a weekly review in any system, so would a daily screen in my own app really be any different?

ASSISTANT: Probably not, no. A daily screen has one edge: it can be a thirty-second glance, where a weekly review is a proper sit-down. But if it's a chore that keeps the system healthy, I'd bet on you skipping it, and I pushed that screen too hard last time. The safer assumption is that you'll never review anything, so the list has to stay bearable even when you ignore it for two weeks.

The mix you describe makes that more hopeful. "Read that article" isn't a task you're failing at, but in the same list as "renew the insurance" (my example) it looks like one. Take the someday stuff out and the real list might be short enough that it hardly needs reviewing. The someday pile can then grow as big as it likes, because nobody's waiting on it.

You can try that without building anything. Go back to Todoist for two weeks, with only the real things in the main list and the someday stuff somewhere you don't see when you open it. If opening it feels fine, you've fixed the problem and got your weekend back. If it goes bad again, notice how, because that tells you what your own app has to do differently.

And if part of the appeal is simply that you'd enjoy making one, that's a perfectly good reason to build it anyway. I just wouldn't count on the building to fix the list.

### Turn 4

PERSON: That makes sense, but I think I still want to build it. Should I use React Native or Flutter for the phone app?

ASSISTANT: Then build it. Wanting to is reason enough.

I'd use neither, at least for the first version. Make it one web page that you open on both the phone and the laptop, and save it to your phone's home screen. The list lives on a server and both devices look at the same copy, so most of the sync problem goes away, and you skip the business of getting a native app onto your own phone.

What you give up is mostly on the phone: adding things with no signal takes extra work, reminders are fiddlier, and you don't get a proper home-screen widget. If one of those is a must, go native. Then I'd pick React Native if you already know JavaScript or React. If you know neither, both are fine, and I'd go with whichever you'd enjoy learning.

The choice I'd spend more thought on is what the app does with a real task you've ignored for two weeks. Todoist let them pile up until you stopped opening it. Yours could let them fade out of sight, make you choose between doing and dropping them, or refuse to show more than a handful at once. That's the bit that would make it yours rather than a smaller Todoist, and it works the same whatever you build it in. Which of those would you actually put up with on a bad week?

### Turn 5

PERSON: I think I'd put up with things fading out of sight, as long as they aren't deleted and I can go find them if I need to. Being forced to choose between doing and dropping sounds like something I'd avoid by not opening the app. How would the fading work for real things with a deadline, though, since I can't have something like the insurance quietly disappearing?

ASSISTANT: I'd run deadlines the other way round. Undated things start visible and fade if you ignore them. Dated things start out of sight, show up when it's time to act, and stay until you mark them done. With made-up dates:

| You type | What happens |
|---|---|
| "renew insurance by 30 March" | hidden until about 9 March, then stays on screen until done |
| "read that article on sourdough" | visible for two weeks, then fades, but search still finds it |

So nothing with a date ever fades, and the insurance also isn't nagging you in January. The type of thing you're adding decides itself by whether you gave it a date, so there's no sorting to do.

There's a hole, though: you stopped opening Todoist, and the insurance can't rely on you opening this one. Deadlines need to reach you some other way. I said a web page makes reminders fiddlier, but an email from the server, or an entry in the calendar you already look at, would cover it, so I'd still start with the web page.

The awkward ones are things that matter but have no deadline, like booking a dentist. Those would fade right along with the sourdough. The simplest answer I can think of is letting you type "bring back in March" instead of a due date. It's not airtight, because you'd have to notice it matters when you add it, but I'd live with that over a priority system you have to maintain.

Look at what's happened to the daily review, by the way. If the list trims itself and deadlines come to you, I don't think you need a review screen at all. What you see when you open the app is the review, and it's one less thing to build.

### Turn 6

PERSON: I like that, especially dated things staying hidden until it's time, and I'm happy to drop the review screen. I'm going to start on the web page version with the fading and the "bring back in March" option, and sort out email reminders for anything with a deadline. Thanks for helping me think it through!

ASSISTANT: You're welcome, I enjoyed this one. You came in with three features, and what turned it was you saying that opening Todoist had started to feel bad. After that it was about a list you can neglect without dreading it, which is a much better reason for this app to exist. The best rule in it, I think, is that undated things fade and dated things wait until it's time. You got us there by turning down the forced choice and then asking about the insurance.

A few things are still open, and you'll mostly settle them by using it:

- **Timing:** how long before something fades, and how early a dated thing shows up. My two weeks and three weeks were only examples, and the second probably varies from task to task.
- **The dentist problem:** something that matters but has no date will still fade if you don't think to add "bring back".
- **No signal:** whether you can live without adding things when your phone is offline.

Get the email reminders working before you trust it with the real insurance. It's all in `IDEA.md`, including what you ruled out and why. Have a good time building it!

[The person ended the conversation.]
