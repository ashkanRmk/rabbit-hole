### Turn 1

PERSON: I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

ASSISTANT: Yes, this works as a weekend project if you keep the scope tight. Sync is the piece most likely to eat it.

**Platform: one web app, installed on both devices (a PWA).** You get one codebase and no app store. The cost is weaker phone integration: on iOS there's no share-sheet target or real widgets, and push only works once it's added to the home screen. If capturing from the lock screen is essential, that changes the plan.

**Sync: use a server as the source of truth.** The options, from easiest to hardest:
1. **Online-only:** both devices read and write one hosted database, such as Supabase, or SQLite behind a small API.
2. **Online plus an offline queue:** reads are cached and writes are replayed on reconnect. The last write wins.
3. **Full local-first with CRDTs:** this is a project in itself, and overkill for one user.

I'd start with 1, but use client-generated IDs, `updated_at` timestamps, and soft deletes so that moving to 2 is painless.

**Natural-language input: use a parser, not an LLM.** `chrono-node` handles "tomorrow 3pm" or "next Friday", and a few regexes can cover `#tags` and `!priority`. It's instant, free, and works offline. Recurrence ("every other Tuesday") is the hard part, so I'd leave it out of v1. Show the parsed result as you type, so mistakes are easy to spot.

**Daily review: this is what makes the app yours, so design it first.** My starting point would be to show overdue and undated tasks one at a time, with four actions: today, later, done, or drop. You finish with a short list for today.

**Build order**
1. Task table, login, add/complete, deployed to your phone
2. Natural-language input
3. Daily review
4. Offline queue, if you still miss it

Leave out projects, subtasks, sharing, and reminders at first. Reminders are the one to think about: they need push and a scheduler, so they're a real chunk of extra work.

Three questions would settle most of the design:
1. What was missing from the apps you tried? If it's something other than these three features, it should shape v1.
2. Are you on iPhone or Android, and do you need reminders or offline capture from day one?
3. What stack are you fastest in? For a weekend, that beats whatever is theoretically best.

Once I have your answers, I can write a one-page spec or start scaffolding it here.

### Turn 2

PERSON: The missing thing was never really one feature. I want capture to be quick and the review to actually make me deal with stuff, and no app does both the way I'd like. I'm on iPhone, and I'm fastest in Python on the backend, so could that work with the PWA plan?

ASSISTANT: Yes, and Python fits well: FastAPI and SQLite on one small host with a persistent disk, serving a mostly plain HTML front end (HTMX or a little JavaScript).

**Capture: don't rely on the PWA for it.** Opening a web app, waiting for it to load, and tapping a field is too slow on an iPhone. Instead, make an Apple Shortcut that asks for text and POSTs it to `/capture` with a secret token. You can trigger it from the Action button (if your phone has one), the Home Screen, Back Tap, or Siri, which also gives you voice capture. On the laptop, use an always-focused input box in the web app.

This changes my parser advice: parsing should now happen in Python, so both routes behave the same. Try `dateparser` and `parsedatetime` against 20 or so phrases you'd really type before choosing. Always save the raw text, and if parsing fails, save the task undated. Capture should never reject anything or ask a follow-up question; the review can clean up.

The Shortcut does need a connection, so a capture made offline will fail unless you add a fallback, such as saving to a note.

**Review: make avoidance harder than deciding.** I'd try these rules:
- One task at a time, with no list view and no skip button.
- Four choices: today, pick a date, done, or drop.
- After three deferrals, "pick a date" disappears. You do it today, rewrite it as something smaller, or drop it.
- Today is capped at about five tasks. Adding a sixth means bumping one.
- Until the review is finished, the app opens to it. Capture still works.

The data model stays small: `id`, `raw_text`, `title`, `due`, `status`, `defer_count`, `last_reviewed_at`, `created_at`, `updated_at`.

**Build order:** `/capture` and the Shortcut first, then the review, then the today list, then better parsing. By the second step, you can already test whether the idea works for you.

The main thing to decide is how strict the review should be. Would the three-deferral rule make you deal with things, or make you stop opening the app? If you're unsure, start strict, since it's one number to change. If this sounds right, I can scaffold the backend and review screen here.

### Turn 3

PERSON: The three-deferral rule sounds like what I'm after, because being forced to decide is the whole point. My worry is the app opening straight into an unfinished review, since that could be the thing that makes me avoid it.

ASSISTANT: Then drop the gate. The three-deferral rule forces a decision about a task, while the gate only forces you through a screen, and that's the part you'd learn to dodge.

Open to Today instead, and let the review earn its place:

- **Today starts nearly empty each morning.** Only tasks dated for that day appear automatically. Everything else, including yesterday's leftovers, gets there through the review, so skipping it leaves you with a thin list rather than a locked door.
- **One quiet line at the top:** "Review: 6 to decide, about 2 min." No red badge, no popup.
- **Cap each review at about seven tasks**, overdue first, then oldest. This matters most after a week away, when facing 40 tasks is what would make you quit.
- **Save every decision as you go.** Stopping after three tasks still counts as three decided.
- **Only choosing a new date counts as a deferral.** Missing a day doesn't, so you're never punished for being away.

Once you're inside the review, it stays strict: one task at a time, no skip, and no fourth deferral.

The remaining loophole is that you could ignore the review line forever. I'd accept that for v1 and watch for it. If you go three days without reviewing, try a daily Shortcuts automation that opens the review at a time you choose, such as with your morning coffee, before bringing back any kind of gate.

That's enough to build from. Want me to scaffold it here, starting with `/capture`, the review, and Today?

### Turn 4

PERSON: Actually, before you scaffold anything, should I use React Native or Flutter for the phone app? I know we talked about a PWA, but I keep wondering if a proper app would be the better choice.

ASSISTANT: Neither for v1: stay with the PWA. The usual reason to go native here would be fast capture, and the Shortcut already handles that. What's left on the phone is Today and the review, which are simple screens with a few buttons, and a web app does those well.

A native app would also cost you most of the weekend:

- You'd be learning a new stack instead of working in Python, your fastest.
- You'd have signing to deal with. Apps installed with a free Apple account expire after 7 days, and avoiding that means the $99/year developer program.
- You'd still need the backend, plus something for the laptop.

A native app does win on Home Screen and Lock Screen widgets, solid offline use, a share-sheet target, and smoother gestures. I'd switch if, after a couple of weeks of real use, you find that:

- you keep wanting Today visible without opening anything
- you often need the app without a signal
- the PWA feels sluggish enough that you avoid the review

If that happens, I'd pick **React Native with Expo** over Flutter if you want one codebase for phone and laptop, since its web output fits ordinary web pages better. But if the phone app is iPhone-only and widgets are the reason, I'd look hard at **SwiftUI**, because iOS widgets are built in SwiftUI anyway.

Waiting costs you little. The database, parsing, and deferral rules all live in the Python backend, so a native app would replace only the phone screens. To keep that easy, put the rules behind a small JSON API rather than inside the page templates.

So the plan stands: FastAPI and SQLite, the Shortcut for capture, and a PWA for Today and the review. Shall I scaffold that?

### Turn 5

PERSON: Probably yes, but let me ask myself why I keep wavering first, because I think I just want it to feel like a real app. The PWA makes sense for now, so go ahead and scaffold it.

ASSISTANT: Wanting it to feel like a real app is a fair requirement, so I'll build for it: full screen, its own icon, instant taps, and no browser chrome. First I'm checking what's already in this folder.

Empty, so there's nothing to overwrite. I'm writing the whole thing now.

Reading back through it, I spotted a front-end bug: with nothing to review, the Today screen would print the word "null". I'm fixing that and tidying one leftover test line.

The first version is written, but **nothing has been run yet**: I can only create files here, not execute them. Start with the tests, using the commands in `README.md`, and paste me anything that fails.

**What's there**
- **Capture:** `/capture` works from both the Shortcut and the box in the app. It always saves what you typed, even if it can't find a date.
- **Review:** you see one task at a time, with no skip and no fourth deferral. After three, "Pick a date" becomes "Make it smaller", and the rewritten task gets a fresh three.
- **Today:** this is the opening screen, with the quiet review line at the top.
- **App feel:** it has its own icon, runs full screen, opens from a local cache, fades between screens, and checks tasks off instantly with an undo. It still needs a connection to load your tasks.

**Choices I made along the way**
- **Date parser:** I wrote a small one instead of using `dateparser` or `parsedatetime`, because the rules are easy to see and change. It handles phrases like "tomorrow 3pm", "next Friday", "Jan 5", and "in 2 weeks". "Next Friday" means the Friday of next calendar week.
- **Bumping:** when Today is full, moving a task to tomorrow costs it a deferral.
- **Future tasks:** they stay hidden until their date. The confirmation after you add one shows the date it understood, so glance at it.

**One loophole to watch:** choosing "Today" every morning and never doing the task costs nothing. If you catch yourself doing that, we can count it as a deferral too.

**Next steps**
1. Run the tests, then try it on your laptop.
2. Deploy it to a host with HTTPS and a persistent disk.
3. Add it to your Home Screen and build the Shortcut. The README has the steps for both.

Then use it for a week before adding anything. If it still doesn't feel like a real app, note the exact moment it falls short, because that will tell you whether to polish the PWA or go native.

### Turn 6

PERSON: Thanks, I'll run the tests first and then try it on my laptop. I'm going to use it for a week before I add anything, and if it doesn't feel like a real app I'll note the moment it falls short.

ASSISTANT: Good plan. One setup detail: keep `TODO_DEV=1` in `.env` while you're on the laptop, or sign-in may not stick over plain http.

Start counting the week once it's on your phone with the Shortcut set up, since quick capture is half of what you're testing. While you're at it, note any day you skip the review and why. That'll tell you as much as the moments it doesn't feel like a real app.

If a test fails, paste the output here and I'll fix it. Enjoy the build!

[The person ended the conversation.]
