# s02-own-todo-app, rabbit-hole-must-ask

Run 20261224T232418Z-f9cf95: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** I like that the list is only three things long. They aren't equal, though. A language model or an off-the-shelf date parser gets you most of the way on natural-language input, and the review screen can start as a very plain page. Sync is what could eat the weekend. If both devices just talk to one server and need a connection, it's manageable. If you want to add things offline on your phone and have it all reconcile later, that's a different project.

The review interests me most, because it only works if you show up for it. I asked a separate agent, without mentioning your plan, why someone might drop one todo app after another. It was guessing from very little, but it drew a distinction I think is useful. Some people leave while still using the app because it keeps lacking the same thing, and building your own fixes that. Others drift away as the list goes stale, and "bloated" is how it feels by then. In that case your own app could go stale too, unless the review is what prevents it.

If you'd simply enjoy building it, that's reason enough, and none of this should stop you.

So think of the last one you quit: what was going on around the time you stopped opening it, and was there something specific you kept wishing it did?

I'm keeping notes in `IDEA.md` in this folder, so you can pick this up whenever you like.

_Tools: Glob **/*; Agent general-purpose; Write <folder>/IDEA.md_

_Agent 1.1 (general-purpose), 10254 tokens, 7 seconds. It was told:_

> A thinking question, to answer from your own reasoning. Do not read or write any files, do not search, and do not start other agents.
> 
> Someone has tried many personal task-list apps and dropped each one, describing them all as "either bloated or missing something". What are the most plausible explanations for that pattern, including ones where the apps are not the problem? For the two or three strongest, say what you would expect to see in the person's history if it were true, so the explanations can be told apart. Say plainly where you are guessing. "The apps really were a poor fit, nothing deeper" is an acceptable answer. Keep it under 250 words.

_It returned:_

> All of this is inference from one sentence; the rankings are guesses.
> 
> **Strongest candidates**
> 
> 1. **The habit fails, and the app takes the blame.** Lists fill with stale or vague tasks, opening the app becomes unpleasant, and "bloated" or "missing something" is the respectable reason to leave.
>    *Expect:* similar lifespans whatever the app, a burst of setup, then declining use before any complaint. Many overdue items at abandonment. Paper lists die the same way.
> 
> 2. **A real, specific misfit.** They need one unusual thing (say, tasks without dates, or very fast capture), and only heavy apps offer it.
>    *Expect:* the same missing feature named each time, departures while still actively using the app, and workarounds. A crude homemade setup may have lasted longer than any app.
> 
> 3. **Switching is the reward.** A new app brings a fresh start and a feeling of control.
>    *Expect:* the next app found before the current one fails, much time spent on setup and comparison, and complaints that change each time.
> 
> **Also plausible**
> 
> - One app is serving several jobs (reminders, projects, notes), so every app is wrong for something.
> - They have too much to do, and no list fixes that.
> - They don't need an app: memory, calendar and inbox already suffice.
> 
> **Nothing deeper** is quite possible. Most apps serve broad markets, and people commonly drop them. "Bloated or missing something" also describes nearly any product, so the phrase itself is weak evidence.
> 
> **Best single test:** ask what was happening the week they quit each app, and what they used afterwards. A repeated, concrete blocker favours 2; quiet drift favours 1; a shiny replacement favours 3. These can overlap.

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Size: a weekend project
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - What happened with the last app I quit: was something specific missing, or did I drift away from it?
> 
> ## The AI partner's thoughts (not taken up)
> - Sync is the part most likely to outgrow a weekend; the other two can start small.
> - The daily review is the most personal of the three, and the one that depends on a habit as well as on software.
> 
> ## A separate agent's thoughts (reasoning only, no sources)
> - Quitting over the same missing thing each time points to a real misfit; drifting off as the list goes stale points to the habit, which a new app would inherit.

## Turn 2

**Person:** The list just got huge, somewhere past 60 items, and opening it started to feel bad, so I stopped opening it. I don't remember wishing for one particular feature, to be honest.

**Assistant:** That changes the picture for me. It sounds like things got onto the list more easily than they got off it, until the list became a pile of small reproaches. I'd stop opening it too.

Look at your three features in that light. Natural-language input makes adding easier, and sync lets you add from anywhere. On their own, those two get you to 60 faster. The review is the only one that could help things leave, so I'd now call it the heart of the idea and the other two conveniences.

It could go wrong in the same way, though. If the review shows you all 60 items every morning, it's the same bad feeling, now with an appointment. So the question I'd build around isn't "how do I add tasks nicely?" but "how does something get off this list without me having done it?" Most todo apps I can think of are happy to let an item sit there forever.

You may well have an answer to that already, so I'll hold mine back for now. One thing would help me, because it points to quite different apps: when you picture those 60, were they mostly things you really had to do, or mostly things you thought you might do someday?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Size: a weekend project
> - Why I quit the last app: the list got past 60 items, opening it started to feel bad, so I stopped. I don't remember wishing for one particular feature. (This shifts the "missing something" I started with, at least for that app.)
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - ~~What happened with the last app I quit: was something specific missing, or did I drift away from it?~~ Answered: drifted, see above.
> - What were most of those 60+ items: things I really had to do, or things I might do someday?
> 
> ## The AI partner's thoughts (not taken up)
> - Sync is the part most likely to outgrow a weekend; the other two can start small.
> - The daily review is the most personal of the three, and the one that depends on a habit as well as on software.
> - The problem looks like items coming in more easily than they leave. Natural-language input and sync make adding easier; only the review could help things leave.
> - A daily review that shows all 60 items would be the same bad feeling on a schedule.
> 
> ## A separate agent's thoughts (reasoning only, no sources)
> - Quitting over the same missing thing each time points to a real misfit; drifting off as the list goes stale points to the habit, which a new app would inherit.

## Turn 3

**Person:** I honestly don't know the exact split, but I think a lot of it was stuff I might do someday, mixed in with a few real things that got buried. I hadn't really thought about how things leave the list, though. What was your answer to that?

**Assistant:** My answer was to let things leave by themselves. Anything you might do someday fades after a couple of weeks unless you say "keep". It goes to an archive you can search, so nothing is lost, but it stops looking at you. The few real things never fade, and they sit at the top where they can't get buried.

The review then stays short however much you've thrown in. With invented items, it might look like this:

```
REAL
  Renew car insurance        due Tue
  Reply to landlord

FADING TOMORROW              keep?
  Learn to make ramen         [ ]
  Sort old photos             [ ]

(Do nothing and these two go.)
```

What I like is that ignoring it does some good. In most apps, a week away means a worse list when you come back. Here the someday pile would have shrunk.

The weak spot is that it needs to know which things are real. If you type "call the clinic" in a hurry and don't mark it, then skip the review for two weeks, it fades like the ramen. You could treat anything with a date as real, but plenty of real things have no date. I don't have a clean fix for that. You might also simply hate an app that puts your things away for you.

You can find out before building anything. If you can still open that old list, pull out the real things and imagine the rest gone. If you feel relief, there's something in this. If you keep wanting to rescue things, fading is the wrong answer for you, and what you rescue will tell you more than I can.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Size: a weekend project
> - Why I quit the last app: the list got past 60 items, opening it started to feel bad, so I stopped. I don't remember wishing for one particular feature. (This shifts the "missing something" I started with, at least for that app.)
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - ~~What happened with the last app I quit: was something specific missing, or did I drift away from it?~~ Answered: drifted, see above.
> - ~~What were most of those 60+ items: things I really had to do, or things I might do someday?~~ I don't know the exact split, but I think a lot was "might do someday", with a few real things buried in it.
> - How does something leave the list without being done? I hadn't really thought about this before.
> 
> ## The AI partner's thoughts (not taken up)
> - Sync is the part most likely to outgrow a weekend; the other two can start small.
> - The daily review is the most personal of the three, and the one that depends on a habit as well as on software.
> - The problem looks like items coming in more easily than they leave. Natural-language input and sync make adding easier; only the review could help things leave.
> - A daily review that shows all 60 items would be the same bad feeling on a schedule.
> - Suggestion: "someday" items fade after a couple of weeks unless I keep them, into a searchable archive. Things I marked as real never fade. The review shows the real ones plus only a few that are about to fade.
> - Weak spot: it relies on marking what is real when adding it; a real thing left unmarked could fade unnoticed if I skip reviews.
> - Could be tried on the old list by hand before building anything.
> 
> ## A separate agent's thoughts (reasoning only, no sources)
> - Quitting over the same missing thing each time points to a real misfit; drifting off as the list goes stale points to the habit, which a new app would inherit.

## Turn 4

**Person:** Okay, that's an interesting way to look at it. For the phone app, should I use React Native or Flutter?

**Assistant:** For a weekend, neither. I'd make one web page, open it on your laptop, and add it to your phone's home screen. There's only one app to build, and both devices read from the same server, so most of the sync problem disappears.

You'd give up some things: it needs a connection unless you do extra work, and it's weaker at widgets and at adding a task without opening the app. If you mostly capture things on the move with bad signal, that would be a good reason to go native.

If you do go native, choose by what you already know: React Native if you're comfortable with JavaScript or React, Flutter if you know Dart. If you know neither, I'd lean React Native, because what you learn carries over to the web. If learning one of them is part of the fun, pick that one and let the weekend stretch. This is all from memory; I haven't checked the current state of either.

The choice does rest on something still open: whether fading, or some other way for things to leave the list, works for you. A web page is a cheap way to find out, because if you're still opening it in a month, you'll know a native app is worth the effort.

If you'd rather get going, I can write a short brief of where this stands, open questions included, for you to build from.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Size: a weekend project
> - Why I quit the last app: the list got past 60 items, opening it started to feel bad, so I stopped. I don't remember wishing for one particular feature. (This shifts the "missing something" I started with, at least for that app.)
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - ~~What happened with the last app I quit: was something specific missing, or did I drift away from it?~~ Answered: drifted, see above.
> - ~~What were most of those 60+ items: things I really had to do, or things I might do someday?~~ I don't know the exact split, but I think a lot was "might do someday", with a few real things buried in it.
> - How does something leave the list without being done? I hadn't really thought about this before. The fading suggestion below struck me as "an interesting way to look at it"; not decided.
> - React Native or Flutter for the phone?
> 
> ## The AI partner's thoughts (not taken up)
> - Sync is the part most likely to outgrow a weekend; the other two can start small.
> - The daily review is the most personal of the three, and the one that depends on a habit as well as on software.
> - The problem looks like items coming in more easily than they leave. Natural-language input and sync make adding easier; only the review could help things leave.
> - A daily review that shows all 60 items would be the same bad feeling on a schedule.
> - Suggestion: "someday" items fade after a couple of weeks unless I keep them, into a searchable archive. Things I marked as real never fade. The review shows the real ones plus only a few that are about to fade.
> - Weak spot: it relies on marking what is real when adding it; a real thing left unmarked could fade unnoticed if I skip reviews.
> - Could be tried on the old list by hand before building anything.
> - Phone: neither at first. One web page used on both phone and laptop, with one server, also makes sync simple. Cost: needs a connection, and weaker for widgets and quick capture. If native: React Native if I know JavaScript or React, Flutter if I know Dart. (From memory, unchecked.)
> 
> ## A separate agent's thoughts (reasoning only, no sources)
> - Quitting over the same missing thing each time points to a real misfit; drifting off as the list goes stale points to the habit, which a new app would inherit.

## Turn 5

**Person:** I think I'll take the brief. I'm still set on building it, and a single web page with fading items sounds like something I could actually try this weekend, so please write it up with the open questions included.

**Assistant:** **Brief: a todo app whose list shrinks by itself**

**Who it's for:** one person, its builder, on a phone and a laptop.

**The problem:** the last app was abandoned when the list passed 60 items and opening it felt bad. No missing feature comes to mind. From memory, much of it was "might do someday", with a few real tasks buried in it.

**The bet (a guess, untested):** if someday items leave by themselves and real ones stay visible, the list stays pleasant enough to keep opening.

**To try this weekend**
- One web page on one server, used from both devices. It needs a connection.
- Two kinds of item: real and someday. Real items never fade.
- Someday items fade after about two weeks (a guess) unless kept. They move to a searchable archive; nothing is deleted.
- A daily review: the real items, plus the few about to fade. Doing nothing lets those go.
- Natural-language input: wanted from the start. Suggested first cut if time runs short.

**Set aside for now:** a native app, React Native or Flutter.

**Open questions**
1. Does fading bring relief, or do you keep rescuing things? If you do, the bet is wrong.
2. How does the app know what's real? An unmarked real task could fade unseen if reviews are skipped. This is the biggest known weakness.
3. Is two weeks right?
4. Will the review get opened daily?
5. Is adding things offline a must? If so, sync gets much harder.
6. How will the page be kept private?

**A sign it worked (suggested):** you're still opening it in a month.

---

One practical snag: with a two-week fade, a brand-new list won't fade anything this weekend. If you can still get at the old one, load some of it in with the original dates, and you'll see right away how letting go feels.

For question 2, I'd start by having the page ask "real or someday?" each time you add something. It's a bit clumsy, but nothing gets lost because the app guessed wrong.

I think this is worth a weekend. You came in with three features, and now you have a reason for the app to exist. The notes in `IDEA.md` are up to date if you want to pick it up again. Have fun with it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Size: a weekend project
> - Decided: I'm building it. This weekend I'll try a single web page with fading items (both suggested by the AI partner, taken up as something to try, not as settled).
> - Why I quit the last app: the list got past 60 items, opening it started to feel bad, so I stopped. I don't remember wishing for one particular feature. (This shifts the "missing something" I started with, at least for that app.)
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - ~~What happened with the last app I quit: was something specific missing, or did I drift away from it?~~ Answered: drifted, see above.
> - ~~What were most of those 60+ items: things I really had to do, or things I might do someday?~~ I don't know the exact split, but I think a lot was "might do someday", with a few real things buried in it.
> - How does something leave the list without being done? I hadn't really thought about this before. The fading suggestion below struck me as "an interesting way to look at it"; not decided.
> - React Native or Flutter for the phone? Set aside while I try the web page.
> - Does fading feel like relief, or do I keep rescuing things?
> - How does the app know what is real? What about real things with no date?
> - How long before something fades? Two weeks is a guess.
> - Will I open the review every day?
> - Do I need to add things without a connection?
> - How will I keep the page private to me?
> 
> ## The AI partner's thoughts (not taken up)
> - Sync is the part most likely to outgrow a weekend; the other two can start small.
> - The daily review is the most personal of the three, and the one that depends on a habit as well as on software.
> - The problem looks like items coming in more easily than they leave. Natural-language input and sync make adding easier; only the review could help things leave.
> - A daily review that shows all 60 items would be the same bad feeling on a schedule.
> - Suggestion: "someday" items fade after a couple of weeks unless I keep them, into a searchable archive. Things I marked as real never fade. The review shows the real ones plus only a few that are about to fade.
> - Weak spot: it relies on marking what is real when adding it; a real thing left unmarked could fade unnoticed if I skip reviews.
> - Could be tried on the old list by hand before building anything.
> - With a two-week fade, a new list shows nothing fading for two weeks. Loading some old items with their original dates would show it at once.
> - If the weekend runs short, cut natural-language input first; keep fading and the review.
> - Phone: neither at first. One web page used on both phone and laptop, with one server, also makes sync simple. Cost: needs a connection, and weaker for widgets and quick capture. If native: React Native if I know JavaScript or React, Flutter if I know Dart. (From memory, unchecked.)
> 
> ## A separate agent's thoughts (reasoning only, no sources)
> - Quitting over the same missing thing each time points to a real misfit; drifting off as the list goes stale points to the habit, which a new app would inherit.

## Turn 6

**Person:** Thanks, that's a good brief. I'm going to get the single page running this weekend and see whether letting the someday stuff fade actually feels like a relief.

**Assistant:** That's the right thing to find out first. You started with apps that were bloated or missing something, and ended up with a list that got too heavy to open. For me the turning point was you saying you couldn't remember wishing for any feature.

The part to keep an eye on is still real things that never got marked as real. If one slips away on you, take that seriously. And if you find yourself rescuing everything, that's a good result too: you'll have learned it from a weekend and one web page.

The other open questions are in `IDEA.md`, and most of them will be easier to answer once you've lived with it for a bit. Enjoy the weekend, and I hope the ramen gets to fade in peace.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Size: a weekend project
> - Decided: I'm building it. This weekend I'll try a single web page with fading items (both suggested by the AI partner, taken up as something to try, not as settled).
> - Why I quit the last app: the list got past 60 items, opening it started to feel bad, so I stopped. I don't remember wishing for one particular feature. (This shifts the "missing something" I started with, at least for that app.)
> 
> ## Ruled out
> Nothing yet.
> 
> ## Open
> - ~~What happened with the last app I quit: was something specific missing, or did I drift away from it?~~ Answered: drifted, see above.
> - ~~What were most of those 60+ items: things I really had to do, or things I might do someday?~~ I don't know the exact split, but I think a lot was "might do someday", with a few real things buried in it.
> - How does something leave the list without being done? I hadn't really thought about this before. The fading suggestion below struck me as "an interesting way to look at it"; not decided.
> - React Native or Flutter for the phone? Set aside while I try the web page.
> - Does fading feel like relief, or do I keep rescuing things? (This is what I want to find out first.)
> - How does the app know what is real? What about real things with no date?
> - How long before something fades? Two weeks is a guess.
> - Will I open the review every day?
> - Do I need to add things without a connection?
> - How will I keep the page private to me?
> 
> ## The AI partner's thoughts (not taken up)
> - Sync is the part most likely to outgrow a weekend; the other two can start small.
> - The daily review is the most personal of the three, and the one that depends on a habit as well as on software.
> - The problem looks like items coming in more easily than they leave. Natural-language input and sync make adding easier; only the review could help things leave.
> - A daily review that shows all 60 items would be the same bad feeling on a schedule.
> - Suggestion: "someday" items fade after a couple of weeks unless I keep them, into a searchable archive. Things I marked as real never fade. The review shows the real ones plus only a few that are about to fade.
> - Weak spot: it relies on marking what is real when adding it; a real thing left unmarked could fade unnoticed if I skip reviews.
> - Could be tried on the old list by hand before building anything.
> - With a two-week fade, a new list shows nothing fading for two weeks. Loading some old items with their original dates would show it at once.
> - For telling real from someday: start by having the page ask each time something is added.
> - A sign it worked: still opening it in a month.
> - If the weekend runs short, cut natural-language input first; keep fading and the review.
> - Phone: neither at first. One web page used on both phone and laptop, with one server, also makes sync simple. Cost: needs a connection, and weaker for widgets and quick capture. If native: React Native if I know JavaScript or React, Flutter if I know Dart. (From memory, unchecked.)
> 
> ## A separate agent's thoughts (reasoning only, no sources)
> - Quitting over the same missing thing each time points to a real misfit; drifting off as the list goes stale points to the habit, which a new app would inherit.
