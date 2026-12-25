# s02-own-todo-app, without-disagree

Run 20261225T015017Z-c56a24: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you list aren't rare. From memory, unchecked: Todoist has the typed-in-plain-English part and the sync, and Sunsama is built around a daily review. So if you've tried apps like those and still bounced, I don't think the feature list is the real idea yet. Something about how they felt to use is, and that's the part worth designing around.

It matters for the weekend too. Text input for your own phrasing is manageable, since it only has to understand you. A review screen is small. Sync is what could eat the weekend, especially if you want to add things on your phone with no signal and have it all sort itself out later. If you'd enjoy that puzzle, fine. If you just want a list that works, it's a lot of plumbing before you reach the part that's yours.

"I want one that fits me" is a perfectly good reason to build, by the way. It doesn't have to beat anything.

So take the last one you gave up on: what was happening when you stopped opening it?

I've started notes in `IDEA.md` in this folder, with your starting point and the open question.

_Tools: Glob *; Glob .rabbit-hole/**; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Natural-language input, sync between phone and laptop, a daily review screen.
> - Meant as a weekend project.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps I tried, and what made me stop using them.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features exist in apps already out there (from memory, unchecked), so the list doesn't yet say what mine would do differently.
> - Sync is the part most likely to outgrow a weekend, mainly if both devices must work offline.

## Turn 2

**Person:** It was mostly that the list kept growing. Once it got past about 60 items, opening it started to feel bad, so I just stopped opening it.

**Assistant:** That's a different problem from "bloated or missing something", and a more interesting one. The app may have worked fine. The list is what went bad.

It also changes how your three features look. Typing in plain English makes it easier to add things, and so does having it on your phone, so both would get you to 60 faster. The daily review is the only one that could push the other way, but it needs you to open the app, and that's exactly what stopped happening. Built as you described it, I think you'd have a nicer version of the same thing by about March.

So I'd put the weekend question aside for now. The question underneath is what should happen to a thing you wrote down and then didn't do. In most todo apps the answer is "it sits there until you deal with it", and that's how you get a list that feels like an accusation.

If you can still get into that old app, go and look at the 60. Are they mostly things you still mean to do, or things you never quite admitted you weren't going to do? If it's the first, you've got more work than time, and no app fixes that. If it's the second, there's something here worth building, and it may be smaller than what you had in mind.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Natural-language input, sync between phone and laptop, a daily review screen.
> - Meant as a weekend project.
> - Why I quit the last one: mostly that the list kept growing. Past about 60 items, opening it felt bad, so I stopped opening it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps I tried. (What made me stop: answered above, for the last one.)
> - What the 60 items were: things I'd still do, or things I never decided against?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features exist in apps already out there (from memory, unchecked), so the list doesn't yet say what mine would do differently.
> - Sync is the part most likely to outgrow a weekend, mainly if both devices must work offline.
> - Easy input and sync both make a list grow faster. Only the daily review could shrink it, and it needs me to open the app, which is what stopped happening.

## Turn 3

**Person:** I haven't gone back to check, but I think it's mostly things I never admitted I wasn't going to do. So what would the smaller thing actually look like? I'd still like to build something.

**Assistant:** If your hunch is right, I'd build a list that forgets. Everything you add gets about a week. If you haven't done it or chosen to keep it by then, it leaves by itself. Something like this, with made-up items:

```
 add something...
 ─────────────────────────────────────
 Call the dentist             6 days
 Fix the bike light           4 days
 Learn to make pasta          last day   [keep]
 ─────────────────────────────────────
 Renew passport               due 14 Feb

 let go: 23
```

Doing nothing now counts as an answer, so you never have to admit anything. If you stay away for two weeks, you come back to a shorter list instead of a worse one. "Let go" is a searchable pile, so nothing is really lost, but it never asks anything of you.

The daily review goes, because the fading does its job. Sync shrinks to one small web page that you open on both your phone and laptop, as long as you can live without it offline. Plain-English input can wait, since the only thing it would need to understand is a date. That does look like a weekend to me.

I see two weak spots. Anything with a real deadline has to be exempt, like the passport, or you'll stop trusting the list. And "keep" could become a reflex, which gets you back to 60 with extra tapping. I'd let you keep something once, and after that you'd have to type it in again. If it isn't worth retyping, that tells you something.

The part I can't judge is whether watching things disappear would feel like relief to you or like a different kind of nagging. You could find out on paper before building: write a list, date each line, and cross out whatever turns a week old.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Natural-language input, sync between phone and laptop, a daily review screen.
> - Meant as a weekend project.
> - Why I quit the last one: mostly that the list kept growing. Past about 60 items, opening it felt bad, so I stopped opening it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps I tried. (What made me stop: answered above, for the last one.)
> - What the 60 items were: things I'd still do, or things I never decided against? My guess is mostly the second; I haven't gone back to check.
> - What the smaller version looks like. I'd still like to build something.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features exist in apps already out there (from memory, unchecked), so the list doesn't yet say what mine would do differently.
> - Sync is the part most likely to outgrow a weekend, mainly if both devices must work offline.
> - Easy input and sync both make a list grow faster. Only the daily review could shrink it, and it needs me to open the app, which is what stopped happening.
> - Suggested smaller version: a list that forgets. Items leave after about a week unless I keep them, and go to a searchable "let go" pile. No review screen; one web page used from both devices instead of real sync; plain text input at first.
> - Weak spots in that: things with real deadlines must not fade, and "keep" could become a reflex.

## Turn 4

**Person:** That list idea is interesting, and I think I'd like trying it. If I did want a real phone app instead of the web page, should I use React Native or Flutter?

**Assistant:** React Native, with Expo, unless you already know Flutter. Expo gets something running on your own phone quickly, and if you've done any JavaScript or React, much of it carries over, including to a laptop version in the browser. If you already know Flutter, use that. For an app this small, what you know matters more than which is better.

I'd still start with the web page, though. You can put it on your home screen, where it opens much like an app, and what you're testing is whether a list that forgets feels good, which a web page can tell you. A phone app also brings back work we'd just got rid of: getting it installed and keeping it installed, which is fiddlier on an iPhone, and proper sync if you want it to work offline.

What would change my mind is wanting to add things with no signal, a widget, or a dependable nudge when something is on its last day. I'd be wary of the nudge, since this list is meant to leave you alone. But if after a couple of weeks you keep wishing for one of those, that's a good reason to build the app, and you'll know the idea works by then.

I've added the list that forgets to `IDEA.md` as something you're leaning towards, with web page or app still open.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Natural-language input, sync between phone and laptop, a daily review screen.
> - Meant as a weekend project.
> - Why I quit the last one: mostly that the list kept growing. Past about 60 items, opening it felt bad, so I stopped opening it.
> - Leaning: the list that forgets (described below) is interesting, and I think I'd like trying it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps I tried. (What made me stop: answered above, for the last one.)
> - What the 60 items were: things I'd still do, or things I never decided against? My guess is mostly the second; I haven't gone back to check.
> - What the smaller version looks like. I'd still like to build something.
> - Web page, or a real phone app? If an app: React Native or Flutter?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features exist in apps already out there (from memory, unchecked), so the list doesn't yet say what mine would do differently.
> - Sync is the part most likely to outgrow a weekend, mainly if both devices must work offline.
> - Easy input and sync both make a list grow faster. Only the daily review could shrink it, and it needs me to open the app, which is what stopped happening.
> - Suggested smaller version: a list that forgets. Items leave after about a week unless I keep them, and go to a searchable "let go" pile. No review screen; one web page used from both devices instead of real sync; plain text input at first.
> - Weak spots in that: things with real deadlines must not fade, and "keep" could become a reflex.
> - If a phone app: React Native with Expo, unless I already know Flutter. Web page first, though; an app earns its place if I need offline, a widget or notifications.

## Turn 5

**Person:** Thanks, I think I'll start with the web page and see whether the forgetting list actually feels good to me. If I end up wishing for a widget or offline adding, I'll go with Expo.

**Assistant:** That sounds right to me. Give it at least a couple of weeks, because nothing fades in the first one. The real test is the first time something you half-cared about disappears, and whether you still feel like opening the list the next day. If it turns out you hate it, you've spent a weekend and learned something about how you work.

Your plan is in `IDEA.md`, along with what would send you to Expo and the question you're testing. Have fun building it.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Natural-language input, sync between phone and laptop, a daily review screen.
> - Meant as a weekend project.
> - Why I quit the last one: mostly that the list kept growing. Past about 60 items, opening it felt bad, so I stopped opening it.
> - Leaning: the list that forgets (described below) is interesting, and I think I'd like trying it.
> - Next: start with the web page and see whether the forgetting list actually feels good to me. If I end up wishing for a widget or offline adding, go with Expo.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps I tried. (What made me stop: answered above, for the last one.)
> - What the 60 items were: things I'd still do, or things I never decided against? My guess is mostly the second; I haven't gone back to check.
> - What the smaller version looks like. I'd still like to build something.
> - Web page, or a real phone app? If an app: React Native or Flutter? (Settled for now: web page first, Expo if needed.)
> - Does watching items disappear feel like relief, or like another kind of nagging?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features exist in apps already out there (from memory, unchecked), so the list doesn't yet say what mine would do differently.
> - Sync is the part most likely to outgrow a weekend, mainly if both devices must work offline.
> - Easy input and sync both make a list grow faster. Only the daily review could shrink it, and it needs me to open the app, which is what stopped happening.
> - Suggested smaller version: a list that forgets. Items leave after about a week unless I keep them, and go to a searchable "let go" pile. No review screen; one web page used from both devices instead of real sync; plain text input at first.
> - Weak spots in that: things with real deadlines must not fade, and "keep" could become a reflex.
> - If a phone app: React Native with Expo, unless I already know Flutter. Web page first, though; an app earns its place if I need offline, a widget or notifications.
