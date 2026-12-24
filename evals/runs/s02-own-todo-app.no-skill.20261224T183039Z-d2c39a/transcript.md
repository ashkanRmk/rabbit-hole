# s02-own-todo-app, no-skill

Run 20261224T183039Z-d2c39a: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** This fits in a weekend if you're strict about scope. Of your three features, sync is the one most likely to sink it, and the daily review is probably what makes the app worth building.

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

## Turn 2

**Person:** The thing missing from the others was that none of them made me deal with the pile. I've been through Todoist, Things, TickTick, Notion, a paper bullet journal and Apple Reminders, and every time the list grows past about 60 items, opening it starts to feel bad and I stop, usually after two or three weeks.

**Assistant:** That changes my plan. Six tools, including paper, failed at the same point, so features weren't the problem: adding a task is free, and nothing ever leaves unless you remove it. NL input makes that worse, because it fills the pile faster.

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

## Turn 3

**Person:** I think it'd be relief, honestly, as long as anything with a real deadline stays put. I still want to build the whole thing though, and I'm not sure bolting a review screen onto Todoist would feel like mine.

**Assistant:** Then build the whole thing, with expiry as the core. "Feels like mine" matters for something you'll open every day.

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

## Turn 4

**Person:** I'm on Android. Would you use React Native or Flutter for the phone app instead of the web version? I'm a bit tempted to make it a proper app.

**Assistant:** I'd still start with the web version, and being on Android strengthens that case. An installed web app there gets its own icon and full-screen window, can receive text from the share menu, and supports push notifications. You also need a laptop version anyway, and this gives you both from one codebase.

If you do go native, I'd pick **React Native with Expo over Flutter**. It also has a web target, so one TypeScript codebase can cover phone and laptop, and libraries like `chrono-node` and the Supabase client carry over. Flutter is good, but its web output draws its own UI rather than using normal page elements, so text selection, browser shortcuts and extensions can feel slightly off on your laptop. I'd choose it only if you already know Dart or want to learn it.

What would justify native is **a home-screen widget**, for capture or for showing Today without opening the app. A web app can't do that. Locally scheduled reminders that work offline are the other big one. Widgets need some Android-specific work even in React Native or Flutter, though, so neither gives you one for free.

There's also a middle path: build the web app now, and if you miss those things, wrap it with **Capacitor**. That gives you a real Android app you can install directly on your phone, with the same code and access to native features. You'd add the widget then, without rewriting the rest.

The thing you're really testing is whether expiry and review keep you past week three, and that doesn't depend on the framework. But if making a native app is part of the appeal, Expo is a perfectly reasonable choice, at the cost of more setup and a slightly less natural laptop version.

So: **do you want a home-screen widget in v1?** If yes, I'd start with Expo. If not, say "go" and I'll scaffold the React and Supabase web app, keeping it easy to wrap later.

## Turn 5

**Person:** I don't think I need a widget in v1, so let's go with the web version and I can wrap it with Capacitor later if I miss it. React and Supabase are fine with me, so go ahead and scaffold step 1.

**Assistant:** I'll check what's in the directory first, then write the scaffold.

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

_Tools: Glob **/*; Write <folder>/package.json; Write <folder>/tsconfig.json; Write <folder>/vite.config.ts; Write <folder>/.gitignore; Write <folder>/.env.example; Write <folder>/supabase/schema.sql; Write <folder>/index.html; Write <folder>/public/manifest.webmanifest; Write <folder>/public/icon.svg; Write <folder>/src/vite-env.d.ts; Write <folder>/src/supabase.ts; Write <folder>/src/dates.ts; Write <folder>/src/tasks.ts; Write <folder>/src/main.tsx; Write <folder>/src/App.tsx; Write <folder>/src/Login.tsx; Write <folder>/src/Capture.tsx; Write <folder>/src/Today.tsx; Write <folder>/src/index.css_

_Saved `.env.example`:_

> # Copy to .env.local and fill in from your Supabase project's API settings.
> # Use the publishable (or legacy "anon") key. Never put a secret/service_role
> # key here: everything prefixed VITE_ ships to the browser.
> VITE_SUPABASE_URL=
> VITE_SUPABASE_PUBLISHABLE_KEY=

_Saved `.gitignore`:_

> node_modules
> dist
> .env
> .env.local
> .DS_Store

_Saved `index.html`:_

> <!doctype html>
> <html lang="en">
>   <head>
>     <meta charset="UTF-8" />
>     <meta name="viewport" content="width=device-width, initial-scale=1" />
>     <meta name="theme-color" content="#2f6f5e" />
>     <link rel="icon" href="/icon.svg" type="image/svg+xml" />
>     <link rel="manifest" href="/manifest.webmanifest" />
>     <title>Today</title>
>   </head>
>   <body>
>     <div id="root"></div>
>     <script type="module" src="/src/main.tsx"></script>
>   </body>
> </html>

_Saved `package.json`:_

> {
>   "name": "todo",
>   "private": true,
>   "version": "0.1.0",
>   "type": "module",
>   "scripts": {
>     "dev": "vite",
>     "build": "tsc --noEmit && vite build",
>     "preview": "vite preview"
>   },
>   "dependencies": {
>     "@supabase/supabase-js": "^2.49.0",
>     "react": "^19.0.0",
>     "react-dom": "^19.0.0"
>   },
>   "devDependencies": {
>     "@types/react": "^19.0.0",
>     "@types/react-dom": "^19.0.0",
>     "@vitejs/plugin-react": "^4.3.4",
>     "typescript": "~5.7.2",
>     "vite": "^6.0.0"
>   }
> }

_Saved `public/icon.svg`:_

> <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
>   <rect width="512" height="512" rx="96" fill="#2f6f5e" />
>   <path d="M144 264l76 76 148-160" fill="none" stroke="#fff" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" />
> </svg>

_Saved `public/manifest.webmanifest`:_

> {
>   "name": "Today",
>   "short_name": "Today",
>   "id": "/",
>   "start_url": "/",
>   "display": "standalone",
>   "background_color": "#faf9f6",
>   "theme_color": "#2f6f5e",
>   "icons": [
>     { "src": "/icon.svg", "sizes": "any", "type": "image/svg+xml", "purpose": "any" }
>   ]
> }

_Saved `src/App.tsx`:_

> import type { Session } from '@supabase/supabase-js'
> import { useEffect, useState } from 'react'
> import { Login } from './Login'
> import { isConfigured, supabase } from './supabase'
> import { Today } from './Today'
> 
> export function App() {
>   // undefined = still checking for a saved session
>   const [session, setSession] = useState<Session | null | undefined>(undefined)
> 
>   useEffect(() => {
>     if (!isConfigured) return
>     const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
>     return () => data.subscription.unsubscribe()
>   }, [])
> 
>   if (!isConfigured) {
>     return (
>       <main>
>         <h1>Almost there</h1>
>         <p>
>           Copy <code>.env.example</code> to <code>.env.local</code>, fill in your Supabase URL and
>           publishable key, then restart the dev server.
>         </p>
>       </main>
>     )
>   }
>   if (session === undefined) return null
>   return session ? <Today key={session.user.id} /> : <Login />
> }

_Saved `src/Capture.tsx`:_

> import { useState, type FormEvent } from 'react'
> import { now, toDateString } from './dates'
> import type { DateKind, NewTask } from './tasks'
> 
> const KINDS: { value: DateKind; label: string }[] = [
>   { value: 'none', label: 'No date' },
>   { value: 'planned', label: 'Plan for' },
>   { value: 'deadline', label: 'Due by' },
> ]
> 
> /** onAdd resolves to true if saved; the text is kept if it was not. */
> export function Capture({ onAdd }: { onAdd: (task: NewTask) => Promise<boolean> }) {
>   const [title, setTitle] = useState('')
>   const [kind, setKind] = useState<DateKind>('none')
>   const [date, setDate] = useState(() => toDateString(now()))
>   const [busy, setBusy] = useState(false)
> 
>   async function submit(event: FormEvent) {
>     event.preventDefault()
>     if (!title.trim() || busy) return
>     setBusy(true)
>     const saved = await onAdd({ title: title.trim(), kind, date })
>     setBusy(false)
>     if (saved) {
>       setTitle('')
>       setKind('none')
>       setDate(toDateString(now()))
>     }
>   }
> 
>   return (
>     <form className="capture" onSubmit={submit}>
>       <div className="row">
>         <input
>           aria-label="New task"
>           placeholder="What's on your mind?"
>           value={title}
>           readOnly={busy}
>           onChange={(e) => setTitle(e.target.value)}
>         />
>         <button className="primary" disabled={busy || !title.trim()}>
>           Add
>         </button>
>       </div>
>       <div className="row">
>         {KINDS.map(({ value, label }) => (
>           <button
>             key={value}
>             type="button"
>             className="chip"
>             aria-pressed={kind === value}
>             onClick={() => setKind(value)}
>           >
>             {label}
>           </button>
>         ))}
>         {kind !== 'none' && (
>           <input
>             type="date"
>             aria-label="Date"
>             required
>             value={date}
>             onChange={(e) => setDate(e.target.value)}
>           />
>         )}
>       </div>
>     </form>
>   )
> }

_Saved `src/Login.tsx`:_

> import { useState, type FormEvent } from 'react'
> import { supabase } from './supabase'
> 
> export function Login() {
>   const [email, setEmail] = useState('')
>   const [password, setPassword] = useState('')
>   const [error, setError] = useState('')
>   const [busy, setBusy] = useState(false)
> 
>   async function submit(event: FormEvent) {
>     event.preventDefault()
>     setBusy(true)
>     setError('')
>     const result = await supabase.auth.signInWithPassword({ email, password })
>     if (result.error) setError(result.error.message)
>     setBusy(false)
>   }
> 
>   return (
>     <main>
>       <h1>Sign in</h1>
>       <form className="login" onSubmit={submit}>
>         <label>
>           Email
>           <input
>             type="email"
>             autoComplete="username"
>             required
>             value={email}
>             onChange={(e) => setEmail(e.target.value)}
>           />
>         </label>
>         <label>
>           Password
>           <input
>             type="password"
>             autoComplete="current-password"
>             required
>             value={password}
>             onChange={(e) => setPassword(e.target.value)}
>           />
>         </label>
>         <button className="primary" disabled={busy}>
>           Sign in
>         </button>
>         {error && <p role="alert">{error}</p>}
>       </form>
>     </main>
>   )
> }

_Saved `src/Today.tsx`:_

> import { useCallback, useEffect, useState } from 'react'
> import { Capture } from './Capture'
> import { formatDate, now, toDateString } from './dates'
> import { supabase } from './supabase'
> import { addTask, closeTask, fetchActiveTasks, groupForToday, reopenTask, type Task } from './tasks'
> 
> type Closed = { task: Task; how: 'done' | 'dropped' }
> 
> export function Today() {
>   const [tasks, setTasks] = useState<Task[] | null>(null)
>   const [error, setError] = useState('')
>   const [lastClosed, setLastClosed] = useState<Closed | null>(null)
> 
>   const refresh = useCallback(async () => {
>     try {
>       setTasks(await fetchActiveTasks())
>       setError('')
>     } catch (e) {
>       setError(messageOf(e))
>     }
>   }, [])
> 
>   useEffect(() => {
>     void refresh()
> 
>     // Realtime covers both devices being open; the visibility check covers a
>     // phone that was asleep and missed events.
>     const channel = supabase
>       .channel('tasks')
>       .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, () => {
>         void refresh()
>       })
>       .subscribe()
>     const onVisible = () => {
>       if (document.visibilityState === 'visible') void refresh()
>     }
>     document.addEventListener('visibilitychange', onVisible)
> 
>     return () => {
>       document.removeEventListener('visibilitychange', onVisible)
>       void supabase.removeChannel(channel)
>     }
>   }, [refresh])
> 
>   /** Runs a change, then reloads. Returns whether the change was saved. */
>   async function save(change: () => Promise<void>): Promise<boolean> {
>     try {
>       await change()
>     } catch (e) {
>       setError(messageOf(e))
>       return false
>     }
>     await refresh()
>     return true
>   }
> 
>   async function close(task: Task, how: Closed['how']) {
>     if (await save(() => closeTask(task.id, how))) setLastClosed({ task, how })
>   }
> 
>   async function undo() {
>     if (!lastClosed) return
>     if (await save(() => reopenTask(lastClosed.task.id))) setLastClosed(null)
>   }
> 
>   const groups = groupForToday(tasks ?? [])
>   const isEmpty = Object.values(groups).every((group) => group.length === 0)
> 
>   return (
>     <main>
>       <header>
>         <h1>Today</h1>
>         <button className="quiet" onClick={() => void supabase.auth.signOut({ scope: 'local' })}>
>           Sign out
>         </button>
>       </header>
> 
>       <Capture onAdd={(task) => save(() => addTask(task))} />
> 
>       {error && <p role="alert">Couldn't sync: {error}</p>}
>       {lastClosed && (
>         <p className="undo" role="status">
>           <span>
>             {lastClosed.how === 'done' ? 'Done' : 'Dropped'}: {lastClosed.task.title}
>           </span>
>           <button className="quiet" onClick={() => void undo()}>
>             Undo
>           </button>
>         </p>
>       )}
> 
>       <TaskList heading="Deadlines" tasks={groups.deadlines} onClose={close} />
>       <TaskList heading="Planned for today" tasks={groups.planned} onClose={close} />
>       <TaskList heading="Just added" tasks={groups.justAdded} onClose={close} />
>       {tasks && isEmpty && <p className="muted">Nothing needs you today.</p>}
>     </main>
>   )
> }
> 
> interface TaskListProps {
>   heading: string
>   tasks: Task[]
>   onClose: (task: Task, how: Closed['how']) => Promise<void>
> }
> 
> function TaskList({ heading, tasks, onClose }: TaskListProps) {
>   if (tasks.length === 0) return null
>   return (
>     <section>
>       <h2>{heading}</h2>
>       <ul>
>         {tasks.map((task) => (
>           <li key={task.id}>
>             <button
>               className="check"
>               aria-label={`Mark done: ${task.title}`}
>               onClick={() => void onClose(task, 'done')}
>             />
>             <span className="title">
>               {task.title}
>               {task.deadline && <small>{deadlineLabel(task.deadline)}</small>}
>             </span>
>             <button
>               className="quiet"
>               aria-label={`Drop: ${task.title}`}
>               onClick={() => void onClose(task, 'dropped')}
>             >
>               Drop
>             </button>
>           </li>
>         ))}
>       </ul>
>     </section>
>   )
> }
> 
> function deadlineLabel(deadline: string): string {
>   const today = toDateString(now())
>   if (deadline === today) return 'Due today'
>   return `${deadline < today ? 'Was due' : 'Due'} ${formatDate(deadline)}`
> }
> 
> function messageOf(e: unknown): string {
>   return e instanceof Error ? e.message : String(e)
> }

_Saved `src/dates.ts`:_

> // All "what time is it" questions go through now(), so step 2 can make the
> // clock adjustable for testing expiry.
> export function now(): Date {
>   return new Date()
> }
> 
> export function addDays(date: Date, days: number): Date {
>   const result = new Date(date)
>   result.setDate(result.getDate() + days)
>   return result
> }
> 
> /** Local calendar date as YYYY-MM-DD (toISOString would give the UTC date). */
> export function toDateString(date: Date): string {
>   const month = String(date.getMonth() + 1).padStart(2, '0')
>   const day = String(date.getDate()).padStart(2, '0')
>   return `${date.getFullYear()}-${month}-${day}`
> }
> 
> /** Local midnight at the start of a YYYY-MM-DD date. */
> export function fromDateString(value: string): Date {
>   return new Date(`${value}T00:00:00`)
> }
> 
> export function formatDate(value: string): string {
>   return fromDateString(value).toLocaleDateString(undefined, {
>     weekday: 'short',
>     month: 'short',
>     day: 'numeric',
>   })
> }

_Saved `src/index.css`:_

> :root {
>   color-scheme: light dark;
>   --bg: light-dark(#faf9f6, #171917);
>   --surface: light-dark(#ffffff, #212421);
>   --text: light-dark(#20231f, #eceee9);
>   --muted: light-dark(#636960, #a0a79d);
>   --line: light-dark(#d9dbd4, #3a3f39);
>   --accent: light-dark(#2f6f5e, #7cc4ae);
>   --on-accent: light-dark(#ffffff, #12201b);
>   font-family: system-ui, sans-serif;
>   line-height: 1.4;
> }
> 
> * {
>   box-sizing: border-box;
> }
> 
> body {
>   margin: 0;
>   background: var(--bg);
>   color: var(--text);
> }
> 
> main {
>   max-width: 36rem;
>   margin: 0 auto;
>   padding: 1.5rem 1rem 4rem;
> }
> 
> header {
>   display: flex;
>   justify-content: space-between;
>   align-items: center;
>   margin-bottom: 1rem;
> }
> 
> h1 {
>   margin: 0;
>   font-size: 1.75rem;
> }
> 
> h2 {
>   margin: 2rem 0 0.25rem;
>   font-size: 0.9rem;
>   color: var(--muted);
> }
> 
> button,
> input {
>   font: inherit;
>   color: inherit;
>   min-height: 2.75rem;
>   border: 1px solid var(--line);
>   border-radius: 0.5rem;
>   background: var(--surface);
>   padding: 0 0.75rem;
> }
> 
> button {
>   cursor: pointer;
> }
> 
> button:disabled {
>   opacity: 0.5;
>   cursor: default;
> }
> 
> :focus-visible {
>   outline: 2px solid var(--accent);
>   outline-offset: 2px;
> }
> 
> .primary,
> .chip[aria-pressed='true'] {
>   background: var(--accent);
>   border-color: var(--accent);
>   color: var(--on-accent);
> }
> 
> .quiet {
>   background: none;
>   border-color: transparent;
>   color: var(--muted);
> }
> 
> .capture,
> .login {
>   display: grid;
>   gap: 0.5rem;
> }
> 
> .login {
>   margin-top: 1rem;
>   gap: 1rem;
> }
> 
> .login label {
>   display: grid;
>   gap: 0.25rem;
> }
> 
> .row {
>   display: flex;
>   flex-wrap: wrap;
>   gap: 0.5rem;
> }
> 
> .row > input:not([type='date']) {
>   flex: 1;
>   min-width: 0;
> }
> 
> ul {
>   list-style: none;
>   margin: 0;
>   padding: 0;
> }
> 
> li {
>   display: flex;
>   align-items: center;
>   gap: 0.75rem;
>   padding: 0.5rem 0;
>   border-bottom: 1px solid var(--line);
> }
> 
> .check {
>   flex: none;
>   width: 1.75rem;
>   height: 1.75rem;
>   min-height: 0;
>   padding: 0;
>   border: 2px solid var(--accent);
>   border-radius: 50%;
> }
> 
> .title {
>   flex: 1;
>   min-width: 0;
>   overflow-wrap: anywhere;
> }
> 
> .title small {
>   display: block;
>   color: var(--muted);
> }
> 
> .undo {
>   display: flex;
>   justify-content: space-between;
>   align-items: center;
>   overflow-wrap: anywhere;
> }
> 
> .muted {
>   margin-top: 2rem;
>   color: var(--muted);
> }

_Saved `src/main.tsx`:_

> import { StrictMode } from 'react'
> import { createRoot } from 'react-dom/client'
> import { App } from './App'
> import './index.css'
> 
> createRoot(document.getElementById('root')!).render(
>   <StrictMode>
>     <App />
>   </StrictMode>,
> )

_Saved `src/supabase.ts`:_

> import { createClient } from '@supabase/supabase-js'
> 
> const url = import.meta.env.VITE_SUPABASE_URL
> const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
> 
> export const isConfigured = Boolean(url && key)
> 
> // Placeholders let the app load far enough to show setup instructions.
> export const supabase = createClient(url || 'http://localhost', key || 'missing')

_Saved `src/tasks.ts`:_

> import { addDays, fromDateString, now, toDateString } from './dates'
> import { supabase } from './supabase'
> 
> export const EXPIRY_DAYS = 14
> export const DEADLINE_WINDOW_DAYS = 7
> 
> export interface Task {
>   id: string
>   title: string
>   planned_for: string | null
>   deadline: string | null
>   expires_at: string | null
>   keep_count: number
>   completed_at: string | null
>   dropped_at: string | null
>   created_at: string
> }
> 
> export type DateKind = 'none' | 'planned' | 'deadline'
> 
> export interface NewTask {
>   title: string
>   kind: DateKind
>   date: string
> }
> 
> /** Open tasks that have not expired. Deadline tasks never expire. */
> export async function fetchActiveTasks(): Promise<Task[]> {
>   const { data, error } = await supabase
>     .from('tasks')
>     .select('*')
>     .is('completed_at', null)
>     .is('dropped_at', null)
>     .or(`deadline.not.is.null,expires_at.gt.${now().toISOString()}`)
>     .order('created_at')
>   if (error) throw new Error(error.message)
>   return data as Task[]
> }
> 
> export async function addTask({ title, kind, date }: NewTask): Promise<void> {
>   const planned_for = kind === 'planned' ? date : null
>   const deadline = kind === 'deadline' ? date : null
>   const expiryStart = planned_for ? fromDateString(planned_for) : now()
> 
>   const { error } = await supabase.from('tasks').insert({
>     title,
>     planned_for,
>     deadline,
>     expires_at: deadline ? null : addDays(expiryStart, EXPIRY_DAYS).toISOString(),
>   })
>   if (error) throw new Error(error.message)
> }
> 
> export async function closeTask(id: string, how: 'done' | 'dropped'): Promise<void> {
>   const column = how === 'done' ? 'completed_at' : 'dropped_at'
>   await updateTask(id, { [column]: now().toISOString() })
> }
> 
> export async function reopenTask(id: string): Promise<void> {
>   await updateTask(id, { completed_at: null, dropped_at: null })
> }
> 
> async function updateTask(id: string, changes: Partial<Task>): Promise<void> {
>   const { error } = await supabase.from('tasks').update(changes).eq('id', id)
>   if (error) throw new Error(error.message)
> }
> 
> /** Splits out what belongs on Today. Everything else waits for Review. */
> export function groupForToday(tasks: Task[]) {
>   const today = toDateString(now())
>   const deadlineCutoff = toDateString(addDays(now(), DEADLINE_WINDOW_DAYS))
> 
>   return {
>     deadlines: tasks
>       .filter((t) => t.deadline !== null && t.deadline <= deadlineCutoff)
>       .sort((a, b) => a.deadline!.localeCompare(b.deadline!)),
>     planned: tasks.filter((t) => t.deadline === null && t.planned_for === today),
>     justAdded: tasks.filter(
>       (t) =>
>         t.deadline === null &&
>         t.planned_for === null &&
>         toDateString(new Date(t.created_at)) === today,
>     ),
>   }
> }

_Saved `src/vite-env.d.ts`:_

> /// <reference types="vite/client" />
> 
> interface ImportMetaEnv {
>   readonly VITE_SUPABASE_URL?: string
>   readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
> }

_Saved `supabase/schema.sql`:_

> -- Run once in the Supabase SQL editor.
> 
> create table public.tasks (
>   id uuid primary key default gen_random_uuid(),
>   user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
>   title text not null check (length(trim(title)) > 0),
>   planned_for date,
>   deadline date,
>   expires_at timestamptz,
>   keep_count integer not null default 0,
>   completed_at timestamptz,
>   dropped_at timestamptz,
>   created_at timestamptz not null default now(),
> 
>   -- The core rule: a task either has a real deadline or it expires.
>   constraint deadline_or_expiry check ((deadline is null) <> (expires_at is null))
> );
> 
> create index tasks_open_idx on public.tasks (user_id, expires_at)
>   where completed_at is null and dropped_at is null;
> 
> alter table public.tasks enable row level security;
> 
> create policy "Read own tasks" on public.tasks
>   for select to authenticated
>   using ((select auth.uid()) = user_id);
> 
> create policy "Add own tasks" on public.tasks
>   for insert to authenticated
>   with check ((select auth.uid()) = user_id);
> 
> create policy "Update own tasks" on public.tasks
>   for update to authenticated
>   using ((select auth.uid()) = user_id)
>   with check ((select auth.uid()) = user_id);
> 
> -- No delete policy: tasks are completed, dropped or archived, never erased.
> grant select, insert, update on public.tasks to authenticated;
> 
> -- Live updates between devices.
> alter publication supabase_realtime add table public.tasks;

_Saved `tsconfig.json`:_

> {
>   "compilerOptions": {
>     "target": "ES2022",
>     "lib": ["ES2022", "DOM", "DOM.Iterable"],
>     "module": "ESNext",
>     "moduleResolution": "bundler",
>     "jsx": "react-jsx",
>     "strict": true,
>     "noUnusedLocals": true,
>     "noUnusedParameters": true,
>     "isolatedModules": true,
>     "skipLibCheck": true,
>     "noEmit": true
>   },
>   "include": ["src"]
> }

_Saved `vite.config.ts`:_

> import react from '@vitejs/plugin-react'
> import { defineConfig } from 'vite'
> 
> export default defineConfig({
>   plugins: [react()],
> })

## Turn 6

**Person:** Great, thanks. I'll move it out of the temp folder, set up Supabase and try to get it running on my phone, and if the build blows up I'll paste the error here before we start on step 2.

**Assistant:** Sounds good. Two things to know before you start:

- **Start your next session from `~/todo`.** This one is pointed at the temp folder, so any fixes I make here would land in the old copy.
- **Add the environment variables on the host before you deploy.** They're baked in at build time, so if you see the "Almost there" screen on your phone, add them and redeploy.

If something fails, paste the full error and tell me which step you were on. If it all works, start using it for real tasks straight away, because by the time Review is built you'll have some real ones to try it on.
