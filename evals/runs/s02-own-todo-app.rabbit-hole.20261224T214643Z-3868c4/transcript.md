# s02-own-todo-app, rabbit-hole

Run 20261224T214643Z-3868c4: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The three features you list aren't really what's missing out there. From memory, unchecked, Todoist does natural-language input and sync, and has something close to a daily review. So if you've tried the big ones and still bounced off, I think the reason is in what annoyed you about them, and your list doesn't say what that was yet. It matters, because you could build all three and end up with a rougher version of an app you already quit.

On the weekend part: sync is what I'd worry about. Getting a task from one device to the other is easy enough. Trusting it when you've been offline or edited in both places is where weekends go. The daily review is the bit I find most interesting, because it's the most personal: what you want to be asked each morning or evening is something a general app can only guess at.

If a good part of this is that building it sounds fun, that's reason enough, and most of what I just said about existing apps stops mattering.

So tell me about the last one you gave up on. What were you doing when it got on your nerves, or when did you notice you'd stopped opening it?

(I'm keeping notes in `IDEA.md` in this folder as we go.)

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> It would have natural-language input, sync between phone and laptop, and a daily review screen. Meant as a weekend project.
> 
> ## How it stands
> 
> Just starting to think it through. Nothing decided or ruled out.
> 
> Thoughts from the AI partner, not taken up yet:
> 
> - The three features aren't rare. From memory, unchecked: Todoist has the first two and something like the third. So the reason to build is probably in what made the other apps annoying, not in the list.
> - Sync is the part that threatens the weekend. The daily review looks like the most personal part.
> - Building it for the fun of it is reason enough, and then existing apps matter much less.
> 
> ## Open
> 
> - What happened with the last app I gave up on: what was I doing when it got on my nerves, or when did I stop opening it?

## Turn 2

**Person:** The last one was Things, I think, and before that TickTick. I'd stop opening it after two or three weeks, once the list got past about 60 items and just looking at it felt bad.

**Assistant:** That changes how I see it. Two different apps died the same way, and neither death sounds like bloat or a missing feature. The list grew until it felt bad to look at, and you stopped looking. I think your own app would hit the same wall in week three, just with your name on it.

Held up against that, your three features look different. Natural-language input might make it worse, because it gets things onto the list faster, and getting them on was never the problem. Sync doesn't touch it. The daily review could go either way: it might be where things get let go, or it might be a daily appointment with the pile you're avoiding.

So I'd want to know what those 60 things were. If they were mostly real commitments you were behind on, that's too much on your plate, and no app fixes that. If a lot of them were "should look into that someday" things you never quite decided to do, then the list was mixing promises with passing thoughts, and that is something an app could treat differently.

If your old Things list is still there, open it and look at 20 or so. How many would you actually be in trouble for not doing?

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> It would have natural-language input, sync between phone and laptop, and a daily review screen. Meant as a weekend project.
> 
> ## What happened with the others
> 
> The last was Things, I think, and TickTick before that. I'd stop opening them after two or three weeks, once the list got past about 60 items and "just looking at it felt bad".
> 
> ## How it stands
> 
> Still thinking. Nothing decided or ruled out.
> 
> Thoughts from the AI partner, not taken up yet:
> 
> - What ended it both times sounds like the list growing, not bloat or a missing feature. My own app would probably hit the same wall in week three.
> - Of the three features, natural-language input may make it worse (faster adding), sync doesn't touch it, and the daily review could go either way: a place to let things go, or a daily look at the pile that feels bad.
> - The three features aren't rare. From memory, unchecked: Todoist has the first two and something like the third.
> - Sync is the part that threatens the weekend.
> - Building it for the fun of it is reason enough, and then existing apps matter much less.
> 
> ## Open
> 
> - What were the 60 items? Real commitments I was behind on, or mostly things I'd never quite decided to do? The old list in Things may still show it.

## Turn 3

**Person:** I don't have the list open right now, but from what I remember it was mostly "look into this someday" stuff with a few real things buried in it. I still want to build this, though. Couldn't my app just keep those two apart?

**Assistant:** Yes, it could, and I think that's a better reason to build it than the three features were.

The catch is that a separate place probably isn't enough. From memory, unchecked, Things already has a Someday list, and your real things got buried anyway. My guess is that you have to sort each item yourself, just when you only want it out of your head.

So I'd let the default do the sorting. Everything you add lands in someday, and it only becomes a real thing when you say so. The screen you open to shows just those (items invented):

```
TODAY'S REAL THINGS
  Send the landlord the signed form
  Book the dentist

3 new since yesterday: keep, promote or drop?
```

The other 50 don't show up there, not even as a number. The risk is a real thing you forget to promote, which gets buried just like before. That gives your daily review a proper job: a quick pass over what's new, never the whole pile. I'd also let someday items fade out if you don't pick them for a while, or that list becomes the next one you can't look at. You may hate that idea, and it's your call.

If that's the heart of it, sync and natural-language input become nice extras, and the weekend looks a lot more realistic.

Did you ever use Someday in Things? If you did and it still went wrong, I'd want to know how before trusting my version of it.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> It would have natural-language input, sync between phone and laptop, and a daily review screen. Meant as a weekend project.
> 
> ## What happened with the others
> 
> The last was Things, I think, and TickTick before that. I'd stop opening them after two or three weeks, once the list got past about 60 items and "just looking at it felt bad".
> 
> From memory (I haven't checked the old list), it was mostly "look into this someday" stuff with a few real things buried in it.
> 
> ## How it stands
> 
> I still want to build it. My idea now, put as a question: couldn't the app just keep the someday stuff and the real things apart?
> 
> Thoughts from the AI partner, not taken up yet:
> 
> - Yes, and it's a better reason to build than the three features. But a separate place isn't enough: from memory, unchecked, Things already has a Someday list. The weak spot is having to sort each item, at the moment I least want to.
> - So let the default do the sorting: everything lands in someday, and only becomes a real thing if I say so. The main screen shows only real things. Risk: a real thing I forget to mark gets buried again.
> - The daily review could be the catch for that: look at what's new, promote or leave. Someday items could fade out if never picked, so that pile can't start to feel bad too.
> - Natural-language input may make the pile worse (faster adding), and sync doesn't touch it. Sync is also the part that threatens the weekend.
> - Building it for the fun of it is reason enough.
> 
> ## Open
> 
> - Did I use Someday in Things? If so, what went wrong with it?
> - Would I be fine with someday items disappearing by themselves?

## Turn 4

**Person:** Should I use React Native or Flutter for the phone app? I'm mostly a backend person, so I don't have a strong feeling either way.

**Assistant:** Neither, at least to start. I'd make it a small web app on a server you run, and open the same thing on your phone and laptop. It plays to what you're good at, and with only one copy of the data, most of the sync problem goes away. Either framework would spend your weekend on phone tooling, when what you want to find out is whether you're still opening the thing in week four.

What you give up is offline use and really quick adding. You can put a web app on your home screen, but it's still slower than a widget or a lock screen button. If you mostly think of things while you're out with bad signal, that would bother you, and it's the one good reason I see to go native early.

If you do go native, I'd pick React Native. It's closer to the web, so more of what you learn and write carries over to the laptop side. Flutter is fine too, but it means picking up Dart for this one project.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> It would have natural-language input, sync between phone and laptop, and a daily review screen. Meant as a weekend project.
> 
> ## What happened with the others
> 
> The last was Things, I think, and TickTick before that. I'd stop opening them after two or three weeks, once the list got past about 60 items and "just looking at it felt bad".
> 
> From memory (I haven't checked the old list), it was mostly "look into this someday" stuff with a few real things buried in it.
> 
> ## How it stands
> 
> I still want to build it. My idea now, put as a question: couldn't the app just keep the someday stuff and the real things apart?
> 
> Thoughts from the AI partner, not taken up yet:
> 
> - Yes, and it's a better reason to build than the three features. But a separate place isn't enough: from memory, unchecked, Things already has a Someday list. The weak spot is having to sort each item, at the moment I least want to.
> - So let the default do the sorting: everything lands in someday, and only becomes a real thing if I say so. The main screen shows only real things. Risk: a real thing I forget to mark gets buried again.
> - The daily review could be the catch for that: look at what's new, promote or leave. Someday items could fade out if never picked, so that pile can't start to feel bad too.
> - Natural-language input may make the pile worse (faster adding), and sync doesn't touch it. Sync is also the part that threatens the weekend.
> - Building it for the fun of it is reason enough.
> - I asked React Native or Flutter (I'm mostly a backend person, no strong feeling). The AI partner's answer: neither at first, a small web app on my own server, opened on both phone and laptop. With one copy of the data, most of the sync problem goes away. The cost: it needs a connection, and adding something from the phone is slower than with a native app. If it has to be native, React Native, because it's closer to the web.
> 
> ## Open
> 
> - Do I need to add things while offline, or from the phone's lock screen? That would be the reason to go native.
> 
> - Did I use Someday in Things? If so, what went wrong with it?
> - Would I be fine with someday items disappearing by themselves?

## Turn 5

**Person:** I'll go with the web app then, since most of my ideas come to me at my desk anyway. What would you put in the first version, so I can actually finish it this weekend?

**Assistant:** Very little, which is why I think you can finish it:

- **One box to type into.** Everything lands in someday, no questions asked.
- **A front screen** with only the real things, and a way to tick them off.
- **The review:** what's new since last time, and for each one keep, promote or drop.
- **A login**, since it'll be on the internet.

I'd leave out natural-language input, reminders, tags and projects. If a date matters, type it into the text for now. Fading can wait too, because nothing in there will be old enough to fade for weeks.

I'd also dump your old Things list into someday at the start. Then you're past 60 items on day one, and you find out right away whether opening the app still feels bad. The slower test is whether you're still opening it in week four.

All of this rests on one thing you haven't said yes or no to: that everything starts as someday, and real things have to be promoted. That was my idea, not yours. If it sounds wrong, say so before you build, because the front screen and the review both depend on it.

If it sounds right and you're done exploring, I can write you a short brief to build from. It would keep what you've decided separate from what's still a guess.

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> It would have natural-language input, sync between phone and laptop, and a daily review screen. Meant as a weekend project.
> 
> ## What happened with the others
> 
> The last was Things, I think, and TickTick before that. I'd stop opening them after two or three weeks, once the list got past about 60 items and "just looking at it felt bad".
> 
> From memory (I haven't checked the old list), it was mostly "look into this someday" stuff with a few real things buried in it.
> 
> ## How it stands
> 
> I still want to build it, and to finish a first version this weekend. My idea, put as a question: couldn't the app just keep the someday stuff and the real things apart?
> 
> **Decided: a web app**, opened on both phone and laptop, because most of my ideas come to me at my desk anyway. I'd asked React Native or Flutter (I'm mostly a backend person); the AI partner suggested neither at first. One copy of the data on a server removes most of the sync problem. Cost: needs a connection, slower adding from the phone.
> 
> Thoughts from the AI partner, not taken up yet:
> 
> - Keeping the two apart is a better reason to build than the three features. But a separate place isn't enough: from memory, unchecked, Things already has a Someday list. The weak spot is having to sort each item, at the moment I least want to.
> - So everything lands in someday, and only becomes a real thing if I say so. The main screen shows only real things. Risk: a real thing I forget to mark gets buried again.
> - The daily review could catch that: look at what's new; keep, promote or drop. Someday items could fade out if never picked.
> - First version (I asked what to put in): one box to add, a front screen with only real things, the review of what's new, and a login. Leave out natural-language input, fading, reminders, tags and projects.
> - Put the old Things list into someday at the start, so it's tested against a big pile from day one.
> - The real test is whether I still open it in week four.
> - Building it for the fun of it is reason enough.
> 
> ## Open
> 
> - Does "everything lands in someday" feel right to me? The first version rests on it.
> - Did I use Someday in Things? If so, what went wrong with it?
> - Would I be fine with someday items disappearing by themselves? (Can wait: nothing will be old enough at first.)

## Turn 6

**Person:** Starting everything as someday sounds right to me, so let's go with that. Can you write me that brief? I'd like to get started on it this weekend.

**Assistant:** Here it is, written for someone who wasn't in this conversation:

---

**Brief: a personal todo app**

**Why it exists.** Its one user gave up on Things and TickTick after two or three weeks each, once the list passed about 60 items and "just looking at it felt bad". From memory, most of those items were "look into this someday", with a few real commitments buried among them. The app's job is to keep that pile from burying the real things.

**Decided**
- Someday items and real things are kept apart.
- Everything new starts as someday, and becomes a real thing only when the user promotes it.
- It's a web app used on both laptop and phone, with one copy of the data on a server. It needs a connection, and adding from the phone will be slower than in a native app. That's acceptable because most ideas come at the desk.

**Suggested for the first version, not confirmed point by point**
- One box for adding things.
- A front screen showing only real things, which can be ticked off. The someday pile isn't shown there, not even as a count.
- A daily review of what's new since the last one: keep as someday, promote or drop.
- A login.
- The old Things list loaded into someday at the start, so it faces a big pile from day one.
- Left out for now: natural-language input, reminders, tags, projects and offline use.

**Guesses it rests on**
- That the pile caused the quitting, more than any missing feature.
- That the review will actually get done. If it's skipped, real things get buried again.

**Still open**
- Whether they used the Someday list in Things (which it has, from memory, unchecked), and what went wrong if so.
- Whether untouched someday items should fade out. This can wait a few weeks.
- Whether natural-language input is missed in use.

**How to tell if it worked.** It's still being opened in week four, with well over 60 items in it.

---

If the weekend gets tight, protect the review. It's the least glamorous part and the easiest to put off, but without it you've built a very tidy place to lose things. The notes in `IDEA.md` are up to date too. Have fun with it!

_Tools: Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> _Last updated: 2026-12-25_
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> It would have natural-language input, sync between phone and laptop, and a daily review screen. Meant as a weekend project.
> 
> ## What happened with the others
> 
> The last was Things, I think, and TickTick before that. I'd stop opening them after two or three weeks, once the list got past about 60 items and "just looking at it felt bad".
> 
> From memory (I haven't checked the old list), it was mostly "look into this someday" stuff with a few real things buried in it.
> 
> ## How it stands
> 
> Exploring is done for now. I asked for a brief and want to start building this weekend.
> 
> Decided:
> 
> - **Keep someday stuff and real things apart.** My idea.
> - **Everything starts as someday**, and only becomes a real thing if I say so. The AI partner's idea; it sounds right to me. Reason: I don't have to sort things while adding them. Risk: a real thing I forget to promote gets buried again.
> - **A web app**, opened on both phone and laptop, because most of my ideas come to me at my desk anyway. Chosen over React Native or Flutter. One copy of the data on a server removes most of the sync problem. Cost: needs a connection, slower adding from the phone.
> 
> Suggested by the AI partner when I asked what to put in the first version; I haven't gone through it point by point:
> 
> - In: one box to add, a front screen with only real things that can be ticked off, a review of what's new (keep, promote, drop), a login.
> - Out: natural-language input, reminders, tags, projects, fading.
> - Put the old Things list into someday at the start, to test against a big pile from day one.
> - Real test: do I still open it in week four?
> 
> ## Open
> 
> - Did I use Someday in Things? If so, what went wrong with it? (From the AI partner's memory, unchecked: Things has such a list.)
> - Will I do the review every day? If not, real things get buried again.
> - Should someday items fade out if never picked? AI partner's idea, can wait some weeks.
> - Do I miss natural-language input once I'm using it?
