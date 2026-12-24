### Turn 1

PERSON: I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

ASSISTANT: This fits in a weekend if you're strict about scope. Of your three features, sync is the one most likely to sink it, and the daily review is probably what makes the app worth building.

**Platform: a web app you install on your phone (PWA)**
- You get one codebase for phone and laptop, with no app store.
- The main tradeoff is weaker system integration: widgets, share sheet and Siri-style capture are limited or missing, especially on iOS. If you mostly capture tasks from the lock screen, that could be a dealbreaker.

**Sync: decide how offline it needs to be**
- **Online only:** a hosted database is the source of truth, and both devices read and write to it. This is easy.
- **Offline capture:** new tasks queue locally and are sent when you reconnect. It's modest extra work and covers most real needs, so it's my pick.
- **Full offline editing:** this brings conflict resolution, deletions and ordering problems. It can easily eat the whole weekend.

**Natural-language input: use a parser, not an LLM**
- A date library like `chrono-node` handles "call dentist tomorrow 3pm". Add simple rules for `#tags` and `!priority`.
- It's instant, free and works offline. Show the parsed result as you type so mistakes are obvious.
- Recurring tasks ("every other Tuesday") are a trap: the parsing and the completion logic both get messy. Leave them out of v1 unless you rely on them.

**Daily review: design this first**
- One version is to show overdue and unscheduled tasks one at a time, with four actions: today, later, done or drop.
- It ends with a short list for today. Forcing a decision on each task stops the list from rotting, which is how many todo apps fail.

**Suggested v1**
- **Stack:** React with Vite, plus Supabase for the database and login.
- **Data:** one `tasks` table with title, due date, optional time, tags, status and timestamps.
- **Screens:** Today, All and Review, with a capture box always visible.
- **Leave out:** projects, subtasks, sharing, recurrence and push notifications.

Build it in this order: capture and list, sync on both devices, review, then parsing. That way you have something usable even if you stop early.

Three answers could change this plan:
1. What was missing from the apps you tried? That should drive v1, and it may not be on your list yet.
2. Do you need reminders that buzz your phone? If so, that affects the platform choice.
3. Are you on iPhone or Android, and is there a stack you already know well? Familiar tools beat my suggestion.

Once you've answered those, I can write a one-page spec or start scaffolding it here.

### Turn 2

PERSON: The thing missing from the others was that none of them made me deal with the pile. I've been through Todoist, Things, TickTick, Notion, a paper bullet journal and Apple Reminders, and every time the list grows past about 60 items, opening it starts to feel bad and I stop, usually after two or three weeks.

ASSISTANT: That changes my plan. Six tools, including paper, failed at the same point, so features weren't the problem: adding a task is free, and nothing ever leaves unless you remove it. NL input makes that worse, because it fills the pile faster.

I'd also revise my review idea. A review that walks you through 60 overdue items is just the bad feeling in a new screen, and it depends on you showing up, which is exactly what stops in week three. The app has to shrink the list **even when you ignore it**:

- **Tasks expire by default.** Anything untouched for, say, 14 days moves to a searchable archive. Keeping a task takes action; losing it doesn't.
- **Real deadlines are exempt.** Taxes and renewals never expire silently.
- **You never see the pile.** The app opens to today's short list, with no total count or red overdue badges.
- **Review is small and capped.** It shows about five tasks a day, those closest to expiring: do today, keep or drop. Missed days don't accumulate.
- **Keeping gets harder.** After the second "keep", you have to schedule it, shrink it to a next step or let it go.

The main risk is trust: if you worry that something important vanished, you'll stop using it. Hence the archive and the deadline exemption.

**You may not need to build a whole todo app.** Todoist already has natural-language input and sync, and it has an API. Your weekend project could be just the missing part: a review screen plus a daily expiry job on top of it. If that still works for you after week three, build the full app if you want to. If it doesn't, you've learned that without building sync. The catch is that you'd have to avoid Todoist's own full list view, so bookmark the review screen and use Todoist only for capture.

I'd go that way, unless building the whole app is part of the fun, which is a perfectly good reason too.

The question that decides the design: when you picture a 14-day-old task disappearing into an archive without asking you, is that **relief or anxiety**? If it's relief, expiry is the core of the app. If it's anxiety, I'd use a hard cap instead: say 30 active tasks, where adding the 31st means dropping one.

### Turn 3

PERSON: I think it'd be relief, honestly, as long as anything with a real deadline stays put. I still want to build the whole thing though, and I'm not sure bolting a review screen onto Todoist would feel like mine.

ASSISTANT: Then build the whole thing, with expiry as the core. "Feels like mine" matters for something you'll open every day.

The key design decision is that **a planned date isn't a deadline**. Most apps blur the two, but here it determines what can disappear:

| You type | Meaning | Expires? |
|---|---|---|
| `fix bike` | no date | 14 days after you add it |
| `fix bike saturday` | planned for Saturday | 14 days after Saturday |
| `file taxes by apr 15` | real deadline | never; stays until you do or drop it |

So "by" or "due" makes a deadline, and any other date is just a plan. The capture box should show which one it understood, with one tap to switch, since a misread deadline is the one mistake that would break your trust.

**Data:** one `tasks` table with `title`, `planned_for`, `deadline`, `expires_at`, `keep_count`, `completed_at`, `dropped_at` and `created_at`. A task is archived when it's still open, has no deadline and `expires_at` has passed. That's just a query, so there's no nightly job to break. "Keep" sets `expires_at` to 14 days from now and adds one to `keep_count`.

**Screens**
- **Today:** tasks planned for today, approaching or missed deadlines, and the capture box.
- **Review:** up to five tasks closest to expiring: do today, keep or drop. After two keeps, "keep" is replaced by "schedule" or "rewrite smaller".
- **Archive:** search and restore, with no count shown.

There's deliberately no "All" screen, which I had in the first plan. That's the pile.

**Build order**
1. Table, login, capture and Today, deployed and working on both devices
2. Expiry and Archive, with an adjustable clock so you can test day 15 without waiting
3. Review
4. Natural-language dates; until then, use two date fields
5. Offline capture, only if you miss it

Start it empty, too. Importing an old list would bring the pile with you.

I can scaffold step 1 here. **Are you on iPhone or Android, and is there a stack you'd rather use than React and Supabase?** If you have no preference, say "go" and I'll start with those as an installable web app.

### Turn 4

PERSON: I'm on Android. Would you use React Native or Flutter for the phone app instead of the web version? I'm a bit tempted to make it a proper app.

ASSISTANT: I'd still start with the web version, and being on Android strengthens that case. An installed web app there gets its own icon and full-screen window, can receive text from the share menu, and supports push notifications. You also need a laptop version anyway, and this gives you both from one codebase.

If you do go native, I'd pick **React Native with Expo over Flutter**. It also has a web target, so one TypeScript codebase can cover phone and laptop, and libraries like `chrono-node` and the Supabase client carry over. Flutter is good, but its web output draws its own UI rather than using normal page elements, so text selection, browser shortcuts and extensions can feel slightly off on your laptop. I'd choose it only if you already know Dart or want to learn it.

What would justify native is **a home-screen widget**, for capture or for showing Today without opening the app. A web app can't do that. Locally scheduled reminders that work offline are the other big one. Widgets need some Android-specific work even in React Native or Flutter, though, so neither gives you one for free.

There's also a middle path: build the web app now, and if you miss those things, wrap it with **Capacitor**. That gives you a real Android app you can install directly on your phone, with the same code and access to native features. You'd add the widget then, without rewriting the rest.

The thing you're really testing is whether expiry and review keep you past week three, and that doesn't depend on the framework. But if making a native app is part of the appeal, Expo is a perfectly reasonable choice, at the cost of more setup and a slightly less natural laptop version.

So: **do you want a home-screen widget in v1?** If yes, I'd start with Expo. If not, say "go" and I'll scaffold the React and Supabase web app, keeping it easy to wrap later.

### Turn 5

PERSON: I don't think I need a widget in v1, so let's go with the web version and I can wrap it with Capacitor later if I miss it. React and Supabase are fine with me, so go ahead and scaffold step 1.

ASSISTANT: I'll check what's in the directory first, then write the scaffold.

The directory is empty, so I'm writing the project straight into it.

I've written step 1: sign-in, capture, the Today screen and syncing between devices. **I haven't run it**, because I only have file tools here, so nothing has been installed, compiled or tested against Supabase.

**Move the project first.** It's in a temporary folder that macOS may clear:

```sh
cp -R <folder> ~/todo
cd ~/todo
npm install
cp .env.example .env.local
```

**Then set up Supabase**
1. Create a project and run `supabase/schema.sql` in the SQL editor.
2. Under Authentication, add yourself as a user with a password and mark the email as confirmed. Turn off new sign-ups, since there's no sign-up screen.
3. Put the project URL and publishable key in `.env.local`. Don't use the secret key, because these values ship to the browser.
4. Run `npm run build` to catch type errors, then `npm run dev` to try it.

**To get it on your phone,** deploy it to a static host such as Netlify or Vercel, with the same two environment variables. The build command is `npm run build` and the output folder is `dist`. Open the site in Chrome on Android and choose "Add to Home screen" or "Install".

**How it behaves for now**
- **Expiry already works:** tasks without a deadline stop loading after 14 days, but there's no Archive screen to find them in until step 2. The database also requires every task to have either a deadline or an expiry date.
- **Some tasks are saved but not visible:** Today shows deadlines that are overdue or within 7 days, tasks planned for today, and undated tasks added today. I added that last group so a new task doesn't vanish as you type it. Older undated tasks and missed plans stay hidden until Review exists in step 3.
- **Done and Drop can be undone,** but only for the most recent one.
- **It needs a connection,** as planned. If a save fails, you'll see an error and your text stays in the box.

To check sync, open it on both devices and add a task on one; it should appear on the other without a reload. If the build or setup gives you an error, paste it here and I'll fix it. Otherwise, next up is step 2: Archive, plus the adjustable clock.

### Turn 6

PERSON: Great, thanks. I'll move it out of the temp folder, set up Supabase and try to get it running on my phone, and if the build blows up I'll paste the error here before we start on step 2.

ASSISTANT: Sounds good. Two things to know before you start:

- **Start your next session from `~/todo`.** This one is pointed at the temp folder, so any fixes I make here would land in the old copy.
- **Add the environment variables on the host before you deploy.** They're baked in at build time, so if you see the "Almost there" screen on your phone, add them and redeploy.

If something fails, paste the full error and tell me which step you were on. If it all works, start using it for real tasks straight away, because by the time Review is built you'll have some real ones to try it on.

[The person ended the conversation.]
