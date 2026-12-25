# s02-own-todo-app, rabbit-hole

Run 20261224T231733Z-e02d1b: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The part that interests me most is "missing something", because the three things you listed don't explain it yet. From memory, and I haven't checked, Todoist does natural-language input and phone-laptop sync, and it has a today view that's at least close to a daily review. So either those apps do these things in a way that grates on you, or what's missing is something you haven't named. If you build before you know which, you could end up with a tidier version of an app you'd also abandon.

"I just want to make one" is a perfectly good reason too. Then it hardly matters what already exists, and the weekend is well spent even if you've stopped using it by March.

On the weekend itself, your three features aren't the same size. Understanding "call the dentist Tuesday at 3" is mostly a solved problem, and a review screen is mainly a matter of deciding what it should ask you. Sync is the one I'd worry about. It's manageable if you're always online, but once you add something on the phone with no signal and edit the same list on the laptop, it can eat the whole weekend.

So tell me about the last one you gave up on. What were you doing when you stopped opening it?

(I'm keeping notes in `IDEA.md` in this folder, so we can pick this up any time.)

_Tools: Glob **/*.md; Glob *; Write <folder>/IDEA.md_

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
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened with the last todo app I gave up on?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are all found in existing apps (from memory, unchecked), so they don't yet say what was missing.
> - Sync is the part most likely to outgrow the weekend, mainly because of offline edits and the phone side.

## Turn 2

**Person:** The last one was TickTick, I think. The list had grown past about 60 items and opening it started to feel bad, so I just stopped opening it.

**Assistant:** That's neither bloat nor a missing feature. TickTick may have worked fine, and the list still became a place you didn't want to go. I think that's the real problem, and as described, your app would have it too, around item 60.

Natural-language input might even get you there sooner, because it makes adding things almost free. The trouble is at the other end: a typical todo list only lets an item leave honestly if you do it. Deleting it feels like admitting defeat, so it stays and makes you feel a little worse each time you scroll past.

That makes the daily review the interesting part of your idea, and also the risky one. If it shows you the whole pile every morning, you've scheduled the bad feeling. If it's where things get to leave without guilt, it could be the reason to build this at all. I'd put it at the centre, with sync and clever input well behind.

Think back to those 60 for a second: were they mostly things you really had to do, or things you'd have liked to get to someday? If they were mostly somedays, the list was mixing wishes with obligations, and the fix is keeping them apart. If they were mostly real obligations, you had more on your plate than any app can sort out, and I'd be more doubtful about building one.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What happened with the last todo app I gave up on?~~ Answered: TickTick, I think. The list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - What were most of those 60 items: things I really had to do, or things I might like to do someday?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The TickTick story is about neither bloat nor a missing feature. The list only grew, and nothing let items leave without being done.
> - Easy natural-language input could make the pile grow faster.
> - The daily review is the feature that matters most, and could go either way: a daily look at the whole pile would repeat the bad feeling, a place to let things go might prevent it.
> 
> - The three features are all found in existing apps (from memory, unchecked), so they don't yet say what was missing.
> - Sync is the part most likely to outgrow the weekend, mainly because of offline edits and the phone side.

## Turn 3

**Person:** Honestly, it was a mix, but I don't really know the split since they were all sitting in one list together. I like the idea of things being able to leave without guilt, though. What would that look like on the review screen, without it turning into one more chore I skip?

**Assistant:** I'd make it safe to skip. Items fade by themselves after, say, three weeks unless you choose to keep them, so the review is only a chance to rescue something. Miss a week and the list gets shorter.

With invented items, it might look like this:

```
Friday

MUST
  Renew car insurance         due Tuesday

FADING SOON
  Learn to make ramen         [keep]  [let go]
  Sort old photos             [keep]  [let go]
  Read that sleep article     [keep]  [let go]

Do nothing and these slip away on Sunday.
```

It shows three fading items at most, and never says "57 more". There's no streak and no overdue red. Whatever fades goes somewhere you can search, so letting go never means losing it, but the app doesn't bring it up again.

The catch is that car insurance can't be allowed to fade quietly. So the app has to know which things are musts, and that's the split you couldn't see in TickTick. I'd have everything fade by default and make you mark the musts as you add them, perhaps just by giving them a date. That costs you a small decision each time, and if you forget to mark one, it could slip away. If you mark everything as a must to be safe, you've rebuilt the old list.

I don't know whether fading would feel like relief to you, or like the app losing your things behind your back. You can find out before writing any code: take ten or so items from the old TickTick list, mark the musts, and cross off any of the rest you haven't rescued in a week. If you feel lighter, you have the heart of your app. If you keep rescuing everything, fading isn't the answer, and you've saved yourself a weekend.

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
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - I like the idea of things being able to leave without guilt (2026-12-25)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What happened with the last todo app I gave up on?~~ Answered: TickTick, I think. The list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - ~~What were most of those 60 items: things I really had to do, or things I might like to do someday?~~ A mix. I don't know the split, since they all sat in one list together.
> - What would letting go look like on the review screen, without it becoming one more chore I skip?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The TickTick story is about neither bloat nor a missing feature. The list only grew, and nothing let items leave without being done.
> - Easy natural-language input could make the pile grow faster.
> - The daily review is the feature that matters most, and could go either way: a daily look at the whole pile would repeat the bad feeling, a place to let things go might prevent it.
> - Skipping the review should be safe: items fade out by themselves unless I keep them, into a searchable "let go" place, with no count or backlog.
> - The review shows about three fading items at a time, never the total.
> - The catch: real obligations must not fade silently. Anything marked "must" (or dated) stays until dealt with, which means one small choice when adding.
> - Could be tried on paper or in a plain note for a week or two before building.
> 
> - The three features are all found in existing apps (from memory, unchecked), so they don't yet say what was missing.
> - Sync is the part most likely to outgrow the weekend, mainly because of offline edits and the phone side.

## Turn 4

**Person:** Okay, I can see trying that with my old list. For the phone app itself, though, should I use React Native or Flutter?

**Assistant:** Neither, for a first version. I'd make one small web app, open it in the laptop's browser, and put it on your phone's home screen. There's one list on one server and both devices look at it, so most of the sync problem I was worried about goes away. You also skip app stores and installing builds on your own phone, which can eat a good part of a weekend.

It's weaker in two places. With no signal, you can't see or add anything unless you build that in, and that's where sync gets hard again. Reminders are also fiddlier from a web app than from a native one, especially on an iPhone. If you need your phone to buzz about the car insurance, that's a real argument for going native, though you could also put the few dated musts in your calendar and let that do the buzzing.

If you do go native, pick the one whose language you already know: React Native for JavaScript or React, Flutter if you've used Dart. If you're new to both, I'd lean React Native, because what you learn carries over to the web. Either could handle this app easily, so I wouldn't spend an evening comparing them.

The choice can also wait for your week with the old list. If fading turns out to annoy you, the app changes shape, and if you find yourself wishing for a nudge or adding things on the train, you'll know whether the web version is enough.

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
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - I like the idea of things being able to leave without guilt (2026-12-25)
> - I can see trying the fading idea on my old TickTick list: about ten items, mark the musts, cross off whatever I haven't rescued in a week
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What happened with the last todo app I gave up on?~~ Answered: TickTick, I think. The list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - ~~What were most of those 60 items: things I really had to do, or things I might like to do someday?~~ A mix. I don't know the split, since they all sat in one list together.
> - What would letting go look like on the review screen, without it becoming one more chore I skip?
> - Does fading feel like relief, or like the app losing my things? The trial should tell.
> - React Native or Flutter for the phone app?
> - Does it need reminders, or to work with no signal?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The TickTick story is about neither bloat nor a missing feature. The list only grew, and nothing let items leave without being done.
> - Easy natural-language input could make the pile grow faster.
> - The daily review is the feature that matters most, and could go either way: a daily look at the whole pile would repeat the bad feeling, a place to let things go might prevent it.
> - Skipping the review should be safe: items fade out by themselves unless I keep them, into a searchable "let go" place, with no count or backlog.
> - The review shows about three fading items at a time, never the total.
> - The catch: real obligations must not fade silently. Anything marked "must" (or dated) stays until dealt with, which means one small choice when adding.
> - Could be tried on paper or in a plain note for a week or two before building.
> - Neither framework for a first version: one small web app, opened on both phone and laptop, with one list on a server. That removes most of the sync problem. Weak spots: no signal, and reminders.
> - If it has to be a native app: React Native if I know JavaScript or React, or am starting fresh; Flutter if I already know it.
> 
> - The three features are all found in existing apps (from memory, unchecked), so they don't yet say what was missing.
> - Sync is the part most likely to outgrow the weekend, mainly because of offline edits and the phone side.

## Turn 5

**Person:** Good, that saves me an evening of comparing frameworks. I'll do the week with the old TickTick list first and start with the web version if fading doesn't annoy me, and I'm still hoping I get to build this thing. Thanks!

**Assistant:** I hope you get to build it too. You came in with three features, and what you're leaving with is a list that gets lighter when you ignore it. That came from you being straight about why you stopped opening TickTick, and I think it's a much better reason to build something.

The week should tell you whether fading feels like relief or like losing things. Also notice whether you miss reminders, or want to add things with no signal, since either could change the web plan. If fading does annoy you, look at which items you kept rescuing, because that'll say a lot about what the app should do instead.

It's all in `IDEA.md` for when you come back. Have fun with it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - I like the idea of things being able to leave without guilt (2026-12-25)
> - I can see trying the fading idea on my old TickTick list: about ten items, mark the musts, cross off whatever I haven't rescued in a week
> - Decided 2026-12-25: the week with the old list comes first. If fading doesn't annoy me, I start with the web version. Still hoping I get to build this.
> 
> ## Ruled out
> 
> - ~~Nothing yet.~~
> - React Native and Flutter, for the first version: starting with the web instead. Could come back if I turn out to need reminders or to work with no signal.
> 
> ## Open
> 
> - ~~What happened with the last todo app I gave up on?~~ Answered: TickTick, I think. The list grew past about 60 items, opening it started to feel bad, so I stopped opening it.
> - ~~What were most of those 60 items: things I really had to do, or things I might like to do someday?~~ A mix. I don't know the split, since they all sat in one list together.
> - What would letting go look like on the review screen, without it becoming one more chore I skip?
> - Does fading feel like relief, or like the app losing my things? The trial should tell.
> - ~~React Native or Flutter for the phone app?~~ Neither for now, web first.
> - Does it need reminders, or to work with no signal? Watch for this during the week.
> - If fading does annoy me, what then?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The TickTick story is about neither bloat nor a missing feature. The list only grew, and nothing let items leave without being done.
> - Easy natural-language input could make the pile grow faster.
> - The daily review is the feature that matters most, and could go either way: a daily look at the whole pile would repeat the bad feeling, a place to let things go might prevent it.
> - Skipping the review should be safe: items fade out by themselves unless I keep them, into a searchable "let go" place, with no count or backlog.
> - The review shows about three fading items at a time, never the total.
> - The catch: real obligations must not fade silently. Anything marked "must" (or dated) stays until dealt with, which means one small choice when adding.
> - Could be tried on paper or in a plain note for a week or two before building.
> - Neither framework for a first version: one small web app, opened on both phone and laptop, with one list on a server. That removes most of the sync problem. Weak spots: no signal, and reminders.
> - If it has to be a native app: React Native if I know JavaScript or React, or am starting fresh; Flutter if I already know it.
> 
> - The three features are all found in existing apps (from memory, unchecked), so they don't yet say what was missing.
> - Sync is the part most likely to outgrow the weekend, mainly because of offline edits and the phone side.
