# s02-own-todo-app, idea-refine

Run 20261224T193307Z-9a096a: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** I'll check whether there's anything here to build on before asking questions.

There's no existing code here, so this is a blank slate.

**How might we** give you one place to dump a task in seconds from any device, and a daily moment that makes you decide what to do with it, without the bloat that drove you away from other apps?

**My first pushback:** your three features aren't equally hard or equally valuable.

- **Natural-language input** is mostly solved. Date-parsing libraries handle "call dentist tomorrow 3pm" well enough for a weekend.
- **Sync** is what could eat the weekend, especially with offline edits and conflicts. If you can live with needing a connection, one web app with one database removes most of that work.
- **Daily review** is the least standard of the three, and probably the real reason to build this. It's also the vaguest part of your description.

"Bloated or missing something" also worries me a little. If the something is different each time, the problem may be the habit rather than the app, and a new app won't fix that.

Four questions, and short answers are fine:

1. **What broke last time?** Name the last one or two apps you quit and the specific moment you gave up on each.
2. **What happens in the daily review?** Is it morning planning, evening cleanup, or something else? What should be different once you've finished it?
3. **What does success look like in a month?** Is it only for you, and still in use every day? Or would having built it and learned something be enough, even if you drift away?
4. **What are your hard constraints?** Which phone do you have, what stack are you quickest in, and must it work offline? Do you need reminders? Push notifications could rule out the simplest version.

If you only answer two, make them **1 and 2**. They decide whether this is a todo app with a review screen, or a review ritual that happens to store todos. Those are quite different weekend projects.

Once I have your answers, I'll sketch 5-8 variations, including at least one where you barely build an app at all. Then we'll stress-test the best ones and cut the winner down to a one-page plan.

_Tools: Glob **/*; Glob .claude/skills/idea-refine/*_

## Turn 2

**Person:** Fair points. The last two I quit were Todoist and Things, and it went the same way both times: the list grew past about 60 items, opening it started to feel bad, and I stopped opening it. For the daily review I was picturing a screen I'd go through each day to decide what happens with stuff, but I haven't worked out much beyond that.

**Assistant:** That changes the project. You didn't quit over a missing feature: the list became a pile of guilt, and avoiding it made it grow. Natural-language input and sync don't fix that, and **faster capture makes it worse**. Both apps also already have a Today view, so another filtered screen over an endless list probably fails too.

**Revised: how might we** build a todo list that can't grow into something you dread opening, even after you've ignored it for a week?

Seven ways to do that:

1. **Tasks expire (inversion).** Anything untouched for 14 days leaves the list for a searchable archive. Neglect shrinks the list instead of growing it.
2. **Hard cap (constraint).** The list holds 20 items, and adding a 21st means dropping one. It's honest, but annoying at the moment of capture.
3. **The review is the app (simplification).** There's no list view. You see one card at a time: *today, later, or drop*. It stops after about 10 cards, and you then see only today's picks.
4. **Blank slate (expert lens).** Each day starts empty, as in a paper bullet journal. Yesterday's leftovers are offered once, and whatever you don't pull forward fades.
5. **Weekly bankruptcy (10x version).** Every Sunday everything is archived, and you rescue up to five items.
6. **Review by message (combination).** A morning text shows a few items and you reply "1 today, 2 drop". There's almost no app to build or avoid.
7. **No app yet.** Use a notes file that already syncs, plus a 5-minute daily alarm and the expiry rule done by hand. It tests the habit for free.

**My pick is 3 + 1:** a short card review where ignored items expire. It gives your review a clear job, and missing a week doesn't punish you. The main risk is that you stop opening the review too. Expiry softens that, but doesn't solve it.

The catch is that expiry can't silently eat "renew passport". Items with real deadlines would need to be exempt.

I'm assuming this is just for you, and that success means still opening it in a month. Correct me if not. Otherwise:

1. **Which of these appeal, and which put you off?**
2. **How does automatic expiry feel: relief or panic?** This decides the direction.
3. **What were those 60 items mostly?** Real commitments, or "someday" ideas? If mostly someday, they may never have belonged on the list.

Then I'll stress-test the top two or three and we'll cut to a weekend scope.

## Turn 3

**Person:** The expiry idea feels like relief, honestly, as long as things like renewing my passport can't vanish. I like 3 + 1, the card review where stuff I ignore drops off. No app and a notes file sounds sensible, but I really do want to build something this weekend.

**Assistant:** Good, that's the direction. You don't need the notes-file version: a small enough build tests the same habit. Stress-testing it turned up four holes, and the plan below includes fixes:

- **"Later" is a loophole.** If you can defer forever, you'll have 60 items again, so each item gets two deferrals.
- **"Protected" is a loophole too.** Protection requires a date. No date means it can expire.
- **Protected doesn't mean seen.** If you stop opening the app, the passport is safe in the database and still forgotten. Put true must-not-miss items in your calendar as well.
- **Capture can outrun review.** At 10 cards a day, some items could expire unseen, so cards closest to expiry come first.

# Fade (working title)

## Problem Statement
How might we build a todo list that can't grow into something you dread opening, even after a week of neglect?

## Recommended Direction
A daily review of up to 10 cards, each marked **today**, **later**, or **drop**. Afterwards you see only today's picks. There's no full list and no count of what's waiting.

- **Later** hides an item for 7 days, twice at most. After that it's today or drop.
- **Undated items** move to a searchable archive after 14 days in the review queue without a decision.
- **Dated items** never expire. They surface 14 days before the date and stay until done or dropped.
- **Unfinished picks** return to the next day's review.

## Key Assumptions to Validate
- [ ] You'll open a review when you'd avoid a list: count the days you open it over 30 days.
- [ ] Expiry still feels like relief in practice: note each time you restore something from the archive.
- [ ] Ten cards is short enough: note when you quit midway.

## MVP Scope
One web app with one hosted database, opened in the browser on both devices. That is your sync. Build in this order:
1. Add box, database, and login, working on both devices
2. Card review and today screen
3. Expiry, archive search, and restore
4. Date parsing with an existing library, showing the parsed date before saving

If time runs short, replace step 4 with a plain date picker.

## Not Doing (and Why)
- **Full list view or backlog count:** it recreates the dread.
- **Offline support:** conflict handling could eat the weekend.
- **Native apps:** a browser covers both devices.
- **Push notifications:** use a daily phone alarm for now.
- **Projects, tags, priorities, recurring tasks:** this is how the bloat starts.

## Open Questions
- Is needing a connection acceptable?
- Which stack are you fastest in? Use that one.
- When will you review? Attach it to something you already do, like morning coffee.

**Does this match what you want to build, and shall I save it to `docs/ideas/fade.md`?** If you tell me your stack too, we can turn step 1 into a concrete build plan next.

## Turn 4

**Person:** Thanks, the plan looks good. For the phone app, should I use React Native or Flutter?

**Assistant:** Neither for this weekend. Build one responsive web app and add it to your phone's home screen. It gets its own icon, and your laptop uses the same code. Nothing in the plan needs native: it's a text box, some cards with three buttons, and a short list. A separate phone app would add a second toolchain and device builds before you've learned whether the review habit sticks.

Go native later if you're still opening it after 30 days and miss something specific, such as a home screen widget, share-sheet capture, or solid offline use.

If you do go native, I'd choose **React Native with Expo**, especially if you know JavaScript or React, since you could reuse the web app's expiry and date logic. Choose Flutter only if you already know Dart or prefer it.

What do you usually build web apps with? I'll plan step 1 around that. Also, do you want me to save the plan to `docs/ideas/fade.md`?

## Turn 5

**Person:** I usually build web apps with Python, mostly Django on the backend. A responsive web app sounds fine to me, so go ahead and save the plan to `docs/ideas/fade.md`.

**Assistant:** The plan is saved to `docs/ideas/fade.md`, updated with Django and the decision not to go native.

Django suits this well: it gives you login, forms, migrations, and an admin for inspecting data while you build.

**Step 1: add a task on either device**

1. **Create the project** with one app, `tasks`, and use Django's built-in login. Create your account with `createsuperuser` and skip sign-up pages.
2. **Add one `Task` model** covering the whole plan:
   - `user`, `text`, `created_at`
   - `due_date` (optional; having one is what protects a task)
   - `status`: pending, today, done, dropped, or expired
   - `review_from`: the date it enters the review queue
   - `picked_for`: the date you chose it for, so unfinished picks can return the next day
   - `defer_count`
3. **Build one page** with a text box and a save button. After saving, show "Added" rather than a list.
4. **Deploy now, not on Sunday.** Use a host you already know, with Postgres or a disk that survives redeploys. Turn on HTTPS and set a long session lifetime so your phone stays logged in.
5. **Test it:** add a task on your phone and one on your laptop, then check that both appear in the admin.

Two choices will keep later steps small:

- **Skip the background job for expiry.** When you open the review, first mark undated pending tasks as expired if `review_from` is more than 14 days ago. No Celery or cron needed.
- **Use Django templates with ordinary form posts.** Three buttons per card don't need a JavaScript frontend. You can add HTMX later if page reloads annoy you.

Do you already have a host you use for Django? If so, I can start writing step 1 here, set up for that host. I can create the files, but you'd need to run the commands and deploy.

_Tools: Write <folder>/docs/ideas/fade.md_

_Saved `docs/ideas/fade.md` (created):_

> # Fade (working title)
> 
> ## Problem Statement
> How might we build a todo list that can't grow into something you dread opening, even after a week of neglect?
> 
> ## Recommended Direction
> A daily review of up to 10 cards, each marked **today**, **later**, or **drop**. Afterwards you see only today's picks. There's no full list and no count of what's waiting.
> 
> This targets the reason Todoist and Things both failed: the list grew past about 60 items, opening it felt bad, and it stopped being opened.
> 
> - **Later** hides an item for 7 days, twice at most. After that it's today or drop.
> - **Undated items** move to a searchable archive after 14 days in the review queue without a decision.
> - **Dated items** never expire. They surface 14 days before the date and stay until done or dropped.
> - **Unfinished picks** return to the next day's review.
> - **Card order:** closest to expiry first, so items are less likely to expire unseen.
> 
> Protected doesn't mean seen: true must-not-miss items (like a passport renewal) should go in a calendar as well.
> 
> ## Key Assumptions to Validate
> - [ ] You'll open a review when you'd avoid a list: count the days you open it over 30 days.
> - [ ] Expiry still feels like relief in practice: note each time you restore something from the archive.
> - [ ] Ten cards is short enough: note when you quit midway.
> 
> ## MVP Scope
> One responsive Django web app with one hosted database, opened in the browser on both devices and added to the phone's home screen. That is the sync. Build in this order:
> 
> 1. Add box, database, and login, working on both devices
> 2. Card review and today screen
> 3. Expiry, archive search, and restore
> 4. Date parsing with an existing library, showing the parsed date before saving
> 
> If time runs short, replace step 4 with a plain date picker.
> 
> ## Not Doing (and Why)
> - **Full list view or backlog count:** it recreates the dread.
> - **Offline support:** conflict handling could eat the weekend.
> - **Native apps (React Native, Flutter):** a browser covers both devices. Revisit after 30 days of use if something specific is missing.
> - **Push notifications:** use a daily phone alarm for now.
> - **Projects, tags, priorities, recurring tasks:** this is how the bloat starts.
> 
> ## Open Questions
> - Is needing a connection acceptable?
> - When will you review? Attach it to something you already do, like morning coffee.
> - Where will it be hosted?

## Turn 6

**Person:** I don't have a host set up for Django at the moment. Which one would you suggest that's cheap and won't wipe my database on redeploy?

**Assistant:** I'll check current pricing, since free tiers and database limits change often.

**Use PythonAnywhere with SQLite.** It gives you an ordinary persistent disk, so deploying is just `git pull`, run migrations, and reload. Nothing rebuilds the disk, so your database stays put. SQLite is plenty for one person.

I only found third-party reports for these prices and limits, so check each host's pricing page before signing up:

| Host | Reported cost | Will your data survive? |
|---|---|---|
| **PythonAnywhere** | Free, or about $10/month | Yes, on its normal disk |
| **Fly.io** | About $2-4/month, plus a small volume charge | Yes, if SQLite is on a volume; more setup |
| **Railway** | About $5/month minimum | Yes, with a volume or its Postgres |
| **Render** | Free, or from $7/month for the web service | **Avoid the free database:** it reportedly expires after 30 days |

**Start on PythonAnywhere's free plan.** It reportedly includes one web app and 512 MB of disk, enough for this. There are two catches:

- **Free web apps reportedly expire after a month unless renewed.** Set a reminder, especially as your trial runs 30 days. If the app sticks and renewing annoys you, pay or move to Fly.io.
- **New free accounts reportedly don't include MySQL.** That doesn't matter here, since SQLite is just a file.

Two precautions:

- Add `db.sqlite3` to `.gitignore`, so a deploy can't replace your live data with your laptop's copy.
- Download a copy of that file now and then. A persistent disk isn't a backup.

**Shall I write step 1 for PythonAnywhere and SQLite in this folder?** I'd create the Django project, task model, login, add page, and a short deploy guide. You'd then run the commands and create the account.

Sources:
- [PythonAnywhere free tier 2026 (AgentDeals)](https://agentdeals.dev/vendor/pythonanywhere)
- [PythonAnywhere pricing (WhichDevTool)](https://whichdevtool.com/tools/pythonanywhere/)
- [Django hosting (Fly.io)](https://fly.io/learn/django-hosting/)
- [Django hosting (Render)](https://render.com/hosting/django)
- [Django hosting options (LivOps)](https://livops.dev/en/hosting/django-hosting)
- [Railway vs Render vs Fly.io (APICostCalc)](https://apicostcalc.com/blog/railway-render-flyio-three-real-hosting-bills-2026.html)

_Tools: WebSearch PythonAnywhere pricing 2026 free tier Beginner plan Developer plan Django SQLite persistent storage limits; WebSearch cheapest Django hosting 2026 Railway vs Render vs Fly.io pricing persistent volume Postgres free database expires_

_Searched the web: PythonAnywhere pricing 2026 free tier Beginner plan Developer plan Django SQLite persistent storage limits_

_Searched the web: cheapest Django hosting 2026 Railway vs Render vs Fly.io pricing persistent volume Postgres free database expires_
