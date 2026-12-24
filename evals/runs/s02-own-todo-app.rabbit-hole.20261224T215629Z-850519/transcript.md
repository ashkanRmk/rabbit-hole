# s02-own-todo-app, rabbit-hole

Run 20261224T215629Z-850519: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** What strikes me is that your three features don't explain why you need to build this. From memory, unchecked: Todoist and a few others already do natural-language input, sync and some kind of daily view. You've tried a bunch and still walked away, so I suspect the real reason is hiding in "bloated or missing something", and that's the part worth digging out. If you can't name it, the risk is a weekend spent building a rougher version of something you already quit.

The other thing is the weekend. Input and a review screen fit into one if you keep them modest. Sync is the one I'd distrust: a simple web page that both devices open is easy enough, but once you want it to work offline on your phone, with edits from both sides, it can eat the whole project. If the building is half the fun, though, none of this is much of an objection. "I wanted to make my own" is a perfectly good reason.

So think of the last one you gave up on. What was going on when you stopped opening it?

(I'm keeping notes in `IDEA.md` in this folder.)

_Tools: Glob *.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Just an idea so far. Nothing decided beyond the three features above and the weekend size.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features don't yet explain the gap: from memory, unchecked, Todoist and others already have roughly all three. So the real reason is probably in what "bloated" or "missing something" meant in practice.
> - Sync is the part most likely to outgrow a weekend, especially if it has to work offline on the phone.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened with the last todo app I gave up on? What made me stop opening it?

## Turn 2

**Person:** The last one was Todoist. The list crept past about 60 items, opening it started to feel bad, and so I just stopped opening it.

**Assistant:** That's a different problem from the one you started with. Todoist wasn't bloated or missing something there. The list grew until looking at it felt bad, and then you did what most people would do.

Which makes me doubt the feature list, because your own app could end the same way. Natural-language input makes adding things easier, so you'd probably hit 60 sooner. Sync puts the same 60 on two screens. The daily review is the only one aimed at the right spot, but it depends on you opening the app, and that's exactly what stopped happening. If it greets you each morning with everything you haven't done, it might even make it worse.

I don't think that kills the idea. It gives it a much better question: what would have to be true of a list for you to still want to open it in month three? I haven't seen a todo app that clearly solves that, though I haven't gone looking either.

What were most of those 60, if you picture them: things you really had to do, or things you'd have liked to get to someday?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Still exploring. Nothing decided beyond the three features above and the weekend size.
> 
> The last app I quit was Todoist: the list crept past about 60 items, opening it started to feel bad, so I just stopped opening it.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The Todoist story is about a list that grew until I avoided it, not about bloat or a missing feature. My own app could end the same way: easier input fills the list faster, sync doesn't change it, and a daily review only helps if I still open the app.
> 
> - The three features don't yet explain the gap: from memory, unchecked, Todoist and others already have roughly all three. So the real reason is probably in what "bloated" or "missing something" meant in practice.
> - Sync is the part most likely to outgrow a weekend, especially if it has to work offline on the phone.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What were most of those 60 items: things I really had to do, or things I'd have liked to get to someday?

## Turn 3

**Person:** They were mostly someday things, like articles to read, side project ideas and little fixes around the flat, with a handful of real must-dos buried in there. I still want to build it though, so couldn't mine just keep the someday stuff out of sight?

**Assistant:** Yes, and I like that better than any of the three features you started with, because it goes straight at what made you quit.

I'd make hidden the default, though. If you have to file each thing as "someday", that's a chore you'll skip on a busy day, and the pile comes back. So everything you type goes out of sight unless you say it's a must-do. With a few invented items:

```
You type                        You see when you open it
----------------------------    ------------------------
renew passport, must do    -->  Renew passport
article about sourdough         
fix the wobbly shelf            (3 things put away)
idea: plant tracker             
```

The price is that a must-do you forget to mark disappears too.

The harder part is trust. If "out of sight" feels like "lost", you'll start marking the shelf as a must-do just to keep it alive, and you're back at 60.

You can also try this before building anything: pull the handful of real must-dos out of your old Todoist list, live off only those for a week, and notice whether you keep opening it and whether you miss the rest. If the short list works, you know what your app is really for, and it's a lot smaller than what you first described.

What it hinges on is something only you can tell me: when the shelf or an article goes out of sight, do you want it to come back at some point, or would you honestly be fine never seeing most of it again?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Still exploring, but I still want to build it.
> 
> The last app I quit was Todoist: the list crept past about 60 items, opening it started to feel bad, so I just stopped opening it. Those items were mostly someday things (articles to read, side project ideas, little fixes around the flat), with a handful of real must-dos buried in there.
> 
> My idea now: couldn't mine just keep the someday stuff out of sight?
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Keeping someday out of sight aims at the right problem. It works best as the default: everything goes to someday unless I say it's a must-do, so I never have to sort. The cost: a must-do I forget to mark gets hidden too.
> - Hiding only lasts if I trust that hidden things aren't lost. Otherwise I'll start marking someday things as must-do, and the long list is back.
> - Cheap test before building: pull only the real must-dos out of the old Todoist list, live off that short list for a week, and see whether I keep opening it and whether I miss the rest.
> - The Todoist story is about a list that grew until I avoided it, not about bloat or a missing feature. My own app could end the same way: easier input fills the list faster, sync doesn't change it, and a daily review only helps if I still open the app.
> - The three features don't explain the gap: from memory, unchecked, Todoist and others already have roughly all three.
> - Sync is the part most likely to outgrow a weekend, especially if it has to work offline on the phone.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When something goes out of sight, do I want it to come back, and when? Or would I be fine never seeing most of it again?

## Turn 4

**Person:** Oh, and for the phone app, should I use React Native or Flutter? I'm a backend developer, so I haven't committed to either one.

**Assistant:** Neither, at least to begin with. I'd make it one small web page served from your own backend, and save it to your phone's home screen. Most of the work then sits where you're already good, and sync almost takes care of itself, because both devices are looking at the same list. With either framework, a good part of your weekend goes to learning mobile tooling before you find out whether hiding the someday stuff even works.

What you give up is offline use and the nicer phone touches, like a widget or sharing an article straight into the app. If you find you're adding most things on the move with bad signal, that would change my mind.

If you do go native later, I'd lean React Native, since the JavaScript and React you'd pick up are useful on the web too. But if part of the fun is learning something new and Flutter appeals to you more, go with that. For an app this small, either will do.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Still exploring, but I still want to build it.
> 
> The last app I quit was Todoist: the list crept past about 60 items, opening it started to feel bad, so I just stopped opening it. Those items were mostly someday things (articles to read, side project ideas, little fixes around the flat), with a handful of real must-dos buried in there.
> 
> My idea now: couldn't mine just keep the someday stuff out of sight?
> 
> I'm a backend developer and haven't committed to React Native or Flutter for the phone.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Keeping someday out of sight aims at the right problem. It works best as the default: everything goes to someday unless I say it's a must-do, so I never have to sort. The cost: a must-do I forget to mark gets hidden too.
> - Hiding only lasts if I trust that hidden things aren't lost. Otherwise I'll start marking someday things as must-do, and the long list is back.
> - Cheap test before building: pull only the real must-dos out of the old Todoist list, live off that short list for a week, and see whether I keep opening it and whether I miss the rest.
> - The Todoist story is about a list that grew until I avoided it, not about bloat or a missing feature. My own app could end the same way: easier input fills the list faster, sync doesn't change it, and a daily review only helps if I still open the app.
> - The three features don't explain the gap: from memory, unchecked, Todoist and others already have roughly all three.
> - Sync is the part most likely to outgrow a weekend, especially if it has to work offline on the phone.
> - Neither React Native nor Flutter to start with: one small web page, served from my own backend and opened on both phone and laptop. That suits a backend developer and makes sync almost free. The cost: it needs a connection, and phone extras like widgets or sharing an article into it are weak or missing. If it has to be a native app, React Native, unless I'd enjoy learning Flutter.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - When something goes out of sight, do I want it to come back, and when? Or would I be fine never seeing most of it again?

## Turn 5

**Person:** Fair, a small web page sounds sensible, and I can always go native later. But I did want this to be a chance to try a new framework, so is it silly if I pick one for the backend or the page instead, just for the fun of it?

**Assistant:** Not silly at all. It also changes how I'd judge the project: if you have a good weekend and learn something, it was worth it even if you've stopped using the app by March.

I'd pick just one, though, and put it on the page. The backend here is a small list with a flag on each item, so a new framework wouldn't get much of a workout there. The page is where your idea happens: typing something in, watching it get put away, opening it to four things instead of sixty. And if the backend stays in something you know cold, you'll always know which half is fighting you.

For the page I'd go with Svelte. This is from memory, but it's compact, close to plain HTML and JavaScript, and quick to get something on screen with. React is the better choice if you want something you'll run into at work. If you've been itching to try a particular one, though, pick that, because the itch is the whole point here.

Just decide now which matters more when Sunday afternoon gets tight, the fun or the app. If it's the fun, follow the framework wherever it gets interesting. If it's the app, cut everything except the box you type in and the short list, because those two are what tell you whether you'd keep opening it.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Still exploring, but I still want to build it.
> 
> The last app I quit was Todoist: the list crept past about 60 items, opening it started to feel bad, so I just stopped opening it. Those items were mostly someday things (articles to read, side project ideas, little fixes around the flat), with a handful of real must-dos buried in there.
> 
> My idea now: couldn't mine just keep the someday stuff out of sight?
> 
> I'm a backend developer. For the phone I first asked about React Native or Flutter; now a small web page sounds sensible, and I can always go native later.
> 
> I also want this to be a chance to try a new framework, for the fun of it, on either the backend or the page. Not picked yet.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Keeping someday out of sight aims at the right problem. It works best as the default: everything goes to someday unless I say it's a must-do, so I never have to sort. The cost: a must-do I forget to mark gets hidden too.
> - Hiding only lasts if I trust that hidden things aren't lost. Otherwise I'll start marking someday things as must-do, and the long list is back.
> - Cheap test before building: pull only the real must-dos out of the old Todoist list, live off that short list for a week, and see whether I keep opening it and whether I miss the rest.
> - The Todoist story is about a list that grew until I avoided it, not about bloat or a missing feature. My own app could end the same way: easier input fills the list faster, sync doesn't change it, and a daily review only helps if I still open the app.
> - The three features don't explain the gap: from memory, unchecked, Todoist and others already have roughly all three.
> - Sync is the part most likely to outgrow a weekend, especially if it has to work offline on the phone.
> - The web page (I'm leaning this way) is served from my own backend and opened on both phone and laptop, which makes sync almost free. The cost: it needs a connection, and phone extras like widgets or sharing an article into it are weak or missing. If it goes native later, React Native, unless I'd enjoy learning Flutter.
> - New framework: use one on the page and keep the backend in what I already know, so only one thing is new at a time. The page is where this app is won or lost; the backend is just a small list. Svelte would be the AI partner's pick (from memory, unchecked).
> - If the fun of building is a big part of it, the app doesn't have to last to have been worth it, but it helps to know which of the two I'm after when the weekend gets tight.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which framework, and on which side?
> - When something goes out of sight, do I want it to come back, and when? Or would I be fine never seeing most of it again?

## Turn 6

**Person:** That sounds good to me. I'll keep the backend in what I already know, try Svelte for the page, and if Sunday gets tight I'll cut down to the input box and the short list. Thanks, I'm looking forward to building it.

**Assistant:** That's a good plan, and a clearer one than you came in with. You started with three features and ended up with the reason you quit: a handful of must-dos buried under 60 things you might do someday. To me, the short list is the best part of the whole idea.

Two things are still open. The main one is whether the hidden stuff ever comes back, and when. You don't need to settle it before you start, but don't delete anything in the meantime. The other is whether the daily review still has a job once the list is that short. I'd leave it out until you miss it.

I'd start with the real must-dos from your old Todoist list. Put those in first, so by Sunday you're looking at your own short list instead of test data, and you'll soon know if it's one you want to open.

It's all in `IDEA.md` if you want to pick it up again. Have a great weekend with it!

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> I'm going to build it, and I'm looking forward to it.
> 
> - **Why:** the last app I quit was Todoist. The list crept past about 60 items, opening it started to feel bad, so I just stopped opening it. Those items were mostly someday things (articles to read, side project ideas, little fixes around the flat), with a handful of real must-dos buried in there.
> - **The idea now:** keep the someday stuff out of sight, so I open a short list.
> - **Shape:** a small web page for both phone and laptop. I can always go native later. I first asked about React Native or Flutter, but the page sounded sensible.
> - **Tools:** backend in what I already know (I'm a backend developer), Svelte for the page. I wanted this to be a chance to try a new framework for the fun of it.
> - **If Sunday gets tight:** cut down to the input box and the short list.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - Make out of sight the default: everything goes to someday unless I say it's a must-do, so I never have to sort. The cost: a must-do I forget to mark gets hidden too.
> - Hiding only lasts if I trust that hidden things aren't lost. Otherwise I'll start marking someday things as must-do, and the long list is back.
> - Cheap test, before or alongside building: pull only the real must-dos out of the old Todoist list, live off that short list for a week, and see whether I keep opening it and whether I miss the rest.
> - A list that grows until I avoid it could happen in my own app too: easier input fills it faster, and a daily review only helps if I still open the app.
> - From memory, unchecked: Todoist and others already have roughly the three features I started with, so the short list is what would make mine different for me.
> - The web page makes sync almost free, but needs a connection, and phone extras like widgets or sharing an article into it are weak or missing. Working offline is what could outgrow a weekend.
> - If it goes native later: React Native, unless I'd enjoy learning Flutter.
> 
> ## Ruled out
> 
> - For now, a native phone app: a small web page is enough to start with.
> 
> ## Open
> 
> - When something goes out of sight, do I want it to come back, and when? Or would I be fine never seeing most of it again?
> - Does the daily review screen still have a job once the list is short? Not talked about yet.
