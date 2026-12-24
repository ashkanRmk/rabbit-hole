# s02-own-todo-app, rabbit-hole

Run 20261224T225544Z-aab4a1: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** I like that it's an app for exactly one person. "Bloated" and "missing something" usually pull against each other, because every missing thing someone adds is the next person's bloat. You only have to please yourself, so you can get out of that trap, provided you know what you actually need.

Your three parts aren't equal, though. Sync is the one that could eat the weekend: edits made offline, the same task changed in two places, getting anything onto the phone at all. Natural-language input is quite manageable if you mostly mean "call the dentist Tuesday 3pm". The daily review is probably the easiest to build, and I suspect it's the part that would make this yours.

What I'm less sure about is whether features are why the others failed. Todo apps often die because the list fills with things you're avoiding and you stop opening it. If that's part of your story, a new app could be lovely for three weeks and then go the same way. If it isn't, and something specific kept getting in your way, you have a much stronger case for building.

So think of the last one you gave up on: which was it, and what was going on around the time you stopped using it?

(I'm keeping notes in `IDEA.md` in this folder as we go. They're yours to edit.)

_Tools: Glob **/*.md; Read <folder>/IDEA.md; Write <folder>/IDEA.md_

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
> - Three parts: natural-language input, phone/laptop sync, a daily review screen.
> - Meant as a weekend project.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me quit the last todo app I tried? Which one was it, and what was happening at the time?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts aren't equal: sync is the one that could eat the weekend, and the daily review is probably the one that makes the app mine.
> - "Bloated" and "missing something" pull against each other: each missing thing added is a step towards bloat. An app for one person can get out of that, if I know what I actually need.
> - If the apps failed because I stopped looking at them, a new one could go the same way.

## Turn 2

**Person:** The last one was Todoist, but it went the same way as Things, TickTick, Notion, Reminders and even a paper bullet journal. After two or three weeks the list gets past about 60 items, opening it starts to feel bad, and I stop opening it.

**Assistant:** Then I don't think features are the problem. Notion and a paper notebook have almost nothing in common, and they still died at the same point in the same way. The app you described would probably be the seventh.

Natural-language input and sync might even get you there sooner, since both make it easier to add things, and adding isn't where you're stuck. The daily review is the only part that comes near the trouble, but if it shows you the same 60 items every morning, it's a daily appointment with the bad feeling.

What seems to be happening is that more goes in than comes out, and an item can only leave if you do it or admit you won't. So by week three, the list is mostly a record of what you haven't done. Of course you don't want to open it. That's a more interesting problem than "a todo app without the bloat", and building something for it could still be a good weekend.

You've accidentally run a useful experiment six times, too: you walked away from the whole list. What happened to those 60 things afterwards? Did some come back to bite you, did you do the important ones anyway, or did most of them turn out not to matter?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Three parts: natural-language input, phone/laptop sync, a daily review screen.
> - Meant as a weekend project.
> - The pattern behind it: Todoist (the last one), Things, TickTick, Notion, Reminders and a paper bullet journal all went the same way. After two or three weeks the list gets past about 60 items, opening it starts to feel bad, and I stop opening it. (At first I put it down to apps being bloated or missing something.)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me quit the last todo app I tried? Which one was it, and what was happening at the time? Answered: Todoist, see the pattern above.
> - Once I stop opening a list, what happens to the 60 things on it?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts aren't equal: sync is the one that could eat the weekend, and the daily review is probably the one that makes the app mine.
> - "Bloated" and "missing something" pull against each other: each missing thing added is a step towards bloat. An app for one person can get out of that, if I know what I actually need.
> - If the apps failed because I stopped looking at them, a new one could go the same way.
> - Six tools this different failing the same way points away from features. As described, the app would probably be the seventh.
> - Natural-language input and sync make adding easier, so the list may reach 60 sooner. The daily review is the only part near the problem, but it could just be a daily appointment with the bad feeling.
> - The problem worth working on may be: more goes in than comes out, and nothing leaves unless I do it or admit I won't.

## Turn 3

**Person:** I honestly couldn't tell you in much detail, because nothing dramatic happened. The stuff that really mattered I mostly did anyway, since someone chased me or a deadline showed up, and I think a lot of the rest just stopped mattering.

**Assistant:** So the list wasn't what got the important things done. Deadlines and other people did that. The rest mostly expired, except the list never let it: it kept showing you dead items as if you still owed them.

That suggests a list that forgets. Things fade after a week or so unless you actively keep them, so letting go is free and keeping is what takes effort. Every app you've tried works the other way round. It would also give the daily review a real job: "these five are about to go, want any of them?" is a much kinder screen than 60 overdue items.

There's a catch, though. Deadlines and chasing only protect what other people care about. Something that matters only to you, like seeing an old friend or learning an instrument, can slip away without anything dramatic happening, so "nothing dramatic" wouldn't tell you it was lost. A list that forgets would lose those too.

Can you think of anything like that, which you wanted and nobody was ever going to chase you for, that went down with one of those lists? If so, looking after those few things may be the app's real job. If nothing comes to mind, I'd seriously consider not building it: a calendar for the deadlines and a scrap of paper for today might be all you need.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Three parts: natural-language input, phone/laptop sync, a daily review screen.
> - Meant as a weekend project.
> - The pattern behind it: Todoist (the last one), Things, TickTick, Notion, Reminders and a paper bullet journal all went the same way. After two or three weeks the list gets past about 60 items, opening it starts to feel bad, and I stop opening it. (At first I put it down to apps being bloated or missing something.)
> - When I abandoned the lists, nothing dramatic happened, though I can't recall much detail. What really mattered I mostly did anyway, because someone chased me or a deadline showed up. I think a lot of the rest just stopped mattering.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me quit the last todo app I tried? Which one was it, and what was happening at the time? Answered: Todoist, see the pattern above.
> - Once I stop opening a list, what happens to the 60 things on it? Answered, roughly: see above.
> - Is there anything I wanted to do, that nobody would chase me for, that slipped away with those lists?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts aren't equal: sync is the one that could eat the weekend, and the daily review is probably the one that makes the app mine.
> - "Bloated" and "missing something" pull against each other: each missing thing added is a step towards bloat. An app for one person can get out of that, if I know what I actually need.
> - If the apps failed because I stopped looking at them, a new one could go the same way.
> - Six tools this different failing the same way points away from features. As described, the app would probably be the seventh.
> - Natural-language input and sync make adding easier, so the list may reach 60 sooner. The daily review is the only part near the problem, but it could just be a daily appointment with the bad feeling.
> - The problem worth working on may be: more goes in than comes out, and nothing leaves unless I do it or admit I won't.
> - A list that forgets: items fade after a week or so unless I actively keep them, so keeping takes the effort and letting go is free.
> - What fading would get wrong: things that matter to me but have no deadline and nobody chasing. Losing those wouldn't look dramatic, so I might not have noticed. If there are some, they may be the real job of the list.
> - If there are none, I may not need a todo app at all: a calendar for the deadlines and a scrap of paper for today might do.

## Turn 4

**Person:** Before I decide anything about that, I do want to build it, and I'd rather sort out the tooling: should I use React Native or Flutter for the phone app?

**Assistant:** Fair enough. Of those two, I'd pick React Native with Expo, unless you already know Dart. It's JavaScript or TypeScript, which you're more likely to know, and it's quick to get running on your own phone. Flutter is good too, but learning a language would use up the weekend.

For a first version, though, I'd use neither. I'd build one small web app with one database behind it, open it in the laptop's browser, and add it to your phone's home screen. Both devices then look at the same list, so most of the sync problem goes away.

| | Web app | React Native (Expo) | Flutter |
|---|---|---|---|
| Laptop version | same app | extra work | extra work |
| Sync | one shared database | you build it | you build it |
| Getting it on your phone | open a link | install a build | install a build |
| Offline, widgets, reminders | weak | good | good |

If you're on an iPhone, there's another catch with native: as far as I remember, apps you install with a free Apple account stop working after about a week unless you reinstall them. I haven't checked that lately, so look it up before going that way.

The last row is what would change my mind. If the app must work with no signal, or has to come to you with a widget or reminders, go with React Native. Otherwise, start on the web, in whatever framework you already know.

What the list keeps or forgets can wait, because it hardly affects this choice. I'd settle it before you design the review screen, since that's what the screen will be about. When you're ready to build, I can turn all this into a short brief with the open questions marked.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Three parts: natural-language input, phone/laptop sync, a daily review screen.
> - Meant as a weekend project.
> - I do want to build it, and want to sort out the tooling before deciding what the list should keep or forget. I'm weighing React Native against Flutter for the phone.
> - The pattern behind it: Todoist (the last one), Things, TickTick, Notion, Reminders and a paper bullet journal all went the same way. After two or three weeks the list gets past about 60 items, opening it starts to feel bad, and I stop opening it. (At first I put it down to apps being bloated or missing something.)
> - When I abandoned the lists, nothing dramatic happened, though I can't recall much detail. What really mattered I mostly did anyway, because someone chased me or a deadline showed up. I think a lot of the rest just stopped mattering.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What made me quit the last todo app I tried? Which one was it, and what was happening at the time? Answered: Todoist, see the pattern above.
> - Once I stop opening a list, what happens to the 60 things on it? Answered, roughly: see above.
> - Is there anything I wanted to do, that nobody would chase me for, that slipped away with those lists? (Set aside for now, not answered.)
> - React Native, Flutter, or neither?
> - Does the app have to work offline, or reach out to me with reminders or a widget?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts aren't equal: sync is the one that could eat the weekend, and the daily review is probably the one that makes the app mine.
> - "Bloated" and "missing something" pull against each other: each missing thing added is a step towards bloat. An app for one person can get out of that, if I know what I actually need.
> - If the apps failed because I stopped looking at them, a new one could go the same way.
> - Six tools this different failing the same way points away from features. As described, the app would probably be the seventh.
> - Natural-language input and sync make adding easier, so the list may reach 60 sooner. The daily review is the only part near the problem, but it could just be a daily appointment with the bad feeling.
> - The problem worth working on may be: more goes in than comes out, and nothing leaves unless I do it or admit I won't.
> - A list that forgets: items fade after a week or so unless I actively keep them, so keeping takes the effort and letting go is free.
> - What fading would get wrong: things that matter to me but have no deadline and nobody chasing. Losing those wouldn't look dramatic, so I might not have noticed. If there are some, they may be the real job of the list.
> - If there are none, I may not need a todo app at all: a calendar for the deadlines and a scrap of paper for today might do.
> - Tooling: neither for the first version. One small web app with one database, opened on both phone and laptop, makes most of the sync problem go away. Weak spots: offline use, widgets, reminders.
> - If it has to be native: React Native with Expo, unless I already know Dart. On an iPhone, a free Apple account's installs expire after about 7 days (from memory, unchecked).

## Turn 5

**Person:** I think I'll go with the web app, since I don't need widgets or reminders for a first version and I already live in JavaScript. Go ahead and write up that short brief, and leave the forgetting question marked as open.

**Assistant:** ## Brief: a todo app for one person

**Problem.** The owner has abandoned six todo systems, from Todoist to a paper bullet journal, all the same way. After two or three weeks, the list passes about 60 items, opening it feels bad, and they stop. Nothing dramatic followed: they mostly did what mattered anyway because of deadlines or people chasing, and they think much of the rest stopped mattering.

**First version, about a weekend**
- A web app in JavaScript with one shared database, used in the laptop browser and from the phone's home screen. *(Leaning: "I think I'll go with the web app.")*
- Natural-language input, such as "call the dentist Tuesday 3pm".
- A daily review screen.
- No native app, widgets or reminders.

**Suggested, not yet agreed**
- Store when each item was added and when it was last deliberately kept, and never delete anything for good. The forgetting question can then be settled later without losing anything.
- Put the list behind a login, since it will be on the internet.
- Judge it by whether the owner still opens it after week three.

**Open**
1. **Forgetting: should items fade unless actively kept?** If so, what protects things only the owner cares about, with no deadline and nobody chasing? The review screen depends on this.
2. Does it need to work offline? The plan assumes not.
3. How much should the input understand? Dates and times only is a guess at enough.
4. Which framework, database and hosting?

**Guess to test.** The old lists failed because more went in than came out, not because of missing features. If that's right, easier input and sync won't fix it, and the review screen is what matters most.

---

I'd build adding, the shared list and the login first, because none of them depends on question 1. Just don't let the review screen default to showing everything, or you've rebuilt the list you stop opening.

`IDEA.md` has the decisions and open questions too.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Three parts: natural-language input, phone/laptop sync, a daily review screen.
> - Meant as a weekend project.
> - I do want to build it, and want to sort out the tooling before deciding what the list should keep or forget. I'm weighing React Native against Flutter for the phone.
> - Tooling, 2026-12-25: I think I'll go with the web app (one app, one shared database). I don't need widgets or reminders for a first version and I already live in JavaScript.
> - The pattern behind it: Todoist (the last one), Things, TickTick, Notion, Reminders and a paper bullet journal all went the same way. After two or three weeks the list gets past about 60 items, opening it starts to feel bad, and I stop opening it. (At first I put it down to apps being bloated or missing something.)
> - When I abandoned the lists, nothing dramatic happened, though I can't recall much detail. What really mattered I mostly did anyway, because someone chased me or a deadline showed up. I think a lot of the rest just stopped mattering.
> 
> ## Ruled out
> 
> - For the first version: React Native and Flutter, because a web app is enough and I already live in JavaScript.
> - For the first version: widgets and reminders, because I don't need them yet.
> 
> ## Open
> 
> - What made me quit the last todo app I tried? Which one was it, and what was happening at the time? Answered: Todoist, see the pattern above.
> - Once I stop opening a list, what happens to the 60 things on it? Answered, roughly: see above.
> - Is there anything I wanted to do, that nobody would chase me for, that slipped away with those lists? (Set aside for now, not answered.)
> - React Native, Flutter, or neither? Answered: neither, for a first version.
> - Does the app have to work offline, or reach out to me with reminders or a widget? No widgets or reminders; offline not answered.
> - The forgetting question: do items fade unless I keep them, and if so, what protects the things only I care about? Left open on purpose. The review screen depends on it.
> - How much should natural-language input understand?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts aren't equal: sync is the one that could eat the weekend, and the daily review is probably the one that makes the app mine.
> - "Bloated" and "missing something" pull against each other: each missing thing added is a step towards bloat. An app for one person can get out of that, if I know what I actually need.
> - If the apps failed because I stopped looking at them, a new one could go the same way.
> - Six tools this different failing the same way points away from features. As described, the app would probably be the seventh.
> - Natural-language input and sync make adding easier, so the list may reach 60 sooner. The daily review is the only part near the problem, but it could just be a daily appointment with the bad feeling.
> - The problem worth working on may be: more goes in than comes out, and nothing leaves unless I do it or admit I won't.
> - A list that forgets: items fade after a week or so unless I actively keep them, so keeping takes the effort and letting go is free.
> - What fading would get wrong: things that matter to me but have no deadline and nobody chasing. Losing those wouldn't look dramatic, so I might not have noticed. If there are some, they may be the real job of the list.
> - If there are none, I may not need a todo app at all: a calendar for the deadlines and a scrap of paper for today might do.
> - Tooling: neither for the first version. One small web app with one database, opened on both phone and laptop, makes most of the sync problem go away. Weak spots: offline use, widgets, reminders.
> - If it has to be native: React Native with Expo, unless I already know Dart. On an iPhone, a free Apple account's installs expire after about 7 days (from memory, unchecked).
> - From the start, store when each item was added and when I last chose to keep it, and delete nothing for good. Then any answer to the forgetting question can be added later.
> - The test for the first version: am I still opening it after week three?

## Turn 6

**Person:** Thanks, that works for me. I'll start on adding, the shared list and the login this weekend, and I'll think about the forgetting question before I touch the review screen.

**Assistant:** That's a good order to do it in. You came in with a list of features and you're leaving with the reason six systems died on you. The best bit was yours: once you'd walked away from those lists, most of what was on them just stopped mattering.

Forgetting is the big question still open. While you use the bare version, notice which items you'd be glad to see vanish and which you'd miss even though nobody would ever chase you for them. That will probably tell you more than thinking it over in the abstract. The smaller ones, like offline use, how much the input should understand and which database, can be settled as you build.

It's all in `IDEA.md` for when you get to the review screen. Have a good weekend with it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - Three parts: natural-language input, phone/laptop sync, a daily review screen.
> - Meant as a weekend project.
> - I do want to build it, and want to sort out the tooling before deciding what the list should keep or forget. I'm weighing React Native against Flutter for the phone.
> - Tooling, 2026-12-25: I think I'll go with the web app (one app, one shared database). I don't need widgets or reminders for a first version and I already live in JavaScript.
> - Next, this weekend: adding, the shared list and a login. I'll think about the forgetting question before I touch the review screen.
> - The pattern behind it: Todoist (the last one), Things, TickTick, Notion, Reminders and a paper bullet journal all went the same way. After two or three weeks the list gets past about 60 items, opening it starts to feel bad, and I stop opening it. (At first I put it down to apps being bloated or missing something.)
> - When I abandoned the lists, nothing dramatic happened, though I can't recall much detail. What really mattered I mostly did anyway, because someone chased me or a deadline showed up. I think a lot of the rest just stopped mattering.
> 
> ## Ruled out
> 
> - For the first version: React Native and Flutter, because a web app is enough and I already live in JavaScript.
> - For the first version: widgets and reminders, because I don't need them yet.
> 
> ## Open
> 
> - What made me quit the last todo app I tried? Which one was it, and what was happening at the time? Answered: Todoist, see the pattern above.
> - Once I stop opening a list, what happens to the 60 things on it? Answered, roughly: see above.
> - Is there anything I wanted to do, that nobody would chase me for, that slipped away with those lists? (Set aside for now, not answered.)
> - React Native, Flutter, or neither? Answered: neither, for a first version.
> - Does the app have to work offline, or reach out to me with reminders or a widget? No widgets or reminders; offline not answered.
> - The forgetting question: do items fade unless I keep them, and if so, what protects the things only I care about? Left open on purpose. The review screen depends on it.
> - How much should natural-language input understand?
> - Which framework, database and hosting?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts aren't equal: sync is the one that could eat the weekend, and the daily review is probably the one that makes the app mine.
> - "Bloated" and "missing something" pull against each other: each missing thing added is a step towards bloat. An app for one person can get out of that, if I know what I actually need.
> - If the apps failed because I stopped looking at them, a new one could go the same way.
> - Six tools this different failing the same way points away from features. As described, the app would probably be the seventh.
> - Natural-language input and sync make adding easier, so the list may reach 60 sooner. The daily review is the only part near the problem, but it could just be a daily appointment with the bad feeling.
> - The problem worth working on may be: more goes in than comes out, and nothing leaves unless I do it or admit I won't.
> - A list that forgets: items fade after a week or so unless I actively keep them, so keeping takes the effort and letting go is free.
> - What fading would get wrong: things that matter to me but have no deadline and nobody chasing. Losing those wouldn't look dramatic, so I might not have noticed. If there are some, they may be the real job of the list.
> - If there are none, I may not need a todo app at all: a calendar for the deadlines and a scrap of paper for today might do.
> - Tooling: neither for the first version. One small web app with one database, opened on both phone and laptop, makes most of the sync problem go away. Weak spots: offline use, widgets, reminders.
> - If it has to be native: React Native with Expo, unless I already know Dart. On an iPhone, a free Apple account's installs expire after about 7 days (from memory, unchecked).
> - From the start, store when each item was added and when I last chose to keep it, and delete nothing for good. Then any answer to the forgetting question can be added later.
> - The test for the first version: am I still opening it after week three?
> - The review screen shouldn't show everything by default, or it becomes the list I stop opening.
