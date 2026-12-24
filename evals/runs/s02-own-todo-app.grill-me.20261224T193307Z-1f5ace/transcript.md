# s02-own-todo-app, grill-me

Run 20261224T193307Z-1f5ace: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Sync is what's most likely to sink the weekend, so this round settles the decisions that determine how hard it gets. Reply "yes" to accept a recommendation, or tell me what's different.

❓ **Q1** - **The real goal**: Is the point to end up with a tool you use every day, rather than to enjoy building it or to ship it to others? If it's daily use, we should cut anything that delays you relying on it.

➡️ Yes: a daily tool for you alone. That means no signup, sharing, or onboarding.

---

❓ **Q2** - **What the other apps got wrong**: Is the daily review the thing you couldn't find elsewhere? Todoist already has natural-language input and sync, so those two alone don't justify a build. If something else was the dealbreaker, which app came closest, and what made you quit?

➡️ Yes: the review is the reason this app exists, so it gets the most design attention. Input and sync only need to be good enough.

---

❓ **Q3** - **Devices**: Would one web app, installed to your phone's home screen and open in a laptop browser, be acceptable? You'd give up some native polish, such as rich widgets and deep Siri or share-sheet integration. Also, is your phone an iPhone or Android?

➡️ Yes: one web app. Two native clients won't fit comfortably in a weekend.

---

❓ **Q4** - **Offline use**: Can version one require a connection to add or edit tasks? Full offline editing brings local storage, a sync queue, and conflict resolution, which could easily eat the weekend.

➡️ Yes: online only, with one server database as the source of truth. "Sync" then just means both devices read the same data. If you often capture tasks without signal, say no, because this is painful to retrofit.

---

❓ **Q5** - **What natural language means**: Is it enough to parse a typed line like "call dentist tomorrow 3pm #health" into a title, date, time, and tag? The bigger version handles messy input, such as "remind me about the dentist thing sometime after the holidays, and also buy milk."

➡️ Yes: single-line parsing with an existing date library, plus a preview of what it understood. It's instant, free, and predictable, and you can add an LLM later.

---

❓ **Q6** - **What the review does**: Is the review a morning ritual where you go through overdue and unscheduled tasks one at a time, choosing today, later, or drop, and finish with a short list for the day? The alternatives are an evening look back or a passive dashboard.

➡️ Yes: a morning triage that forces a decision on each task. A dashboard is easy to ignore, and stale tasks piling up is how most todo lists die.

---

Q2 matters most: if an existing app plus a small custom review screen would satisfy you, that may beat building the whole thing. Once I have your answers, we can get into reminders, recurring tasks, stack and hosting, login, and the weekend cut line.

_Tools: Skill grilling_

## Turn 2

**Person:** Todoist honestly came closest, but it wasn't really about a missing feature. I've also tried Things, TickTick, Notion, Apple Reminders and a paper bullet journal, and I dropped every one after two or three weeks. One web app is fine by me, and I have an iPhone.

**Assistant:** That changes the plan. Six tools, including paper, all failed at the same point, so features probably aren't the cause. A seventh app, even a well-built one, will likely die in week three too unless we know what happens then. I'm **parking offline, parsing, and review design** until we do. One web app on iPhone and laptop is settled.

❓ **Q1** - **What happens in week three**: Think of the Todoist attempt. Is this roughly how it went: tasks piled up, many went overdue, opening the app started to feel bad, and you stopped looking? Other common versions:
- **Capture faded:** you stopped adding things, so you stopped trusting the list.
- **Novelty wore off:** setting it up was the fun part.
- **No trigger:** nothing prompted you to open it, and you forgot.
- **No need:** life went fine without it.

➡️ Yes, pile-up and avoidance. This is a guess from the pattern, so correct me freely. Each cause leads to a different app, and "no need" leads to no app.

---

❓ **Q2** - **What you fall back on**: Between tools, do you run on memory, calendar, and messages to yourself, with a few things slipping through? If so, what was the last slip that actually cost you something?

➡️ Yes, and that slip defines the app's job. If you can't think of one, you may need far less than a todo app.

---

❓ **Q3** - **What success means**: Is the goal still using it in week six, even if that means dropping natural-language input or building something that barely looks like a todo app? The other legitimate answer is "I mostly want a fun weekend build," in which case we can plan your original version without asking it to fix the habit.

➡️ Yes, week six is the test.

---

❓ **Q4** - **Test before building**: Would you try the daily review by hand for three weeks first, using Todoist and a recurring phone alarm? Each morning, you'd pick up to three tasks for today and reschedule or delete anything overdue.

➡️ Yes. It tests the riskiest assumption, that you'll keep showing up for the review, without any code. If you stick with it, you'll know what to build. If you quit, you'll have saved a weekend and learned why.

Q1 is the one to answer carefully, and a rough, honest account of one attempt is more useful than a tidy theory.

## Turn 3

**Person:** The week three question is pretty much spot on. The list gets past about 60 items, opening it starts to feel bad, and I stop opening it. To be fair, I've never done a weekly review in any of them, so I don't see why that means I shouldn't build a daily one that makes me deal with the stuff.

**Assistant:** Fair: skipping a weekly review doesn't prove a daily one will fail. Weekly means facing a big backlog, while daily can take two minutes. I'll drop the three-week trial as a precondition.

But it does expose a hole: **a review screen can only make you deal with things if you open the app**, and not opening it is exactly how this fails. So the list has to stay small even when you skip the review. That's also something Todoist doesn't do by default, which gives you a real reason to build.

❓ **Q1** - **What happens to neglected tasks**: Should tasks you ignore leave the active list automatically? For example, anything untouched for 14 days moves to a searchable archive, with no overdue count or red badges. Tasks with real deadlines would be exempt.

➡️ Yes. This is the core feature: after two weeks away, you'd return to a shorter list, not a wall of guilt.

---

❓ **Q2** - **A hard cap**: Should the active list also have a limit, say 30, well below the 60 where it goes bad? At the cap, you could still capture instantly, but new items would wait in an inbox until you clear space. Inbox items would expire too.

➡️ Yes. Expiry handles neglect, and the cap handles adding too much. Capture itself should never be blocked.

---

❓ **Q3** - **What the app opens to**: Should it open to today's short list, three to five tasks, with the full list a tap away? On the first open each day, the review would come first, limited to about five cards and skippable.

➡️ Yes. You should never land on the full pile. Skipping must be painless, or the review becomes the new thing to avoid.

---

❓ **Q4** - **What gets you to open it**: Should the app reach out once each morning, with a message naming one or two actual tasks? If so, what do you already do every morning that it could attach to?

➡️ Yes, one a day and never a count of what's overdue. Home-screen web apps on iPhone support push notifications, though a daily email is simpler for a first version.

---

❓ **Q5** - **What gets cut**: If time runs short, should natural-language input be the first thing to go, leaving a plain text box and a date picker? Todoist had it, and you still left.

➡️ Yes. Build expiry, the today screen, and the review first, then the nudge, and parsing last.

Q1 is the big one: would you trust an app that quietly archives things, or would you worry about what it had hidden? If it's the latter, we need a different way to keep the list small.

## Turn 4

**Person:** Should I use React Native or Flutter for the phone app? I know we said one web app was fine, but I'd like to hear which you'd pick.

**Assistant:** React Native, with Expo, if you were going native. You need a laptop version too, and its web support would let you share most of the code while still producing a fairly normal web app. Flutter also targets the web, but it draws its own UI there, so text-heavy screens tend to feel less like a website. If you already know Dart, that could flip it.

I'd still stick with the web app for this project. Nothing in the core idea (expiry, cap, today screen, review) needs native code, and going native adds Apple signing hassle: free-account builds expire after seven days, and avoiding that means the $99/year developer program.

The one thing that would change my mind is the nudge. A home-screen widget showing today's three tasks puts them in front of you without opening the app, which goes straight at your week-three problem. A web app can't do that on iPhone. But the widget itself would need some Swift even with React Native, so I'd try the morning message first and go native only if you find yourself ignoring it.

❓ **Q1** - **Staying with web**: Is the web app still the plan, with a widget as the reason to revisit it later?

➡️ Yes.

The five questions from last round are still open, and the first matters most: would you trust the app to quietly archive tasks you've ignored for 14 days? If you're happy with all my recommendations there, "yes to all" is enough.

## Turn 5

**Person:** I could live with auto-archiving, I think, as long as I can search it and pull things back, and anything with a real deadline stays put. So yes to all of those, and yes to staying with the web app, with the widget as a maybe for later.

**Assistant:** Settled: one web app, 14-day auto-archive with search and restore, deadlines exempt, a cap of 30, a short today screen, a skippable five-card review, and one morning nudge. Natural-language input gets cut first.

This should be the second-to-last round. The first two questions close loopholes that could let the pile grow back.

❓ **Q1** - **Snoozing**: Should "later" in the review be limited, so that after two snoozes the only choices are today, archive, or set a real deadline? If every snooze restarts the 14 days, tasks can live forever.

➡️ Yes. A restored task gets a fresh 14 days and two new snoozes.

---

❓ **Q2** - **Real deadlines**: Should a deadline mean only "something bad happens if I miss this date", kept separate from "I'd like to do this Tuesday"? Only deadlines would be exempt from archiving. Once one passes, the review would ask you to choose done, new date, or archive.

➡️ Yes. Otherwise, every hopeful date becomes an exemption.

---

❓ **Q3** - **Recurring tasks and timed reminders**: Can both stay out of version one, with Apple Reminders or your calendar handling things like "bins every Thursday" and "call at 3pm"?

➡️ Yes. Both add a lot of complexity, and neither addresses why you quit.

---

❓ **Q4** - **Offline**: Can version one need a connection, with unsent text kept in the box if saving fails?

➡️ Yes. You get simple sync without losing a captured thought.

---

❓ **Q5** - **The nudge**: Should it be an email at a fixed time, naming one or two tasks and linking to the review? What time, and what are you usually doing then?

➡️ Yes, email first, timed just after something you already do, like making coffee. If you ignore email, say so and we'll use push instead.

---

❓ **Q6** - **Stack and login**: Should we use the web framework you already know best, with one hosted database, a daily scheduled job for the email, and a single-user login that stays signed in? Which framework would that be?

➡️ Yes. A weekend is a bad time to learn a new stack. If you have no favorite, I'd pick Next.js with hosted Postgres.

After this, all that's left is the weekend cut line and what would count as success at week six.

## Turn 6

**Person:** Yes to 1 through 4. For the nudge, email just after I make my morning coffee sounds right, around 8am. The assistant asked which framework I know best, and honestly I half want to use this to try a new one, so is that a terrible idea for a weekend?

**Assistant:** Not terrible, but it's risky here: you've told me novelty wearing off isn't the problem, avoidance is, and a half-finished app is easy to avoid. It's fine if the framework is the **only** new thing. Keep the language, database, and hosting familiar, and set a point where you switch back.

❓ **Q1** - **The framework**: Will you try the new one with a checkpoint: by Saturday lunchtime, you can log in, add a task, and see it on your phone from the deployed site? If not, you switch to what you know. Which framework is tempting you, and which is the fallback?

➡️ Yes. That slice tests most of the unfamiliar parts early, while switching is still cheap.

---

❓ **Q2** - **The weekend cut line**: Is this the right build order?
1. Login, capture, and the today screen, deployed
2. The review, with today, later, archive, and done, plus the snooze limit and deadlines
3. The 14-day archive, search, and restore
4. The 8am email
5. The cap of 30 and the inbox
6. Natural-language input

➡️ Yes. Items 1 to 4 are version one. The cap can wait, since an empty app won't reach 30 tasks immediately, but it should be next. Natural-language input waits until after week six.

---

❓ **Q3** - **Starting empty**: Will you start with a blank list, adding only what's on your mind that day, instead of importing from Todoist?

➡️ Yes. Importing the old pile would recreate the problem on day one.

---

❓ **Q4** - **The week-six test**: Does success mean that in week six you did the review on at least four days, and opening the app doesn't feel bad? Until then, would you limit yourself to bug fixes and unfinished items from the list above?

➡️ Yes. The freeze stops tinkering from passing for use. If you fail the test, look at where it broke: ignored emails point to push or the widget, while skipped reviews point to a shorter review.

If you say yes to these and name the two frameworks, the plan is complete. I'll then write it up as a one-page spec for you to confirm before any code.
