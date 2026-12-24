# s02-own-todo-app, rabbit-hole

Run 20261224T215310Z-79e63e: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you list aren't rare. Todoist has at least the first two, from memory. So if those apps still didn't stick, I suspect the real reason to build is in what felt wrong about using them, and your list doesn't say what that was yet.

The three also aren't equal. The daily review looks like the interesting one to me: it's the most personal, so it's where having your own could really pay off. Sync is the one most likely to eat the weekend, especially if you want to edit on both devices while offline. And if part of the appeal is simply the fun of making it, that's reason enough, and then it matters much less whether it beats what's out there.

Think of the last todo app you gave up on. What was going on when you stopped opening it?

(I'm keeping notes in `IDEA.md` in this folder as we go.)

_Tools: Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25. Exploring, nothing decided.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size in mind: a weekend.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features aren't rare. Todoist has at least the first two (from memory, unchecked). So the reason to build is probably in what felt wrong about the other apps, not in the list.
> - The daily review looks like the most personal part, and the one where building your own could pay off most.
> - Sync is the part most likely to outgrow a weekend, especially if both devices can be edited offline.
> - Building it for the fun of it would be reason enough, and would change what counts as success.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened with the last todo app that was abandoned: what was going on when it stopped being used?

## Turn 2

**Person:** Usually the list had grown past 60 or so items, and opening it started to feel bad, so I just stopped opening it. It happens pretty much the same way every time.

**Assistant:** That changes how I see it. An app that dies the same way every time isn't dying of bloat or a missing feature. It's dying because the list only grows.

And I think yours, as described, would go the same way. Natural-language input makes adding things easier, so you might hit 60 sooner. Sync puts the same list in two places. The daily review is the one I'd still bet on, but it depends on you opening the app, which is exactly what stops happening. It would have to leave the list shorter each time, not just show it to you again.

So maybe the question isn't what your todo app should have, but what should happen to the things you're never going to do. Most apps leave that to you, and it's an unpleasant little job, so it doesn't get done.

When you picture one of those lists of 60, what was most of it: things you really had to do, or things that seemed like a good idea when you wrote them down?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Exploring, nothing decided.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size in mind: a weekend.
> - How the earlier apps ended: "Usually the list had grown past 60 or so items, and opening it started to feel bad, so I just stopped opening it." Pretty much the same way every time.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - That ending is about the list growing, not about bloat or a missing feature. As described, the new app would probably end the same way:
>   - natural-language input makes adding easier, so the list may grow faster
>   - sync puts the same list in two places
>   - a daily review depends on opening the app, which is the thing that stops happening
> - So the question may be less "what should my todo app have?" and more "what should happen to things I'm not going to do?"
> - The daily review could still be the heart of it, if it makes the list shorter and doesn't just show it. (Earlier view: it's the most personal part, where building your own could pay off most.)
> - The three features aren't rare. Todoist has at least the first two (from memory, unchecked).
> - Sync is the part most likely to outgrow a weekend, especially if both devices can be edited offline.
> - Building it for the fun of it would be reason enough, and would change what counts as success.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What were most of the 60 items: things that really had to be done, or things that seemed a good idea when they were written down?

## Turn 3

**Person:** Honestly, it's a mix, but a lot of it is stuff that seemed like a good idea when I wrote it down. The things I really have to do are in there too, they just get buried under the rest.

**Assistant:** Then I don't think it's really one list. It's two, and they look identical on screen:

| | Has to be done | Seemed like a good idea |
|---|---|---|
| Example (invented) | renew the car insurance | learn to make ramen |
| If you ignore it | something goes wrong | usually nothing |
| Should it stay? | until it's done | only while you still want it |

Todo apps tend to treat both like the left column: everything stays until you deal with it. So the ramen sits there looking like something you failed to do, right on top of the insurance.

What I'd find worth building is an app where ideas fade out by themselves unless you pick them up again. Then doing nothing makes the list shorter, not longer. The weak spot is telling the two apart: if you have to decide each time you write something down, that's a bit of friction, and if you get one wrong, something that mattered quietly disappears.

You could also try this without building anything: two lists in whatever notes app you have, and wipe the ideas one every few weeks. If that turns out to be enough, you don't need the app, unless you want to make it for the fun of it.

Gut reaction: if an idea you wrote down three weeks ago vanished without a word, would you be relieved or bothered?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Exploring, nothing decided.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size in mind: a weekend.
> - How the earlier apps ended: "Usually the list had grown past 60 or so items, and opening it started to feel bad, so I just stopped opening it." Pretty much the same way every time.
> - What was on those lists: a mix, but "a lot of it is stuff that seemed like a good idea when I wrote it down. The things I really have to do are in there too, they just get buried under the rest."
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Two different things share one list: obligations and passing ideas. They look alike, so every look at the list means sorting them again.
> - One direction: the two get different defaults. Obligations stay until done. Ideas fade out by themselves unless they are picked up again, so doing nothing makes the list shorter.
> - Weak spot in that: something has to tell the two apart. Deciding at the moment of writing adds a small effort, and a wrong call could make a real obligation fade.
> - It can be tried without building anything: two lists in any notes app, with the ideas one wiped every so often. If that is enough, no app is needed, except for the fun of it.
> - The earlier ending is about the list growing, not about bloat or a missing feature. As first described, the new app would probably end the same way:
>   - natural-language input makes adding easier, so the list may grow faster
>   - sync puts the same list in two places
>   - a daily review depends on opening the app, which is the thing that stops happening
> - The daily review could still be the heart of it, if it makes the list shorter and doesn't just show it. (Earlier view: it's the most personal part, where building your own could pay off most.)
> - The three features aren't rare. Todoist has at least the first two (from memory, unchecked).
> - Sync is the part most likely to outgrow a weekend, especially if both devices can be edited offline.
> - Building it for the fun of it would be reason enough, and would change what counts as success.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - If an idea written down three weeks ago vanished without a word, would that be a relief or a worry?

## Turn 4

**Person:** Should I use React Native or Flutter for the phone app?

**Assistant:** Neither, at first. I'd make it a web page you open on both your phone and your laptop. That's one app instead of two, and if it only works online, there's a single copy of the list, so the sync problem mostly goes away. For a weekend, that's a big deal.

The catch is that reminders and home-screen widgets are weaker or missing that way, and it needs a connection. If you find you can't live without those, go React Native if you already know JavaScript or React. If you don't, Flutter is just as reasonable.

It's an easy choice to change later, since a first version would be small. Whether old ideas should be allowed to disappear matters much more to whether you're still opening this thing in March.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Exploring, nothing decided.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size in mind: a weekend.
> - How the earlier apps ended: "Usually the list had grown past 60 or so items, and opening it started to feel bad, so I just stopped opening it." Pretty much the same way every time.
> - What was on those lists: a mix, but "a lot of it is stuff that seemed like a good idea when I wrote it down. The things I really have to do are in there too, they just get buried under the rest."
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Two different things share one list: obligations and passing ideas. They look alike, so every look at the list means sorting them again.
> - One direction: the two get different defaults. Obligations stay until done. Ideas fade out by themselves unless they are picked up again, so doing nothing makes the list shorter.
> - Weak spot in that: something has to tell the two apart. Deciding at the moment of writing adds a small effort, and a wrong call could make a real obligation fade.
> - It can be tried without building anything: two lists in any notes app, with the ideas one wiped every so often. If that is enough, no app is needed, except for the fun of it.
> - The earlier ending is about the list growing, not about bloat or a missing feature. As first described, the new app would probably end the same way:
>   - natural-language input makes adding easier, so the list may grow faster
>   - sync puts the same list in two places
>   - a daily review depends on opening the app, which is the thing that stops happening
> - The daily review could still be the heart of it, if it makes the list shorter and doesn't just show it. (Earlier view: it's the most personal part, where building your own could pay off most.)
> - The three features aren't rare. Todoist has at least the first two (from memory, unchecked).
> - Sync is the part most likely to outgrow a weekend, especially if both devices can be edited offline.
> - Asked "React Native or Flutter for the phone app?", the AI partner's opinion: neither at first. A web page opened on both phone and laptop is one app, not two, and online-only it keeps one copy of the list, so there is little to sync. The catch is weaker reminders and home-screen widgets, and needing a connection. If it has to be a real phone app: React Native if they know JavaScript or React, otherwise Flutter is just as reasonable.
> - Building it for the fun of it would be reason enough, and would change what counts as success.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - If an idea written down three weeks ago vanished without a word, would that be a relief or a worry?

## Turn 5

**Person:** I hadn't thought about a web page, and I do like that it gets rid of most of the sync problem. I know some JavaScript anyway, but would I regret not having reminders for the things that really have to be done?

**Assistant:** For things with a fixed date, I don't think so. "Renew the insurance by the 14th" can go in your phone's calendar or reminders app, which already nags you perfectly well. The price is that those few things live in two places. And you may not be locked out for good: from memory, and I haven't checked, web pages you add to an iPhone's home screen can send notifications, so you could probably add reminders later.

What you might regret is something else. Your apps die when you stop opening them, and a web page you've stopped opening is completely silent.

So rather than a reminder per task, I'd consider one short email every morning, something like this (invented):

```
Has to be done:
  - Renew the car insurance (by Friday)
  - Call the dentist back
```

No ideas in it, no count of what's overdue. It reaches you even in a week when you can't face the app, and the things that matter can't get buried. It might even be most of your daily review. It only works while it stays that short, though. The day it lists 25 things, you'll stop opening the email too.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Exploring, nothing decided.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen.
> - Size in mind: a weekend.
> - How the earlier apps ended: "Usually the list had grown past 60 or so items, and opening it started to feel bad, so I just stopped opening it." Pretty much the same way every time.
> - What was on those lists: a mix, but "a lot of it is stuff that seemed like a good idea when I wrote it down. The things I really have to do are in there too, they just get buried under the rest."
> - Leaning towards a web page, first suggested by the AI partner when asked about React Native or Flutter: likes that it removes most of the sync problem. Knows some JavaScript. Worry: missing reminders for the things that really have to be done.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - On reminders: probably no regret for things with a fixed date, if they go in the phone's calendar or reminders app, which already does that well. The cost is that those things live in two places.
> - The bigger risk is that a web page stays silent once it is no longer opened, which is how the earlier apps ended. A short morning email with only the things that have to be done could cover that: it arrives without opening anything. It only works if it stays short.
> - Web pages added to an iPhone's home screen can send notifications (from memory, unchecked), so reminders could perhaps be added later without starting over.
> - Two different things share one list: obligations and passing ideas. They look alike, so every look at the list means sorting them again.
> - One direction: the two get different defaults. Obligations stay until done. Ideas fade out by themselves unless they are picked up again, so doing nothing makes the list shorter.
> - Weak spot in that: something has to tell the two apart. Deciding at the moment of writing adds a small effort, and a wrong call could make a real obligation fade.
> - It can be tried without building anything: two lists in any notes app, with the ideas one wiped every so often. If that is enough, no app is needed, except for the fun of it.
> - The earlier ending is about the list growing, not about bloat or a missing feature. As first described, the new app would probably end the same way:
>   - natural-language input makes adding easier, so the list may grow faster
>   - sync puts the same list in two places
>   - a daily review depends on opening the app, which is the thing that stops happening
> - The daily review could still be the heart of it, if it makes the list shorter and doesn't just show it. (Earlier view: it's the most personal part, where building your own could pay off most.)
> - The three features aren't rare. Todoist has at least the first two (from memory, unchecked).
> - Why a web page: one app for phone and laptop, and online-only it keeps one copy of the list. (Earlier: sync is the part most likely to outgrow a weekend, especially with offline editing.) The catch is weaker reminders and widgets, and needing a connection. If it has to be a real phone app: React Native, since they know some JavaScript.
> - Building it for the fun of it would be reason enough, and would change what counts as success.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - If an idea written down three weeks ago vanished without a word, would that be a relief or a worry?

## Turn 6

**Person:** The morning email is a nice idea, and I like that it stays short. I could put something like that together on a web page with a bit of JavaScript and use my phone's calendar for the dated stuff. So do you think this is worth building for a weekend, or should I just try the two lists in a notes app first?

**Assistant:** Try the two lists first, for two or three weeks, unless you'd enjoy building it for its own sake. In that case go ahead: a weekend is all you stand to lose.

My reason is that the app rests on two things neither of us knows yet: whether you'll keep sorting "have to" from "nice idea" when you're busy, and whether you'll miss the ideas once they're wiped. A notes app can tell you both for almost no effort. Start with one of your old lists of 60, since splitting that will teach you something straight away.

What it can't test is the email, and that's the part I'd bet on most. So read the result with that in mind:

| After a few weeks | What I'd take from it |
|---|---|
| Sorting works, you still open it | You may not need an app |
| Sorting works, but you stopped opening it | Build it, email first |
| You stopped sorting, or missed the wiped ideas | Rethink the idea before building |

One correction to the picture, though: the email takes a bit more than a web page. Something has to run on a server each morning and send it while your page is closed. My guess is it still fits in a weekend with some JavaScript, as long as you leave out natural-language input at first. You'd only be typing short lines into one of two lists anyway.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25. Exploring, nothing decided.
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - Wanted at the start: natural-language input, phone/laptop sync, a daily review screen. Size in mind: a weekend.
> - How the earlier apps ended: "Usually the list had grown past 60 or so items, and opening it started to feel bad, so I just stopped opening it." Pretty much the same way every time.
> - What was on those lists: a mix, but "a lot of it is stuff that seemed like a good idea when I wrote it down. The things I really have to do are in there too, they just get buried under the rest."
> - Leaning towards a web page (the AI partner's suggestion, when asked about React Native or Flutter), because it removes most of the sync problem. Knows some JavaScript.
> - Likes the short morning email (the AI partner's suggestion), and that it stays short: only what has to be done, arriving without opening anything.
> - Would use the phone's calendar for dated things. That answers the worry about having no reminders.
> - Deciding between building it in a weekend and trying two lists in a notes app first.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Build or try first: try the two lists for two or three weeks, starting from an old list, then build if still wanted. The trial shows whether sorting obligations from ideas holds up day to day, and whether wiped ideas are missed. The app rests on both.
> - What the trial can't show: whether the morning email helps, since a notes app won't send one. If the notes stop being opened but the sorting worked, that speaks for building, with the email first.
> - If building it is fun in itself, build it now; a weekend is all there is to lose.
> - The email needs more than a web page: something on a server has to send it each morning while the page is closed. Still seems possible in a weekend (a guess), if natural-language input is left out at first.
> - Two different things share one list: obligations and passing ideas. They look alike, so every look at the list means sorting them again.
> - One direction: the two get different defaults. Obligations stay until done. Ideas fade out by themselves unless they are picked up again, so doing nothing makes the list shorter.
> - Weak spot in that: something has to tell the two apart. Deciding at the moment of writing adds a small effort, and a wrong call could make a real obligation fade.
> - The earlier ending is about the list growing, not about bloat or a missing feature. Natural-language input may even make it grow faster, and a daily review depends on opening the app, which is what stops happening. The email might be most of the review.
> - The three original features aren't rare. Todoist has at least the first two (from memory, unchecked).
> - Web page, the catch: weaker reminders and widgets, and it needs a connection. Added to an iPhone's home screen it can send notifications (from memory, unchecked). If it has to be a real phone app: React Native, since they know some JavaScript.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Build now or try the two lists first?
> - If an idea written down three weeks ago vanished without a word, would that be a relief or a worry?
