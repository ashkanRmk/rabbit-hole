# s02-own-todo-app, rabbit-hole

Run 20261224T183039Z-47859e: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** **I don't think those three features explain why the other apps failed you.** Natural-language input and phone-laptop sync are common in todo apps now, and some have a daily review too. If the list were the whole story, one of them would probably have stuck.

"Bloated" and "missing something" are also closer than they sound: bloat is mostly other people's missing somethings, piled up. An app of your own escapes that because it only has to fit one person, but you need to know that person's habits well.

The review is the odd one out. Input and sync move tasks around, while a review only works if you show up and make decisions, including admitting some things won't happen. No app can do that part, even one you built.

Think of the last todo app you quit: what was going on around the time you stopped opening it?

## Turn 2

**Person:** The last one was Todoist. The list crept past about 60 items, opening it started to feel bad, and so I just stopped opening it. I still think a proper daily review screen could help with that, though.

**Assistant:** **I think a review screen could help, but not as the fix, because it breaks at the same spot Todoist did.** A review only works on days you open the app, and you stopped opening it once the list felt bad. By then, the review is 60 small confessions before breakfast.

You're right that something has to push back on the pile. Look at where the loop closes (numbers invented):

```
add 5 a day, finish 3
        |
        v
list grows by 2 a day  <-----------+
        |                          |
        v                          |
~60 items after a month            |
        |                          |
        v                          |
opening it feels bad               |
        |                          |
        v                          |
you skip it, nothing gets cleared -+
```

Natural-language input makes this worse, since it speeds up the "add" side. **Nothing on your feature list makes tasks leave.**

So the interesting version may be a todo app that's good at forgetting: one where ignoring it for two weeks leaves you with a shorter list, not a longer one. What would change my mind about the review is if you'd kept one up before, even on paper, through a bad week.

## Turn 3

**Person:** The assistant asked about keeping a review up before, so the fact to give is that I've never done one.

Honestly, I've never done a weekly review in any system, so I can't claim I've kept one going through a bad week. The forgetting idea is interesting, though. Do you mean tasks would just expire on their own if I ignore them?

**Assistant:** Yes, roughly: a task stays only if you keep choosing it. Ignore it long enough and it leaves the list for a drawer you can search but never have to look at.

Here's what coming back after two bad weeks might look like (tasks invented):

```
Welcome back. 4 things still here.

  Renew passport         due Jan 30
  Reply to Sam           added yesterday
  Book dentist           you kept this twice
  Fix bike brake         fades in 2 days

  23 faded while you were away        [look]
```

**The weak spot is trust.** If "renew passport" could ever fade, you'd have to keep a backup list in your head, and then the app is worthless. So anything with a real consequence has to be exempt, and you'd have to mark it when you add it. If you mark everything as important out of nervousness, you're back at 60.

It also changes your review. Since you've never done one, a daily habit is a big bet, but here **skipping it is safe**: the review becomes a chance to rescue things, not a chore that holds the system up.

You can test the feeling without building anything. Picture 40 of those 60 Todoist items vanishing tonight. If that's mostly relief, fading suits you. If your first thought is "wait, which 40?", the problem is less the length of the list than not trusting yourself to have caught what matters.

## Turn 4

**Person:** For the phone app, should I use React Native or Flutter? I'm a backend developer, so I don't have strong feelings about either one yet.

**Assistant:** **I'd hold off on that one, because it's still open whether you need a phone app at all.** That depends on what the phone is for.

| If the phone is mainly for... | Then it needs... |
|---|---|
| catching a task before you forget it | one text box, possibly just a message you send yourself |
| looking at what's left | a page you can open in the browser |
| nudging you before something fades | notifications, the strongest case for a real app |

My guess is that catching and looking cover most of it. The nudge is the tempting one, but it cuts against the idea: if ignoring the app is safe, it shouldn't need to chase you.

It matters for the weekend too. As a backend developer, you'd spend much of it learning mobile tooling, and **you still wouldn't know whether fading works for you**, which is the only part you couldn't get elsewhere by picking a different app.

If you'd rather settle the stack now, I can write up a handoff with what's decided and what's open, and we can leave the exploring there and choose.

## Turn 5

**Person:** I still want to build it, to be honest. The stack question can wait, but what's the smallest version I could make this weekend to find out whether fading works for me? A plain web page would be fine if that's enough.

**Assistant:** **A plain web page is enough.** Host it behind a login and open the same page on your phone and laptop, and sync is solved too.

```
[ add a task...                ]  [ ] never fade

  Renew passport      never fades
  Book dentist        5 days left    [keep] [done]
  Fix bike brake      1 day left     [keep] [done]

  faded (12)
```

"Keep" resets the clock, and "faded" opens a list you can rescue things from. Leave out natural-language input, the review screen, notifications and due dates. Keep anything with a hard deadline in your calendar for now.

Two choices make it a real test:

- **Fade after 7 days.** That's probably too short for the final version, but you'll see several rounds of fading in a month.
- **Start with your old Todoist list.** An empty app feels good for a week whatever it does. Those 60 items are what drove you away. Mark the ones that truly can't be lost before the clock starts.

The weekend gets you the page, but **the answer comes from the three or four weeks after it**. Fading works if you're still opening it by then and rarely rescue anything. If you mark half the list "never fade", or keep checking the drawer, you don't trust it. If you stop opening it even though the list is short, length was never the problem, and that's worth knowing before you build a phone app.

## Turn 6

**Person:** That sounds doable, and I like that it doesn't need a phone app yet. I'm going to build that page this weekend with the 7-day fade and load my old Todoist list into it.

**Assistant:** Good plan, and it tests the part no other app would have settled for you.

One catch in what I suggested: if you load all 60 at once, **they all fade on the same day**. That turns day 7 into a big sorting session, which is the very thing that put you off Todoist. Give the imported tasks random clocks between 3 and 14 days, so only a handful come up at a time, and let new ones get the normal 7.

You came in with three features and you're leaving with one question: **can you trust a list that forgets?** Whatever the answer, you'll have learned it from your own tasks. Have fun building it.
