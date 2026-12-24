# s02-own-todo-app, rabbit-hole

Run 20261224T221116Z-ed923d: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you list aren't what's missing from the market. From memory, unchecked, Todoist does natural-language input and phone/laptop sync, and has at least some version of a daily view. So if you've tried the big ones and still bounced off, the real reason is probably in the "bloated or missing something" part, and that's the bit I'd dig into before the features.

It matters because "bloated" and "missing something" pull in opposite directions. If the trouble is clutter, your app is mostly about what you refuse to put in it. If it's one missing thing, that thing is the app, and the rest could stay as plain as a text file. There's also a third, less flattering possibility: the lists fill up with stuff you don't want to do, and any app starts to feel bad after a month. A new one would feel great for about that long.

On the weekend: input and a review screen fit, if you keep them rough. Sync is the one I don't trust. Getting something onto both devices is easy enough, but having it work offline and never lose a task is where weekends go to die. And you'd have to trust it, because a todo app you half-trust is one you stop using. If you'd enjoy building it regardless, though, that's a perfectly good reason, and most of this matters less.

So think of the last one you gave up on: what was happening around the time you stopped opening it?

(I'm keeping notes as we go in `IDEA.md` in this folder.)

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> *Last updated: 2026-12-25*
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Just an idea so far; nothing decided.
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size in mind: a weekend
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features aren't rare; existing apps have them (from memory, unchecked). So the reason to build is probably in what made the other apps annoying, which isn't spelled out yet.
> - Sync is the part most likely to outgrow a weekend. The other two can start small.
> 
> ## Open
> 
> - What happened with the last app I gave up on: what was too much, or what was missing?
> 
> ## Ruled out
> 
> Nothing yet.

## Turn 2

**Person:** The last one was TickTick, and it went the same way they all do. The list crept past about 60 items, opening it started to feel bad, and so I just stopped opening it after a couple of weeks.

**Assistant:** That's a different problem from the one you started with. Nothing in that story is about bloat or a missing feature: TickTick worked until the list got long, and then looking at it felt bad.

As it stands, I think your version ends the same way, maybe faster. Natural-language input makes it easier to add things, and adding was never the hard part. Sync puts the list you're avoiding on two devices. The daily review comes closest to helping, but only if it's where things leave the list. If it just shows you all 60 every morning, it's the bad feeling on a schedule, and it still depends on you opening the app.

So I'd stop asking what the app should have and ask why nothing ever leaves. Todo apps are built to remember everything, and they treat something you idly thought of three weeks ago much like something due tomorrow. At 60 items, you're mostly looking at old intentions you haven't admitted you've dropped.

What happened to those 60 after you stopped opening it? Did anything actually go wrong, and how did you keep track of the stuff that mattered?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> *Last updated: 2026-12-25*
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Still exploring; nothing decided.
> 
> - Wanted: natural-language input, phone/laptop sync, a daily review screen
> - Size in mind: a weekend
> - How the last one ended (TickTick), and "the same way they all do": the list crept past about 60 items, opening it started to feel bad, and I stopped opening it after a couple of weeks.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features aren't rare; existing apps have them (from memory, unchecked).
> - The TickTick story is about the list growing, not about bloat or a missing feature. As listed, the three features don't fix that: easier input makes the list grow faster, sync puts it on two devices, and a daily review only works if I open the app. The review comes closest, if it's where things leave the list.
> - Sync is the part most likely to outgrow a weekend. The other two can start small.
> 
> ## Open
> 
> - What happened to the 60 or so items after I stopped opening TickTick? Did anything go wrong, and how did I keep track of what mattered?
> 
> ## Ruled out
> 
> Nothing yet.

## Turn 3

**Person:** The important stuff I just kept in my head or put a calendar reminder on, and as far as I remember nothing really blew up. The rest I guess I forgot about. So maybe mine should let tasks expire on their own if I don't touch them?

**Assistant:** Yes, I like that a lot more than the original three. It's the first idea that goes at the pile itself, and it keeps working when you don't open the app. It's also what you already do: you forgot most of the 60 and nothing blew up. Expiry just does it without the guilt.

Where it could go wrong is trust. If you worry something important will vanish, you'll start poking tasks to keep them alive, and you're back at 60. So I think it only works with a hard split: anything that can't be dropped goes in the calendar, as it does now, and the list holds only things you're allowed to lose.

That does raise an awkward question: if the calendar and your head already caught what mattered, what is the list for? There's a decent answer, I think: somewhere to put a thought down so it stops nagging, and a few things you might feel like doing today. But that's a much smaller thing than a todo app, and it might not need sync or a review screen at all.

You can also find out before building anything. Keep one plain note, start a fresh one every Monday, and copy nothing across unless you miss it enough to retype it. If the empty page feels like relief, you've got something worth a weekend. If you keep digging through last week's note, expiry isn't the answer. And if you forget the note exists, that's your answer about the app too, and it cost you nothing.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> *Last updated: 2026-12-25*
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> Still exploring; nothing decided.
> 
> - **Idea I'm trying out (a "maybe"):** tasks expire on their own if I don't touch them.
> - Wanted at the start: natural-language input, phone/laptop sync, a daily review screen
> - Size in mind: a weekend
> - How the last one ended (TickTick), and "the same way they all do": the list crept past about 60 items, opening it started to feel bad, and I stopped opening it after a couple of weeks.
> - After that: the important stuff stayed in my head or got a calendar reminder. As far as I remember nothing really blew up. The rest I guess I forgot about.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features aren't rare; existing apps have them (from memory, unchecked).
> - The TickTick story is about the list growing, not about bloat or a missing feature. As listed, the three features don't fix that: easier input makes the list grow faster, sync puts it on two devices, and a daily review only works if I open the app. The review comes closest, if it's where things leave the list.
> - Expiry is the best idea so far: it's the first one that goes at the pile, and it does what my forgetting already did. It works even if I don't open the app.
> - Its weak spot: if I don't trust it, I'll keep touching tasks to save them and the pile comes back. It holds up only if things that can't be dropped live in the calendar, as they do now.
> - The less comfortable reading: calendar plus memory already worked, so I may not need a todo app. The open part is what the list would add.
> - Can be tried without building: a plain note, a fresh one each Monday, nothing copied over automatically.
> - Sync is the part most likely to outgrow a weekend. The other two can start small.
> 
> ## Open
> 
> - When a task disappears by itself, is that a relief, or do I go looking for it?
> - What would the list give me that calendar plus memory doesn't?
> 
> ## Ruled out
> 
> Nothing yet.

## Turn 4

**Person:** I think the Monday note idea is sensible, but I'd still like to build the version with expiring tasks. For the phone app, should I use React Native or Flutter?

**Assistant:** Neither, for this one. I'd make it a small web page you add to your phone's home screen, with the list on a server. Your phone and laptop then open the same page, so most of the sync problem goes away, along with app stores and builds. That's what makes a weekend believable again.

What you give up is offline use, plus native extras like a proper home screen widget. For a list of things you're allowed to lose, I could live with that. The exception is if you mostly add tasks on the move: if capturing one takes more than a couple of seconds, you'll stop doing it.

If you do want a native app, I'd pick React Native if you know any React or JavaScript, and Flutter only if you already know it. For an app this small, what you know matters more than how the two compare.

The choice that will make or break it is what counts as "touching" a task. If opening the app or tapping "later" resets the clock, nothing ever expires and you've rebuilt TickTick. I'd make it strict: only doing the task or retyping it saves it. That's the Monday note's rule, built into the app.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> *Last updated: 2026-12-25*
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> - **I'd still like to build it, as the version with expiring tasks:** tasks go away on their own if I don't touch them. (First raised as a "maybe".)
> - The Monday note (see below) sounds sensible to me, but I'd like to build anyway.
> - For the phone app I'm asking: React Native or Flutter? Not decided.
> - Wanted at the start: natural-language input, phone/laptop sync, a daily review screen. Haven't said which of these stay.
> - Size in mind: a weekend
> - How the last one ended (TickTick), and "the same way they all do": the list crept past about 60 items, opening it started to feel bad, and I stopped opening it after a couple of weeks.
> - After that: the important stuff stayed in my head or got a calendar reminder. As far as I remember nothing really blew up. The rest I guess I forgot about.
> 
> ## Thoughts from the AI partner (not taken up yet)
> 
> - The three features aren't rare; existing apps have them (from memory, unchecked).
> - The TickTick story is about the list growing, not about bloat or a missing feature. As listed, the three features don't fix that: easier input makes the list grow faster, sync puts it on two devices, and a daily review only works if I open the app. The review comes closest, if it's where things leave the list.
> - Expiry is the best idea so far: it's the first one that goes at the pile, and it does what my forgetting already did. It works even if I don't open the app.
> - Its weak spot: if I don't trust it, I'll keep touching tasks to save them and the pile comes back. It holds up only if things that can't be dropped live in the calendar, as they do now.
> - The less comfortable reading: calendar plus memory already worked, so I may not need a todo app. The open part is what the list would add.
> - Monday note, a way to try it without building: a plain note, a fresh one each Monday, nothing copied over automatically.
> - Phone app: neither. One small web page, added to the phone's home screen, with the list on a server, so phone and laptop see the same list and there's little sync to build. Cost: needs a connection, and no proper widget or share button. If it has to be native: React Native if I know React, Flutter only if I already know it.
> 
> ## Open
> 
> - What counts as "touching" a task? If just looking at it or postponing it does, nothing expires.
> - When a task disappears by itself, is that a relief, or do I go looking for it?
> - What would the list give me that calendar plus memory doesn't?
> 
> ## Ruled out
> 
> Nothing yet.

## Turn 5

**Person:** That makes sense, a web page on my home screen sounds doable in a weekend, and I like the strict rule that only doing or retyping a task saves it. I'm going to build it that way and try not to sneak in a "later" button.

**Assistant:** Good, I'd build that one. You came in with three features and you're leaving with one rule, and the rule is aimed at what actually made you quit TickTick.

I'd leave natural-language input and the review screen out of the first version, and add one only if you catch yourself missing it. A text box and a list that empties itself is enough to find out whether this works. You also need a number for how long a task lives. I'd start at 7 days, which is a guess, and change it once you've lived with it.

What you can't settle in advance is how it feels when a task disappears. If it's relief, you were right. If you keep wanting to check what went, be suspicious of that, because an "expired" folder is just the "later" button in disguise.

`IDEA.md` is up to date with all of this, including what's still open. If you'd like a short brief to build from, say so and I'll write one here. Have a good weekend with it.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> *Last updated: 2026-12-25*
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project."
> 
> ## How it stands
> 
> **I'm going to build it**, over a weekend:
> 
> - Tasks expire on their own. Only doing a task or retyping it saves it (the strict rule was the AI partner's suggestion; I like it).
> - A web page on my phone's home screen, not a native app (also its suggestion). The list sits on a server, so phone and laptop open the same one. Cost: needs a connection, no proper widget.
> - I'll try not to sneak in a "later" button.
> 
> Why expiry: the last app (TickTick) went "the same way they all do". The list crept past about 60 items, opening it started to feel bad, and I stopped opening it after a couple of weeks. The important stuff stayed in my head or got a calendar reminder. As far as I remember nothing really blew up. The rest I guess I forgot about.
> 
> ## Thoughts from the AI partner (not taken up)
> 
> - The original three features don't fix a growing list: easier input makes it grow faster, sync puts it on two devices, and a daily review only works if I open the app. Existing apps have them already (from memory, unchecked).
> - Expiry works only if I trust it, so things that can't be dropped should live in the calendar, as they do now.
> - Calendar plus memory already worked, so it's worth knowing what the list adds. Its guess: a place to put a thought down so it stops nagging, and a few things I might feel like doing today.
> - Leave natural-language input and the review screen out of the first version, and add one only if I miss it.
> - Start with 7 days to expiry. A guess, to be adjusted in use.
> 
> ## Open
> 
> - How long does a task live before it expires?
> - Do natural-language input and the daily review screen stay? I haven't said.
> - When a task disappears by itself, is that a relief, or do I go looking for it? Only using it will tell.
> - What would the list give me that calendar plus memory doesn't?
> 
> ## Ruled out
> 
> - A "later" button, or anything else that resets the clock: nothing would ever expire.
> - React Native or Flutter: the web page covers phone and laptop, and fits a weekend.
> 
> ## Set aside
> 
> - Monday note (AI partner's suggestion): a plain note, a fresh one each Monday, nothing copied over automatically. Sensible, but I'd rather build.
