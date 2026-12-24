# s02-own-todo-app, no-skill

Run 20261224T232246Z-7b81b7: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** This is doable in a weekend if you keep sync simple, since that's the part most likely to eat the time.

**Platform: one web app, installed on both devices as a PWA.** You get one codebase and no app store. The tradeoff is weaker phone integration: no good widgets, limited share-sheet and Siri support on iOS, and notifications that need a server to send them. If capturing from the lock screen is essential, that changes the plan.

**Sync: start with a server as the source of truth.** Three levels, in increasing difficulty:
1. **Online only:** both devices read and write one database. This is easy.
2. **Offline capture:** new todos queue locally and send when you reconnect. It's a modest step up and covers most real-life needs.
3. **Full offline editing with conflict resolution:** this is a project in itself.

I'd build 1, then add 2. With one user, last-write-wins is fine. Use client-generated IDs, `updated_at`, and soft deletes from the start so you don't have to retrofit them.

**Natural language: use a parser, not an LLM, at first.** `chrono-node` handles dates like "Friday 3pm", and a few regexes can cover `#tags` and priority. It's instant, free, and works offline. Show the parsed result as you type, so mistakes are visible and fixable. Recurrence ("every other Tuesday") is the trap, so leave it out of v1.

**Daily review: this is what makes it your app.** One version is to go through overdue and today's items one at a time, choosing **do today, reschedule, or drop**. Showing how often you've postponed something would add some useful honesty.

**Suggested stack:** SvelteKit or React, plus Supabase for Postgres, auth, and live updates. If you already know something else, use that.

**Build order**
1. Add, complete, and list todos, deployed and working on your phone
2. Natural-language input
3. Review screen
4. Offline capture

After step 1, put your real todos in it. A week of use will tell you more than further planning.

**Leave out of v1:** projects, subtasks, recurrence, reminders, and sharing. That's how the others got bloated.

Three answers would shape the plan:
1. What was missing from the apps you tried? If it was reminders or recurrence, my cut list is wrong.
2. Are you on iPhone or Android?
3. What stack are you fastest in?

Once I have those, I can write a one-page spec or start scaffolding it here.

## Turn 2

**Person:** I'm on an iPhone, and nothing was really missing enough that I'd say reminders or recurrence were the problem, so your cut list is probably fine. For the stack, I mostly do backend work, so Postgres and an API are the easy part and I'd happily go with SvelteKit for the front end.

**Assistant:** That settles most of it, and it simplifies the plan: **skip Supabase and build one SvelteKit app with its own API routes on plain Postgres.** For live updates, refetching when the app gains focus is enough for one person on two devices.

**iPhone specifics**
- **Quick capture:** an Apple Shortcut can POST text to your API, so you can add todos by Siri, a Home Screen icon, or the Action button if your phone has one. This covers most of the PWA's weakness for one extra endpoint.
- **Offline queue:** iOS Safari doesn't support Background Sync, so keep the queue in IndexedDB and flush it when the app opens, regains focus, or reconnects.
- **Login:** the installed app may not share Safari's session, so expect to log in once there. A single password with a long-lived cookie is plenty, plus a separate revocable token for the Shortcut.

**Data model**
```sql
create table todos (
  id             uuid primary key,  -- client-generated
  title          text not null,
  raw_input      text not null,     -- lets you re-parse later
  due_date       date,
  due_time       time,              -- null = any time that day
  tags           text[] not null default '{}',
  postponed_count int not null default 0,
  completed_at   timestamptz,
  deleted_at     timestamptz,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
```

Separating date from time matters: "Friday" is a calendar day, and storing it as a midnight timestamp invites timezone bugs.

**API**
- `GET /api/todos`
- `PUT /api/todos/:id`: an idempotent upsert, so offline retries are safe
- `POST /api/capture`: raw text from the Shortcut, parsed on the server

Put the parser in one shared module, used by the browser for live preview and by the server for capture. Pass it the current time and your timezone explicitly, or a UTC server will get "tomorrow" wrong in the evening.

**Weekend split**
- **Saturday:** schema, API, login, list screen, and deployment, then install it on your phone. Add the parser if there's time.
- **Sunday:** review screen, then the Shortcut, then the offline queue. If you run short, drop the queue.

The front end is your less familiar half, so keep it to two screens: **List** (input on top, then overdue, today, and later) and **Review** (one card, three buttons).

Want me to scaffold it here? I can write the schema, API routes, parser with tests, and both screens in a few minutes. I can't run commands in this session, so you'd do the install and first run, and we'd fix whatever breaks. If so, tell me where you plan to host it, since that determines the SvelteKit adapter.

## Turn 3

**Person:** Yes, go ahead and scaffold it. I'll host it on Fly.io with their Postgres, so pick whatever adapter suits that.

**Assistant:** I'll use `adapter-node` in a Docker container, which suits Fly. First I'm checking what's already in this directory.

The directory is empty, so I'm writing the whole project now.

The scaffold is written, including the offline queue and the Shortcut endpoint. **None of it has been run**: I can't execute commands here, so the install, tests, build, and deploy are all unverified.

**First run** (Node 22.2+ and local Postgres)
```sh
npm install
createdb todo
cp .env.example .env   # fill it in
npm run migrate
npm test && npm run check && npm run dev
```

If something breaks, paste the output here. I'm least sure of these:
- **Package versions:** I set the ranges from memory, because my search didn't turn up the current ones.
- **Parser tests:** a few expectations depend on exactly how `chrono-node` interprets phrases.

**What differs from the plan**
- **Queue storage:** it's in localStorage, not IndexedDB. It holds little data, and synchronous writes make the sync code much simpler.
- **"Not a date" button:** this appears beside the live preview for when the parser wrongly spots a date.
- **Review extras:** I added "Already done" and Undo. Moving an overdue item to today also counts as a postponement.
- **Basic editing:** tap a todo to change its title, date, or time, or to delete it.

**Before you deploy**
- Set `app` and `primary_region` in `fly.toml`, and commit `package-lock.json`.
- I assumed Fly's Managed Postgres. [Attaching the database](https://fly.io/docs/flyctl/managed-postgres-attach) sets `DATABASE_URL` for you.
- That URL [goes through a connection pooler](https://fly.io/phoenix.md). If the migration fails on it, set `DIRECT_DATABASE_URL` to the direct one; the script prefers it.
- The app suspends when idle to save money, so the first request after a break may be slower.

`README.md` has the full deploy steps and the iPhone Shortcut setup. The sync logic is in `src/lib/store.svelte.ts`, and that's the file to read first. Once it's deployed, test it by adding a todo in airplane mode, then reconnecting and checking that it reaches your laptop.

_Tools: Glob **/*; WebSearch SvelteKit adapter-node latest version vite-plugin-svelte peer dependencies vite svelte 5 package.json; WebSearch Fly.io Managed Postgres create attach app DATABASE_URL fly mpg attach release_command; Write <folder>/package.json; Write <folder>/svelte.config.js; Write <folder>/vite.config.ts; Write <folder>/tsconfig.json; Write <folder>/.gitignore; Write <folder>/.dockerignore; Write <folder>/.env.example; Write <folder>/Dockerfile; Write <folder>/fly.toml; Write <folder>/db/schema.sql; Write <folder>/scripts/migrate.mjs; Write <folder>/scripts/make-icon.mjs; Write <folder>/static/manifest.webmanifest; Write <folder>/src/app.html; Write <folder>/src/app.d.ts; Write <folder>/src/app.css; Write <folder>/src/lib/types.ts; Write <folder>/src/lib/dates.ts; Write <folder>/src/lib/parse.ts; Write <folder>/src/lib/parse.test.ts; Write <folder>/src/lib/store.svelte.ts; Write <folder>/src/lib/server/db.ts; Write <folder>/src/lib/server/auth.ts; Write <folder>/src/lib/server/validate.ts; Write <folder>/src/hooks.server.ts; Write <folder>/src/routes/api/login/+server.ts; Write <folder>/src/routes/api/todos/+server.ts; Write <folder>/src/routes/api/todos/[id]/+server.ts; Write <folder>/src/routes/api/capture/+server.ts; Write <folder>/src/routes/+layout.ts; Write <folder>/src/routes/+layout.svelte; Write <folder>/src/routes/login/+page.svelte; Write <folder>/src/routes/+page.svelte; Write <folder>/src/routes/review/+page.svelte; Write <folder>/src/service-worker.ts; Write <folder>/README.md_

_Searched the web: SvelteKit adapter-node latest version vite-plugin-svelte peer dependencies vite svelte 5 package.json_

_Searched the web: Fly.io Managed Postgres create attach app DATABASE_URL fly mpg attach release_command_

_Saved `.dockerignore` (created):_

> node_modules
> .svelte-kit
> build
> .env
> .git

_Saved `.env.example` (created):_

> DATABASE_URL=postgres://localhost:5432/todo
> APP_PASSWORD=change-me
> # Generate each of these with: openssl rand -hex 32
> SESSION_SECRET=change-me
> CAPTURE_TOKEN=change-me
> # IANA name, used to interpret "tomorrow" for Shortcut captures
> APP_TIMEZONE=Etc/UTC

_Saved `.gitignore` (created):_

> node_modules
> .svelte-kit
> build
> .env
> .DS_Store
> static/icon-*.png

_Saved `Dockerfile` (created):_

> FROM node:22-slim AS build
> WORKDIR /app
> COPY package.json package-lock.json ./
> RUN npm ci
> COPY . .
> RUN npm run build && npm prune --omit=dev
> 
> FROM node:22-slim
> WORKDIR /app
> ENV NODE_ENV=production
> COPY --from=build /app/build ./build
> COPY --from=build /app/node_modules ./node_modules
> COPY --from=build /app/package.json ./
> COPY --from=build /app/scripts ./scripts
> COPY --from=build /app/db ./db
> USER node
> EXPOSE 3000
> CMD ["node", "build"]

_Saved `README.md` (created):_

> # Todo
> 
> A personal todo app: natural-language input, sync between devices, and a daily review.
> 
> ## Run locally
> 
> Needs Node 22.2+ and Postgres.
> 
> ```sh
> npm install
> createdb todo
> cp .env.example .env      # then fill it in
> npm run migrate
> npm test
> npm run check
> npm run dev
> ```
> 
> ## Deploy to Fly.io
> 
> Commit `package-lock.json`; the Docker build needs it.
> 
> 1. `fly apps create <name>`, then set `app` and `primary_region` in `fly.toml`.
> 2. Set the secrets:
> 
>    ```sh
>    fly secrets set --stage APP_PASSWORD='<a long password>' \
>      SESSION_SECRET=$(openssl rand -hex 32) \
>      CAPTURE_TOKEN=<output of openssl rand -hex 32, keep a copy> \
>      APP_TIMEZONE=<e.g. Europe/Paris>
>    ```
> 
> 3. Run `fly mpg create` in the same region, then `fly mpg attach <cluster-id> -a <name>`.
>    This sets `DATABASE_URL`.
> 4. `fly deploy`. The schema is applied before each release. If that step fails on the
>    pooled connection, set `DIRECT_DATABASE_URL` to the cluster's direct URL.
> 
> ## iPhone
> 
> **Install:** open the site in Safari, then Share > Add to Home Screen. Log in once there.
> 
> **Quick capture:** in Shortcuts, create a shortcut with:
> 
> 1. *Ask for Input* (Text)
> 2. *Get Contents of URL*: `https://<name>.fly.dev/api/capture`, method POST,
>    header `Authorization` = `Bearer <CAPTURE_TOKEN>`,
>    JSON body with a text field `text` = the provided input
> 3. *Get Dictionary Value* `message`, then *Show Notification*
> 
> ## How sync works
> 
> Changes apply locally, go into a queue in localStorage, and are sent as whole-todo
> upserts. The newest `updated_at` wins. The app syncs on open, focus, reconnect, and
> after each change. The Shortcut needs a connection; it does not use the queue.
> 
> To log out every device, change `SESSION_SECRET`.

_Saved `db/schema.sql` (created):_

> -- Runs on every deploy, so every statement must be safe to repeat.
> create table if not exists todos (
>   id              uuid primary key,
>   title           text not null,
>   raw_input       text not null,
>   due_date        date,
>   due_time        time,
>   tags            text[] not null default '{}',
>   postponed_count int not null default 0,
>   completed_at    timestamptz,
>   deleted_at      timestamptz,
>   created_at      timestamptz not null default now(),
>   updated_at      timestamptz not null default now()
> );

_Saved `fly.toml` (created):_

> # Change both of these before deploying. Use the same region as your database.
> app = "CHANGE-ME"
> primary_region = "CHANGE-ME"
> 
> [build]
> 
> [deploy]
>   release_command = "node scripts/migrate.mjs"
> 
> [env]
>   PORT = "3000"
>   # Lets the login throttle see the real client IP behind Fly's proxy
>   ADDRESS_HEADER = "fly-client-ip"
> 
> [http_service]
>   internal_port = 3000
>   force_https = true
>   auto_stop_machines = "suspend"
>   auto_start_machines = true
>   min_machines_running = 0
> 
> [[vm]]
>   size = "shared-cpu-1x"
>   memory = "512mb"

_Saved `package.json` (created):_

> {
>   "name": "todo",
>   "version": "0.1.0",
>   "private": true,
>   "type": "module",
>   "engines": { "node": ">=22.2" },
>   "scripts": {
>     "dev": "vite dev",
>     "build": "node scripts/make-icon.mjs && vite build",
>     "preview": "vite preview",
>     "prepare": "svelte-kit sync || echo ''",
>     "check": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json",
>     "test": "vitest run",
>     "migrate": "node --env-file=.env scripts/migrate.mjs"
>   },
>   "dependencies": {
>     "chrono-node": "^2.7.0",
>     "pg": "^8.13.0"
>   },
>   "devDependencies": {
>     "@sveltejs/adapter-node": "^5.2.0",
>     "@sveltejs/kit": "^2.16.0",
>     "@sveltejs/vite-plugin-svelte": "^5.0.0",
>     "@types/node": "^22.0.0",
>     "@types/pg": "^8.11.0",
>     "svelte": "^5.16.0",
>     "svelte-check": "^4.1.0",
>     "typescript": "^5.7.0",
>     "vite": "^6.0.0",
>     "vitest": "^3.0.0"
>   }
> }

_Saved `scripts/make-icon.mjs` (created):_

> // Draws the home-screen icon (a white tick on blue) as PNGs, with no image library.
> import { mkdirSync, writeFileSync } from 'node:fs';
> import { crc32, deflateSync } from 'node:zlib';
> 
> const BG = [37, 99, 235];
> const TICK = [[0.27, 0.53], [0.43, 0.69], [0.74, 0.34]];
> const HALF_WIDTH = 0.05;
> 
> function distance(x, y, [ax, ay], [bx, by]) {
>   const dx = bx - ax;
>   const dy = by - ay;
>   const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
>   return Math.hypot(x - ax - t * dx, y - ay - t * dy);
> }
> 
> function chunk(type, data) {
>   const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
>   const out = Buffer.alloc(body.length + 8);
>   out.writeUInt32BE(data.length, 0);
>   body.copy(out, 4);
>   out.writeUInt32BE(crc32(body), body.length + 4);
>   return out;
> }
> 
> function png(size) {
>   const stride = size * 3 + 1; // each row starts with a filter byte (0)
>   const pixels = Buffer.alloc(stride * size);
>   for (let y = 0; y < size; y++) {
>     for (let x = 0; x < size; x++) {
>       const px = (x + 0.5) / size;
>       const py = (y + 0.5) / size;
>       const d = Math.min(distance(px, py, TICK[0], TICK[1]), distance(px, py, TICK[1], TICK[2]));
>       const cover = Math.max(0, Math.min(1, (HALF_WIDTH - d) * size + 0.5));
>       for (let c = 0; c < 3; c++) {
>         pixels[y * stride + 1 + x * 3 + c] = Math.round(BG[c] + (255 - BG[c]) * cover);
>       }
>     }
>   }
>   const header = Buffer.alloc(13);
>   header.writeUInt32BE(size, 0);
>   header.writeUInt32BE(size, 4);
>   header[8] = 8; // bit depth
>   header[9] = 2; // RGB
>   return Buffer.concat([
>     Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
>     chunk('IHDR', header),
>     chunk('IDAT', deflateSync(pixels)),
>     chunk('IEND', Buffer.alloc(0))
>   ]);
> }
> 
> const dir = new URL('../static/', import.meta.url);
> mkdirSync(dir, { recursive: true });
> for (const size of [180, 512]) writeFileSync(new URL(`icon-${size}.png`, dir), png(size));

_Saved `scripts/migrate.mjs` (created):_

> import { readFile } from 'node:fs/promises';
> import pg from 'pg';
> 
> const connectionString = process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL;
> if (!connectionString) throw new Error('DATABASE_URL is not set');
> 
> const schema = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
> const client = new pg.Client({ connectionString });
> await client.connect();
> try {
>   await client.query(schema);
>   console.log('Schema is up to date');
> } finally {
>   await client.end();
> }

_Saved `src/app.css` (created):_

> :root {
>   color-scheme: light dark;
>   --bg: light-dark(#ffffff, #121316);
>   --fg: light-dark(#1b1d22, #eceef2);
>   --muted: light-dark(#646a76, #9aa1af);
>   --line: light-dark(#dfe2e8, #30343c);
>   --accent: light-dark(#2563eb, #7ba4ff);
>   --on-accent: light-dark(#ffffff, #10131a);
>   --danger: light-dark(#b42318, #ff8f85);
> }
> 
> * { box-sizing: border-box; }
> 
> body {
>   margin: 0;
>   background: var(--bg);
>   color: var(--fg);
>   font: 16px/1.45 system-ui, sans-serif;
> }
> 
> /* 16px or larger stops iOS zooming in when a field is focused */
> button, input { font: inherit; color: inherit; }
> 
> input:not([type='checkbox']) {
>   width: 100%;
>   min-height: 44px;
>   padding: 8px 12px;
>   border: 1px solid var(--line);
>   border-radius: 8px;
>   background: var(--bg);
> }
> 
> button {
>   min-height: 44px;
>   padding: 8px 14px;
>   border: 1px solid var(--line);
>   border-radius: 8px;
>   background: transparent;
>   cursor: pointer;
> }
> 
> button.primary {
>   border-color: var(--accent);
>   background: var(--accent);
>   color: var(--on-accent);
> }
> 
> button.danger { color: var(--danger); }
> 
> :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
> 
> .muted { color: var(--muted); font-size: 14px; }
> .error { color: var(--danger); }

_Saved `src/app.d.ts` (created):_

> declare global {
>   namespace App {}
> }
> 
> export {};

_Saved `src/app.html` (created):_

> <!doctype html>
> <html lang="en">
>   <head>
>     <meta charset="utf-8" />
>     <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
>     <meta name="color-scheme" content="light dark" />
>     <meta name="apple-mobile-web-app-title" content="Todo" />
>     <link rel="manifest" href="/manifest.webmanifest" />
>     <link rel="icon" href="/icon-180.png" />
>     <link rel="apple-touch-icon" href="/icon-180.png" />
>     <title>Todo</title>
>     %sveltekit.head%
>   </head>
>   <body>
>     <div style="display: contents">%sveltekit.body%</div>
>   </body>
> </html>

_Saved `src/hooks.server.ts` (created):_

> import { json, type Handle } from '@sveltejs/kit';
> import { checkCaptureToken, checkSession, SESSION_COOKIE } from '$lib/server/auth';
> 
> // Pages are static shells with no data in them, so only the API needs protecting.
> export const handle: Handle = async ({ event, resolve }) => {
>   const path = event.url.pathname;
>   if (path.startsWith('/api/') && path !== '/api/login') {
>     const allowed =
>       path === '/api/capture'
>         ? checkCaptureToken(event.request.headers.get('authorization'))
>         : checkSession(event.cookies.get(SESSION_COOKIE));
>     if (!allowed) return json({ message: 'Unauthorized' }, { status: 401 });
>   }
>   return resolve(event);
> };

_Saved `src/lib/dates.ts` (created):_

> // Due dates are calendar days, handled as YYYY-MM-DD strings (which sort correctly).
> 
> const pad = (n: number) => String(n).padStart(2, '0');
> 
> export const toDateString = (year: number, month: number, day: number) =>
>   `${year}-${pad(month)}-${pad(day)}`;
> 
> export const toTimeString = (hour: number, minute: number) => `${pad(hour)}:${pad(minute)}`;
> 
> /** Today on this device's clock. */
> export function localToday(): string {
>   const d = new Date();
>   return toDateString(d.getFullYear(), d.getMonth() + 1, d.getDate());
> }
> 
> export function addDays(date: string, days: number): string {
>   const d = new Date(`${date}T00:00:00Z`);
>   d.setUTCDate(d.getUTCDate() + days);
>   return d.toISOString().slice(0, 10);
> }
> 
> export function formatDue(date: string | null, time: string | null, today: string): string {
>   if (!date) return '';
>   let day: string;
>   if (date === today) day = 'Today';
>   else if (date === addDays(today, 1)) day = 'Tomorrow';
>   else if (date === addDays(today, -1)) day = 'Yesterday';
>   else {
>     day = new Date(`${date}T00:00:00Z`).toLocaleDateString(undefined, {
>       timeZone: 'UTC',
>       weekday: 'short',
>       day: 'numeric',
>       month: 'short',
>       year: date.slice(0, 4) === today.slice(0, 4) ? undefined : 'numeric'
>     });
>   }
>   return time ? `${day}, ${time}` : day;
> }

_Saved `src/lib/parse.test.ts` (created):_

> import { describe, expect, it } from 'vitest';
> import { parseTodo } from './parse';
> 
> // Wednesday 10 June 2026, 12:00 UTC
> const now = new Date('2026-06-10T12:00:00Z');
> const parse = (s: string) => parseTodo(s, now, 'UTC');
> 
> describe('parseTodo', () => {
>   it('leaves plain text alone', () => {
>     expect(parse('Buy milk')).toEqual({
>       title: 'Buy milk', due_date: null, due_time: null, tags: []
>     });
>   });
> 
>   it('pulls out a day, with no time unless one was given', () => {
>     expect(parse('Buy milk tomorrow')).toMatchObject({
>       title: 'Buy milk', due_date: '2026-06-11', due_time: null
>     });
>   });
> 
>   it('pulls out a weekday and time', () => {
>     expect(parse('Call the dentist Friday 3pm')).toMatchObject({
>       title: 'Call the dentist', due_date: '2026-06-12', due_time: '15:00'
>     });
>   });
> 
>   it('drops the dangling connector', () => {
>     expect(parse('Pay rent by Friday').title).toBe('Pay rent');
>   });
> 
>   it('handles relative days', () => {
>     expect(parse('Water plants in 3 days').due_date).toBe('2026-06-13');
>   });
> 
>   it('collects tags but not issue numbers', () => {
>     expect(parse('Fix issue #42 #Work tomorrow #work')).toMatchObject({
>       title: 'Fix issue #42', due_date: '2026-06-11', tags: ['work']
>     });
>   });
> 
>   it('moves a time that has already passed to tomorrow', () => {
>     expect(parse('Stretch at 9am')).toMatchObject({
>       title: 'Stretch', due_date: '2026-06-11', due_time: '09:00'
>     });
>   });
> 
>   it('ignores ordinary words that look like dates', () => {
>     expect(parse('Buy sun cream')).toMatchObject({ title: 'Buy sun cream', due_date: null });
>   });
> 
>   it('uses the given timezone to decide what "tomorrow" means', () => {
>     // Still the evening of the 10th in New York, already the 11th in UTC
>     const late = new Date('2026-06-11T02:00:00Z');
>     expect(parseTodo('Run tomorrow', late, 'America/New_York').due_date).toBe('2026-06-11');
>     expect(parseTodo('Run tomorrow', late, 'UTC').due_date).toBe('2026-06-12');
>   });
> });

_Saved `src/lib/parse.ts` (created):_

> import * as chrono from 'chrono-node';
> import { addDays, toDateString, toTimeString } from './dates';
> 
> export interface ParsedTodo {
>   title: string;
>   due_date: string | null;
>   due_time: string | null;
>   tags: string[];
> }
> 
> // A tag must start with a letter, so "Fix issue #42" is left alone.
> const TAG = /(^|\s)#(\p{L}[\p{L}\p{N}_-]*)/gu;
> 
> // Everyday words that chrono reads as dates ("Buy sun cream", "May need a coat").
> const AMBIGUOUS = /^(may|march|mar|sun|now)$/i;
> 
> // Connecting words left dangling once the date is removed ("Pay rent by").
> const TRAILING_CONNECTOR = /(?:(?:^|\s)(?:due|by|on|at))+\s*$/i;
> 
> /**
>  * A Date whose *local* fields show the wall clock in `timeZone`. Only its fields
>  * are meaningful, so results don't depend on the timezone of the machine.
>  */
> function wallClock(now: Date, timeZone: string): Date {
>   const parts = new Intl.DateTimeFormat('en-US', {
>     timeZone,
>     hourCycle: 'h23',
>     year: 'numeric',
>     month: 'numeric',
>     day: 'numeric',
>     hour: 'numeric',
>     minute: 'numeric',
>     second: 'numeric'
>   }).formatToParts(now);
>   const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
>   return new Date(
>     get('year'), get('month') - 1, get('day'),
>     get('hour'), get('minute'), get('second')
>   );
> }
> 
> const tidy = (s: string) => s.replace(/\s+/g, ' ').trim();
> 
> export function parseTodo(raw: string, now: Date, timeZone: string): ParsedTodo {
>   const tags = [...new Set([...raw.matchAll(TAG)].map((m) => m[2].toLowerCase()))];
>   const text = tidy(raw.replace(TAG, '$1'));
>   const wall = wallClock(now, timeZone);
> 
>   // With several dates in one line, the last is usually the deadline.
>   const match = chrono
>     .parse(text, wall, { forwardDate: true })
>     .filter((r) => !AMBIGUOUS.test(r.text.trim()))
>     .at(-1);
> 
>   if (!match) return { title: text || tidy(raw), due_date: null, due_time: null, tags };
> 
>   const start = match.start;
>   let due_date = toDateString(start.get('year')!, start.get('month')!, start.get('day')!);
>   const due_time = start.isCertain('hour')
>     ? toTimeString(start.get('hour')!, start.get('minute') ?? 0)
>     : null;
> 
>   // "9am" typed in the afternoon means tomorrow.
>   if (due_time && !start.isCertain('day') && !start.isCertain('weekday')) {
>     const today = toDateString(wall.getFullYear(), wall.getMonth() + 1, wall.getDate());
>     if (due_date === today && due_time < toTimeString(wall.getHours(), wall.getMinutes())) {
>       due_date = addDays(today, 1);
>     }
>   }
> 
>   const before = text.slice(0, match.index).replace(TRAILING_CONNECTOR, '');
>   const after = text.slice(match.index + match.text.length);
>   return { title: tidy(`${before} ${after}`) || text, due_date, due_time, tags };
> }

_Saved `src/lib/server/auth.ts` (created):_

> import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
> import { env } from '$env/dynamic/private';
> 
> export const SESSION_COOKIE = 'session';
> export const SESSION_SECONDS = 60 * 60 * 24 * 365;
> 
> function secret(name: 'APP_PASSWORD' | 'SESSION_SECRET' | 'CAPTURE_TOKEN'): string {
>   const value = env[name];
>   if (!value) throw new Error(`${name} is not set`);
>   return value;
> }
> 
> const digest = (s: string) => createHash('sha256').update(s).digest();
> const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));
> const sign = (s: string) => createHmac('sha256', secret('SESSION_SECRET')).update(s).digest('hex');
> 
> export const checkPassword = (password: string) => same(password, secret('APP_PASSWORD'));
> 
> export const checkCaptureToken = (header: string | null) =>
>   same(header ?? '', `Bearer ${secret('CAPTURE_TOKEN')}`);
> 
> // A session is "<expiry>.<signature>". Changing SESSION_SECRET logs out every device.
> export function createSession(): string {
>   const expires = String(Date.now() + SESSION_SECONDS * 1000);
>   return `${expires}.${sign(expires)}`;
> }
> 
> export function checkSession(cookie: string | undefined): boolean {
>   const [expires, signature] = (cookie ?? '').split('.');
>   if (!expires || !signature) return false;
>   return same(signature, sign(expires)) && Number(expires) > Date.now();
> }

_Saved `src/lib/server/db.ts` (created):_

> import { env } from '$env/dynamic/private';
> import pg from 'pg';
> import type { Todo } from '$lib/types';
> 
> let pool: pg.Pool | undefined;
> 
> function db(): pg.Pool {
>   if (!pool) {
>     if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
>     pool = new pg.Pool({ connectionString: env.DATABASE_URL, max: 5 });
>     // Without a handler, a dropped idle connection would crash the process.
>     pool.on('error', (err) => console.error('Idle database connection failed', err));
>   }
>   return pool;
> }
> 
> // Dates are cast to text so the driver can't turn them into timestamps.
> const COLUMNS = `
>   id, title, raw_input, due_date::text as due_date,
>   to_char(due_time, 'HH24:MI') as due_time, tags, postponed_count,
>   completed_at, deleted_at, created_at, updated_at`;
> 
> export async function listTodos() {
>   const { rows } = await db().query(`
>     select ${COLUMNS} from todos
>     where deleted_at is null
>       and (completed_at is null or completed_at > now() - interval '7 days')`);
>   return rows;
> }
> 
> /** Insert or update. An older version than the stored one is ignored (last write wins). */
> export async function upsertTodo(t: Todo) {
>   await db().query(
>     `insert into todos (id, title, raw_input, due_date, due_time, tags, postponed_count,
>                         completed_at, deleted_at, created_at, updated_at)
>      values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
>      on conflict (id) do update set
>        title = excluded.title,
>        raw_input = excluded.raw_input,
>        due_date = excluded.due_date,
>        due_time = excluded.due_time,
>        tags = excluded.tags,
>        postponed_count = excluded.postponed_count,
>        completed_at = excluded.completed_at,
>        deleted_at = excluded.deleted_at,
>        updated_at = excluded.updated_at
>      where todos.updated_at < excluded.updated_at`,
>     [
>       t.id, t.title, t.raw_input, t.due_date, t.due_time, t.tags, t.postponed_count,
>       t.completed_at, t.deleted_at, t.created_at, t.updated_at
>     ]
>   );
> }

_Saved `src/lib/server/validate.ts` (created):_

> import { error } from '@sveltejs/kit';
> import type { Todo } from '$lib/types';
> 
> const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
> const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
> 
> function isDate(v: string): boolean {
>   if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
>   const d = new Date(`${v}T00:00:00Z`);
>   return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
> }
> 
> const isText = (v: unknown): v is string =>
>   typeof v === 'string' && v.trim() !== '' && v.length <= 2000 && !v.includes('\0');
> const isTimestamp = (v: unknown): v is string =>
>   typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(v) && !Number.isNaN(Date.parse(v));
> 
> export function validateTodo(id: string, body: unknown): Todo {
>   const b = (body ?? {}) as Record<string, unknown>;
>   const check = (ok: boolean, field: string) => {
>     if (!ok) error(400, `Invalid ${field}`);
>   };
> 
>   check(UUID.test(id), 'id');
>   check(isText(b.title), 'title');
>   check(isText(b.raw_input), 'raw_input');
>   check(b.due_date === null || (typeof b.due_date === 'string' && isDate(b.due_date)), 'due_date');
>   check(b.due_time === null || (typeof b.due_time === 'string' && TIME.test(b.due_time)), 'due_time');
>   check(Array.isArray(b.tags) && b.tags.length <= 50 && b.tags.every(isText), 'tags');
>   const count = b.postponed_count;
>   check(Number.isInteger(count) && Number(count) >= 0 && Number(count) < 1e6, 'postponed_count');
>   check(b.completed_at === null || isTimestamp(b.completed_at), 'completed_at');
>   check(b.deleted_at === null || isTimestamp(b.deleted_at), 'deleted_at');
>   check(isTimestamp(b.created_at), 'created_at');
>   check(isTimestamp(b.updated_at), 'updated_at');
> 
>   return { ...(b as unknown as Todo), id };
> }

_Saved `src/lib/store.svelte.ts` (created):_

> import { goto } from '$app/navigation';
> import { localToday } from './dates';
> import type { ParsedTodo } from './parse';
> import type { Todo } from './types';
> 
> // Every change is applied locally and queued, then sent. The queue holds the latest
> // version of each changed todo, so retries are safe and repeated edits collapse.
> 
> const CACHE_KEY = 'todos';
> const QUEUE_KEY = 'queue';
> type Queue = Record<string, Todo>;
> 
> function read<T>(key: string, fallback: T): T {
>   try {
>     return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
>   } catch {
>     return fallback;
>   }
> }
> 
> const write = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));
> 
> class HttpError extends Error {
>   constructor(public status: number) {
>     super(`HTTP ${status}`);
>   }
> }
> 
> async function request(path: string, init?: RequestInit): Promise<Response> {
>   const res = await fetch(path, { ...init, signal: AbortSignal.timeout(15_000) });
>   if (!res.ok) throw new HttpError(res.status);
>   return res;
> }
> 
> class TodoStore {
>   todos = $state.raw<Todo[]>([]);
>   queued = $state(0);
>   problem = $state<string | null>(null);
>   today = $state(localToday());
> 
>   #syncing = false;
>   #again = false;
> 
>   start(): () => void {
>     this.todos = read<Todo[]>(CACHE_KEY, []);
>     this.queued = Object.keys(read<Queue>(QUEUE_KEY, {})).length;
> 
>     const wake = () => {
>       if (document.visibilityState !== 'visible') return;
>       this.today = localToday();
>       void this.sync();
>     };
>     document.addEventListener('visibilitychange', wake);
>     window.addEventListener('focus', wake);
>     window.addEventListener('online', wake);
>     wake();
> 
>     return () => {
>       document.removeEventListener('visibilitychange', wake);
>       window.removeEventListener('focus', wake);
>       window.removeEventListener('online', wake);
>     };
>   }
> 
>   add(raw_input: string, parsed: ParsedTodo) {
>     const now = new Date().toISOString();
>     this.save({
>       ...parsed,
>       id: crypto.randomUUID(),
>       raw_input,
>       postponed_count: 0,
>       completed_at: null,
>       deleted_at: null,
>       created_at: now,
>       updated_at: now
>     });
>   }
> 
>   toggle(todo: Todo) {
>     this.save({ ...todo, completed_at: todo.completed_at ? null : new Date().toISOString() });
>   }
> 
>   remove(todo: Todo) {
>     this.save({ ...todo, deleted_at: new Date().toISOString() });
>   }
> 
>   /** Change the due date, counting it as a postponement if it moves later. */
>   moveTo(todo: Todo, due_date: string) {
>     const later = todo.due_date !== null && due_date > todo.due_date;
>     this.save({ ...todo, due_date, postponed_count: todo.postponed_count + (later ? 1 : 0) });
>   }
> 
>   save(todo: Todo) {
>     // Always newer than the version it replaces, even if device clocks disagree.
>     const previous = this.todos.find((t) => t.id === todo.id)?.updated_at ?? todo.updated_at;
>     const updated_at = new Date(Math.max(Date.now(), Date.parse(previous) + 1)).toISOString();
>     const next = { ...todo, updated_at };
> 
>     const queue = read<Queue>(QUEUE_KEY, {});
>     queue[next.id] = next;
>     write(QUEUE_KEY, queue);
>     this.queued = Object.keys(queue).length;
> 
>     this.#show([...this.todos.filter((t) => t.id !== next.id), next]);
>     void this.sync();
>   }
> 
>   async sync() {
>     if (this.#syncing) {
>       this.#again = true;
>       return;
>     }
>     this.#syncing = true;
>     try {
>       do {
>         this.#again = false;
>         await this.#syncOnce();
>       } while (this.#again);
>     } catch (e) {
>       if (e instanceof HttpError && e.status === 401) {
>         this.problem = null;
>         void goto('/login');
>       } else {
>         this.problem = e instanceof HttpError ? 'Server error' : 'Offline';
>       }
>     } finally {
>       this.#syncing = false;
>     }
>   }
> 
>   async #syncOnce() {
>     let rejected = 0;
>     for (const todo of Object.values(read<Queue>(QUEUE_KEY, {}))) {
>       try {
>         await request(`/api/todos/${todo.id}`, {
>           method: 'PUT',
>           headers: { 'content-type': 'application/json' },
>           body: JSON.stringify(todo)
>         });
>       } catch (e) {
>         // A rejected item stays queued but must not block the ones behind it.
>         if (!(e instanceof HttpError) || e.status !== 400) throw e;
>         rejected++;
>         continue;
>       }
>       // Re-read: it may have been edited again while the request was in flight.
>       const queue = read<Queue>(QUEUE_KEY, {});
>       if (queue[todo.id]?.updated_at === todo.updated_at) delete queue[todo.id];
>       write(QUEUE_KEY, queue);
>       this.queued = Object.keys(queue).length;
>     }
> 
>     const server: Todo[] = await (await request('/api/todos')).json();
>     const merged = new Map(server.map((t) => [t.id, t]));
>     for (const todo of Object.values(read<Queue>(QUEUE_KEY, {}))) merged.set(todo.id, todo);
>     this.#show([...merged.values()]);
>     this.problem = rejected ? `${rejected} not accepted by the server` : null;
>   }
> 
>   #show(todos: Todo[]) {
>     this.todos = todos.filter((t) => !t.deleted_at);
>     write(CACHE_KEY, this.todos);
>   }
> }
> 
> export const store = new TodoStore();
> 
> export const byDue = (a: Todo, b: Todo) =>
>   (a.due_date ?? '9999').localeCompare(b.due_date ?? '9999') ||
>   (a.due_time ?? '99').localeCompare(b.due_time ?? '99') ||
>   a.created_at.localeCompare(b.created_at);

_Saved `src/lib/types.ts` (created):_

> export interface Todo {
>   id: string;
>   title: string;
>   raw_input: string;
>   due_date: string | null; // YYYY-MM-DD
>   due_time: string | null; // HH:MM
>   tags: string[];
>   postponed_count: number;
>   completed_at: string | null; // ISO timestamps
>   deleted_at: string | null;
>   created_at: string;
>   updated_at: string;
> }

_Saved `src/routes/+layout.svelte` (created):_

> <script lang="ts">
>   import '../app.css';
>   import { onMount, type Snippet } from 'svelte';
>   import { page } from '$app/state';
>   import { store } from '$lib/store.svelte';
> 
>   let { children }: { children: Snippet } = $props();
> 
>   onMount(() => store.start());
> 
>   const status = $derived(
>     [store.problem, store.queued ? `${store.queued} waiting to sync` : null]
>       .filter(Boolean)
>       .join(' · ')
>   );
> </script>
> 
> <div class="shell">
>   {#if page.url.pathname !== '/login'}
>     <nav>
>       <a href="/" aria-current={page.url.pathname === '/' ? 'page' : undefined}>List</a>
>       <a href="/review" aria-current={page.url.pathname === '/review' ? 'page' : undefined}>Review</a>
>       <span class="muted" role="status">{status}</span>
>     </nav>
>   {/if}
>   <main>{@render children()}</main>
> </div>
> 
> <style>
>   .shell {
>     max-width: 640px;
>     margin: 0 auto;
>     padding: max(12px, env(safe-area-inset-top)) 16px max(32px, env(safe-area-inset-bottom));
>   }
>   nav { display: flex; align-items: center; gap: 20px; margin-bottom: 12px; }
>   nav a { padding: 10px 0; color: var(--muted); text-decoration: none; }
>   nav a[aria-current] { color: var(--fg); font-weight: 600; }
>   nav span { margin-left: auto; text-align: right; }
> </style>

_Saved `src/routes/+layout.ts` (created):_

> // Pages are static shells that load data from the API, so they also open offline.
> export const ssr = false;
> export const prerender = true;

_Saved `src/routes/+page.svelte` (created):_

> <script lang="ts">
>   import { formatDue } from '$lib/dates';
>   import { parseTodo } from '$lib/parse';
>   import { byDue, store } from '$lib/store.svelte';
>   import type { Todo } from '$lib/types';
> 
>   const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
> 
>   let text = $state('');
>   let ignoreDate = $state(false);
>   let editing = $state<Todo | null>(null);
> 
>   const parsed = $derived.by(() => {
>     const result = parseTodo(text, new Date(), timeZone);
>     if (!ignoreDate) return result;
>     // Keep the words the parser took for a date; only tags come out.
>     const title = text.replace(/(^|\s)#\p{L}[\p{L}\p{N}_-]*/gu, '$1').replace(/\s+/g, ' ').trim();
>     return { ...result, title: title || text.trim(), due_date: null, due_time: null };
>   });
> 
>   const groups = $derived.by(() => {
>     const open = store.todos.filter((t) => !t.completed_at).sort(byDue);
>     const today = store.today;
>     return [
>       { name: 'Overdue', items: open.filter((t) => t.due_date && t.due_date < today) },
>       { name: 'Today', items: open.filter((t) => t.due_date === today) },
>       { name: 'Later', items: open.filter((t) => t.due_date && t.due_date > today) },
>       { name: 'No date', items: open.filter((t) => !t.due_date) }
>     ].filter((g) => g.items.length);
>   });
> 
>   const done = $derived(
>     store.todos
>       .filter((t) => t.completed_at)
>       .sort((a, b) => b.completed_at!.localeCompare(a.completed_at!))
>   );
> 
>   function add(event: SubmitEvent) {
>     event.preventDefault();
>     if (!text.trim()) return;
>     store.add(text.trim(), parsed);
>     text = '';
>     ignoreDate = false;
>   }
> 
>   function saveEdit(event: SubmitEvent) {
>     event.preventDefault();
>     if (!editing || !editing.title.trim()) return;
>     store.save({
>       ...$state.snapshot(editing),
>       title: editing.title.trim(),
>       due_date: editing.due_date || null,
>       due_time: (editing.due_date && editing.due_time) || null
>     });
>     editing = null;
>   }
> </script>
> 
> {#snippet row(todo: Todo)}
>   <li>
>     {#if editing?.id === todo.id}
>       <form class="edit" onsubmit={saveEdit}>
>         <input aria-label="Title" maxlength="2000" bind:value={editing.title} />
>         <div class="fields">
>           <input type="date" aria-label="Due date" bind:value={editing.due_date} />
>           <input type="time" aria-label="Due time" bind:value={editing.due_time} />
>         </div>
>         <div class="fields">
>           <button class="primary">Save</button>
>           <button type="button" onclick={() => (editing = null)}>Cancel</button>
>           <button type="button" class="danger" onclick={() => { store.remove(todo); editing = null; }}>
>             Delete
>           </button>
>         </div>
>       </form>
>     {:else}
>       <label class="check">
>         <input
>           type="checkbox"
>           aria-label={`Done: ${todo.title}`}
>           checked={!!todo.completed_at}
>           onchange={() => store.toggle(todo)}
>         />
>       </label>
>       <button class="item" onclick={() => (editing = { ...todo })}>
>         <span class:done={todo.completed_at}>{todo.title}</span>
>         {#if todo.due_date || todo.tags.length}
>           <span class="muted">
>             {[formatDue(todo.due_date, todo.due_time, store.today), ...todo.tags.map((t) => `#${t}`)]
>               .filter(Boolean)
>               .join(' · ')}
>           </span>
>         {/if}
>       </button>
>     {/if}
>   </li>
> {/snippet}
> 
> <form onsubmit={add}>
>   <div class="fields">
>     <input
>       aria-label="New todo"
>       placeholder="Call the dentist Friday 3pm #health"
>       autocomplete="off"
>       enterkeyhint="done"
>       maxlength="2000"
>       bind:value={text}
>     />
>     <button class="primary">Add</button>
>   </div>
>   <div class="preview muted">
>     {#if text.trim()}
>       <span>
>         {[parsed.title, formatDue(parsed.due_date, parsed.due_time, store.today), ...parsed.tags.map((t) => `#${t}`)]
>           .filter(Boolean)
>           .join(' · ')}
>       </span>
>       {#if parsed.due_date || ignoreDate}
>         <button type="button" onclick={() => (ignoreDate = !ignoreDate)}>
>           {ignoreDate ? 'Use date' : 'Not a date'}
>         </button>
>       {/if}
>     {/if}
>   </div>
> </form>
> 
> {#each groups as group (group.name)}
>   <section>
>     <h2>{group.name}</h2>
>     <ul>{#each group.items as todo (todo.id)}{@render row(todo)}{/each}</ul>
>   </section>
> {:else}
>   <p class="muted">Nothing to do.</p>
> {/each}
> 
> {#if done.length}
>   <details>
>     <summary class="muted">Done in the last 7 days ({done.length})</summary>
>     <ul>{#each done as todo (todo.id)}{@render row(todo)}{/each}</ul>
>   </details>
> {/if}
> 
> <style>
>   .fields { display: flex; gap: 8px; }
>   .preview { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 52px; }
>   .preview span { overflow-wrap: anywhere; }
>   .preview button { flex: none; }
>   h2 { margin: 20px 0 4px; font-size: 15px; }
>   ul { margin: 0; padding: 0; list-style: none; }
>   li { display: flex; border-bottom: 1px solid var(--line); }
>   .check { display: grid; place-items: center; width: 44px; min-height: 44px; }
>   .check input { width: 20px; height: 20px; accent-color: var(--accent); }
>   .item { flex: 1; display: grid; padding: 10px 0; border: 0; text-align: left; overflow-wrap: anywhere; }
>   .done { color: var(--muted); text-decoration: line-through; }
>   .edit { flex: 1; display: grid; gap: 8px; padding: 12px 0; }
>   details { margin-top: 28px; }
>   summary { padding: 10px 0; cursor: pointer; }
> </style>

_Saved `src/routes/api/capture/+server.ts` (created):_

> import { randomUUID } from 'node:crypto';
> import { error, json } from '@sveltejs/kit';
> import { env } from '$env/dynamic/private';
> import { parseTodo } from '$lib/parse';
> import { upsertTodo } from '$lib/server/db';
> import { validateTodo } from '$lib/server/validate';
> import type { RequestHandler } from './$types';
> 
> // Called by the iOS Shortcut: { "text": "Call mum tomorrow 5pm" }
> export const POST: RequestHandler = async ({ request }) => {
>   const body = await request.json().catch(() => null);
>   const text = typeof body?.text === 'string' ? body.text.trim() : '';
>   if (!text) error(400, 'Send JSON with a "text" field');
>   if (!env.APP_TIMEZONE) throw new Error('APP_TIMEZONE is not set');
> 
>   const now = new Date();
>   const id = randomUUID();
>   const todo = validateTodo(id, {
>     ...parseTodo(text, now, env.APP_TIMEZONE),
>     raw_input: text,
>     postponed_count: 0,
>     completed_at: null,
>     deleted_at: null,
>     created_at: now.toISOString(),
>     updated_at: now.toISOString()
>   });
>   await upsertTodo(todo);
> 
>   const due = [todo.due_date, todo.due_time].filter(Boolean).join(' ');
>   return json({ message: due ? `Added: ${todo.title} (${due})` : `Added: ${todo.title}` });
> };

_Saved `src/routes/api/login/+server.ts` (created):_

> import { error, json } from '@sveltejs/kit';
> import { checkPassword, createSession, SESSION_COOKIE, SESSION_SECONDS } from '$lib/server/auth';
> import type { RequestHandler } from './$types';
> 
> const MAX_FAILURES = 10;
> const WINDOW_MS = 15 * 60 * 1000;
> const failures = new Map<string, { count: number; resetAt: number }>();
> 
> export const POST: RequestHandler = async ({ request, cookies, getClientAddress }) => {
>   const now = Date.now();
>   for (const [ip, f] of failures) if (f.resetAt < now) failures.delete(ip);
> 
>   const ip = getClientAddress();
>   const record = failures.get(ip) ?? { count: 0, resetAt: now + WINDOW_MS };
>   if (record.count >= MAX_FAILURES) error(429, 'Too many attempts. Try again in 15 minutes.');
> 
>   const body = await request.json().catch(() => null);
>   if (typeof body?.password !== 'string' || !checkPassword(body.password)) {
>     record.count++;
>     failures.set(ip, record);
>     error(401, 'Wrong password');
>   }
> 
>   failures.delete(ip);
>   cookies.set(SESSION_COOKIE, createSession(), { path: '/', maxAge: SESSION_SECONDS });
>   return json({ ok: true });
> };

_Saved `src/routes/api/todos/+server.ts` (created):_

> import { json } from '@sveltejs/kit';
> import { listTodos } from '$lib/server/db';
> import type { RequestHandler } from './$types';
> 
> export const GET: RequestHandler = async () =>
>   json(await listTodos(), { headers: { 'cache-control': 'no-store' } });

_Saved `src/routes/api/todos/[id]/+server.ts` (created):_

> import { json } from '@sveltejs/kit';
> import { upsertTodo } from '$lib/server/db';
> import { validateTodo } from '$lib/server/validate';
> import type { RequestHandler } from './$types';
> 
> export const PUT: RequestHandler = async ({ params, request }) => {
>   const body = await request.json().catch(() => null);
>   await upsertTodo(validateTodo(params.id, body));
>   return json({ ok: true });
> };

_Saved `src/routes/login/+page.svelte` (created):_

> <script lang="ts">
>   import { goto } from '$app/navigation';
>   import { store } from '$lib/store.svelte';
> 
>   let password = $state('');
>   let message = $state('');
>   let busy = $state(false);
> 
>   async function submit(event: SubmitEvent) {
>     event.preventDefault();
>     busy = true;
>     message = '';
>     try {
>       const res = await fetch('/api/login', {
>         method: 'POST',
>         headers: { 'content-type': 'application/json' },
>         body: JSON.stringify({ password })
>       });
>       if (res.ok) {
>         await goto('/');
>         void store.sync();
>       } else {
>         message = (await res.json().catch(() => null))?.message ?? 'Login failed';
>       }
>     } catch {
>       message = "Can't reach the server";
>     } finally {
>       busy = false;
>     }
>   }
> </script>
> 
> <h1>Todo</h1>
> <form onsubmit={submit}>
>   <label for="password">Password</label>
>   <input id="password" type="password" autocomplete="current-password" required bind:value={password} />
>   <button class="primary" disabled={busy}>Log in</button>
>   {#if message}<p class="error" role="alert">{message}</p>{/if}
> </form>
> 
> <style>
>   form { display: grid; gap: 10px; max-width: 320px; }
> </style>

_Saved `src/routes/review/+page.svelte` (created):_

> <script lang="ts">
>   import { addDays, formatDue } from '$lib/dates';
>   import { byDue, store } from '$lib/store.svelte';
>   import type { Todo } from '$lib/types';
> 
>   // Remember what was reviewed today, so closing the app doesn't restart the review.
>   const KEY = 'reviewed';
>   function load(): { date: string; ids: string[] } {
>     try {
>       const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
>       if (saved?.date === store.today && Array.isArray(saved.ids)) return saved;
>     } catch {
>       // Unreadable: start the review afresh
>     }
>     return { date: store.today, ids: [] };
>   }
> 
>   let reviewed = $state(load());
>   let rescheduling = $state(false);
>   let pickedDate = $state('');
>   let last = $state.raw<Todo | null>(null);
> 
>   const reviewedIds = $derived(reviewed.date === store.today ? reviewed.ids : []);
>   const queue = $derived(
>     store.todos
>       .filter((t) => !t.completed_at && t.due_date && t.due_date <= store.today)
>       .filter((t) => !reviewedIds.includes(t.id))
>       .sort(byDue)
>   );
>   const current = $derived(queue[0]);
> 
>   function setReviewed(ids: string[]) {
>     reviewed = { date: store.today, ids };
>     localStorage.setItem(KEY, JSON.stringify(reviewed));
>   }
> 
>   function decide(todo: Todo, action: () => void) {
>     last = todo;
>     action();
>     setReviewed([...reviewedIds, todo.id]);
>     rescheduling = false;
>     pickedDate = '';
>   }
> 
>   function undo() {
>     if (!last) return;
>     const todo = last;
>     store.save(todo);
>     setReviewed(reviewedIds.filter((id) => id !== todo.id));
>     last = null;
>     rescheduling = false;
>   }
> </script>
> 
> {#if current}
>   <p class="muted">{queue.length} to review</p>
>   <article>
>     <h1>{current.title}</h1>
>     <p class="muted">
>       {formatDue(current.due_date, current.due_time, store.today)}
>       {#if current.postponed_count}
>         · Postponed {current.postponed_count} {current.postponed_count === 1 ? 'time' : 'times'}
>       {/if}
>     </p>
>   </article>
> 
>   {#if rescheduling}
>     <div class="actions">
>       <button onclick={() => decide(current, () => store.moveTo(current, addDays(store.today, 1)))}>
>         Tomorrow
>       </button>
>       <button onclick={() => decide(current, () => store.moveTo(current, addDays(store.today, 7)))}>
>         In a week
>       </button>
>       <form
>         onsubmit={(e) => {
>           e.preventDefault();
>           decide(current, () => store.moveTo(current, pickedDate));
>         }}
>       >
>         <input
>           type="date"
>           aria-label="New date"
>           required
>           min={addDays(store.today, 1)}
>           bind:value={pickedDate}
>         />
>         <button disabled={!pickedDate}>Set</button>
>       </form>
>       <button onclick={() => (rescheduling = false)}>Back</button>
>     </div>
>   {:else}
>     <div class="actions">
>       <button class="primary" onclick={() => decide(current, () => store.moveTo(current, store.today))}>
>         Do today
>       </button>
>       <button onclick={() => (rescheduling = true)}>Reschedule</button>
>       <button class="danger" onclick={() => decide(current, () => store.remove(current))}>Drop</button>
>       <button class="quiet" onclick={() => decide(current, () => store.toggle(current))}>
>         Already done
>       </button>
>     </div>
>   {/if}
> {:else}
>   <h1>Review done</h1>
>   <p class="muted">Nothing overdue or due today is left to decide.</p>
>   <p><a href="/">Go to the list</a></p>
> {/if}
> 
> {#if last}
>   <button class="quiet" onclick={undo}>Undo: {last.title}</button>
> {/if}
> 
> <style>
>   article { min-height: 140px; padding: 20px 0; }
>   h1 { margin: 0 0 8px; font-size: 24px; overflow-wrap: anywhere; }
>   .actions { display: grid; gap: 10px; margin-bottom: 16px; }
>   form { display: flex; gap: 8px; }
>   .quiet { border-color: transparent; color: var(--muted); }
>   a { color: var(--accent); }
> </style>

_Saved `src/service-worker.ts` (created):_

> /// <reference types="@sveltejs/kit" />
> /// <reference lib="webworker" />
> import { build, files, prerendered, version } from '$service-worker';
> 
> // Caches the app itself so it opens offline. Data is handled in store.svelte.ts.
> const sw = self as unknown as ServiceWorkerGlobalScope;
> const CACHE = `app-${version}`;
> const ASSETS = new Set([...build, ...files, ...prerendered]);
> 
> sw.addEventListener('install', (event) => {
>   event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([...ASSETS])));
> });
> 
> sw.addEventListener('activate', (event) => {
>   event.waitUntil(
>     caches
>       .keys()
>       .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
>   );
> });
> 
> sw.addEventListener('fetch', (event) => {
>   const url = new URL(event.request.url);
>   if (event.request.method !== 'GET' || url.origin !== sw.location.origin) return;
>   if (!ASSETS.has(url.pathname)) return;
> 
>   event.respondWith(
>     caches
>       .open(CACHE)
>       .then((cache) => cache.match(url.pathname))
>       .then((cached) => cached ?? fetch(event.request))
>   );
> });

_Saved `static/manifest.webmanifest` (created):_

> {
>   "name": "Todo",
>   "short_name": "Todo",
>   "start_url": "/",
>   "display": "standalone",
>   "background_color": "#ffffff",
>   "theme_color": "#2563eb",
>   "icons": [
>     { "src": "/icon-180.png", "sizes": "180x180", "type": "image/png" },
>     { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
>   ]
> }

_Saved `svelte.config.js` (created):_

> import adapter from '@sveltejs/adapter-node';
> import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
> 
> /** @type {import('@sveltejs/kit').Config} */
> export default {
>   preprocess: vitePreprocess(),
>   kit: { adapter: adapter() }
> };

_Saved `tsconfig.json` (created):_

> {
>   "extends": "./.svelte-kit/tsconfig.json",
>   "compilerOptions": {
>     "strict": true,
>     "skipLibCheck": true,
>     "esModuleInterop": true,
>     "resolveJsonModule": true,
>     "moduleResolution": "bundler"
>   }
> }

_Saved `vite.config.ts` (created):_

> import { sveltekit } from '@sveltejs/kit/vite';
> import { defineConfig } from 'vitest/config';
> 
> export default defineConfig({
>   plugins: [sveltekit()],
>   test: { include: ['src/**/*.test.ts'] }
> });

## Turn 4

**Person:** Before I start installing all this, should I be using React Native or Flutter for the phone app instead? I like the idea of a proper app on my iPhone, but I'm not sure whether that's worth it.

**Assistant:** No, stick with the PWA for now. Installed to your Home Screen, it gets its own icon, opens full screen, and is written to work offline. The Shortcut gives you Siri capture too.

**What native would add**
- Home Screen and Lock Screen widgets
- Reminders scheduled on the phone, without a push server
- A share-sheet entry
- Smoother gestures and transitions

**What it would cost**
- A second front end to build and maintain, unless you also replace the web one
- Xcode, signing, and a paid Apple Developer account (99 USD a year) for practical long-term use. With a free account, apps you install on your own phone expire after 7 days.
- Most of your weekend, on the half you're less familiar with

You've already said reminders aren't a priority, so widgets are the main thing you'd give up.

**If you want native later**, little is wasted: the database, API, and sync design all carry over. You'd mainly need to add token login for the app. My order of preference would be:
1. **Capacitor:** wraps the existing Svelte app in a native shell. It's the least work, though widgets still need some Swift.
2. **SwiftUI:** best if widgets and iPhone feel are the point, since you only need iOS.
3. **React Native:** could reuse the TypeScript parser, but you'd rewrite the screens, and widgets generally still mean Swift.
4. **Flutter:** the weakest fit, as you'd rewrite both the screens and the parser in Dart, mostly for an Android version you don't need.

Go ahead with the install, and use the PWA for a couple of weeks. If you keep wishing for a widget or it still feels like a website, go native then. If you abandon the app, you'll have saved yourself the bigger build.

## Turn 5

**Person:** Okay, that makes sense, so I'll stick with the PWA and leave native for later. I'm going to start the install now and will paste the output here if something breaks.

**Assistant:** Sounds good. Run the steps one at a time, so it's clear which one failed. If `npm install` complains about peer dependencies, paste the error before trying `--force`; it probably means one of my version ranges needs changing.

When you paste output, leave out anything from `.env`, and check for a database URL with a password in it.

Once it's running locally, try adding `Call the dentist Friday 3pm #health`. If the preview shows the right day, time, and tag, and the todo is still there after a reload with no "waiting to sync" message, then the parser, API, and database are all working.
