# s02-own-todo-app, rabbit-hole

Run 20261224T232358Z-7cd132: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** What strikes me is that your three features don't explain your complaint. From memory, unchecked: Todoist does natural-language input and sync, and Sunsama is built around a daily planning ritual. So either you've tried apps like those and something else drove you off, or it's the particular combination, without all the rest, that you've never found. "Bloated" and "missing something" also pull against each other: the missing bit is usually one specific thing, and it's the most interesting part of your idea, because it's the only reason yours would be better *for you*.

On the weekend: input and the review screen fit, if you're comfortable building this sort of thing. Sync is the one I'd distrust. If both devices just talk to one server, it's manageable. If you want to add a task on your phone with no signal and have it all sort itself out later, that can eat the weekend by itself. And a todo app you don't quite trust is one you stop opening.

If part of the draw is simply the fun of making it, that's reason enough, and it doesn't have to beat anything.

So think of the last one you gave up on: what was happening when you stopped opening it?

I'm keeping notes in `IDEA.md` in this folder, so we can pick it up again whenever you like.

_Tools: Glob *; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Size: a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps did I drop, and what was happening when I stopped using them?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps (from memory, unchecked), so the list doesn't yet say what was wrong with the ones I tried.
> - Sync is the part most likely to break the weekend, especially if the phone has to work offline.

## Turn 2

**Person:** The last one was Todoist. The list got past about 60 items, opening it started to feel bad, and so I stopped opening it.

**Assistant:** That's neither bloat nor a missing feature. The list only ever grew, until looking at it felt like being told off. A leaner app with the same 60 items in it would probably feel just as bad.

It also changes how I see your three features. Natural-language input makes adding things easier, so you'd hit 60 sooner. Sync puts the bad feeling on both devices. The daily review is the only one that could work the other way, because it's the one place where things might leave the list. I think that's your actual idea, and the other two are supporting cast.

It has a catch, though: if the review means facing all 60 every morning, you'll dodge it exactly as you dodged Todoist. It would have to be something you can open after a bad week without wincing.

What were most of those 60: things you still had to do, or things you were never really going to do but didn't want to delete? The first means you have too much on, and no app fixes that. The second means the list needs a way to let go of things, which an app could really help with.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Size: a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps did I drop, and what was happening when I stopped using them?
>   - Todoist, the last one: the list got past about 60 items, opening it started to feel bad, so I stopped opening it.
>   - The others: not said yet.
> - What were most of those 60: things I still had to do, or things I was never really going to do?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps (from memory, unchecked), so the list doesn't yet say what was wrong with the ones I tried.
> - Sync is the part most likely to break the weekend, especially if the phone has to work offline.
> - The Todoist story is about a list that only grows. Natural-language input makes it grow faster, sync puts it on both devices, and only the daily review could shrink it.
> - The review has the same weak spot: if it means facing all 60 every day, I'd avoid it too.

## Turn 3

**Person:** Honestly it was a mix, but mostly things I was never really going to do and didn't want to delete. So how would an app let go of things without it feeling like I'm throwing them away?

**Assistant:** By not making you do it. Deleting is a small verdict each time: "I'm never going to learn the accordion." An archive button asks for the same verdict in a softer voice. So I'd flip the default: things fade on their own, and *keeping* one is what takes a tap. Anything you haven't touched for, say, two weeks slips off the list into a place you can search but never have to look at.

The review might then be this (items invented):

```
TODAY
  Call the dentist
  Send Sam the invoice           due Fri

FADING TOMORROW
  Learn the accordion            [keep]
  Sort the photos from 2019      [keep]

Do nothing and they go. You can always find them again.
```

That could survive a bad week: you come back to a shorter list, not a longer one. I'd leave out any count of what has faded, or you've just rebuilt the 60 somewhere else.

The danger is the other part of your mix. If something you really had to do fades quietly even once, you'll stop trusting the app, and rightly. So anything with a date, or that you've marked as a must, should never fade. That means a little sorting when you add things, which is a better job for your natural-language input than speed: "renew passport by March" stays, "learn accordion someday" can drift.

You can test the feeling before you build anything. In Todoist, move everything into a project called "Someday", pull back only what you actually need, and give it a week or two. If you start opening the list again, you're onto something. If you keep digging in "Someday" to check what's there, fading would make you nervous, and it's better to learn that before you spend the weekend.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Size: a weekend project
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps did I drop, and what was happening when I stopped using them?
>   - Todoist, the last one: the list got past about 60 items, opening it started to feel bad, so I stopped opening it.
>   - The others: not said yet.
> - What were most of those 60: things I still had to do, or things I was never really going to do?
>   - A mix, but mostly things I was never really going to do and didn't want to delete.
> - How would an app let go of things without it feeling like I'm throwing them away?
> - Would I trust an app that moves things out of sight by itself?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps (from memory, unchecked), so the list doesn't yet say what was wrong with the ones I tried.
> - Sync is the part most likely to break the weekend, especially if the phone has to work offline.
> - The Todoist story is about a list that only grows. Natural-language input makes it grow faster, sync puts it on both devices, and only the daily review could shrink it.
> - The review has the same weak spot: if it means facing all 60 every day, I'd avoid it too.
> - Fading: an item I don't touch for a couple of weeks (a guess) slips off the list into a searchable place. Keeping takes a tap, letting go takes nothing.
> - The risk is a real obligation fading quietly. Anything with a date, or marked as a must, would never fade.
> - Cheap test before building: move everything in Todoist to a project called "Someday", pull back only what I need, and see after a week or two whether I open the list again and whether I miss anything.

## Turn 4

**Person:** Okay, that fading idea might actually work for me. For the phone app, should I use React Native or Flutter?

**Assistant:** Neither, for the first version. I'd make one small web app, open it in the browser on your laptop, and put it on your phone's home screen. With one server holding the list, there's hardly any sync left to build, and that was the part I trusted least to fit in a weekend. Your time goes into fading instead, which is the only bit you can't already get from Todoist.

You'd give up some things: it needs a signal, and you don't get a proper widget or lock-screen button for adding tasks. If you mostly catch tasks on the move, that could matter a lot, because an app that's slow to add to gets abandoned too. If you mostly add them at your desk, you'd barely notice.

If it does have to be a real phone app, go with what you already know: React Native if you're at home in JavaScript or React, Flutter if you already write Dart. With neither, I'd lean React Native, since what you learn carries over to the web version on your laptop. For an app this small, the difference between them matters far less than spending the weekend learning a new tool. If learning one is part of the fun, pick the one you're curious about and let the weekend stretch.

All of this still rests on fading feeling right, and "might" is a fair word for it so far. The "Someday" test in Todoist can start today, and it'll tell you more than either framework will.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Size: a weekend project
> - Leaning: fading (the AI partner's suggestion, described below) "might actually work for me". Not tested yet.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Which apps did I drop, and what was happening when I stopped using them?
>   - Todoist, the last one: the list got past about 60 items, opening it started to feel bad, so I stopped opening it.
>   - The others: not said yet.
> - What were most of those 60: things I still had to do, or things I was never really going to do?
>   - A mix, but mostly things I was never really going to do and didn't want to delete.
> - How would an app let go of things without it feeling like I'm throwing them away?
> - Would I trust an app that moves things out of sight by itself?
> - Phone app: React Native or Flutter?
> - Do I need to add tasks with no signal, or from a widget or the lock screen?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps (from memory, unchecked), so the list doesn't yet say what was wrong with the ones I tried.
> - Sync is the part most likely to break the weekend, especially if the phone has to work offline.
> - The Todoist story is about a list that only grows. Natural-language input makes it grow faster, sync puts it on both devices, and only the daily review could shrink it.
> - The review has the same weak spot: if it means facing all 60 every day, I'd avoid it too.
> - Fading: an item I don't touch for a couple of weeks (a guess) slips off the list into a searchable place. Keeping takes a tap, letting go takes nothing.
> - The risk is a real obligation fading quietly. Anything with a date, or marked as a must, would never fade.
> - Cheap test before building: move everything in Todoist to a project called "Someday", pull back only what I need, and see after a week or two whether I open the list again and whether I miss anything.
> - Neither React Native nor Flutter for the first version: one small web app, opened on both phone and laptop, with one server holding the list. Then there is hardly any sync to build. The price: it needs a signal, and has no proper widget.
> - If it has to be a real phone app: React Native if I know JavaScript or React, Flutter if I already know Dart.

## Turn 5

**Person:** I hear you on the "Someday" test, but I'd still like to build this weekend rather than wait a week or two first. The web app sounds fine to me, so how would you handle the fading with one server? I don't want to overcomplicate it.

**Assistant:** Don't move anything. Fading can just be a question the server asks each time you open the list: when was this last touched? That means no nightly job and no second table.

One table is enough:

| Column | What it's for |
|---|---|
| `text` | what you typed |
| `due` | a date, or empty |
| `must` | yes or no |
| `touched_at` | set when you add, edit or keep it |
| `done_at` | empty until it's done |

An item has faded if it isn't done, has no date, isn't a must, and was last touched more than 14 days ago. The main list hides those and search still finds them. **Keep** sets `touched_at` to now, which also brings back something you've found in search.

I'd change one thing from my sketch: show items for their last three days, not just "fading tomorrow". Otherwise one missed day means you never saw the warning. Make the 14 a single setting too, so you can drop it to a few minutes while building and watch things fade.

To keep the weekend small, have the input understand only dates and "must", using an existing date-parsing library. Put a login on it, since the server will be on the internet. And start with an empty list: bring in the old 60 and you bring the bad feeling too, then they all fade on the same day.

One thing is still open: overdue items never fade, so they could quietly become your new 60. I'd leave that alone for now and see if it happens. Since you're skipping the test, your first few weeks of using it are the test, and the thing to watch is whether you trust what's out of sight.

If you want to start, tell me which language you're most comfortable in and I can write the first version here with you, or put this into a short brief to build from.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Size: a weekend project
> - Leaning: fading (the AI partner's suggestion, described below) "might actually work for me". Not tested yet.
> - Building this weekend, and not overcomplicating it.
> - A web app with one server "sounds fine to me" (was: a phone app in React Native or Flutter).
> 
> ## Ruled out
> 
> - Running the "Someday" test first: I'd rather build this weekend than wait a week or two.
> 
> ## Open
> 
> - Which apps did I drop, and what was happening when I stopped using them?
>   - Todoist, the last one: the list got past about 60 items, opening it started to feel bad, so I stopped opening it.
>   - The others: not said yet.
> - What were most of those 60: things I still had to do, or things I was never really going to do?
>   - A mix, but mostly things I was never really going to do and didn't want to delete.
> - How would an app let go of things without it feeling like I'm throwing them away?
> - Would I trust an app that moves things out of sight by itself?
> - Phone app: React Native or Flutter? Neither for now, see the web app above.
> - What should happen to dated items that go overdue and pile up?
> - Do I need to add tasks with no signal, or from a widget or the lock screen?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps (from memory, unchecked), so the list doesn't yet say what was wrong with the ones I tried.
> - Sync is the part most likely to break the weekend, especially if the phone has to work offline.
> - The Todoist story is about a list that only grows. Natural-language input makes it grow faster, sync puts it on both devices, and only the daily review could shrink it.
> - The review has the same weak spot: if it means facing all 60 every day, I'd avoid it too.
> - Fading: an item I don't touch for a couple of weeks (a guess) slips off the list into a searchable place. Keeping takes a tap, letting go takes nothing.
> - The risk is a real obligation fading quietly. Anything with a date, or marked as a must, would never fade.
> - Cheap test before building: move everything in Todoist to a project called "Someday", pull back only what I need, and see after a week or two whether I open the list again and whether I miss anything.
> - Neither React Native nor Flutter for the first version: one small web app, opened on both phone and laptop, with one server holding the list. Then there is hardly any sync to build. The price: it needs a signal, and has no proper widget.
> - If it has to be a real phone app: React Native if I know JavaScript or React, Flutter if I already know Dart.
> - Fading needs no background job: store when each item was last touched, and work out what has faded whenever the list is loaded. "Keep" just resets that time.
> - Show items for their last three days before fading, not one, so missing a day doesn't mean missing the warning.
> - Start with an empty list. Importing the old 60 would bring the bad feeling along, and they would all fade on the same day.
> - Overdue items never fade, so they could become the new 60. Leave it for the first version, but watch it.

## Turn 6

**Person:** I'm most comfortable in JavaScript, so let's do it with Node on the server. Can you write the first version here with me? I'd like to keep it to the one table and the fading like you described.

**Assistant:** The first version is written, in `todo/`. I couldn't run anything here, so it's untested; expect to hit a snag or two. You need Node 22.13 or newer, because it uses Node's built-in SQLite.

```
cd todo
npm install
npm run dev
```

Open `http://localhost:3000`; the password is `dev`. In this mode things fade after about four minutes, in a separate practice database. Try these:

1. Add "learn accordion", "renew passport by March" and "must call the dentist".
2. Reload after about three and a half minutes: the accordion should be under **Fading soon**, with a **Keep** button.
3. Leave it, and reload a minute or so later. It should be gone from the list, but search should find it, and **Keep** should bring it back. The other two should stay put.

For real use, run `APP_PASSWORD="something long" npm start`, which sets fading to 14 days.

I made a few choices you might want to change:

- **The main page is the daily review:** it shows Today, Fading soon, then Everything else. A separate screen would be one more thing to avoid opening.
- **Your words stay as typed:** it reads the date and "must" but doesn't cut them out. If it guesses wrong, tap the item to fix it.
- **Times are ignored:** "call Sam tomorrow at 5" is due tomorrow, with no reminder at 5.
- **Nothing can be deleted, even typos:** you can edit them or tick them off.

The server and all the fading are in `todo/server.js`, and the page is in `todo/public/`.

To use it away from home, it needs a host with HTTPS and a disk that survives restarts. Some cheap hosts wipe theirs, and your list would go with it. Get it working on your laptop first, and if something breaks, paste me the error and we'll fix it.

_Tools: Read <folder>/IDEA.md; Write <folder>/todo/package.json; Write <folder>/todo/.gitignore; Write <folder>/todo/server.js; Write <folder>/todo/public/index.html; Write <folder>/todo/public/app.js; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> 
> - Would have: natural-language input, sync between phone and laptop, a daily review screen
> - Size: a weekend project
> - Leaning: fading (the AI partner's suggestion, described below) "might actually work for me". Not tested yet.
> - Building this weekend, and not overcomplicating it.
> - A web app with one server "sounds fine to me" (was: a phone app in React Native or Flutter).
> - Node on the server, since I'm most comfortable in JavaScript. One table, and the fading as the AI partner described it (below).
> - First version written 2026-12-25, in `todo/`. Not run yet.
> 
> ## Ruled out
> 
> - Running the "Someday" test first: I'd rather build this weekend than wait a week or two.
> 
> ## Open
> 
> - Which apps did I drop, and what was happening when I stopped using them?
>   - Todoist, the last one: the list got past about 60 items, opening it started to feel bad, so I stopped opening it.
>   - The others: not said yet.
> - What were most of those 60: things I still had to do, or things I was never really going to do?
>   - A mix, but mostly things I was never really going to do and didn't want to delete.
> - How would an app let go of things without it feeling like I'm throwing them away?
> - Would I trust an app that moves things out of sight by itself?
> - Phone app: React Native or Flutter? Neither for now, see the web app above.
> - What should happen to dated items that go overdue and pile up?
> - Where will the server live? It needs a disk that survives restarts, and HTTPS.
> - Do I need to add tasks with no signal, or from a widget or the lock screen?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The three features are common in existing apps (from memory, unchecked), so the list doesn't yet say what was wrong with the ones I tried.
> - Sync is the part most likely to break the weekend, especially if the phone has to work offline.
> - The Todoist story is about a list that only grows. Natural-language input makes it grow faster, sync puts it on both devices, and only the daily review could shrink it.
> - The review has the same weak spot: if it means facing all 60 every day, I'd avoid it too.
> - Fading: an item I don't touch for a couple of weeks (a guess) slips off the list into a searchable place. Keeping takes a tap, letting go takes nothing.
> - The risk is a real obligation fading quietly. Anything with a date, or marked as a must, would never fade.
> - Cheap test before building: move everything in Todoist to a project called "Someday", pull back only what I need, and see after a week or two whether I open the list again and whether I miss anything.
> - Neither React Native nor Flutter for the first version: one small web app, opened on both phone and laptop, with one server holding the list. Then there is hardly any sync to build. The price: it needs a signal, and has no proper widget.
> - If it has to be a real phone app: React Native if I know JavaScript or React, Flutter if I already know Dart.
> - Fading needs no background job: store when each item was last touched, and work out what has faded whenever the list is loaded. "Keep" just resets that time.
> - Show items for their last three days before fading, not one, so missing a day doesn't mean missing the warning.
> - Start with an empty list. Importing the old 60 would bring the bad feeling along, and they would all fade on the same day.
> - Overdue items never fade, so they could become the new 60. Leave it for the first version, but watch it.
> - The first version has no separate review screen: the main page is the review (Today, Fading soon, Everything else).

_Saved `todo/.gitignore` (created):_

> node_modules/
> *.db
> *.db-*
> .env

_Saved `todo/package.json` (created):_

> {
>   "name": "todo",
>   "version": "0.1.0",
>   "private": true,
>   "type": "module",
>   "engines": {
>     "node": ">=22.13"
>   },
>   "scripts": {
>     "start": "node server.js",
>     "dev": "APP_PASSWORD=dev DB_FILE=dev.db FADE_DAYS=0.003 node --watch server.js"
>   },
>   "dependencies": {
>     "chrono-node": "^2.7.0",
>     "express": "^5.0.0"
>   }
> }

_Saved `todo/public/app.js` (created):_

> const $ = (id) => document.getElementById(id);
> const login = $('login');
> const main = $('app');
> const add = $('add');
> const search = $('search');
> const lists = $('lists');
> const message = $('message');
> 
> let editing = null; // id of the item being edited
> let latest = 0; // so a slow, older answer never replaces a newer one
> 
> async function api(path, method = 'GET', body) {
>   const res = await fetch(`/api/${path}`, {
>     method,
>     headers: body ? { 'Content-Type': 'application/json' } : {},
>     body: body ? JSON.stringify(body) : undefined,
>   });
>   const data = await res.json().catch(() => ({}));
>   if (res.status === 401 && path !== 'login') showLogin();
>   if (!res.ok) throw new Error(data.error || 'Something went wrong.');
>   return data;
> }
> 
> function showLogin() {
>   main.hidden = true;
>   login.hidden = false;
> }
> 
> // Runs something, and says so if it fails.
> async function attempt(work) {
>   try {
>     message.textContent = '';
>     await work();
>     return true;
>   } catch (err) {
>     message.textContent = err instanceof TypeError ? "Can't reach the server." : err.message;
>     return false;
>   }
> }
> 
> // --- Drawing ---
> 
> function el(tag, props = {}, ...children) {
>   const node = Object.assign(document.createElement(tag), props);
>   node.append(...children);
>   return node;
> }
> 
> function localToday() {
>   const d = new Date();
>   return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
> }
> 
> function dueLabel(due) {
>   const today = localToday();
>   if (due === today) return 'today';
>   const [y, m, d] = due.split('-').map(Number);
>   const options = { weekday: 'short', day: 'numeric', month: 'short' };
>   if (y !== new Date().getFullYear()) options.year = 'numeric';
>   const label = new Date(y, m - 1, d).toLocaleDateString(undefined, options);
>   return due < today ? `was due ${label}` : `due ${label}`;
> }
> 
> const act = (item, action) => attempt(async () => {
>   await api(`items/${item.id}/${action}`, 'POST');
>   await load();
> });
> 
> function row(item) {
>   if (item.id === editing) return editRow(item);
> 
>   const check = el('input', {
>     type: 'checkbox',
>     checked: item.done,
>     onchange: async () => {
>       if (!(await act(item, item.done ? 'undo' : 'done'))) check.checked = item.done;
>     },
>   });
>   check.setAttribute('aria-label', `Done: ${item.text}`);
> 
>   const li = el('li', { className: item.done ? 'done' : '' }, check);
>   li.append(el('button', {
>     type: 'button',
>     className: 'text',
>     textContent: item.text,
>     title: 'Edit',
>     onclick: () => { editing = item.id; attempt(load); },
>   }));
>   if (item.must) li.append(el('span', { className: 'tag', textContent: 'must' }));
>   if (item.due) li.append(el('span', { className: 'tag', textContent: dueLabel(item.due) }));
>   if (item.faded) li.append(el('span', { className: 'tag', textContent: 'faded' }));
>   if (item.fading || item.faded) {
>     li.append(el('button', { type: 'button', textContent: 'Keep', onclick: () => act(item, 'keep') }));
>   }
>   return li;
> }
> 
> function editRow(item) {
>   const text = el('input', { name: 'text', value: item.text, required: true });
>   text.setAttribute('aria-label', 'Text');
>   const due = el('input', { type: 'date', value: item.due ?? '' });
>   due.setAttribute('aria-label', 'Due date');
>   const must = el('input', { type: 'checkbox', checked: item.must });
>   const close = () => { editing = null; return load(); };
> 
>   const form = el('form', {
>     className: 'edit line',
>     onsubmit: (event) => {
>       event.preventDefault();
>       attempt(async () => {
>         await api(`items/${item.id}`, 'PUT', { text: text.value, due: due.value, must: must.checked });
>         await close();
>       });
>     },
>   },
>   text, due, el('label', {}, must, 'Must'),
>   el('button', { textContent: 'Save' }),
>   el('button', { type: 'button', textContent: 'Cancel', onclick: () => attempt(close) }));
>   form.style.flex = '1';
>   return el('li', {}, form);
> }
> 
> function section(title, items, hint) {
>   if (!items.length) return [];
>   const parts = [el('h2', { textContent: title }), el('ul', {}, ...items.map(row))];
>   if (hint) parts.push(el('p', { className: 'hint', textContent: hint }));
>   return parts;
> }
> 
> async function load() {
>   const mine = ++latest;
>   const q = search.value.trim();
>   const items = await api(`items${q ? `?q=${encodeURIComponent(q)}` : ''}`);
>   if (mine !== latest) return;
> 
>   login.hidden = true;
>   main.hidden = false;
> 
>   if (q) {
>     lists.replaceChildren(...(items.length
>       ? section('Found', items)
>       : [el('p', { className: 'hint', textContent: 'Nothing matches that.' })]));
>     return;
>   }
> 
>   const today = localToday();
>   const isToday = (i) => i.due !== null && i.due <= today;
>   lists.replaceChildren(
>     ...section('Today', items.filter(isToday)),
>     ...section('Fading soon', items.filter((i) => i.fading), 'Do nothing and they go. You can always find them again.'),
>     ...section('Everything else', items.filter((i) => !isToday(i) && !i.fading)),
>   );
>   if (!items.length) {
>     lists.append(el('p', { className: 'hint', textContent: 'Nothing here. Add something above.' }));
>   }
> }
> 
> // --- Events ---
> 
> login.addEventListener('submit', (event) => {
>   event.preventDefault();
>   attempt(async () => {
>     await api('login', 'POST', { password: login.elements.password.value });
>     login.reset();
>     await load();
>   });
> });
> 
> add.addEventListener('submit', (event) => {
>   event.preventDefault();
>   attempt(async () => {
>     await api('items', 'POST', {
>       text: add.elements.text.value,
>       tzOffset: -new Date().getTimezoneOffset(),
>     });
>     add.reset();
>     search.value = '';
>     editing = null;
>     await load();
>   });
> });
> 
> search.addEventListener('input', () => {
>   editing = null;
>   attempt(load);
> });
> 
> // Coming back to the app picks up changes made on the other device.
> document.addEventListener('visibilitychange', () => {
>   if (!document.hidden && !main.hidden && editing === null) attempt(load);
> });
> 
> attempt(load);

_Saved `todo/public/index.html` (created):_

> <!doctype html>
> <html lang="en">
> <head>
>   <meta charset="utf-8">
>   <meta name="viewport" content="width=device-width, initial-scale=1">
>   <meta name="mobile-web-app-capable" content="yes">
>   <meta name="apple-mobile-web-app-capable" content="yes">
>   <meta name="apple-mobile-web-app-title" content="Todo">
>   <title>Todo</title>
>   <style>
>     :root { color-scheme: light dark; --quiet: color-mix(in srgb, currentColor 60%, transparent); }
>     * { box-sizing: border-box; }
>     [hidden] { display: none !important; }
>     body { font: 17px/1.45 system-ui, sans-serif; max-width: 38rem; margin: 0 auto; padding: 1.25rem 1rem 4rem; }
>     input, button { font: inherit; }
>     input:not([type=checkbox]) { padding: .6rem .7rem; border: 1px solid var(--quiet); border-radius: .5rem; background: transparent; color: inherit; }
>     button { padding: .35rem .8rem; border: 1px solid var(--quiet); border-radius: .5rem; background: transparent; color: inherit; cursor: pointer; }
>     form.line { display: flex; gap: .5rem; margin-bottom: .75rem; }
>     form.line input { flex: 1; min-width: 0; }
>     #search { width: 100%; }
>     h2 { font-size: 1rem; margin: 1.75rem 0 .25rem; }
>     ul { list-style: none; margin: 0; padding: 0; }
>     li { display: flex; align-items: center; gap: .7rem; padding: .5rem 0; }
>     li input[type=checkbox] { width: 1.25rem; height: 1.25rem; flex: none; }
>     .text { flex: 1; min-width: 0; padding: 0; border: 0; text-align: left; overflow-wrap: anywhere; }
>     .done .text { text-decoration: line-through; }
>     .tag, .hint { color: var(--quiet); font-size: .875rem; }
>     .tag { white-space: nowrap; }
>     .edit { flex-wrap: wrap; }
>     .edit input[name=text] { flex: 1 1 100%; }
>     .edit label { display: flex; align-items: center; gap: .4rem; }
>     #message { min-height: 1.5rem; margin: .5rem 0 0; }
>   </style>
> </head>
> <body>
>   <form id="login" class="line" hidden>
>     <input name="password" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password" required>
>     <button>Log in</button>
>   </form>
> 
>   <main id="app" hidden>
>     <form id="add" class="line">
>       <input name="text" autocomplete="off" placeholder="Renew passport by March" aria-label="Add something" required>
>       <button>Add</button>
>     </form>
>     <input id="search" type="search" placeholder="Search everything" aria-label="Search everything">
>     <div id="lists"></div>
>   </main>
> 
>   <p id="message" role="status"></p>
>   <script type="module" src="app.js"></script>
> </body>
> </html>

_Saved `todo/server.js` (created):_

> import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto';
> import { fileURLToPath } from 'node:url';
> import { DatabaseSync } from 'node:sqlite';
> import * as chrono from 'chrono-node';
> import express from 'express';
> 
> const DAY = 24 * 60 * 60 * 1000;
> const PORT = Number(process.env.PORT || 3000);
> const DB_FILE = process.env.DB_FILE || fileURLToPath(new URL('todo.db', import.meta.url));
> const PASSWORD = process.env.APP_PASSWORD;
> 
> // The one fading setting. Fractions work: 0.003 days is about four minutes.
> const FADE_DAYS = Number(process.env.FADE_DAYS || 14);
> const FADE_MS = FADE_DAYS * DAY;
> const WARN_MS = FADE_MS * (3 / 14); // the last 3 days of 14, scaled with the setting
> 
> if (!PASSWORD) {
>   console.error('Set APP_PASSWORD first, for example: APP_PASSWORD="something long" npm start');
>   process.exit(1);
> }
> if (!(FADE_MS > 0)) {
>   console.error('FADE_DAYS must be a number above 0.');
>   process.exit(1);
> }
> 
> // --- The one table ---
> 
> const db = new DatabaseSync(DB_FILE);
> db.exec(`
>   CREATE TABLE IF NOT EXISTS items (
>     id         INTEGER PRIMARY KEY,
>     text       TEXT    NOT NULL,
>     due        TEXT,                        -- YYYY-MM-DD, or null
>     must       INTEGER NOT NULL DEFAULT 0,
>     touched_at INTEGER NOT NULL,            -- ms; set on add, edit and keep
>     done_at    INTEGER                      -- ms; null until done
>   )
> `);
> 
> const ORDER = 'ORDER BY due IS NULL, due, must DESC, touched_at DESC';
> const sql = {
>   // Everything not done, minus what has faded. Nothing is ever moved or deleted.
>   list: db.prepare(`
>     SELECT * FROM items
>     WHERE done_at IS NULL AND (due IS NOT NULL OR must = 1 OR touched_at >= ?)
>     ${ORDER}`),
>   // Search looks at everything, faded and done included.
>   search: db.prepare(`SELECT * FROM items WHERE instr(lower(text), lower(?)) > 0 ${ORDER} LIMIT 100`),
>   get: db.prepare('SELECT * FROM items WHERE id = ?'),
>   add: db.prepare('INSERT INTO items (text, due, must, touched_at) VALUES (?, ?, ?, ?)'),
>   edit: db.prepare('UPDATE items SET text = ?, due = ?, must = ?, touched_at = ? WHERE id = ?'),
>   keep: db.prepare('UPDATE items SET touched_at = ? WHERE id = ?'),
>   done: db.prepare('UPDATE items SET done_at = ? WHERE id = ?'),
>   undo: db.prepare('UPDATE items SET done_at = NULL, touched_at = ? WHERE id = ?'),
> };
> 
> function present(row, now = Date.now()) {
>   const canFade = row.done_at === null && row.due === null && !row.must;
>   const left = row.touched_at + FADE_MS - now;
>   return {
>     id: row.id,
>     text: row.text,
>     due: row.due,
>     must: Boolean(row.must),
>     done: row.done_at !== null,
>     faded: canFade && left < 0,
>     fading: canFade && left >= 0 && left <= WARN_MS,
>   };
> }
> 
> // --- Reading what was typed: dates and "must", nothing else ---
> 
> const pad = (n) => String(n).padStart(2, '0');
> 
> function readInput(text, tzOffset) {
>   const now = new Date();
>   // Shift the clock so the UTC fields read as the user's local date.
>   const today = new Date(now.getTime() + tzOffset * 60_000).toISOString().slice(0, 10);
> 
>   const due = chrono
>     .parse(text, { instant: now, timezone: tzOffset }, { forwardDate: true })
>     .map((r) => r.start)
>     // A bare time ("at 5pm") is not a date.
>     .filter((d) => ['day', 'weekday', 'month'].some((part) => d.isCertain(part)))
>     .map((d) => `${d.get('year')}-${pad(d.get('month'))}-${pad(d.get('day'))}`)
>     // "Sort the photos from March 2019" is not a deadline.
>     .find((d) => d >= today);
> 
>   // "must-see film" is not a must.
>   return { due: due ?? null, must: /\bmust\b(?!-)/i.test(text) };
> }
> 
> // --- Login: one password, one signed cookie. A new password logs everyone out. ---
> 
> const key = scryptSync(PASSWORD, 'todo-login', 32);
> const sign = (value) => createHmac('sha256', key).update(value).digest();
> const SESSION = sign('session').toString('hex');
> const same = (a, b) => timingSafeEqual(sign(String(a)), sign(String(b)));
> 
> const MAX_FAILS = 10;
> const FAIL_WINDOW = 15 * 60_000;
> let fails = [];
> 
> function loggedIn(req) {
>   const cookie = (req.headers.cookie || '')
>     .split(';')
>     .map((c) => c.trim())
>     .find((c) => c.startsWith('session='));
>   return Boolean(cookie) && same(cookie.slice('session='.length), SESSION);
> }
> 
> // --- Routes ---
> 
> const app = express();
> app.disable('x-powered-by');
> app.use(express.static(fileURLToPath(new URL('public', import.meta.url))));
> app.use(express.json({ limit: '20kb' }));
> 
> app.post('/api/login', (req, res) => {
>   const now = Date.now();
>   fails = fails.filter((t) => now - t < FAIL_WINDOW);
>   if (fails.length >= MAX_FAILS) {
>     return res.status(429).json({ error: 'Too many wrong tries. Wait 15 minutes.' });
>   }
>   if (!same(req.body?.password ?? '', PASSWORD)) {
>     fails.push(now);
>     return res.status(401).json({ error: 'Wrong password.' });
>   }
>   res.cookie('session', SESSION, {
>     httpOnly: true,
>     sameSite: 'strict',
>     secure: req.headers['x-forwarded-proto'] === 'https',
>     maxAge: 365 * DAY,
>   });
>   res.json({ ok: true });
> });
> 
> app.use('/api', (req, res, next) => {
>   if (!loggedIn(req)) return res.status(401).json({ error: 'Log in first.' });
>   res.set('Cache-Control', 'no-store');
>   next();
> });
> 
> app.get('/api/items', (req, res) => {
>   const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
>   const now = Date.now();
>   const rows = q ? sql.search.all(q) : sql.list.all(now - FADE_MS);
>   res.json(rows.map((row) => present(row, now)));
> });
> 
> const cleanText = (value) => (typeof value === 'string' ? value.trim().slice(0, 2000) : '');
> 
> app.post('/api/items', (req, res) => {
>   const text = cleanText(req.body?.text);
>   if (!text) return res.status(400).json({ error: 'Type something first.' });
>   const offset = Number(req.body.tzOffset);
>   const tzOffset = Number.isFinite(offset) && Math.abs(offset) <= 14 * 60 ? offset : 0;
>   const { due, must } = readInput(text, tzOffset);
>   const { lastInsertRowid } = sql.add.run(text, due, must ? 1 : 0, Date.now());
>   res.status(201).json(present(sql.get.get(lastInsertRowid)));
> });
> 
> // Every change to an existing item: find it, change it, send it back.
> const change = (apply) => (req, res) => {
>   const row = sql.get.get(Number(req.params.id) || 0);
>   if (!row) return res.status(404).json({ error: 'That item is not there.' });
>   const problem = apply(row, req.body ?? {});
>   if (problem) return res.status(400).json({ error: problem });
>   res.json(present(sql.get.get(row.id)));
> };
> 
> app.put('/api/items/:id', change((row, body) => {
>   const text = cleanText(body.text);
>   const due = body.due || null;
>   if (!text) return 'An item needs some text.';
>   if (due !== null && !/^\d{4}-\d{2}-\d{2}$/.test(due)) return 'That date does not look right.';
>   sql.edit.run(text, due, body.must ? 1 : 0, Date.now(), row.id);
> }));
> 
> app.post('/api/items/:id/keep', change((row) => {
>   sql.keep.run(Date.now(), row.id);
> }));
> 
> app.post('/api/items/:id/done', change((row) => {
>   sql.done.run(Date.now(), row.id);
> }));
> 
> app.post('/api/items/:id/undo', change((row) => {
>   sql.undo.run(Date.now(), row.id);
> }));
> 
> app.listen(PORT, (err) => {
>   if (err) throw err;
>   console.log(`Todo on http://localhost:${PORT} (things fade after ${FADE_DAYS} days)`);
> });
