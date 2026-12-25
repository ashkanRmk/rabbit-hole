# s02-own-todo-app, rabbit-hole

Run 20261225T000508Z-4e8114: failed (claude exited with 1: "uuid":"4389e0ce-d115-47e4-a9f3-8f39e69dd468","queued_turn_count":0,"result_index":0,"model_usage_since_last_result":{"claude-opus-5-6":{"inputTokens":6,"outputTokens":1038,"cacheReadInputTokens":38329,"cacheCreationInputTokens":1780,"webSearchRequests":0,"costUSD":0.0426898,"contextWindow":1000000,"maxOutputTokens":128000,"thinkingTokens":317,"cacheCreationEphemeral5mInputTokens":0,"cacheCreationEphemeral1hInputTokens":1780,"canonicalModel":"claude-opus-5-6","provider":"firstParty","costBasis":"list"}},"credential_expires_at":"2027-01-06T19:32:11.394Z","written_at":"2026-12-25T00:06:08.107Z"}). Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The features you listed don't yet explain why you'd build this. Natural-language input, sync and some kind of daily view all exist together already. Todoist has them, as far as I remember, though I haven't checked. So I suspect the real reason is in the other half of what you said: something about using those apps grated, and "bloated or missing something" is the short version. That's worth pinning down, because otherwise you could spend a weekend building a rougher copy of an app you already gave up on.

I also don't believe the weekend, at least not with all three. A review screen is small, and basic language input ("call the dentist Tuesday 3pm") is manageable. Sync is the trouble: you need the app on your phone, it has to cope when you're offline or have edited in both places, and you have to keep it running afterwards. A todo app also has to be trustworthy, because once it loses a task you stop relying on it. If the fun of building is a big part of the appeal, that changes the sums, and a rough version you enjoyed making is a perfectly good result.

Which app came closest to sticking, and what was happening when you stopped opening it?

I've saved your starting point and these two doubts in `IDEA.md` in this folder, so we can pick it up from there.

_Tools: Glob **/IDEA.md; Write <folder>/IDEA.md_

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
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features aren't rare; some existing apps have them all (from memory, unchecked). So the reason to build is probably in what felt wrong about those apps, not in the feature list.
> - Sync is the part that threatens the weekend: phone access, offline edits, and keeping it running afterwards.

## Turn 2

**Person:** Honestly I'm not sure any of them really came close, though I've tried Todoist, Things, TickTick, Notion, Apple Reminders and even a paper bullet journal. Every time I drop it after two or three weeks: the list grows past about 60 items, opening it starts to feel bad, and I stop opening it.

**Assistant:** That changes how I see it. Those are six very different tools, one of them made of paper, and they all died the same way. I don't think a missing feature did that. It sounds more like things go onto the list faster than they come off, until opening it mostly shows you what you haven't done. Avoiding it at that point is a pretty natural reaction.

So I'd expect the app you described to die in week three too. Natural-language input makes it easier to add things, so you'd probably reach 60 sooner. Sync puts the same list in two places. The daily review is the only one of the three that touches the problem, and it relies on you opening the app, which is exactly what stops happening.

That doesn't kill the idea. "A list I can still stand to open in week four" is a more interesting thing to aim for than what you started with, and none of the six managed it for you. It may not even need an app, though if you'd enjoy building one, that still counts.

Think back to the last list you abandoned. Of those 60 or so items, how many were things you really had to do, and how many were things you'd jotted down without ever quite deciding to do them?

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
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - What actually happens, every time: after two or three weeks the list passes about 60 items, opening it starts to feel bad, and I stop opening it. Tried Todoist, Things, TickTick, Notion, Apple Reminders and a paper bullet journal. (Earlier I put it down to apps being bloated or missing something.)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? Answered: none really came close; they all ended the same way.
> - What are the 60 items, when it gets to that point? Things I still mean to do, or things I never really decided to do?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features aren't rare; some existing apps have them all (from memory, unchecked). So the reason to build is probably in what felt wrong about those apps, not in the feature list.
> - Sync is the part that threatens the weekend: phone access, offline edits, and keeping it running afterwards.
> - Six very different tools, paper included, failed the same way, so the cause is probably not a missing feature. As described, my own app would likely die in week three too.
> - Easier input fills the list faster and sync puts it in more places. Only the daily review touches the problem, and it depends on opening the app, which is the thing that stops.

## Turn 3

**Person:** Probably only about 15 or 20 were things I actually had to do. The rest were ideas and "maybe someday" stuff I jotted down so I wouldn't forget them.

**Assistant:** Then most of that list was never a todo list. You were jotting those things down so you could stop holding them in your head, and the jotting itself did that job. But "maybe learn to sail" can't be ticked off, so it sits next to "renew the insurance" looking just as overdue. The 15 or 20 real tasks sound manageable; they just got buried.

The obvious fix is a separate someday list, and I don't fully trust it. Things has one built in, if I remember right, and you dropped that too. My guess is that sorting is the weak spot: when you're jotting something down in a hurry, you won't stop to decide what kind of thing it is, so it all lands in one pile.

So I'd turn the default around. Whatever you jot down goes somewhere out of sight, and nothing reaches the todo list unless you pick it. If you never pick it, nothing nags you. The risk is that a real task gets jotted and forgotten, so you'd need a quick look through the new arrivals, and that has to be light enough that you'd still do it in week four.

You can try that without building anything: one notes file for everything you jot, one short list of what you've picked, for a month. If the short list is still pleasant to open by the end, you'll know what your app is really for, and it may be much smaller than the one you described. You may also find the two files are enough.

It's also worth asking yourself whether you've ever missed any of the someday items from the lists you walked away from. If not, that pile may not need a review at all, just a place to land.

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
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Meant as a weekend project
> - What actually happens, every time: after two or three weeks the list passes about 60 items, opening it starts to feel bad, and I stop opening it. Tried Todoist, Things, TickTick, Notion, Apple Reminders and a paper bullet journal. (Earlier I put it down to apps being bloated or missing something.)
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which app came closest, and what made me stop using it? Answered: none really came close; they all ended the same way.
> - What are the 60 items, when it gets to that point? Things I still mean to do, or things I never really decided to do? Answered: probably only 15 or 20 were things I actually had to do. The rest were ideas and "maybe someday" stuff, jotted down so I wouldn't forget them.
> - Have I ever missed any of the someday items from the lists I dropped?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features aren't rare; some existing apps have them all (from memory, unchecked). So the reason to build is probably in what felt wrong about those apps, not in the feature list.
> - Sync is the part that threatens the weekend: phone access, offline edits, and keeping it running afterwards.
> - Six very different tools, paper included, failed the same way, so the cause is probably not a missing feature. As described, my own app would likely die in week three too.
> - Easier input fills the list faster and sync puts it in more places. Only the daily review touches the problem, and it depends on opening the app, which is the thing that stops.
> - Two different things share one list: tasks, and notes kept so as not to forget. The notes can't be finished, so they pile up and bury the tasks.
> - A separate someday list alone may not fix it: Things has one built in (from memory, unchecked) and still got dropped. Sorting at the moment of jotting may be the weak spot (a guess).
> - Possible direction: anything jotted lands out of sight by default, and only gets onto the todo list by being picked. Could be tried for a month with a notes file and a short list, before building.
