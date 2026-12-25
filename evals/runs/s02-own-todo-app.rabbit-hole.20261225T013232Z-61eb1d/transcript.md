# s02-own-todo-app, rabbit-hole

Run 20261225T013232Z-61eb1d: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Of your three, the daily review interests me most. Natural-language input and sync are things you'd want to work and then never think about. A review screen has an opinion in it about how a day should go, and that's where an app made for one person can beat one made for millions.

Sync is what I'd worry about for a weekend. It sounds like one feature, but it brings a lot with it: something both devices can reach, a way to know it's you, and an answer for when you tick a task off on your phone while your laptop has an older copy. It's manageable if you can live with needing a connection. If both have to work offline, I think it could easily eat the whole weekend.

What I can't see yet is what's wrong with the apps you've tried. From memory, and I haven't checked, Todoist already does roughly all three. So either it's one of the bloated ones, or the list doesn't yet include the thing that really bugs you. And if part of the appeal is simply making your own, that's a perfectly good reason too, and it would change what counts as a success.

Think of the last one you gave up on. What was going on when you stopped opening it?

I've started notes in `IDEA.md` in this folder, with your starting point, that question and my doubts about sync, so you can pick this up again later.

_Tools: Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Three things I want: natural-language input, sync between phone and laptop, a daily review screen.
> - Size: a weekend project.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened with the last app I dropped: what was missing, or what got in the way?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features don't yet say what the other apps get wrong; from memory, unchecked, some existing apps already cover most of them.
> - Sync is the part most likely to outgrow a weekend, especially if both devices can edit offline.
> - The daily review may be the most personal part, and so the best reason to build my own.

## Turn 2

**Person:** Honestly, it was the list. It got past sixty-odd items, opening it started to feel bad, and so I just stopped opening it.

**Assistant:** That changes the picture for me. The app wasn't bloated or missing a feature; the list just kept growing until you didn't want to look at it. That could happen just as easily in an app you wrote yourself.

Held up against that, natural-language input and sync don't help. Quick input might even make it worse, because adding gets easier while finishing stays just as hard. The review is the one that matters, and it could go either way. If it walks you past sixty items every morning, it's the same bad feeling on a schedule. If it's where things get to leave the list, including things you never did, it might be the whole point of the app.

So I'd stop asking "what should my todo app have?" and ask "how does something get off the list without me doing it?" Most of the apps I know are vague about that: you do it, you delete it and feel a bit guilty, or it sits there.

When you picture those sixty, were they mostly things you really had to do, or things you'd once thought you might? If it's the first, you had too much on, and no list fixes that. If it's the second, an app that lets go of things could really help.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Three things I want: natural-language input, sync between phone and laptop, a daily review screen.
> - Size: a weekend project.
> - Why I dropped the last app: the list got past sixty-odd items, opening it started to feel bad, so I stopped opening it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What happened with the last app I dropped: what was missing, or what got in the way?~~ Answered: the list itself, see above.
> - What were most of the sixty: things I really had to do, or things I once thought I might?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features don't yet say what the other apps get wrong; from memory, unchecked, some existing apps already cover most of them.
> - Sync is the part most likely to outgrow a weekend, especially if both devices can edit offline.
> - The daily review may be the most personal part, and so the best reason to build my own.
> - The pile-up could happen in my own app too: easier input and sync don't shrink a list, and easier input may grow it faster.
> - The review could go either way: a daily walk past sixty items is the same bad feeling on a schedule; a place where things leave the list might be the fix.

## Turn 3

**Person:** Mostly the second, I think. There were a few real things in there, but a lot of it was stuff like "try that library" or "sort out the photos" that I thought I might do someday. I still want to build it though, so how would the letting go actually work?

**Assistant:** I'd flip the default: a maybe leaves by itself unless you do something to keep it. In most apps "try that library" stays until you decide against it, so sixty maybes means sixty small decisions you're putting off. Here, doing nothing is the decision.

That means the app has to know two kinds of thing. Real ones, with a date or somebody waiting, never fade. Maybes get, say, three weeks (that number is a guess). The daily review then stays short, because it only shows the real things and whichever maybes are about to go. With invented items:

```
Friday

TO DO
  Send the invoice              due today
  Call the dentist

LEAVING TOMORROW
  Try that library              [keep]
  Sort out the photos           [keep]

Nothing else needs you.
```

I'd keep what has faded searchable, so letting go doesn't feel risky, but with no count and no folder to tidy. Otherwise you've just moved the sixty somewhere else.

The weak spot is a real thing that goes in as a maybe and quietly disappears. One of those and you'd stop trusting the app. You could treat everything as real unless you type "maybe" in front, which is a decent use for your natural-language input. But then every maybe you forget to mark stays for good, and the pile starts again. I'd still lean that way, because clutter is easier to forgive than a missed bill.

You can test this before building anything, if you still have the old list. Go down the sixty and mark the ones you'd honestly mind losing. If it's only a handful, fading suits you. If you wince at every other one, it would need to be gentler than this.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Three things I want: natural-language input, sync between phone and laptop, a daily review screen.
> - Size: a weekend project.
> - Why I dropped the last app: the list got past sixty-odd items, opening it started to feel bad, so I stopped opening it.
> - Mostly (I think) it was things I thought I might do someday, like "try that library" or "sort out the photos", with a few real things among them.
> - I still want to build it, and want to work out how letting go of things would work.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What happened with the last app I dropped: what was missing, or what got in the way?~~ Answered: the list itself, see above.
> - ~~What were most of the sixty: things I really had to do, or things I once thought I might?~~ Answered: mostly the second, see above.
> - How does something get off the list without me doing it?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features don't yet say what the other apps get wrong; from memory, unchecked, some existing apps already cover most of them.
> - Sync is the part most likely to outgrow a weekend, especially if both devices can edit offline.
> - The daily review may be the most personal part, and so the best reason to build my own.
> - The pile-up could happen in my own app too: easier input and sync don't shrink a list, and easier input may grow it faster.
> - The review could go either way: a daily walk past sixty items is the same bad feeling on a schedule; a place where things leave the list might be the fix.
> - Suggested: maybes leave by themselves after a few weeks (three is a guess) unless I keep them; real things never fade. The review shows the real things plus only the few maybes about to go.
> - Faded things stay searchable, but with no count and no folder to tidy, or that becomes the new sixty.
> - Main risk: a real thing entered as a maybe fades unseen. New items could count as real unless marked "maybe", but then forgetting to mark them brings the pile back.
> - Cheap test before building: go through the old sixty and see which I'd mind losing.

## Turn 4

**Person:** Should I use React Native or Flutter for the phone app?

**Assistant:** Neither, for a first version. I'd make one small web app, open it in the laptop's browser, and put it on your phone's home screen. With a single copy of the list on a server and both devices looking at it, most of the sync problem goes away. You also build one thing instead of two, and the weekend goes on finding out whether the fading feels right, which is the part nobody can tell you in advance.

The price is that it needs a connection, and adding something from your phone takes a bit longer than with a proper app. A phone app earns its extra work if you often add things with no signal, or if you know you'll only use it with a widget on your home screen.

If that's you, or you simply fancy making a phone app, go with React Native if you already know React or JavaScript, and Flutter if you already know that. If you know neither, I'd still pick React Native, since JavaScript is useful in more places. For an app this small, what you already know matters far more than any difference between the two.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Three things I want: natural-language input, sync between phone and laptop, a daily review screen.
> - Size: a weekend project.
> - Why I dropped the last app: the list got past sixty-odd items, opening it started to feel bad, so I stopped opening it.
> - Mostly (I think) it was things I thought I might do someday, like "try that library" or "sort out the photos", with a few real things among them.
> - I still want to build it, and want to work out how letting go of things would work.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What happened with the last app I dropped: what was missing, or what got in the way?~~ Answered: the list itself, see above.
> - ~~What were most of the sixty: things I really had to do, or things I once thought I might?~~ Answered: mostly the second, see above.
> - How does something get off the list without me doing it?
> - React Native or Flutter for the phone app? (I asked; not decided.)
> - Does the phone need anything a web page does badly: adding tasks offline, a home-screen widget?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features don't yet say what the other apps get wrong; from memory, unchecked, some existing apps already cover most of them.
> - Sync is the part most likely to outgrow a weekend, especially if both devices can edit offline.
> - The daily review may be the most personal part, and so the best reason to build my own.
> - The pile-up could happen in my own app too: easier input and sync don't shrink a list, and easier input may grow it faster.
> - The review could go either way: a daily walk past sixty items is the same bad feeling on a schedule; a place where things leave the list might be the fix.
> - Suggested: maybes leave by themselves after a few weeks (three is a guess) unless I keep them; real things never fade. The review shows the real things plus only the few maybes about to go.
> - Faded things stay searchable, but with no count and no folder to tidy, or that becomes the new sixty.
> - Main risk: a real thing entered as a maybe fades unseen. New items could count as real unless marked "maybe", but then forgetting to mark them brings the pile back.
> - Cheap test before building: go through the old sixty and see which I'd mind losing.
> - Suggested: neither framework for the first version; one small web app opened on both devices, with a single copy of the list on a server, which removes most of the sync problem. If it has to be a phone app: React Native if I know React or JavaScript, Flutter if I already know it.

## Turn 5

**Person:** Okay, I'll go with the small web app first and see whether the fading feels right before I bother with a phone app. That seems doable in a weekend, so I'm going to give it a go. Thanks for the help!

**Assistant:** Good plan, and I think a weekend is realistic for that version. While you're trying it out, set the fade to a few days instead of three weeks, so you find out soon how it feels when something leaves. You can stretch it once you trust it.

I've added the web app decision to `IDEA.md`, along with the parked phone app and the short-fade tip. If you come back to it, I'd love to hear whether you missed anything that faded.

Have a good weekend with it, and I hope "sort out the photos" gets to leave in peace.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Three things I want: natural-language input, sync between phone and laptop, a daily review screen.
> - Size: a weekend project.
> - Why I dropped the last app: the list got past sixty-odd items, opening it started to feel bad, so I stopped opening it.
> - Mostly (I think) it was things I thought I might do someday, like "try that library" or "sort out the photos", with a few real things among them.
> - I still want to build it, and want to work out how letting go of things would work.
> - Decided: a small web app first, this being doable in a weekend, to see whether the fading feels right before I bother with a phone app.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - ~~What happened with the last app I dropped: what was missing, or what got in the way?~~ Answered: the list itself, see above.
> - ~~What were most of the sixty: things I really had to do, or things I once thought I might?~~ Answered: mostly the second, see above.
> - How does something get off the list without me doing it? Trying: maybes fade by themselves (details below). Does it feel right in use?
> - React Native or Flutter for the phone app? Parked until I've tried the web app.
> - Does the phone need anything a web page does badly: adding tasks offline, a home-screen widget?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three features don't yet say what the other apps get wrong; from memory, unchecked, some existing apps already cover most of them.
> - Sync is the part most likely to outgrow a weekend, especially if both devices can edit offline.
> - The daily review may be the most personal part, and so the best reason to build my own.
> - The pile-up could happen in my own app too: easier input and sync don't shrink a list, and easier input may grow it faster.
> - The review could go either way: a daily walk past sixty items is the same bad feeling on a schedule; a place where things leave the list might be the fix.
> - Suggested: maybes leave by themselves after a few weeks (three is a guess) unless I keep them; real things never fade. The review shows the real things plus only the few maybes about to go.
> - Faded things stay searchable, but with no count and no folder to tidy, or that becomes the new sixty.
> - Main risk: a real thing entered as a maybe fades unseen. New items could count as real unless marked "maybe", but then forgetting to mark them brings the pile back.
> - Cheap test before building: go through the old sixty and see which I'd mind losing.
> - For trying it out: start with a fade of a few days, so I see things leave soon, and lengthen it later.
> - Suggested, and the web app part taken up: neither framework for the first version; one small web app opened on both devices, with a single copy of the list on a server, which removes most of the sync problem. If it has to be a phone app: React Native if I know React or JavaScript, Flutter if I already know it.
