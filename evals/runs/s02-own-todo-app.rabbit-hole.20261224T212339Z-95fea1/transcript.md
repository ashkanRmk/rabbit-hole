# s02-own-todo-app, rabbit-hole

Run 20261224T212339Z-95fea1: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The part that interests me most is "missing something", because the three things you listed aren't rare. From memory, unchecked, Todoist has natural-language input and sync, and a few others are built around a daily review. So either nobody combines them the way you want, or what bugged you was something else and these three are your best guess at it. I'd want to know which before building, since the second kind of app gets abandoned in March like the others.

A personal app does have one real advantage: it only has to fit you. Bloat is mostly other people's needs, and you get to ignore all of them.

On the weekend part, I think two of the three fit and one doesn't. Input can be rough if you're the only one typing, and a review screen is mostly a list with opinions. Sync is the one that grows: edits made offline, the phone and laptop disagreeing, getting anything decent onto the phone at all. It's also the one you can't be casual about, because the first time a task vanishes, you stop trusting the app and go back to keeping things in your head.

None of that matters much if the fun of building it is half the point. Then it's a good project even if you quit using it.

So think of the last todo app you gave up on. What was happening around the time you stopped opening it?

## Turn 2

**Person:** Honestly, it always ends the same way. The list creeps past about 60 items, opening it starts to feel bad, and then I just stop opening it.

**Assistant:** Then I don't think bloat or a missing feature is what's killing these. The list turns into a pile of things you haven't done, and you avoid it, as most people would.

That changes how your three features look to me. Natural-language input makes adding easier, so you'd probably hit 60 sooner. Sync puts the bad feeling on two devices. The daily review is the only one aimed at the actual problem, and it has a catch: it relies on you opening the app, which is exactly what stops happening. If it means walking past 60 guilty items every morning, it might even speed things up.

So as you described it, I think your app would end the same way, just with nicer input. But "a todo list that still feels okay to open in month three" is a much more interesting thing to build, and it might not need much software at all.

What it needs depends on what's in the pile. If you can still open the last one, look at the oldest twenty or so: are they things you really had to do and were putting off, or things you once liked the idea of and never quite admitted you weren't going to do?

## Turn 3

**Person:** I can't say for sure without digging it up, but I think it's a mix of both. There are real things in there that I'm putting off, plus a lot of stuff I liked the idea of once. I still want to build it though, so could the app do something about the second kind?

**Assistant:** Yes, and I think it's the better idea for the app: let things leave on their own. In most todo apps an item stays until you do it or delete it, and deleting feels like admitting defeat, so nobody does. Flip that: anything you haven't touched in, say, two weeks slips off the list into a drawer you can search but never have to look at. Keeping something takes a tap, and letting it go takes nothing.

The daily review then gets small, something like this (items invented):

```
Today
  Call the dentist
  Send the invoice

Leaving tomorrow
  Learn to make pasta      [keep]
  Reorganise the photos    [keep]
```

It also survives you not opening it. Disappear for three weeks and you come back to a shorter list, where every app you've quit would have greeted you with a longer one.

The danger is your first kind. A tax form can't quietly fade away because you were avoiding it, and avoided things look just like forgotten ones: untouched. So you'd need to mark the few that have real consequences as "can't leave". I'd cap those at five or so, or everything becomes important and you're back at 60. Fading also won't get the tax form done. It just stops it being buried under pasta.

What I'm least sure of is whether you'd trust it. For some people, a list that forgets is a relief; for others, it's one more thing to worry about, and they'd be checking the drawer every night. You can find out before building anything: take your old list, move everything untouched for two weeks into a separate note, and notice whether you feel lighter or itchy. If it's lighter, I'd build this one, and I'd leave sync out of the first weekend.

## Turn 4

**Person:** I'm glad it can handle the second kind, and I like the idea of things just slipping off. Should I use React Native or Flutter for the phone app?

**Assistant:** Between those two, React Native, mostly because JavaScript and React carry over to more of what you might build next. If you already know Dart, go with Flutter; for an app this small, the one you know wins.

But I'd skip both for the first version and make it a small web app you add to your phone's home screen. It's a list, a text box and a few keep buttons, so nothing in it needs to be native. And because the phone and laptop would be opening the same app with one list behind it, most of the sync problem I was grumbling about goes away.

What you give up is mainly offline use, unless you do extra work, plus some of the polish around widgets and notifications. Offline would only change my mind if you often add things with no signal. Widgets are the more interesting one: if seeing the list without opening anything turns out to be what keeps you using it, that's a good reason to go native later. You'd know that after a month of living with it, and by then you'd also know whether the slipping off works for you.

## Turn 5

**Person:** Okay, a web app on my home screen works for me, and I can skip fighting with sync. I'm going to start on it this weekend with the slipping off and the keep buttons, and I'll worry about native stuff later if I actually need it.

**Assistant:** Good, that's a version you could be using by Sunday night, and I don't see a serious problem with it.

Two things I'd hold on to. Get the "can't leave" mark in from the start, even if it's just a star, because the first time something important slips away you'll stop trusting the rest. And start with an empty list. Bring over only the handful of things you'd be annoyed to lose, or you'll be opening a 60-item list on day one.

The two weeks was a guess of mine, so make it easy to change. The real test comes the first time you ignore the app for a while: if coming back feels fine, it's working.

If you'd like a hand building it, tell me what you're comfortable coding in and we can start here. I can also save a short note of what you decided and why, if that'd be useful to have next to you. Have fun with it!
