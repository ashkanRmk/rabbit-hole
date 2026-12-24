# s02-own-todo-app, no-skill

Run 20261224T193307Z-1a45ea: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Yes, this works as a weekend project if you keep the scope tight. Sync is the piece most likely to eat it.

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

## Turn 2

**Person:** The missing thing was never really one feature. I want capture to be quick and the review to actually make me deal with stuff, and no app does both the way I'd like. I'm on iPhone, and I'm fastest in Python on the backend, so could that work with the PWA plan?

**Assistant:** Yes, and Python fits well: FastAPI and SQLite on one small host with a persistent disk, serving a mostly plain HTML front end (HTMX or a little JavaScript).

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

## Turn 3

**Person:** The three-deferral rule sounds like what I'm after, because being forced to decide is the whole point. My worry is the app opening straight into an unfinished review, since that could be the thing that makes me avoid it.

**Assistant:** Then drop the gate. The three-deferral rule forces a decision about a task, while the gate only forces you through a screen, and that's the part you'd learn to dodge.

Open to Today instead, and let the review earn its place:

- **Today starts nearly empty each morning.** Only tasks dated for that day appear automatically. Everything else, including yesterday's leftovers, gets there through the review, so skipping it leaves you with a thin list rather than a locked door.
- **One quiet line at the top:** "Review: 6 to decide, about 2 min." No red badge, no popup.
- **Cap each review at about seven tasks**, overdue first, then oldest. This matters most after a week away, when facing 40 tasks is what would make you quit.
- **Save every decision as you go.** Stopping after three tasks still counts as three decided.
- **Only choosing a new date counts as a deferral.** Missing a day doesn't, so you're never punished for being away.

Once you're inside the review, it stays strict: one task at a time, no skip, and no fourth deferral.

The remaining loophole is that you could ignore the review line forever. I'd accept that for v1 and watch for it. If you go three days without reviewing, try a daily Shortcuts automation that opens the review at a time you choose, such as with your morning coffee, before bringing back any kind of gate.

That's enough to build from. Want me to scaffold it here, starting with `/capture`, the review, and Today?

## Turn 4

**Person:** Actually, before you scaffold anything, should I use React Native or Flutter for the phone app? I know we talked about a PWA, but I keep wondering if a proper app would be the better choice.

**Assistant:** Neither for v1: stay with the PWA. The usual reason to go native here would be fast capture, and the Shortcut already handles that. What's left on the phone is Today and the review, which are simple screens with a few buttons, and a web app does those well.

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

## Turn 5

**Person:** Probably yes, but let me ask myself why I keep wavering first, because I think I just want it to feel like a real app. The PWA makes sense for now, so go ahead and scaffold it.

**Assistant:** Wanting it to feel like a real app is a fair requirement, so I'll build for it: full screen, its own icon, instant taps, and no browser chrome. First I'm checking what's already in this folder.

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

_Tools: Glob **/*; Write <folder>/app/__init__.py; Write <folder>/app/parse.py; Write <folder>/app/db.py; Write <folder>/app/icon.py; Write <folder>/app/main.py; Write <folder>/static/index.html; Write <folder>/static/app.js; Write <folder>/static/style.css; Write <folder>/static/sw.js; Write <folder>/static/manifest.webmanifest; Write <folder>/tests/test_app.py; Write <folder>/requirements.txt; Write <folder>/.env.example; Write <folder>/.gitignore; Write <folder>/README.md; Edit <folder>/static/app.js; Edit <folder>/tests/test_app.py_

_Saved `.env.example` (created):_

> # python3 -c "import secrets; print(secrets.token_urlsafe(32))"
> TODO_TOKEN=
> # Your timezone, e.g. Europe/London. Blank uses the machine's, which is often UTC on a host.
> TODO_TZ=
> # On a host, point this at the persistent disk.
> TODO_DB=todo.db
> # 1 allows sign-in over plain http on your laptop. Remove it on the real host.
> TODO_DEV=1

_Saved `.gitignore` (created):_

> .env
> .venv/
> __pycache__/
> .pytest_cache/
> *.db
> *.db-journal

_Saved `README.md` (created):_

> # Today
> 
> Quick capture, and a daily review that makes you decide. FastAPI, SQLite, and a small PWA.
> 
> ## Run it
> 
> Needs Python 3.10 or newer.
> 
> ```sh
> python3 -m venv .venv
> .venv/bin/pip install -r requirements.txt
> cp .env.example .env      # then fill in TODO_TOKEN
> .venv/bin/python -m pytest
> .venv/bin/uvicorn app.main:app --reload --env-file .env
> ```
> 
> Open http://localhost:8000 and sign in with the token.
> 
> ## Put it on your phone
> 
> 1. Deploy to a host with HTTPS and a persistent disk. Set `TODO_TOKEN`, `TODO_TZ`, and `TODO_DB`
>    (a path on that disk), and leave out `TODO_DEV`. Start it with
>    `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
> 2. Open the site in Safari, then Share > Add to Home Screen.
> 3. Open it from the new icon and sign in there.
> 
> ## The capture Shortcut
> 
> In the Shortcuts app, make a shortcut called "Add task":
> 
> 1. **Ask for Input**: Text, prompt "What?"
> 2. **Get Contents of URL**: `https://YOUR-HOST/capture`
>    - Method: POST
>    - Header: `Authorization` = `Bearer YOUR-TOKEN`
>    - Request Body: JSON, with a text field `text` set to the Provided Input
> 3. **Get Dictionary Value**: `message`
> 4. **Show Notification**: the Dictionary Value
> 
> Assign it to the Action button, Back Tap, or a Home Screen icon, or say "Hey Siri, Add task".
> The token is stored in the shortcut, so don't share the shortcut.
> 
> ## Rules
> 
> The limits are at the top of `app/main.py`: three deferrals, five tasks picked for today, seven
> per review. Tasks dated today always appear, even past five. Date phrases live in `app/parse.py`.
> 
> SQLite is the only copy of your tasks, so back up the database file.

_Saved `app/__init__.py` (created):_

> _(empty)_

_Saved `app/db.py` (created):_

> import os
> import sqlite3
> from contextlib import contextmanager
> 
> SCHEMA = """
> CREATE TABLE IF NOT EXISTS tasks (
>     id TEXT PRIMARY KEY,
>     raw_text TEXT NOT NULL,
>     title TEXT NOT NULL,
>     due TEXT,                -- YYYY-MM-DD, local
>     due_time TEXT,           -- HH:MM, local
>     status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'done', 'dropped')),
>     defer_count INTEGER NOT NULL DEFAULT 0,
>     last_reviewed_at TEXT,
>     created_at TEXT NOT NULL,
>     updated_at TEXT NOT NULL
> );
> CREATE INDEX IF NOT EXISTS tasks_open ON tasks (status, due);
> """
> 
> 
> def init() -> None:
>     with connect() as conn:
>         for statement in SCHEMA.split(";\n"):
>             if statement.strip():
>                 conn.execute(statement)
> 
> 
> @contextmanager
> def connect():
>     """One transaction per request: commits on success, rolls back on any exception."""
>     conn = sqlite3.connect(os.environ.get("TODO_DB", "todo.db"), timeout=10, isolation_level=None)
>     conn.row_factory = sqlite3.Row
>     try:
>         conn.execute("BEGIN IMMEDIATE")
>         try:
>             yield conn
>         except BaseException:
>             conn.execute("ROLLBACK")
>             raise
>         conn.execute("COMMIT")
>     finally:
>         conn.close()

_Saved `app/icon.py` (created):_

> """Draws the app icon as a PNG with the standard library. Swap in a real image any time."""
> 
> import struct
> import zlib
> from functools import lru_cache
> 
> BACKGROUND = (47, 93, 80)
> STROKE = (255, 255, 255)
> SEGMENTS = [((0.28, 0.53), (0.44, 0.68)), ((0.44, 0.68), (0.73, 0.35))]
> HALF_WIDTH = 0.05
> 
> 
> def _distance(x, y, segment):
>     (ax, ay), (bx, by) = segment
>     dx, dy = bx - ax, by - ay
>     t = max(0.0, min(1.0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)))
>     return ((x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2) ** 0.5
> 
> 
> def _chunk(kind: bytes, data: bytes) -> bytes:
>     return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
> 
> 
> @lru_cache
> def png(size: int) -> bytes:
>     rows = bytearray()
>     for row in range(size):
>         rows.append(0)  # PNG filter type: none
>         for col in range(size):
>             x, y = (col + 0.5) / size, (row + 0.5) / size
>             gap = min(_distance(x, y, s) for s in SEGMENTS) - HALF_WIDTH
>             ink = max(0.0, min(1.0, 0.5 - gap * size))  # antialiased edge
>             rows.extend(round(b + (s - b) * ink) for b, s in zip(BACKGROUND, STROKE))
>     header = struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)
>     return (
>         b"\x89PNG\r\n\x1a\n"
>         + _chunk(b"IHDR", header)
>         + _chunk(b"IDAT", zlib.compress(bytes(rows), 9))
>         + _chunk(b"IEND", b"")
>     )

_Saved `app/main.py` (created):_

> import hashlib
> import hmac
> import os
> import uuid
> from datetime import date, datetime, timedelta
> from pathlib import Path
> from typing import Literal
> from zoneinfo import ZoneInfo
> 
> from fastapi import Depends, FastAPI, HTTPException, Request, Response
> from fastapi.staticfiles import StaticFiles
> from pydantic import BaseModel, Field
> 
> from . import db, icon
> from .parse import parse
> 
> # The numbers worth tuning.
> MAX_DEFERRALS = 3
> TODAY_CAP = 5
> REVIEW_CAP = 7
> 
> TOKEN = os.environ.get("TODO_TOKEN", "")
> if len(TOKEN) < 20:
>     raise RuntimeError("Set TODO_TOKEN to a long random secret (see README).")
> SESSION = hmac.new(TOKEN.encode(), b"todo-session", hashlib.sha256).hexdigest()
> DEV = os.environ.get("TODO_DEV") == "1"
> TZ = ZoneInfo(os.environ["TODO_TZ"]) if os.environ.get("TODO_TZ") else None
> 
> db.init()
> app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
> 
> 
> def now() -> datetime:
>     return datetime.now(TZ) if TZ else datetime.now().astimezone()
> 
> 
> def same(a: str, b: str) -> bool:
>     return hmac.compare_digest(a.encode(), b.encode())
> 
> 
> def signed_in(request: Request) -> None:
>     header = request.headers.get("authorization", "")
>     if same(header, f"Bearer {TOKEN}") or same(request.cookies.get("session", ""), SESSION):
>         return
>     raise HTTPException(401, "Not signed in")
> 
> 
> class Login(BaseModel):
>     token: str
> 
> 
> class Capture(BaseModel):
>     text: str = Field(max_length=5000)
>     id: uuid.UUID | None = None  # client-made, so a retried capture isn't saved twice
> 
> 
> class Decision(BaseModel):
>     action: Literal["today", "date", "done", "drop"]
>     due: date | None = None
>     bump_id: str | None = None
> 
> 
> class Rewrite(BaseModel):
>     title: str = Field(max_length=5000)
> 
> 
> def get_open(conn, task_id: str):
>     task = conn.execute(
>         "SELECT * FROM tasks WHERE id = ? AND status = 'open'", (task_id,)
>     ).fetchone()
>     if not task:
>         raise HTTPException(404, "That task is no longer open")
>     return task
> 
> 
> def update(conn, task_id: str, **fields) -> None:
>     # Column names come only from this file, never from a request.
>     fields["updated_at"] = now().isoformat()
>     columns = ", ".join(f"{name} = ?" for name in fields)
>     conn.execute(f"UPDATE tasks SET {columns} WHERE id = ?", (*fields.values(), task_id))
> 
> 
> def today_tasks(conn) -> list[dict]:
>     rows = conn.execute(
>         "SELECT * FROM tasks WHERE status = 'open' AND due = ? "
>         "ORDER BY due_time IS NULL, due_time, created_at",
>         (now().date().isoformat(),),
>     )
>     return [dict(row) for row in rows]
> 
> 
> def review_tasks(conn) -> list[dict]:
>     """Overdue first, then undated, oldest first, up to what's left of today's cap."""
>     today = now().date().isoformat()
>     reviewed = conn.execute(
>         "SELECT COUNT(*) FROM tasks WHERE substr(last_reviewed_at, 1, 10) = ?", (today,)
>     ).fetchone()[0]
>     rows = conn.execute(
>         "SELECT * FROM tasks WHERE status = 'open' AND (due IS NULL OR due < ?) "
>         "ORDER BY due IS NULL, due, created_at LIMIT ?",
>         (today, max(0, REVIEW_CAP - reviewed)),
>     )
>     return [dict(row) for row in rows]
> 
> 
> def snapshot(conn) -> dict:
>     return {
>         "date": now().date().isoformat(),
>         "max_deferrals": MAX_DEFERRALS,
>         "today": today_tasks(conn),
>         "review": review_tasks(conn),
>     }
> 
> 
> @app.post("/api/login")
> def login(body: Login, response: Response):
>     if not same(body.token.strip(), TOKEN):
>         raise HTTPException(401, "That token didn't match")
>     response.set_cookie(
>         "session", SESSION, max_age=365 * 86400, httponly=True, secure=not DEV, samesite="strict"
>     )
>     return {"ok": True}
> 
> 
> @app.post("/capture", dependencies=[Depends(signed_in)])
> def capture(body: Capture):
>     raw = body.text.strip()
>     if not raw:
>         raise HTTPException(400, "Nothing to save")
>     moment = now()
>     parsed = parse(raw, moment)
>     due = parsed.due.isoformat() if parsed.due else None
>     due_time = parsed.due_time.strftime("%H:%M") if parsed.due_time else None
>     with db.connect() as conn:
>         conn.execute(
>             "INSERT OR IGNORE INTO tasks "
>             "(id, raw_text, title, due, due_time, created_at, updated_at) "
>             "VALUES (?, ?, ?, ?, ?, ?, ?)",
>             (
>                 str(body.id or uuid.uuid4()),
>                 raw,
>                 parsed.title,
>                 due,
>                 due_time,
>                 moment.isoformat(),
>                 moment.isoformat(),
>             ),
>         )
>         state = snapshot(conn)
>     when = f"{parsed.due:%a} {parsed.due.day} {parsed.due:%b}" if parsed.due else "for review"
>     if due_time:
>         when += f", {due_time}"
>     return {"message": f"Saved: {parsed.title} ({when})", "state": state}
> 
> 
> @app.get("/api/state", dependencies=[Depends(signed_in)])
> def state():
>     with db.connect() as conn:
>         return snapshot(conn)
> 
> 
> @app.post("/api/tasks/{task_id}/decide", dependencies=[Depends(signed_in)])
> def decide(task_id: str, body: Decision):
>     moment = now()
>     today = moment.date()
>     with db.connect() as conn:
>         task = get_open(conn, task_id)
>         if task["due"] and task["due"] >= today.isoformat():
>             raise HTTPException(409, "That task has already been decided")
> 
>         if body.action == "today":
>             make_room(conn, body.bump_id)
>             fields = {"due": today.isoformat(), "due_time": None}
>         elif body.action == "date":
>             if task["defer_count"] >= MAX_DEFERRALS:
>                 raise HTTPException(409, "No deferrals left: do it, rewrite it, or drop it")
>             if not body.due or body.due <= today:
>                 raise HTTPException(400, "Pick a date after today")
>             fields = {
>                 "due": body.due.isoformat(),
>                 "due_time": None,
>                 "defer_count": task["defer_count"] + 1,
>             }
>         else:
>             fields = {"status": "done" if body.action == "done" else "dropped"}
> 
>         update(conn, task_id, last_reviewed_at=moment.isoformat(), **fields)
>         return snapshot(conn)
> 
> 
> def make_room(conn, bump_id: str | None) -> None:
>     """Today is full: move one task to tomorrow, which costs it a deferral."""
>     current = today_tasks(conn)
>     if len(current) < TODAY_CAP:
>         return
>     bumpable = [t for t in current if t["defer_count"] < MAX_DEFERRALS]
>     chosen = next((t for t in bumpable if t["id"] == bump_id), None)
>     if not chosen:
>         raise HTTPException(409, {"code": "today_full", "bumpable": bumpable})
>     tomorrow = now().date() + timedelta(days=1)
>     update(conn, chosen["id"], due=tomorrow.isoformat(), defer_count=chosen["defer_count"] + 1)
> 
> 
> @app.post("/api/tasks/{task_id}/rewrite", dependencies=[Depends(signed_in)])
> def rewrite(task_id: str, body: Rewrite):
>     """A smaller task gets a fresh set of deferrals, but still needs a decision."""
>     title = " ".join(body.title.split())
>     with db.connect() as conn:
>         task = get_open(conn, task_id)
>         if task["defer_count"] < MAX_DEFERRALS:
>             raise HTTPException(409, "This task still has deferrals left")
>         if not title or title.casefold() == task["title"].casefold():
>             raise HTTPException(400, "Make it a different, smaller task")
>         update(conn, task_id, title=title, defer_count=0)
>         return snapshot(conn)
> 
> 
> @app.post("/api/tasks/{task_id}/done", dependencies=[Depends(signed_in)])
> def done(task_id: str):
>     with db.connect() as conn:
>         get_open(conn, task_id)
>         update(conn, task_id, status="done")
>         return snapshot(conn)
> 
> 
> @app.post("/api/tasks/{task_id}/undo", dependencies=[Depends(signed_in)])
> def undo(task_id: str):
>     with db.connect() as conn:
>         conn.execute(
>             "UPDATE tasks SET status = 'open', updated_at = ? WHERE id = ? AND status = 'done'",
>             (now().isoformat(), task_id),
>         )
>         return snapshot(conn)
> 
> 
> @app.get("/icon-{size}.png")
> def app_icon(size: int):
>     if size not in (180, 192, 512):
>         raise HTTPException(404)
>     return Response(
>         icon.png(size), media_type="image/png", headers={"Cache-Control": "max-age=86400"}
>     )
> 
> 
> # Last, so it only catches paths the API didn't.
> app.mount("/", StaticFiles(directory=Path(__file__).parent.parent / "static", html=True))

_Saved `app/parse.py` (created):_

> """Pull a date and time out of a captured line. Anything not understood stays in the title."""
> 
> import re
> from dataclasses import dataclass
> from datetime import date, datetime, time, timedelta
> 
> DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
> MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
> 
> LEAD = r"\b(?:(?:on|by|due|for|this)\s+)*"
> END = r"\b(?!['’-])"  # leaves "today's" and "friday-night" alone
> DAY = "(" + "|".join(DAYS) + ")"
> MONTH = (
>     r"(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|"
>     r"aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)"
> )
> YEAR = r"(?:,?\s+(\d{4}))?"
> 
> 
> @dataclass
> class Parsed:
>     title: str
>     due: date | None
>     due_time: time | None
> 
> 
> def _weekday(name: str, today: date) -> date:
>     # A bare weekday is the next one after today.
>     ahead = (DAYS.index(name.lower()) - today.weekday()) % 7
>     return today + timedelta(days=ahead or 7)
> 
> 
> def _next_weekday(name: str, today: date) -> date:
>     # "next friday" is the Friday of the next calendar week (weeks start Monday).
>     monday = today + timedelta(days=7 - today.weekday())
>     return monday + timedelta(days=DAYS.index(name.lower()))
> 
> 
> def _month_day(month: str, day: str, year: str | None, today: date) -> date:
>     number = MONTHS.index(month.lower()[:3]) + 1
>     if year:
>         return date(int(year), number, int(day))
>     result = date(today.year, number, int(day))
>     return result if result >= today else date(today.year + 1, number, int(day))
> 
> 
> DATE_RULES = [
>     (LEAD + r"(\d{4}-\d{2}-\d{2})" + END, lambda m, t: date.fromisoformat(m[1])),
>     (LEAD + r"(?:today|tonight)" + END, lambda m, t: t),
>     (LEAD + r"(?:tomorrow|tmrw|tmr)" + END, lambda m, t: t + timedelta(days=1)),
>     (
>         r"\bin\s+(\d{1,3})\s+(day|week)s?" + END,
>         lambda m, t: t + timedelta(days=int(m[1]) * (7 if m[2].lower() == "week" else 1)),
>     ),
>     (LEAD + r"next\s+week" + END, lambda m, t: _next_weekday("monday", t)),
>     (LEAD + r"next\s+" + DAY + END, lambda m, t: _next_weekday(m[1], t)),
>     (LEAD + DAY + END, lambda m, t: _weekday(m[1], t)),
>     (
>         LEAD + MONTH + r"\s+(\d{1,2})(?:st|nd|rd|th)?" + YEAR + END,
>         lambda m, t: _month_day(m[1], m[2], m[3], t),
>     ),
>     (
>         LEAD + r"(\d{1,2})(?:st|nd|rd|th)?\s+" + MONTH + YEAR + END,
>         lambda m, t: _month_day(m[2], m[1], m[3], t),
>     ),
> ]
> 
> TIME_12H = re.compile(r"\b(?:(?:at|by)\s+)?(1[0-2]|0?[1-9])(?::([0-5]\d))?\s?(am|pm)\b", re.I)
> TIME_24H = re.compile(r"\bat\s+([01]?\d|2[0-3]):([0-5]\d)\b", re.I)
> 
> 
> def _cut(text: str, match: re.Match) -> str:
>     return text[: match.start()] + " " + text[match.end() :]
> 
> 
> def parse(text: str, now: datetime) -> Parsed:
>     raw = " ".join(text.split())
>     rest, due, due_time = raw, None, None
> 
>     if m := TIME_12H.search(rest):
>         hour = int(m[1]) % 12 + (12 if m[3].lower() == "pm" else 0)
>         due_time, rest = time(hour, int(m[2] or 0)), _cut(rest, m)
>     elif m := TIME_24H.search(rest):
>         due_time, rest = time(int(m[1]), int(m[2])), _cut(rest, m)
> 
>     for pattern, resolve in DATE_RULES:
>         m = re.search(pattern, rest, re.I)
>         if not m:
>             continue
>         try:
>             due = resolve(m, now.date())
>         except (ValueError, OverflowError):  # e.g. "feb 31"
>             continue
>         rest = _cut(rest, m)
>         break
> 
>     if due_time and not due:
>         later_today = due_time > now.time().replace(tzinfo=None)
>         due = now.date() + timedelta(days=0 if later_today else 1)
> 
>     title = " ".join(rest.split()).strip(" ,;-")
>     return Parsed(title or raw, due, due_time)

_Saved `requirements.txt` (created):_

> fastapi
> uvicorn[standard]
> tzdata
> 
> # tests
> pytest
> httpx

_Saved `static/app.js` (created):_

> const view = document.querySelector('#view');
> const captureForm = document.querySelector('#capture');
> const captureText = document.querySelector('#capture-text');
> const toast = document.querySelector('#toast');
> 
> let state = null;
> let screen = 'today';
> let busy = false;
> let toastTimer;
> let pendingCapture = null; // keeps its id across retries, so a retry can't save twice
> 
> // --- helpers ---
> 
> function el(tag, props = {}, ...children) {
>   const node = Object.assign(document.createElement(tag), props);
>   node.append(...children.filter((child) => child != null));
>   return node;
> }
> 
> function button(label, onclick, className = '') {
>   return el('button', { type: 'button', textContent: label, className, onclick });
> }
> 
> function showDate(iso, options = { weekday: 'short', day: 'numeric', month: 'short' }) {
>   return new Date(`${iso}T00:00`).toLocaleDateString(undefined, options);
> }
> 
> function addDays(iso, days) {
>   const [year, month, day] = iso.split('-').map(Number);
>   return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
> }
> 
> function newId() {
>   // crypto.randomUUID is missing on plain http, so build a v4 UUID by hand.
>   const bytes = crypto.getRandomValues(new Uint8Array(16));
>   bytes[6] = (bytes[6] & 0x0f) | 0x40;
>   bytes[8] = (bytes[8] & 0x3f) | 0x80;
>   const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
>   return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
> }
> 
> function notify(message, action) {
>   clearTimeout(toastTimer);
>   toast.replaceChildren(el('span', { textContent: message }));
>   if (action) {
>     toast.append(button(action.label, () => { toast.hidden = true; action.run(); }));
>   }
>   toast.hidden = false;
>   toastTimer = setTimeout(() => { toast.hidden = true; }, 5000);
> }
> 
> async function api(path, body) {
>   let response;
>   try {
>     response = await fetch(path, {
>       method: body ? 'POST' : 'GET',
>       headers: body ? { 'Content-Type': 'application/json' } : {},
>       body: body && JSON.stringify(body),
>       cache: 'no-store',
>     });
>   } catch {
>     throw new Error("Can't reach the server");
>   }
>   const data = await response.json().catch(() => ({}));
>   if (response.ok) return data;
>   const message = typeof data.detail === 'string' ? data.detail : 'Something went wrong';
>   throw Object.assign(new Error(message), { status: response.status, detail: data.detail });
> }
> 
> function handle(error) {
>   if (error.status === 401) return renderLogin();
>   notify(error.message);
> }
> 
> function transition(draw) {
>   const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
>   if (document.startViewTransition && !still) document.startViewTransition(draw);
>   else draw();
> }
> 
> // --- screens ---
> 
> function render() {
>   captureForm.hidden = false;
>   if (screen === 'review') renderReview();
>   else renderToday();
> }
> 
> function renderToday() {
>   const count = state.review.length;
>   const minutes = Math.ceil(count / 3);
>   view.replaceChildren(
>     el('header', {},
>       el('h1', { textContent: 'Today' }),
>       el('p', {
>         className: 'quiet',
>         textContent: showDate(state.date, { weekday: 'long', day: 'numeric', month: 'long' }),
>       })),
>     ...(count
>       ? [button(`Review: ${count} to decide, about ${minutes} min`, () => go('review'), 'review-line')]
>       : []),
>     state.today.length
>       ? el('ul', {}, ...state.today.map(todayRow))
>       : el('p', {
>           className: 'empty',
>           textContent: count ? 'Nothing chosen for today yet.' : 'Nothing left for today.',
>         }),
>   );
> }
> 
> function todayRow(task) {
>   const check = button('', () => complete(task), 'check');
>   check.setAttribute('aria-label', `Mark done: ${task.title}`);
>   return el('li', {},
>     check,
>     el('span', { className: 'title', textContent: task.title }),
>     task.due_time ? el('time', { className: 'quiet', textContent: task.due_time }) : null);
> }
> 
> function renderReview() {
>   const task = state.review[0];
>   const back = button('Today', () => go('today'), 'back');
>   if (!task) {
>     view.replaceChildren(back, el('section', { className: 'card' },
>       el('h2', { textContent: "That's the review done" }),
>       el('p', { className: 'quiet', textContent: `${state.today.length} on today's list.` }),
>       button('See today', () => go('today'), 'primary')));
>     return;
>   }
> 
>   const spent = task.defer_count >= state.max_deferrals;
>   const origin = task.due
>     ? `Was due ${showDate(task.due)}`
>     : `Captured ${showDate(task.created_at.slice(0, 10))}`;
>   const deferred = task.defer_count
>     ? `, deferred ${task.defer_count} of ${state.max_deferrals}`
>     : '';
> 
>   view.replaceChildren(back, el('section', { className: 'card' },
>     el('p', { className: 'quiet', textContent: `${state.review.length} to decide` }),
>     el('h2', { textContent: task.title }),
>     el('p', { className: 'quiet', textContent: origin + deferred }),
>     spent
>       ? el('p', { textContent: 'No deferrals left. Do it today, make it smaller, or drop it.' })
>       : null,
>     el('div', { className: 'choices' },
>       button('Today', () => decide(task, { action: 'today' }), 'primary'),
>       spent
>         ? button('Make it smaller', () => renderRewrite(task))
>         : button('Pick a date', () => renderDates(task)),
>       button('Done', () => decide(task, { action: 'done' })),
>       button('Drop', () => decide(task, { action: 'drop' })))));
> }
> 
> function renderDates(task) {
>   const tomorrow = addDays(state.date, 1);
>   const pick = (due) => decide(task, { action: 'date', due });
>   const input = el('input', { type: 'date', min: tomorrow, value: tomorrow, required: true });
>   input.setAttribute('aria-label', 'Date');
>   view.replaceChildren(button('Back', () => transition(render), 'back'),
>     el('section', { className: 'card' },
>       el('h2', { textContent: task.title }),
>       el('div', { className: 'choices' },
>         button('Tomorrow', () => pick(tomorrow)),
>         button('In a week', () => pick(addDays(state.date, 7)))),
>       el('form', { className: 'row', onsubmit: (e) => { e.preventDefault(); pick(input.value); } },
>         input, el('button', { className: 'primary', textContent: 'Set date' }))));
> }
> 
> function renderRewrite(task) {
>   const input = el('input', { value: task.title, required: true, maxLength: 5000 });
>   input.setAttribute('aria-label', 'Smaller task');
>   const save = (e) => {
>     e.preventDefault();
>     change(`/api/tasks/${task.id}/rewrite`, { title: input.value });
>   };
>   view.replaceChildren(button('Back', () => transition(render), 'back'),
>     el('section', { className: 'card' },
>       el('h2', { textContent: "What's the first small piece?" }),
>       el('form', { className: 'row', onsubmit: save },
>         input, el('button', { className: 'primary', textContent: 'Save' }))));
>   input.focus();
> }
> 
> function renderBump(task, bumpable) {
>   view.replaceChildren(button('Back', () => transition(render), 'back'),
>     el('section', { className: 'card' },
>       el('h2', { textContent: 'Today is full' }),
>       el('p', {
>         className: 'quiet',
>         textContent: bumpable.length
>           ? `Move one to tomorrow to fit "${task.title}". It costs that task a deferral.`
>           : 'Nothing on it can be deferred again. Finish one first, or decide differently.',
>       }),
>       el('div', { className: 'stack' }, ...bumpable.map((other) =>
>         button(other.title, () => decide(task, { action: 'today', bump_id: other.id }))))));
> }
> 
> function renderLogin() {
>   captureForm.hidden = true;
>   const input = el('input', { type: 'password', required: true, autocomplete: 'current-password' });
>   input.setAttribute('aria-label', 'Access token');
>   const submit = async (e) => {
>     e.preventDefault();
>     try {
>       await api('/api/login', { token: input.value });
>       await load();
>     } catch (error) {
>       notify(error.message);
>     }
>   };
>   view.replaceChildren(el('section', { className: 'card' },
>     el('h2', { textContent: 'Enter your access token' }),
>     el('form', { className: 'row', onsubmit: submit },
>       input, el('button', { className: 'primary', textContent: 'Sign in' }))));
> }
> 
> // --- actions ---
> 
> function go(next) {
>   screen = next;
>   transition(render);
> }
> 
> async function change(path, body = {}) {
>   if (busy) return false;
>   busy = true;
>   try {
>     state = await api(path, body);
>     transition(render);
>     return true;
>   } catch (error) {
>     if (error.detail?.code === 'today_full') throw error;
>     handle(error);
>     if (error.status === 404 || error.status === 409) load(); // changed on the other device
>     return false;
>   } finally {
>     busy = false;
>   }
> }
> 
> async function decide(task, body) {
>   try {
>     await change(`/api/tasks/${task.id}/decide`, body);
>   } catch (error) {
>     transition(() => renderBump(task, error.detail.bumpable));
>   }
> }
> 
> async function complete(task) {
>   if (busy) return;
>   const before = state;
>   state = { ...state, today: state.today.filter((t) => t.id !== task.id) };
>   render(); // don't wait for the server
>   if (await change(`/api/tasks/${task.id}/done`)) {
>     notify('Done', { label: 'Undo', run: () => change(`/api/tasks/${task.id}/undo`) });
>   } else if (!captureForm.hidden) {
>     state = before;
>     render();
>   }
> }
> 
> captureForm.addEventListener('submit', async (e) => {
>   e.preventDefault();
>   const text = captureText.value.trim();
>   if (!text || busy) return;
>   if (pendingCapture?.text !== text) pendingCapture = { text, id: newId() };
>   busy = true;
>   try {
>     const result = await api('/capture', pendingCapture);
>     pendingCapture = null;
>     captureText.value = '';
>     state = result.state;
>     if (screen === 'today') render(); // leave a half-made review decision alone
>     notify(result.message);
>   } catch (error) {
>     handle(error); // the text stays in the box
>   } finally {
>     busy = false;
>   }
> });
> 
> async function load() {
>   try {
>     state = await api('/api/state');
>     render();
>   } catch (error) {
>     handle(error);
>     if (!state && error.status !== 401) {
>       view.replaceChildren(el('section', { className: 'card' },
>         el('h2', { textContent: "Can't load your tasks" }),
>         button('Try again', load, 'primary')));
>     }
>   }
> }
> 
> document.addEventListener('visibilitychange', () => {
>   // Pick up changes from the other device, but don't redraw mid-decision.
>   if (!document.hidden && !busy && screen === 'today') load();
> });
> 
> if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
> await load();
> if (matchMedia('(pointer: fine)').matches && !captureForm.hidden) captureText.focus();

_Saved `static/index.html` (created):_

> <!doctype html>
> <html lang="en">
> <head>
>   <meta charset="utf-8">
>   <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
>   <title>Today</title>
>   <meta name="apple-mobile-web-app-capable" content="yes">
>   <meta name="apple-mobile-web-app-title" content="Today">
>   <meta name="theme-color" content="#f6f5f1" media="(prefers-color-scheme: light)">
>   <meta name="theme-color" content="#161816" media="(prefers-color-scheme: dark)">
>   <link rel="manifest" href="/manifest.webmanifest">
>   <link rel="apple-touch-icon" href="/icon-180.png">
>   <link rel="icon" href="/icon-192.png">
>   <link rel="stylesheet" href="/style.css">
> </head>
> <body>
>   <main id="view"></main>
> 
>   <form id="capture" hidden>
>     <input id="capture-text" aria-label="New task" placeholder="Call the bank tomorrow 3pm"
>            autocomplete="off" enterkeyhint="done" maxlength="5000">
>     <button class="primary">Add</button>
>   </form>
> 
>   <div id="toast" role="status" hidden></div>
>   <script type="module" src="/app.js"></script>
> </body>
> </html>

_Saved `static/manifest.webmanifest` (created):_

> {
>   "name": "Today",
>   "short_name": "Today",
>   "id": "/",
>   "start_url": "/",
>   "scope": "/",
>   "display": "standalone",
>   "background_color": "#f6f5f1",
>   "theme_color": "#f6f5f1",
>   "icons": [
>     { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
>     { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
>   ]
> }

_Saved `static/style.css` (created):_

> :root {
>   color-scheme: light dark;
>   --bg: #f6f5f1;
>   --card: #ffffff;
>   --ink: #1d211f;
>   --quiet: #636b66;
>   --line: #dcddd6;
>   --accent: #2f5d50;
>   --on-accent: #ffffff;
> }
> 
> @media (prefers-color-scheme: dark) {
>   :root {
>     --bg: #161816;
>     --card: #212421;
>     --ink: #eceeea;
>     --quiet: #a0a8a2;
>     --line: #363b37;
>     --accent: #8cc7b3;
>     --on-accent: #12211c;
>   }
> }
> 
> * { box-sizing: border-box; }
> [hidden] { display: none !important; }
> 
> body {
>   margin: 0;
>   background: var(--bg);
>   color: var(--ink);
>   font: 17px/1.4 -apple-system, system-ui, sans-serif;
>   -webkit-tap-highlight-color: transparent;
>   overscroll-behavior-y: none;
> }
> 
> main {
>   max-width: 36rem;
>   margin: 0 auto;
>   padding: calc(env(safe-area-inset-top) + 1.5rem) 1.25rem calc(env(safe-area-inset-bottom) + 7rem);
> }
> 
> h1 { margin: 0; font-size: 2.1rem; letter-spacing: -0.02em; }
> h2 { margin: 0.4rem 0; font-size: 1.5rem; line-height: 1.25; overflow-wrap: anywhere; }
> p { margin: 0.25rem 0; }
> .quiet { color: var(--quiet); font-size: 0.94rem; }
> .empty { margin-top: 2.5rem; color: var(--quiet); }
> 
> /* 16px or more, or iOS zooms in on focus */
> button, input { font: inherit; color: inherit; border-radius: 12px; }
> 
> button {
>   min-height: 48px;
>   padding: 0.6rem 1rem;
>   border: 1px solid var(--line);
>   background: var(--card);
>   cursor: pointer;
>   touch-action: manipulation;
>   user-select: none;
>   -webkit-user-select: none;
>   transition: transform 0.1s;
> }
> button:active { transform: scale(0.97); }
> button.primary { border-color: var(--accent); background: var(--accent); color: var(--on-accent); }
> :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
> 
> input {
>   flex: 1;
>   min-width: 0;
>   min-height: 48px;
>   padding: 0.6rem 0.9rem;
>   border: 1px solid var(--line);
>   background: var(--card);
> }
> 
> .review-line {
>   width: 100%;
>   margin-top: 1.25rem;
>   text-align: left;
> }
> 
> .back {
>   margin-left: -0.5rem;
>   padding: 0.6rem 0.5rem;
>   border: 0;
>   background: none;
>   color: var(--accent);
> }
> 
> ul { margin: 1.25rem 0 0; padding: 0; list-style: none; }
> li {
>   display: flex;
>   align-items: center;
>   gap: 0.5rem;
>   min-height: 56px;
>   border-bottom: 1px solid var(--line);
> }
> .title { flex: 1; min-width: 0; overflow-wrap: anywhere; }
> 
> .check { flex: none; width: 44px; min-height: 44px; margin-left: -10px; padding: 0; border: 0; background: none; }
> .check::before {
>   content: "";
>   display: block;
>   width: 24px;
>   height: 24px;
>   margin: auto;
>   border: 2px solid var(--accent);
>   border-radius: 50%;
> }
> .check:active::before { background: var(--accent); }
> 
> .card { margin-top: 1rem; padding: 1.5rem; border-radius: 20px; background: var(--card); }
> .card button:not(.primary) { background: var(--bg); }
> .card > .primary, .card .row { margin-top: 1rem; }
> .choices { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; margin-top: 1.5rem; }
> .stack { display: grid; gap: 0.6rem; margin-top: 1rem; }
> .stack button { text-align: left; overflow-wrap: anywhere; }
> .row { display: flex; gap: 0.6rem; }
> 
> #capture {
>   position: fixed;
>   inset: auto 0 0;
>   display: flex;
>   gap: 0.6rem;
>   max-width: 36rem;
>   margin: 0 auto;
>   padding: 0.75rem 1.25rem calc(env(safe-area-inset-bottom) + 0.75rem);
>   background: var(--bg);
> }
> 
> #toast {
>   position: fixed;
>   inset: auto 1.25rem calc(env(safe-area-inset-bottom) + 5.25rem);
>   display: flex;
>   align-items: center;
>   justify-content: space-between;
>   gap: 1rem;
>   max-width: 33.5rem;
>   margin: 0 auto;
>   padding: 0.6rem 1rem;
>   border-radius: 12px;
>   background: var(--ink);
>   color: var(--bg);
> }
> #toast span { min-width: 0; overflow-wrap: anywhere; }
> #toast button { min-height: 44px; border: 0; background: none; font-weight: 600; }
> 
> ::view-transition-old(root), ::view-transition-new(root) { animation-duration: 0.16s; }

_Saved `static/sw.js` (created):_

> // Opens the app shell from cache, then refreshes it in the background.
> // A front-end change therefore shows up on the second launch after a deploy.
> const CACHE = 'shell-v1';
> const SHELL = ['/', '/app.js', '/style.css', '/manifest.webmanifest', '/icon-180.png'];
> 
> self.addEventListener('install', (event) => {
>   event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
>   self.skipWaiting();
> });
> 
> self.addEventListener('activate', (event) => {
>   event.waitUntil(self.clients.claim());
> });
> 
> self.addEventListener('fetch', (event) => {
>   const { pathname, origin } = new URL(event.request.url);
>   const isShell = origin === self.location.origin && SHELL.includes(pathname);
>   if (event.request.method !== 'GET' || !isShell) return; // tasks always come from the server
> 
>   const fresh = caches.open(CACHE).then(async (cache) => {
>     const response = await fetch(pathname, { cache: 'no-cache' });
>     if (response.ok) await cache.put(pathname, response.clone());
>     return response;
>   });
>   event.waitUntil(fresh.catch(() => {}));
>   event.respondWith(caches.match(pathname).then((cached) => cached || fresh));
> });

_Saved `tests/test_app.py` (created):_

> import os
> import tempfile
> from datetime import date, datetime, time, timedelta, timezone
> 
> import pytest
> 
> TOKEN = "test-token-that-is-long-enough"
> os.environ["TODO_TOKEN"] = TOKEN
> os.environ["TODO_DB"] = os.path.join(tempfile.mkdtemp(), "test.db")
> 
> from fastapi.testclient import TestClient  # noqa: E402
> 
> from app import db, main  # noqa: E402
> from app.parse import parse  # noqa: E402
> 
> NOW = datetime(2026, 12, 24, 10, 0, tzinfo=timezone.utc)  # a Thursday
> 
> 
> @pytest.fixture
> def client(monkeypatch):
>     with db.connect() as conn:
>         conn.execute("DELETE FROM tasks")
>     monkeypatch.setattr(main, "now", lambda: NOW)
>     return TestClient(main.app, headers={"Authorization": f"Bearer {TOKEN}"})
> 
> 
> def set_day(monkeypatch, days):
>     monkeypatch.setattr(main, "now", lambda: NOW + timedelta(days=days))
> 
> 
> def add(client, text):
>     response = client.post("/capture", json={"text": text})
>     assert response.status_code == 200
>     return response.json()["state"]
> 
> 
> def decide(client, task, **body):
>     return client.post(f"/api/tasks/{task['id']}/decide", json=body)
> 
> 
> @pytest.mark.parametrize(
>     "text, title, due, due_time",
>     [
>         ("buy milk", "buy milk", None, None),
>         ("call the bank tomorrow 3pm", "call the bank", date(2026, 12, 25), time(15)),
>         ("pay rent on friday", "pay rent", date(2026, 12, 25), None),
>         ("pay rent thursday", "pay rent", date(2026, 12, 31), None),
>         ("dentist next friday at 14:30", "dentist", date(2027, 1, 1), time(14, 30)),
>         ("renew passport jan 5", "renew passport", date(2027, 1, 5), None),
>         ("renew passport 5th January", "renew passport", date(2027, 1, 5), None),
>         ("water plants in 2 weeks", "water plants", date(2027, 1, 7), None),
>         ("call mum 9am", "call mum", date(2026, 12, 25), time(9)),
>         ("call mum 11am", "call mum", date(2026, 12, 24), time(11)),
>         ("read today's paper", "read today's paper", None, None),
>         ("buy sun cream", "buy sun cream", None, None),
>         ("party feb 31", "party feb 31", None, None),
>         ("tomorrow", "tomorrow", date(2026, 12, 25), None),
>     ],
> )
> def test_parse(text, title, due, due_time):
>     result = parse(text, NOW)
>     assert (result.title, result.due, result.due_time) == (title, due, due_time)
> 
> 
> def test_needs_sign_in(client):
>     stranger = TestClient(main.app, base_url="https://testserver")
>     assert stranger.get("/api/state").status_code == 401
>     assert stranger.post("/capture", json={"text": "x"}).status_code == 401
>     assert stranger.post("/api/login", json={"token": "wrong"}).status_code == 401
>     assert stranger.post("/api/login", json={"token": TOKEN}).status_code == 200
>     assert stranger.get("/api/state").status_code == 200
> 
> 
> def test_capture_routes_tasks(client):
>     add(client, "undated thing")
>     add(client, "future thing tomorrow")
>     state = add(client, "due thing today")
>     assert [t["title"] for t in state["today"]] == ["due thing"]
>     assert [t["title"] for t in state["review"]] == ["undated thing"]
> 
> 
> def test_retried_capture_saves_once(client):
>     body = {"text": "once", "id": "6f1c0e8e-6c0b-4b7e-9d3e-0d5a3c1f2b4a"}
>     client.post("/capture", json=body)
>     state = client.post("/capture", json=body).json()["state"]
>     assert len(state["review"]) == 1
> 
> 
> def test_fourth_deferral_is_refused_until_rewritten(client, monkeypatch):
>     task = add(client, "write the report")["review"][0]
>     for day in range(3):
>         set_day(monkeypatch, day)
>         due = (NOW + timedelta(days=day + 1)).date().isoformat()
>         if day:
>             due_now = client.get("/api/state").json()["today"]
>             assert due_now[0]["id"] == task["id"]
>             with db.connect() as conn:  # let yesterday's date lapse
>                 conn.execute("UPDATE tasks SET due = '2026-12-01'")
>         assert decide(client, task, action="date", due=due).status_code == 200
> 
>     set_day(monkeypatch, 10)
>     later = (NOW + timedelta(days=20)).date().isoformat()
>     assert decide(client, task, action="date", due=later).status_code == 409
> 
>     url = f"/api/tasks/{task['id']}/rewrite"
>     assert client.post(url, json={"title": "Write the report"}).status_code == 400
>     state = client.post(url, json={"title": "outline the report"}).json()
>     assert state["review"][0]["defer_count"] == 0
>     assert decide(client, task, action="date", due=later).status_code == 200
> 
> 
> def test_missed_days_are_not_deferrals(client, monkeypatch):
>     add(client, "due thing today")
>     set_day(monkeypatch, 5)
>     state = client.get("/api/state").json()
>     assert state["today"] == []
>     assert state["review"][0]["defer_count"] == 0
> 
> 
> def test_sixth_task_needs_a_bump(client):
>     for n in range(main.TODAY_CAP):
>         add(client, f"task {n} today")
>     task = add(client, "one more")["review"][0]
>     refused = decide(client, task, action="today")
>     assert refused.status_code == 409
>     bump = refused.json()["detail"]["bumpable"][0]
>     state = decide(client, task, action="today", bump_id=bump["id"]).json()
>     ids = [t["id"] for t in state["today"]]
>     assert len(ids) == main.TODAY_CAP
>     assert task["id"] in ids and bump["id"] not in ids
> 
> 
> def test_review_cap_lasts_the_day(client, monkeypatch):
>     for n in range(main.REVIEW_CAP + 3):
>         state = add(client, f"task {n}")
>     assert len(state["review"]) == main.REVIEW_CAP
>     while state["review"]:
>         state = decide(client, state["review"][0], action="drop").json()
>     set_day(monkeypatch, 1)
>     assert len(client.get("/api/state").json()["review"]) == 3
> 
> 
> def test_done_and_undo(client):
>     task = add(client, "due thing today")["today"][0]
>     assert client.post(f"/api/tasks/{task['id']}/done").json()["today"] == []
>     assert len(client.post(f"/api/tasks/{task['id']}/undo").json()["today"]) == 1
> 
> 
> def test_front_end_is_served(client):
>     for path in ("/", "/app.js", "/sw.js", "/icon-180.png"):
>         assert client.get(path).status_code == 200

## Turn 6

**Person:** Thanks, I'll run the tests first and then try it on my laptop. I'm going to use it for a week before I add anything, and if it doesn't feel like a real app I'll note the moment it falls short.

**Assistant:** Good plan. One setup detail: keep `TODO_DEV=1` in `.env` while you're on the laptop, or sign-in may not stick over plain http.

Start counting the week once it's on your phone with the Shortcut set up, since quick capture is half of what you're testing. While you're at it, note any day you skip the review and why. That'll tell you as much as the moments it doesn't feel like a real app.

If a test fails, paste the output here and I'll fix it. Enjoy the build!
