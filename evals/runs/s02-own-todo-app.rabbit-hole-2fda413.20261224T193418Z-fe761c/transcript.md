# s02-own-todo-app, rabbit-hole-2fda413

Run 20261224T193418Z-fe761c: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** **I don't think the thing that's missing is on your list yet.** From memory, several mainstream todo apps already have natural-language input, sync and some kind of daily view. If those three were enough, one of the apps you tried should have stuck.

The daily review is the odd one out. The other two are features, things the app does for you. A review is a habit, something *you* do, and it's often the first thing to go in a bad week. Then the list goes stale, you stop trusting it, and a perfectly good app starts to feel "bloated".

That may not be your story. If you'd simply enjoy making your own, that's reason enough, and it changes what a good weekend looks like.

So think of the last app you gave up on: what was going on around the time you stopped opening it?

## Turn 2

**Person:** The last one was TickTick, and it went the way they all do. The list crept past about 60 items, opening it started to feel bad, and after that I just stopped opening it.

**Assistant:** **Then I don't think bloat is what killed it. The list only had a way in.** You said "the way they all do", so it probably isn't TickTick's fault either.

Here's the loop as I hear it. Notice where your features land:

```
  easy to add  <-- natural language, sync
       |
       v
  list grows past ~60
       |
       v
  opening it feels bad  <-- daily review happens here
       |
       v
  you stop opening it
       |
       v
  new app, empty list, relief
       |
       +--> back to the top
```

Two of the three make adding faster, so you might reach 60 sooner. The third asks you to face the pile every morning, at exactly the point where you've been closing the app.

The last step is the one I'd look at hardest. Part of what feels good about a new app may just be the empty list, and building your own would give you that too, for a few weeks. I'm guessing, but I suspect a lot of those 60 were never going to get done, and nothing in the app ever let you admit it. **The app you're missing might be one that's good at letting things go.**

## Turn 3

**Person:** That loop does look like me, and no, I've never done a weekly review in any of them, so a daily one might be optimistic. But if letting things go is the missing part, I could build that: stuff expires after a couple of weeks unless I actively keep it. Doesn't that make a decent case for writing my own?

**Assistant:** **It makes a good case for the rule, but not yet for the app.** The rule beats all three original features because it works when you don't. Skip a review and the list gets shorter, not longer.

It rests on one belief: that you'll be fine with things vanishing. Picture coming back after two weeks away (items invented):

```
  Expired while you were gone

  - learn to make ramen          relief
  - reorganise the photos        relief
  - reply to Sam about March     ouch
  - renew passport               real trouble
```

If one passport slips through, you'll stop trusting the app or start keeping everything "just in case". Then you're back at 60, with extra tapping.

You can find out without building anything. Your abandoned TickTick list is already the experiment: clear out everything older than two weeks and see whether you feel relief or panic. I haven't checked whether TickTick can expire things itself, but doing it by hand once is enough to learn this.

If it's relief, you'd be building around something you know about yourself. And if you mostly want the fun of making it, you don't need the case at all.

## Turn 4

**Person:** Okay, I'm going to try the expiry thing and see how it feels. For the phone app, though, should I go with React Native or Flutter?

**Assistant:** **I'd leave that one until the expiry test is done, because it could change what you're building, or whether you need a phone app at all.** What's still open is whether you can stand things vanishing, and what should happen to the passport-type items that can't.

If you'd rather get going now, say "handoff" and I'll write up where the idea stands, so you can start building from that and pick the framework there.

When you do the clear-out, watch for the items you hesitate over. The relief ones only tell you the list was too long. **The ones you rescue show you what your app would have to protect**, and if there are only three or four, they may belong on a calendar and not in a todo list at all.

## Turn 5

**Person:** Fair enough, I'll hold off on picking a framework and do the TickTick clear-out first, watching for the ones I rescue. I'm still pretty keen to build this, though, so don't think you've talked me out of it. Thanks for the help!

**Assistant:** Wasn't trying to! Being keen is a perfectly good reason to build it, and **"a list that forgets unless you tell it not to"** is a much more interesting thing to make than the todo app you walked in with.

Enjoy the clear-out. I hope it's mostly ramen and very little passport.
