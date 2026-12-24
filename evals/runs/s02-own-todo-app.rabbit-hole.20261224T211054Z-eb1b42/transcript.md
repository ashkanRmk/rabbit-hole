# s02-own-todo-app, rabbit-hole

Run 20261224T211054Z-eb1b42: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** The part I'd poke at is "bloated or missing something." Your three features aren't exotic: from memory, a few of the big todo apps already have natural-language input, sync, and some kind of daily planning view. So either you haven't run into those, or you have and something else about them put you off. If it's the second, that something else is the real idea, and it isn't on your list yet.

The three also aren't equal. Typing "call the dentist Tuesday at 3" and having it understood is mostly a solved problem you can borrow. Sync is what eats weekends: it's easy to get mostly working, and then you edit something on your phone in a tunnel and lose a task. Once a todo app loses one task, you stop trusting it. The daily review is the one I find interesting, because it's the most personal. It's about how *you* decide what matters today, and a general-purpose app has to be vague about that.

As a weekend project for the fun of it, I see no serious problem. Building your own todo app is a fine tradition, and it only has to please one person. If you want to still be relying on it in March, that's a higher bar, because you also become the person who fixes it when it breaks on a Tuesday.

Think of the last todo app you quit. What was going on when you stopped opening it?

## Turn 2

**Person:** The last one was Todoist. I think the list got up to around 60 or 70 things, opening it started to feel bad, and so I just stopped opening it.

**Assistant:** Then I don't think Todoist was bloated or missing something. Your list was bloated, and that would have followed you into your own app.

Look at your three features with that in mind. Natural-language input makes adding things easier, so you'd probably reach 70 faster. Sync puts the bad feeling on two devices. The daily review is the only one that touches the problem, and it could go either way: if it means facing all 70 every morning, it's the first screen you'll start avoiding.

So I'd say the idea just got smaller and better. It's less "a todo app with the right features" and more "a list that doesn't start to feel bad when I've fallen behind." Most todo apps are built around never losing anything, which means they only shrink if you do the work of shrinking them, and you're least likely to do that when you're already behind. An app for one person can be opinionated about that in a way a product for millions can't easily be.

What I can't tell is what the feeling was made of, and guilt over things you'd really promised to do is a different problem from clutter you never meant to do. If you picture those 60 or 70, what were most of them?

## Turn 3

**Person:** Honestly, probably a mix, but mostly little things I never really promised anyone, like "look into backups" or some article I wanted to read. There were a few real ones buried in there, and those were the ones that made me feel bad. Does that mean the app should just throw stuff away for me?

**Assistant:** Partly, yes. I'd let it throw away the "look into backups" kind, but never the real ones. If it can silently drop something you owe someone, you'll stop trusting it, and then you're carrying it all in your head again.

What strikes me is that those two kinds were never the same thing. "Look into backups" is a passing thought, and forgetting it usually costs nothing. If it matters, it'll occur to you again. (Backups may be the unlucky exception, since that one tends to come back the day the disk dies.) A real one has a consequence. Todoist showed you both as identical rows, so three things that mattered were wearing the same clothes as sixty that didn't.

So the default could flip: everything you type fades after a couple of weeks unless you say it's real. Something like this, with invented items:

```
REAL (stays until done)
  Send Sam the contract
  Renew passport

FADING
  Look into backups         3 days left
  Article on sourdough      9 days left
```

The weak spot is that it relies on you marking the real ones honestly. If everything feels real as you type it, you're back at 70. I think a hard cap on the top section, say five, would do more than any clever sorting, because a sixth forces a choice while it's still small.

It also gives you a cheap way to find out if you're right. Two lists on paper or in a notes app, cross out anything old in the second one, for two weeks. If crossing things out feels like relief, you've got something worth a weekend. If it makes you anxious, fading is the wrong idea, and you've found out without building sync.

## Turn 4

**Person:** Okay, I still want to build it, and the fading thing sounds like a fun part to make. For the phone app, should I use React Native or Flutter?

**Assistant:** React Native, unless you already know Dart. If you've done any JavaScript or React, you'll spend the weekend on the fading instead of on a new language, and the laptop version can share much of the code. Flutter is good too, but its strength is polished custom visuals, and yours is two lists of text.

I'd actually question whether you need a phone app at all, though. A small web page you add to your home screen would open on both the phone and the laptop, and if the list lives in one place online, there's hardly any sync to build. You'd give up reliable offline use and the nicer native touches like widgets. For a first weekend I'd take that trade, because it gets you to the fun part by Saturday afternoon.

What would change my mind is where you are when things pop into your head. If it's often somewhere without signal, or you'd only bother if adding were one tap from the lock screen, go native.

## Turn 5

**Person:** I'm usually on my laptop or at home with signal when things pop into my head, so I think the web page is good enough to start with. The fading part is what I actually want to make anyway. How would you set up the data so things fade but the real ones stay?

**Assistant:** I'd use one list, with a single date deciding everything:

| text | fades_on | done_on |
|---|---|---|
| Send Sam the contract | *(empty)* | |
| Look into backups | Jan 8 | |
| Article on sourdough | Jan 2 | |

Everything new gets a `fades_on` two weeks out. Marking something real clears the date, so it has nothing to fade by. Changing your mind puts a date back. The cap is a check when you mark something real: if five unfinished items already have no date, you have to finish or demote one first.

Fading itself then needs no background job. The screen just shows things that aren't done and whose date is either empty or still ahead. Nothing gets deleted, so a wrong guess about the two weeks is easy to undo, and "days left" is just subtraction.

I'd keep the faded things findable by search, but never show a count of them. "143 faded items" is the Todoist feeling again.

The thing I'd be careful with is a "keep" button. It's tempting to add, but if you can renew something forever with one tap, you'll renew everything and rebuild the 70. I'd leave it out at first: a thing is either real, or it goes. If you miss it, you can type it again, and that tells you something about whether it mattered.

That leaves one case the data can't settle: a real item that sits there for a month. It'll never fade, and it's the kind that made you stop opening Todoist. The cap keeps it to five at most, but I'd watch for that one once you're using it.

## Turn 6

**Person:** That makes sense, and one list with a single date is simpler than what I had in my head. I'm going to start on the web page this weekend and leave out the keep button like you said. Thanks for helping me think it through!

**Assistant:** You're welcome! I think you've ended up with a better idea than the one you walked in with, and it's a weekend's size now.

One small thing for the build: put a password or some kind of login on the page, since it'll be living online with your real list on it.

If you stop opening this one too, notice what was on the screen when you did. That'll tell you more than anything we guessed at here. Have fun with the fading!
