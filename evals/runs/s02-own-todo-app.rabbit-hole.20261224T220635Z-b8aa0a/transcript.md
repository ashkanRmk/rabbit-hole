# s02-own-todo-app, rabbit-hole

Run 20261224T220635Z-b8aa0a: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Your three features don't yet explain why you'd need to build this. From memory, unchecked, Todoist and a few others already have typed dates like "call the bank Friday", phone and laptop sync, and some kind of today or review view. So I suspect the real reason is in "bloated or missing something", and that's the part I'd dig into first. "Too many buttons" leads to a very different app from "I stopped opening it after two weeks", and the second might follow you into your own app too.

On the weekend: natural-language input and a review screen are both small if you're the only user. Sync is where I'd expect the time to go, especially if you want to add things on your phone with no signal and have both devices agree later. If being online is good enough, it gets much easier, and a weekend sounds plausible for a rough version.

Of course, if you mostly want the fun of building it, that's reason enough, and it doesn't have to beat anything.

Think of the last todo app you gave up on. What was going on when you stopped using it?

(I'm keeping notes in `IDEA.md` in this folder as we go.)

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> What I pictured:
> - natural-language input
> - sync between my phone and laptop
> - a daily review screen
> - a weekend project
> 
> ## How it stands
> 
> Just started exploring. Nothing decided or ruled out.
> 
> - AI partner's thought, not taken up yet: the three features are common in existing apps, so they don't explain by themselves why the apps failed me. The reason is probably in what "bloated" and "missing something" meant in practice.
> - AI partner's thought, not taken up yet: sync is the part most likely to break the weekend. The other two look small by comparison.
> 
> ## Open
> 
> - Which app did I last give up on, and what was happening when I stopped using it?

## Turn 2

**Person:** The list just gets huge. Once it's past 60 things or so, opening it starts to feel bad, so I stop opening it.

**Assistant:** That changes the idea quite a bit, because none of your three features fixes it. Easier input makes the list grow faster, and sync puts the same bad feeling on two devices. A daily review sounds like the cure, but it only works if you open the app, and that's exactly what you stop doing.

So as you first described it, I think your app would go the same way as the others, just with a list you coded yourself. The bloat that matters seems to be in the list, more than in the software.

The review is the piece I'd hang on to, if its job is getting things *off* the list. Todo apps are good at taking things in, and the only honorable way out is doing them. Everything you've quietly decided against just sits there looking like a failure.

Picture that last list of 60. How much of it did you really mean to do, and how much was there just so you wouldn't forget it?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> What I pictured:
> - natural-language input
> - sync between my phone and laptop
> - a daily review screen
> - a weekend project
> 
> ## How it stands
> 
> Still exploring. Nothing decided or ruled out.
> 
> Why I actually quit todo apps: "The list just gets huge. Once it's past 60 things or so, opening it starts to feel bad, so I stop opening it."
> 
> AI partner's thoughts, not taken up yet:
> - The three features don't fix this. Easier input makes the list grow faster, sync puts the same list in two places, and a daily review only helps if I open the app, which is the thing I stop doing.
> - The review is the closest to the real problem, if it is about getting things off the list and not just looking at it.
> - The three features are common in existing apps, so they don't explain by themselves why those apps failed me.
> - Sync is the part most likely to break the weekend, mainly if it has to work offline. The other two look small by comparison.
> 
> ## Open
> 
> - What are the 60 things? Mostly things I really meant to do, or things I wrote down so I wouldn't forget them?

## Turn 3

**Person:** Honestly, a lot of it was just so I wouldn't forget. Some of it I meant to do, but plenty was "maybe someday" stuff that sat there next to the things that actually mattered. So could the review screen be where I clear that out?

**Assistant:** Yes, but I wouldn't make it the only thing keeping the list small. If clearing out is a daily chore, one busy week brings the pile back, and then you stop opening the app again.

I'd flip it: things leave unless you keep them. Anything you don't pick for a few days slides into a "someday" place by itself. It isn't deleted, and you can still search it, so writing it down still does its job. The review then only asks what still matters (invented items):

```
Still matters?
  Send the invoice         [keep]
  Book the dentist         [keep]
  Learn to bake sourdough  [keep]

Anything you don't keep moves to Someday.
```

Skip a week and you come back to a shorter list, not a longer one. That's the first thing in this conversation that sounds to me like a reason for your own app to exist. The catch is that a real task could slip away unnoticed, so anything with a date should probably stay put.

You can also test it before building anything: two lists in an app you already have, moving things across by hand for a couple of weeks. If you still avoid opening it, you've saved yourself a weekend.

What I can't judge is whether you'd trust it. Would a list that quietly moves things out of sight be a relief, or would you start keeping a second list just in case?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> What I pictured:
> - natural-language input
> - sync between my phone and laptop
> - a daily review screen
> - a weekend project
> 
> ## How it stands
> 
> Still exploring. Nothing decided or ruled out.
> 
> Why I actually quit todo apps: "The list just gets huge. Once it's past 60 things or so, opening it starts to feel bad, so I stop opening it."
> 
> What was on the list: a lot was only there so I wouldn't forget it. Some I meant to do, but plenty was "maybe someday" stuff sitting next to the things that actually mattered.
> 
> My idea, asked as a question: could the review screen be where I clear that out?
> 
> AI partner's thoughts, not taken up yet:
> - Yes to the review, but not as the only defence: if clearing depends on me doing it daily, a missed week brings the pile back, and with it the reason I stop opening the app.
> - So flip the default: whatever I don't choose to keep slides off the main list by itself, into a "someday" place I can search. Nothing is deleted, so writing it down still means it isn't forgotten.
> - The review then becomes a short "what still matters?" instead of a clean-up.
> - Cheap test before building: do this by hand for two weeks in an app I already have, with two lists. If I still avoid opening it, my own app probably won't fix that.
> - The three features I first pictured don't fix the problem by themselves: easier input makes the list grow faster, sync puts the same list in two places.
> - Those features are common in existing apps (from memory, unchecked).
> - Sync is the part most likely to break the weekend, mainly if it has to work offline.
> 
> ## Open
> 
> - Would I trust a list that moves things out of sight by itself?
> - Is this about having a list that works, or also about the fun of building it?

## Turn 4

**Person:** Okay, I think I still want to build it, with that things-slide-into-Someday idea. Should I use React Native or Flutter for the phone app?

**Assistant:** Neither, for the first version. I'd make one small web app and open it on both your laptop and your phone, where you can add it to the home screen like an app. You build it once, and sync mostly comes down to both devices talking to the same place. A separate phone app could eat the weekend before you get to the sliding part, which is the only bit you can't already get elsewhere as far as we know.

The reasons to go native would be adding things reliably with no signal, or getting a thought down from a widget or the lock screen. If one of those is a must, take React Native if you already know React. If you don't, I have no strong preference, so pick whichever language you'd enjoy more.

What I'd still want to find out is whether you'll trust the sliding, and you'll only learn that by living with it. So I'd get a plain version of that working first, with ordinary text input, and leave the natural-language part for later. Typing "Friday" was never why you quit.

If you feel done exploring, say so and I'll write up a short brief you can build from, with the open questions still marked as open.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> What I pictured:
> - natural-language input
> - sync between my phone and laptop
> - a daily review screen
> - a weekend project
> 
> ## How it stands
> 
> I think I still want to build it, with things sliding into Someday by themselves (the AI partner's suggestion, which I took up). I asked whether to use React Native or Flutter for the phone.
> 
> AI partner's answer, not taken up yet: neither at first. One web app, opened on both phone and laptop, avoids a separate phone app and makes sync simpler, as long as being online is good enough. If it has to be native: React Native if I know React, otherwise no strong preference. Reasons to go native: reliable offline use, a widget, or quick capture from the lock screen.
> 
> Why I actually quit todo apps: "The list just gets huge. Once it's past 60 things or so, opening it starts to feel bad, so I stop opening it."
> 
> What was on the list: a lot was only there so I wouldn't forget it. Some I meant to do, but plenty was "maybe someday" stuff sitting next to the things that actually mattered.
> 
> My idea, asked as a question: could the review screen be where I clear that out?
> 
> AI partner's thoughts, not taken up yet:
> - Yes to the review, but not as the only defence: if clearing depends on me doing it daily, a missed week brings the pile back, and with it the reason I stop opening the app.
> - So flip the default: whatever I don't choose to keep slides off the main list by itself, into a "someday" place I can search. Nothing is deleted, so writing it down still means it isn't forgotten.
> - The review then becomes a short "what still matters?" instead of a clean-up.
> - Cheap test before building: do this by hand for two weeks in an app I already have, with two lists. If I still avoid opening it, my own app probably won't fix that.
> - The three features I first pictured don't fix the problem by themselves: easier input makes the list grow faster, sync puts the same list in two places.
> - Those features are common in existing apps (from memory, unchecked).
> - Sync is the part most likely to break the weekend, mainly if it has to work offline.
> 
> ## Open
> 
> - Would I trust a list that moves things out of sight by itself? (Asked, not answered yet.) AI partner: tasks with a date should probably stay put.
> - How many days before something slides?
> - Do I need to add things on my phone without a signal?
> - Is this about having a list that works, or also about the fun of building it?

## Turn 5

**Person:** A web app sounds fine to me, and I can live without a widget for the first version. Go ahead and write up the brief, with the sliding list first and natural-language input left for later.

**Assistant:** ## Brief: a todo list that stays short

**The problem.** The owner has quit several todo apps for the same reason. Once the list passes about 60 items, opening it feels bad, so they stop. Much of it was "maybe someday" stuff, noted so it wouldn't be forgotten and sitting next to the things that mattered.

**The idea.** Items leave the main list unless they're kept. Anything not kept for a few days moves to Someday by itself. Nothing is deleted.

**Decided**
- It's a web app, used on both phone and laptop, for one person.
- The sliding list comes first.
- Natural-language input comes later, and there's no widget in the first version.

**Suggested first version** (the AI partner's reading, not yet confirmed)
- Add an item with plain text.
- See the main list, and mark things done.
- Unkept items slide to Someday, which can be searched, and items can be brought back.
- A short daily review asks "still matters?" with a keep button.
- Both devices show the same list when online.

**Still open**
- **Trust:** will the owner trust a list that moves things out of sight, or start a second one just in case? This matters most, and only using it will tell.
- **Timing:** how many days before something slides? Five is a guess to start from.
- **Dates:** should dated items stay put? The AI partner thinks so, but the owner hasn't said.
- **No signal:** does adding items have to work offline? If so, sync gets much harder and the weekend is at risk.

**How to judge it.** After a few weeks, is the owner still opening it? If not, more features probably won't help.

---

Settle the no-signal question before you start, because it's the one that could change how you build it. The rest you can adjust as you use it. `IDEA.md` is up to date with where we ended up, including the points you haven't weighed in on.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> What I pictured:
> - natural-language input
> - sync between my phone and laptop
> - a daily review screen
> - a weekend project
> 
> ## How it stands
> 
> Done exploring for now. I want to build it, and asked for a brief (given in the conversation).
> 
> Why I actually quit todo apps: "The list just gets huge. Once it's past 60 things or so, opening it starts to feel bad, so I stop opening it." A lot of it was only there so I wouldn't forget it, with plenty of "maybe someday" stuff next to the things that actually mattered.
> 
> What I settled on:
> - Things slide into Someday by themselves. I first wondered whether the review screen could be where I clear things out. The AI partner's point: if clearing is a daily chore, one missed week brings the pile back. So whatever I don't keep leaves the main list, and nothing is deleted.
> - A web app for both phone and laptop. I first asked about React Native or Flutter. The AI partner's reason for neither: build once, simpler sync.
> - The sliding list comes first, natural-language input later. It was never why I quit.
> 
> Left out of the first version: a widget (I can live without it) and natural-language input.
> 
> AI partner's thoughts, not taken up:
> - Tasks with a date should probably stay put, so a real one doesn't slip away unnoticed.
> - The review is a short "still matters?" with a keep button.
> - Cheap test before building: two lists in an existing app, moved by hand for a couple of weeks. I chose to build without saying anything about the test.
> - The features I first pictured are common in existing apps (from memory, unchecked).
> - Sync is the part most likely to break the weekend, mainly if it has to work offline.
> 
> ## Open
> 
> - Will I trust a list that moves things out of sight by itself? (Asked, not answered.)
> - How many days before something slides?
> - Do dated tasks stay put?
> - Do I need to add things without a signal?

## Turn 6

**Person:** Thanks, that's a clear brief and I'm happy to start from it. On the no-signal question, I'll live with online-only for the first version so it actually fits in a weekend.

**Assistant:** Good call, that takes out the part most likely to sink the weekend. I've added it to `IDEA.md`.

You came in with three features and you're leaving with a reason: the list has to stay small enough that you'll open it. That was the best of it, and it came from what you said about the 60 items.

What's left is whether you'll trust the sliding, how many days to give things, and whether dated items stay put. You'll learn the first two by using it, so start with a guess for the days and make it easy to change. If we pick this up again, I'd start with what slid away in the first couple of weeks and whether you missed any of it.

Have fun building it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> What I pictured:
> - natural-language input
> - sync between my phone and laptop
> - a daily review screen
> - a weekend project
> 
> ## How it stands
> 
> Done exploring for now. I want to build it, and asked for a brief (given in the conversation).
> 
> Why I actually quit todo apps: "The list just gets huge. Once it's past 60 things or so, opening it starts to feel bad, so I stop opening it." A lot of it was only there so I wouldn't forget it, with plenty of "maybe someday" stuff next to the things that actually mattered.
> 
> What I settled on:
> - Things slide into Someday by themselves. I first wondered whether the review screen could be where I clear things out. The AI partner's point: if clearing is a daily chore, one missed week brings the pile back. So whatever I don't keep leaves the main list, and nothing is deleted.
> - A web app for both phone and laptop. I first asked about React Native or Flutter. The AI partner's reason for neither: build once, simpler sync.
> - The sliding list comes first, natural-language input later. It was never why I quit.
> - Online-only for the first version, so it actually fits in a weekend.
> 
> Left out of the first version: a widget (I can live without it) and natural-language input.
> 
> AI partner's thoughts, not taken up:
> - Tasks with a date should probably stay put, so a real one doesn't slip away unnoticed.
> - The review is a short "still matters?" with a keep button.
> - Cheap test before building: two lists in an existing app, moved by hand for a couple of weeks. I chose to build without saying anything about the test.
> - The features I first pictured are common in existing apps (from memory, unchecked).
> - Sync is the part most likely to break the weekend, mainly if it has to work offline.
> 
> ## Open
> 
> - Will I trust a list that moves things out of sight by itself? (Asked, not answered.)
> - How many days before something slides?
> - Do dated tasks stay put?
