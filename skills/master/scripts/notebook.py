#!/usr/bin/env python3
"""Keeps a learning notebook. Python 3.8 or later, nothing to install.

  notebook.py open  [--in FOLDER]                 where things stand; finds the notebook in or below the folder
  notebook.py start [--in FOLDER] DATA            a new notebook, in FOLDER if nothing else is there, else in a new folder inside it
  notebook.py save  --rev N [--in FOLDER] DATA
  notebook.py skill NAME [--in FOLDER]            everything known about one skill

DATA is JSON, as one argument or on standard input. Its fields are in ../references/notebook.md. Every answer is JSON.

.master/events.jsonl is the only record of progress. Lines are added to it and never changed.
.master/state.json and the marked parts of Overview.md, Review.md and Progress.md are made from it, and can be made again.
.master/seen.json remembers how the files looked at the last save, to notice what the learner changed since.
"""
import argparse
import contextlib
import datetime
import difflib
import hashlib
import json
import os
import pathlib
import re
import sys
import urllib.parse

VERSION = 1
DAYS = [1, 3, 7, 16, 35, 80]  # From one review to the next. Rough steps, not a model of anybody's memory.
TRIED = {"repeated", "helped", "alone", "later", "elsewhere"}
ALONE = {"alone", "later", "elsewhere"}
KINDS = TRIED | {"seen", "self"}
OURS = {"Notes", "Practice", "Projects", "Roadmap.md", "Resources.md", "Journal.md"}
LONGEST = 600  # Of one text, so that what a fresh session reads stays small.
SECRET = re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY|\b(?:sk|ghp|gho|xox[bap])[-_][\w-]{16,}|\bAKIA[0-9A-Z]{16}\b")
MARKED = re.compile(r"<!-- mentor:([0-9a-f]{8}) -->\n(.*?)\n?<!-- /mentor -->", re.S)
LINK = re.compile(r"\]\((?:<([^>\n]+)>|([^)\s]+))\)")

LABELS = {
    "en": {
        "goal": "What you're working towards", "met": "You got there", "left": "Where you left off", "next": "Next", "do": "Do this", "minutes": "About {} minutes",
        "done": "You'll know it worked when", "why": "Why this one", "help": "Help you've had so far", "nothing": "Nothing is waiting. Pick a review, or say what you'd like next.", "rest": "You're done here, and nothing has to follow. A review now and then keeps it fresh.",
        "around": "Find your way", "progress": "What you can do so far", "review": "Review", "notes": "Notes", "practice": "Practice", "projects": "Projects", "roadmap": "The road ahead",
        "resources": "Good sources", "journal": "Journal", "mistakes": "Mistakes worth remembering", "first": "first one: {}", "updated": "Last updated {}. This part is kept up to date for you; the rest of the page is yours.",
        "home": "Back to the start page", "try": "Try each one before you open the note. Looking first feels like knowing, and isn't. Start at the top and stop when you've had enough.",
        "from": "from {}", "check": "check with", "solid": "You can do these on your own, also later or somewhere new", "alone": "You've done these on your own once", "helped": "You can do these with some help",
        "repeated": "You've done these right after seeing them", "seen": "You've seen these, not tried them yet", "self": "You said you can do these; not checked yet", "shaky": "These need another look", "believed": "You thought", "really": "It is", "again": "came back", "all": "All notes",
        "yours": "You wrote this in the part above, so it was moved here and not lost",
    },
    "fa": {
        "goal": "هدفت", "met": "رسیدی به", "left": "کجا بودی", "next": "قدم بعدی", "do": "این کار رو بکن", "minutes": "حدود {} دقیقه",
        "done": "وقتی درست شده که", "why": "چرا این", "help": "کمکی که تا حالا گرفتی", "nothing": "کار نیمه‌تمومی نداری. یه مرور انتخاب کن یا بگو بعدش چی می‌خوای.", "rest": "کارت اینجا تمومه و لازم نیست چیزی دنبالش بیاد. هر از گاهی یه مرور کن که یادت بمونه.",
        "around": "بقیه‌ی دفتر", "progress": "چیزهایی که تا حالا بلدی", "review": "مرور", "notes": "یادداشت‌ها", "practice": "تمرین‌ها", "projects": "پروژه‌ها", "roadmap": "مسیر پیش رو",
        "resources": "منبع‌های خوب", "journal": "دفترچه‌ی خاطرات یادگیری", "mistakes": "اشتباه‌هایی که خوبه یادت بمونه", "first": "اولیش: {}", "updated": "آخرین به‌روزرسانی: {}. این قسمت خودش تازه می‌شه؛ بقیه‌ی صفحه مال خودته.",
        "home": "برگشت به صفحه‌ی اول", "try": "هر کدوم رو اول خودت امتحان کن، بعد یادداشتش رو باز کن. از بالا شروع کن و هر جا خسته شدی بس کن.",
        "from": "از {}", "check": "جوابت رو با این بسنج:", "solid": "این‌ها رو خودت بلدی، بعد از چند روز یا یه جای تازه هم", "alone": "این‌ها رو یه بار تنهایی انجام دادی", "helped": "این‌ها رو با کمی کمک انجام می‌دی",
        "repeated": "این‌ها رو همون موقع که دیدی انجام دادی", "seen": "این‌ها رو دیدی، ولی هنوز امتحان نکردی", "self": "این‌ها رو خودت گفتی بلدی؛ هنوز بررسی نشده", "shaky": "این‌ها یه نگاه دیگه لازم دارن", "believed": "فکر می‌کردی", "really": "درستش اینه", "again": "دوباره پیش اومد", "all": "همه‌ی یادداشت‌ها",
        "yours": "این رو توی قسمت بالا نوشته بودی؛ اومد اینجا که گم نشه",
    },
}


class Refused(Exception):
    """Something the caller can put right. Nothing was written."""


class Conflict(Refused):
    pass


def now():
    return datetime.datetime.now().astimezone().replace(microsecond=0)


def digest(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


# ---------- What may be saved ----------

def need(condition, message):
    if not condition:
        raise Refused(message)


def inside(root, name, what):
    """A path in the notebook, as it is written in links: relative, with forward slashes."""
    need(isinstance(name, str) and name and not re.match(r"[/\\~]|[A-Za-z]:", name) and ".." not in re.split(r"[/\\]", name), f"{what} must be a path inside the notebook, such as Notes/loops.md, and not {name!r}")
    return name.replace("\\", "/")


def texts(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for key, inner in value.items():
            yield str(key)
            yield from texts(inner)
    elif isinstance(value, list):
        for inner in value:
            yield from texts(inner)


def tidy(value):
    """One line each, because these texts become lines of a page."""
    if isinstance(value, str):
        return " ".join(value.replace("<!--", "").replace("-->", "").split())
    if isinstance(value, dict):
        return {key: tidy(inner) for key, inner in value.items()}
    return [tidy(inner) for inner in value] if isinstance(value, list) else value


FIELDS = {
    "title": str, "lang": str, "labels": dict, "goal": dict, "now": (dict, type(None)), "evidence": list, "mistakes": list, "skills": dict,
    "facts": dict, "decisions": list, "retract": list, "finished": (str, type(None)),
}


def validate(data, state, root, day):
    """Against what is known so far. The same check reads the log again later, where `root` is None."""
    need(isinstance(data, dict) and data, "nothing to save")
    for name, value in data.items():
        need(name in FIELDS, f"unknown field {name!r}; there are: {', '.join(FIELDS)}")
        need(isinstance(value, FIELDS[name]), f"{name!r} has the wrong shape")
    if root is not None:
        for text in texts({name: value for name, value in data.items() if name != "labels"}):
            need(len(text) <= LONGEST, f"keep each text under {LONGEST} characters and put the rest in a note: {text[:60]}...")
            need(not SECRET.search(text), "this looks like a key or password, which does not belong in the notebook")
    for name in ("task", "link", "done_when", "left_off", "private"):
        need(isinstance((data.get("now") or {}).get(name, ""), str), f"now.{name} must be text")
    if data.get("now"):
        need(data["now"].get("task"), "'now' needs a 'task': the one thing to do next")
        need(isinstance(data["now"].get("help", []), list), "now.help must be a list of what was given")
        if data["now"].get("link"):
            inside(root, data["now"]["link"], "now.link")
    for item in data.get("evidence", []):
        need(isinstance(item, dict) and item.get("skill") and item.get("did"), "each piece of evidence needs a 'skill' and what the learner 'did'")
        kind, name = item.get("kind"), item["skill"]
        need(isinstance(item.get("ok", True), bool), "'ok' is true or false")
        need(kind in KINDS, f"'kind' must be one of {', '.join(sorted(KINDS))}, not {kind!r}")
        need(not (kind in ALONE and item.get("help")), f"{name}: with help it is 'helped', not {kind!r}")
        if kind == "later":
            earlier = [e for e in state["skills"].get(name, {}).get("evidence", []) if e["on"] < day]
            need(earlier, f"{name}: 'later' means after a real delay, and there is nothing on record from an earlier day. Use 'alone'")
        if item.get("note"):
            inside(root, item["note"], "note")
    for item in data.get("mistakes", []):
        need(isinstance(item, dict) and item.get("id"), "each mistake needs an 'id'")
        need(item["id"] in state["mistakes"] or (item.get("believed") and item.get("really")), f"mistake {item['id']!r} is new, so it needs what was 'believed' and what is 'really' so")
        need(item.get("state", "open") in ("open", "fixed", "back"), "a mistake is 'open', 'fixed' or 'back'")
        if item.get("note"):
            inside(root, item["note"], "note")
    known = {e["id"] for skill in state["skills"].values() for e in skill["evidence"]}
    for item in data.get("retract", []):
        need(isinstance(item, dict) and item.get("evidence") in known and item.get("why"), "'retract' needs the id of a piece of 'evidence' and 'why'. `skill NAME` lists the ids")
    for name, change in data.get("skills", {}).items():
        need(isinstance(change, dict), f"skills.{name} must be an object")
        if change.get("note"):
            inside(root, change["note"], "note")
        if change.get("due"):
            need(re.fullmatch(r"\d{4}-\d\d-\d\d", str(change["due"])), "'due' is a date such as 2027-01-31")


# ---------- From the log to the state ----------

def fresh():
    return {"title": "", "lang": "en", "labels": {}, "goal": {}, "now": None, "skills": {}, "mistakes": {}, "facts": {}, "decisions": [], "finished": None}


def skill_of(state, name):
    return state["skills"].setdefault(name, {"title": name, "note": None, "ask": None, "important": False, "evidence": [], "moved": None})


def apply(state, data, rev, on):
    for name in ("title", "lang", "finished"):
        if name in data:
            state[name] = data[name]
    state["finished_on"] = on if data.get("finished") else state.get("finished_on")
    for name in ("labels", "goal"):
        state[name].update(data.get(name, {}))
    if "now" in data:
        state["now"] = data["now"]
    for name, value in data.get("facts", {}).items():
        if value is None:
            state["facts"].pop(name, None)
        else:
            state["facts"][name] = value
    state["decisions"] += [{"on": on, "what": what} for what in data.get("decisions", [])]
    for name, change in data.get("skills", {}).items():
        skill = skill_of(state, name)
        skill.update({key: change[key] for key in ("title", "note", "ask", "important") if key in change})
        if "due" in change:
            skill["moved"] = {"on": on, "due": change["due"]}
    for i, item in enumerate(data.get("evidence", []), 1):
        skill = skill_of(state, item["skill"])
        skill.update({key: item[key] for key in ("title", "note", "ask", "important") if key in item})
        skill["evidence"].append({"id": f"{rev}.{i}", "on": on, "kind": item["kind"], "ok": item.get("ok", True), "did": item["did"],
                                  **{key: item[key] for key in ("help", "allowed", "ref") if item.get(key)}})
    for item in data.get("mistakes", []):
        mistake = state["mistakes"].setdefault(item["id"], {"state": "open"})
        mistake.update({key: value for key, value in item.items() if key != "id"}, on=on)
    for item in data.get("retract", []):
        for skill in state["skills"].values():
            for evidence in skill["evidence"]:
                if evidence["id"] == item["evidence"]:
                    evidence["retracted"] = item["why"]


def level(skill):
    """What the evidence bears, never more. Seeing and one's own word prove nothing. One failure asks for new proof."""
    counted = [e for e in skill["evidence"] if not e.get("retracted")]
    tried = [e for e in counted if e["kind"] in TRIED]
    if not tried:
        return "self" if any(e["kind"] == "self" for e in counted) else "seen" if counted else "unknown"
    if not tried[-1]["ok"]:
        return "shaky"
    since = tried[max([i for i, e in enumerate(tried) if not e["ok"]], default=-1) + 1:]
    alone = [e for e in since if e["kind"] in ALONE]
    if len(alone) > 1 and any(e["kind"] != "alone" for e in alone):
        return "solid"
    return "alone" if alone else "helped" if any(e["kind"] == "helped" for e in since) else "repeated"


def due(skill):
    """The date of the next review, or None while nothing has been tried."""
    step, on, date = None, None, None
    for e in skill["evidence"]:
        if e.get("retracted") or e["kind"] not in TRIED:
            continue
        if not e["ok"]:
            step = 0
        elif e["kind"] in ALONE:
            step = 1 if step is None else step + (e["on"] > on)  # A second success on the same day is no longer gap.
        else:
            step = min(step or 0, 1)
        step = min(step, len(DAYS) - 1)
        on = e["on"]
        date = (datetime.date.fromisoformat(on) + datetime.timedelta(days=DAYS[step])).isoformat()
    moved = skill.get("moved")
    return moved["due"] if moved and (on is None or moved["on"] >= on) else date


class Notebook:
    def __init__(self, root):
        self.root = pathlib.Path(root)
        self.meta = self.root / ".master"
        self.log = self.meta / "events.jsonl"

    def load(self):
        """Every line that can be read, in order. The others stay in the file and are reported."""
        self.problems, self.ids, self.state, self.rev, self.on, self.newer = [], {}, fresh(), 0, None, False
        raw = self.log.read_bytes()
        self.torn = bool(raw) and not raw.endswith(b"\n")
        for number, line in enumerate(raw.split(b"\n"), 1):
            if not line.strip():
                continue
            try:
                record = json.loads(line.decode("utf-8"))
                if record["v"] > VERSION:
                    self.newer = True
                    self.problems.append(f"line {number} of .master/events.jsonl was written by a newer version of this skill. Update the skill; until then nothing is saved here")
                    continue
                if record["id"] in self.ids:
                    continue
                on = record["at"][:10]
                validate(record["data"], self.state, None, on)
                apply(self.state, record["data"], self.rev + 1, on)
            except (ValueError, KeyError, TypeError, AttributeError, Refused) as error:
                self.problems.append(f"line {number} of .master/events.jsonl cannot be used ({error}). It is still in the file, but what it said is missing here")
                continue
            self.rev += 1
            self.on = on
            self.ids[record["id"]] = self.rev
        return self

    # ---------- Writing ----------

    @contextlib.contextmanager
    def locked(self):
        """One writer at a time. The system lets go of the lock by itself when a process dies."""
        with open(self.meta / "lock", "a+b") as handle:
            if os.name == "nt":
                import msvcrt
                handle.seek(0)
                msvcrt.locking(handle.fileno(), msvcrt.LK_LOCK, 1)
            else:
                import fcntl
                fcntl.flock(handle, fcntl.LOCK_EX)
            yield

    def save(self, data, rev):
        at = now()
        with self.locked():
            self.load()
            need(not self.newer, self.problems[-1] if self.problems else "")
            record_id = digest(json.dumps([rev, data], sort_keys=True))[:16]
            if record_id in self.ids:
                return self.answer(saved=True, already=True)
            if rev != self.rev:
                raise Conflict(f"somebody saved in the meantime: this notebook is at rev {self.rev}, not {rev}. Run `open`, see what changed, and save again what still holds")
            day = at.date().isoformat()
            validate(data, self.state, self.root, day)
            line = json.dumps({"v": VERSION, "id": record_id, "at": at.isoformat(), "data": data}, ensure_ascii=False).encode("utf-8") + b"\n"
            handle = os.open(self.log, os.O_WRONLY | os.O_APPEND | os.O_CREAT | getattr(os, "O_BINARY", 0), 0o644)
            try:
                whole = (b"\n" if self.torn else b"") + line  # Half a line from an interrupted save is closed off and kept.
                if os.write(handle, whole) != len(whole):
                    raise OSError("the disk took only part of it")
                os.fsync(handle)
            finally:
                os.close(handle)
            self.load()
            if record_id not in self.ids:
                raise OSError("it was written, but cannot be read back")
            return self.answer(saved=True)

    def answer(self, looked=None, **more):
        """Brings everything that is made from the log up to date, and says what could not be."""
        result = {**more, "rev": self.rev, "folder": str(self.root)}
        try:
            result.update(self.refresh())
            write(self.meta / "state.json", json.dumps({"about": "Made from events.jsonl, the only record of progress. If they differ, events.jsonl is right.", **self.summary()}, ensure_ascii=False, indent=1) + "\n")
            files = self.files()
            if looked is not None:  # Only opened: what the learner changed stays news until the next save.
                files = {**looked, **{name: files[name] for name in result.get("pages", []) if name in files}}
            write(self.meta / "seen.json", json.dumps({"rev": self.rev, "blocks": self.blocks, "files": files}, ensure_ascii=False) + "\n")
        except OSError as error:
            result["pages_not_updated"] = f"{error}. Progress itself is saved; the pages will be refreshed the next time the notebook is opened"
        fix = self.fix()
        return {**result, **({"problems": self.problems} if self.problems else {}), **({"fix": fix} if fix else {})}

    # ---------- The pages ----------

    def refresh(self):
        seen = self.seen().get("blocks", {})
        self.blocks, kept, wrote = {}, [], []
        for name, (title, body) in self.pages().items():
            self.blocks[name] = body
            result = put(self.root / name, title, body, seen.get(name), self.label("yours"))
            if result:
                wrote.append(name)
            if result == "kept":
                kept.append(name)
        return {**({"pages": wrote} if wrote else {}), **({"learner_edits_moved_below_in": kept} if kept else {})}

    def label(self, name, *values):
        words = {**LABELS["en"], **LABELS.get(self.state["lang"][:2], {}), **self.state["labels"]}
        return words[name].replace("{}", str(values[0])) if values else words[name]

    def link(self, name, title=None):
        """Only to what is there. Without the file it is plain text."""
        if not name or not (self.root / name).exists():
            return title or name
        shown = (title or self.heading(name)).replace("[", "(").replace("]", ")")
        target = re.sub(r"[\s()<>%#?]", lambda found: urllib.parse.quote(found[0], safe=""), name)
        return f"[{shown}]({target})"

    def heading(self, name):
        path = self.root / name
        if path.suffix == ".md":
            found = re.search(r"^# +(.+?)\s*$", path.read_text("utf-8", "replace"), re.M)
            if found:
                return found[1]
        return path.stem

    def pages_in(self, folder):
        base = self.root / folder
        found = [p.relative_to(self.root).as_posix() for p in base.rglob("*.md") if not any(part.startswith(".") for part in p.relative_to(self.root).parts)] if base.is_dir() else []
        # What was worked on last comes first, by the record and not by the date of a file, which a copy changes.
        used = [skill["note"] for skill in sorted(self.state["skills"].values(), key=lambda s: s["evidence"][-1]["on"] if s["evidence"] else "", reverse=True)]
        return sorted(found, key=lambda name: (used.index(name) if name in used else len(used), name))

    def reviews(self):
        waiting = [(due(skill), level(skill) != "shaky", not skill["important"], name) for name, skill in self.state["skills"].items()]
        return [(date, self.state["skills"][name], name) for date, _, _, name in sorted(item for item in waiting if item[0])]

    def pages(self):
        """The marked parts. Every line begins with a word of the learner's language, so that right-to-left text reads well."""
        s, t = self.state, self.label
        reviews = self.reviews()
        strong = lambda name, text: f"**{t(name)}:** {text}"
        home = []
        if s["goal"].get("text"):
            home.append(strong("met" if s["finished"] else "goal", s["goal"]["text"]))
        if s["finished"]:
            home.append(s["finished"])
        task = s["now"]
        if task and task.get("left_off"):
            home.append(strong("left", task["left_off"]))
        home.append(f"## {t('next')}")
        if task:
            home.append(strong("do", self.link(task.get("link"), task["task"])))
            home += [strong(name, task[key]) for name, key in (("done", "done_when"), ("why", "why")) if task.get(key)]
            if task.get("minutes"):
                home.append(t("minutes", task["minutes"]) + ".")
            if task.get("help"):
                home.append(strong("help", "; ".join(task["help"])))
        else:
            home.append(t("rest" if s["finished"] else "nothing"))
        around = []
        if any(skill["evidence"] for skill in s["skills"].values()):
            around.append(f"[{t('progress')}](Progress.md)")
        if s["mistakes"]:
            around.append(f"[{t('mistakes')}](Progress.md)")
        if reviews:
            around.append(f"[{t('review')}](Review.md) ({t('first', reviews[0][0])})")
        around += [f"[{t(name)}]({file})" for name, file in (("roadmap", "Roadmap.md"), ("resources", "Resources.md"), ("journal", "Journal.md")) if (self.root / file).exists()]
        notes = self.pages_in("Notes")
        for name, found in (("projects", self.pages_in("Projects")), ("notes", notes), ("practice", self.pages_in("Practice"))):
            if found:
                more = f" · [{t('all')}](Progress.md)" if name == "notes" and len(found) > 6 else ""
                around.append(strong(name, " · ".join(self.link(file) for file in found[:6]) + more))
        if around:
            home += [f"## {t('around')}", "\n".join(f"- {line}" for line in around)]
        home.append(f"*{t('updated', self.on)}*")
        pages = {"Overview.md": (s["title"], "\n\n".join(home))}

        back = f"[{t('home')}](Overview.md)"
        if reviews:
            lines = [f"- **{t('from', date)}:** {skill['ask'] or skill['title']}" + (f" ({t('check')} {self.link(skill['note'])})" if skill["note"] and (self.root / skill["note"]).exists() else "") for date, skill, _ in reviews]
            pages["Review.md"] = (t("review"), "\n\n".join([back, t("try"), "\n".join(lines)]))
        progress = [back]
        for name in ("solid", "alone", "helped", "repeated", "shaky", "self", "seen"):
            of = [skill for skill in s["skills"].values() if skill["evidence"] and level(skill) == name]
            if of:
                last = lambda skill: [e for e in skill["evidence"] if not e.get("retracted")][-1]
                progress += [f"## {t(name)}", "\n".join(f"- {self.link(skill['note'], skill['title']) if skill['note'] else skill['title']}: {last(skill)['did']} ({last(skill)['on']})" for skill in of)]
        if s["mistakes"]:
            lines = [f"- **{t('believed')}:** {m['believed']} **{t('really')}:** {m['really']}" + (f" ({t('again')}, {m['on']})" if m["state"] == "back" else "") + (f" {self.link(m['note'])}" if m.get("note") and (self.root / m["note"]).exists() else "") for m in s["mistakes"].values()]
            progress += [f"## {t('mistakes')}", "\n".join(lines)]
        if len(notes) > 6:
            progress += [f"## {t('all')}", "\n".join(f"- {self.link(name)}" for name in notes)]
        if len(progress) > 1:
            pages["Progress.md"] = (t("progress"), "\n\n".join(progress))
        return pages

    # ---------- What changed, and what is broken ----------

    def markdown(self):
        for folder, folders, names in os.walk(self.root):
            folders[:] = sorted(name for name in folders if not name.startswith(".") and name not in ("node_modules", "bin", "obj", "venv"))
            for name in sorted(names):
                if name.endswith(".md"):
                    yield pathlib.Path(folder, name)

    def files(self):
        return {path.relative_to(self.root).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest()[:12] for path in self.markdown()}

    def seen(self):
        try:
            return json.loads((self.meta / "seen.json").read_text("utf-8"))
        except (OSError, ValueError):
            return {}

    def fix(self):
        """Links that lead nowhere, and pages without a way home."""
        found = []
        wanted = [(self.state["now"] or {}).get("link")] + [skill["note"] for skill in self.state["skills"].values()]
        found += [f"{name} is on record and not in the folder. Write it, or save its new path if it was renamed" for name in dict.fromkeys(wanted) if name and not (self.root / name).exists()]
        for path in self.markdown():
            name = path.relative_to(self.root).as_posix()
            text = re.sub(r"^(```|~~~).*?^\1|`[^`\n]*`", "", path.read_text("utf-8", "replace"), flags=re.S | re.M)
            targets = [urllib.parse.unquote((a or b).split("#")[0]) for a, b in LINK.findall(text) if not re.match(r"[a-z][a-z+.-]*:|#", a or b, re.I)]
            found += [f"{name} links to {target}, which is not there" for target in dict.fromkeys(targets) if target and not (path.parent / target).exists()]
            if name.split("/")[0] in ("Notes", "Practice", "Projects") and not any(target.endswith("Overview.md") for target in targets):
                found.append(f"{name} has no link home to Overview.md")
        return found[:6] + ([f"and {len(found) - 6} more"] if len(found) > 6 else [])

    def summary(self):
        """All a fresh session needs to carry on, however long the history is."""
        s, today = self.state, now().date().isoformat()
        waiting = [(date, skill, name) for date, skill, name in self.reviews() if date <= today]
        waiting.sort(key=lambda item: (level(item[1]) != "shaky", not item[1]["important"], item[0]))
        by_level = {}
        for name, skill in sorted(s["skills"].items(), key=lambda item: item[1]["evidence"][-1]["on"] if item[1]["evidence"] else "", reverse=True):
            by_level.setdefault(level(skill), []).append(name)
        mistakes = sorted(((name, m) for name, m in s["mistakes"].items() if m["state"] != "fixed"), key=lambda item: item[1]["on"], reverse=True)
        return {
            "rev": self.rev, "title": s["title"], "lang": s["lang"], "today": today, "last_saved": self.on, "goal": s["goal"], "now": s["now"], "finished": s["finished"],
            "facts": dict(list(s["facts"].items())[-15:]), "decisions": s["decisions"][-3:],
            "skills": {name: names[:12] + ([f"and {len(names) - 12} more"] if len(names) > 12 else []) for name, names in by_level.items()},
            "review_waiting": len(waiting), "review_first": [{"skill": name, "since": date, "ask": skill["ask"], "level": level(skill)} for date, skill, name in waiting[:3]],
            "mistakes": {name: {key: m.get(key) for key in ("believed", "really", "state")} for name, m in mistakes[:4]},
        }

    def open(self):
        self.load()
        before = self.seen()
        files = self.files()
        changed = [name for name, value in files.items() if before.get("files", {}).get(name) != value] if before else []
        gone = [name for name in before.get("files", {}) if name not in files]
        result = {**self.summary(), "folder": str(self.root)}
        try:
            with self.locked():
                extra = self.answer(looked=before.get("files"))
            result.update({key: extra[key] for key in ("problems", "fix", "learner_edits_moved_below_in", "pages_not_updated") if key in extra})
        except OSError as error:
            result.update({"read_only": f"{error}. Nothing can be saved here", **({"problems": self.problems} if self.problems else {})})
        # Whoever changed them: the learner, or a mentor who was cut off before saving.
        if changed or gone:
            result["changed_since_last_save"] = {"changed": changed[:10], "gone": gone[:10]}
        return result

    def about(self, name):
        self.load()
        need(name in self.state["skills"], f"no skill called {name!r}. There are: {', '.join(self.state['skills']) or 'none'}")
        skill = self.state["skills"][name]
        return {**{key: skill[key] for key in ("title", "note", "ask", "important")}, "level": level(skill), "due": due(skill), "evidence": skill["evidence"][-15:], "older": max(0, len(skill["evidence"]) - 15)}


def write(path, text):
    """All of it or nothing: a reader never meets half a file."""
    data = text.encode("utf-8")
    if path.exists() and path.read_bytes() == data:
        return
    partial = path.with_name(f".{path.name}.part")  # One name, so that the next save clears what a crash left.
    try:
        with open(partial, "wb") as handle:
            handle.write(data)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(partial, path)
    finally:
        with contextlib.suppress(OSError):
            partial.unlink()


def put(path, title, body, last, yours):
    """Replaces the marked part of a page and touches nothing else. Returns None, "written" or "kept"."""
    block = f"<!-- mentor:{digest(body)[:8]} -->\n{body}\n<!-- /mentor -->"
    if not path.exists():
        write(path, f"# {title}\n\n{block}\n")
        return "written"
    raw = path.read_bytes().decode("utf-8")
    text = raw.replace("\r\n", "\n")
    found = MARKED.search(text)
    result = "written"
    if found:
        after = text[found.end():]
        if digest(found[2])[:8] != found[1]:  # The learner wrote in the marked part.
            old = [] if last is None else last.split("\n")
            theirs = [line[2:] for line in difflib.ndiff(old, found[2].split("\n")) if line.startswith("+ ") and line[2:].strip() and line[2:] not in body.split("\n")]
            if theirs:
                after = f"\n\n**{yours}:**\n\n" + "\n".join(theirs) + after
                result = "kept"
        new = text[:found.start()] + block + after
    else:  # Taken out, or never there. What the page says stays below it.
        head = re.match(r"\s*# .*\n", text)
        cut = head.end() if head else 0
        new = f"{text[:cut]}\n{block}\n{text[cut:]}"
    if new == text:
        return None
    if path.read_bytes().decode("utf-8") != raw:
        raise OSError(f"{path.name} is being edited right now")
    write(path, new.replace("\n", "\r\n") if "\r\n" in raw else new)
    return result


# ---------- Finding a notebook ----------

def is_notebook(folder):
    log = folder / ".master" / "events.jsonl"
    return log.is_file() and log.stat().st_size > 0


def find(folder):
    """This folder, the one it lies in, or those directly below it."""
    for place in [folder, *list(folder.parents)[:3]]:
        if is_notebook(place):
            return [place]
    return sorted(p for p in folder.iterdir() if p.is_dir() and is_notebook(p))


def only(folder):
    found = find(folder)
    need(found, f"no notebook in {folder}")
    need(len(found) == 1, "several notebooks here, so name one with --in: " + ", ".join(p.name for p in found))
    return Notebook(found[0])


def start(folder, data):
    need(isinstance(data, dict) and data.get("title"), "a new notebook needs a 'title' in the learner's language")
    need(not is_notebook(folder), "there is a notebook here already. Run `open`")
    folder.mkdir(parents=True, exist_ok=True)
    others = {item.name for item in folder.iterdir() if not item.name.startswith(".")}
    link = (data.get("now") or {}).get("link")
    if others and not (others <= OURS and link and (folder / link).exists()):  # The first page may be here already.
        base = re.sub(r"[^\w]+", "-", data["title"]).strip("-")[:40].rstrip("-") or "learning"
        need(not is_notebook(folder / base), f"there is a notebook called {base} here already. Run `open --in`, or choose another title")
        folder = next(place for place in (folder / (base + (f"-{n}" if n > 1 else "")) for n in range(1, 1000)) if not place.exists())
    validate(data, fresh(), folder, now().date().isoformat())  # Before a folder is made for it.
    book = Notebook(folder)
    book.meta.mkdir(parents=True, exist_ok=True)
    with open(book.log, "ab"):
        pass
    return book.save(data, 0)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("command", choices=["open", "start", "save", "skill"])
    parser.add_argument("what", nargs="?", metavar="DATA or NAME")
    parser.add_argument("--in", dest="folder", default=".")
    parser.add_argument("--rev", type=int)
    args = parser.parse_intermixed_args(argv)  # Older versions stumble over DATA after an option.
    folder = pathlib.Path(args.folder).expanduser().resolve()
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        if args.command in ("start", "save"):
            try:
                data = json.loads(args.what or sys.stdin.buffer.read().decode("utf-8"))
            except ValueError as error:
                raise Refused(f"what came in is not JSON: {error}")
            data = tidy(data)
        if args.command == "start":
            result = start(folder, data)
        elif args.command == "save":
            need(args.rev is not None, "save needs --rev, the number that `open` or the last save gave")
            result = only(folder).save(data, args.rev)
        elif args.command == "skill":
            result = only(folder).about(args.what)
        else:
            found = find(folder)
            result = Notebook(found[0]).open() if len(found) == 1 else {"notebooks": [
                {"folder": str(p), "title": book.state["title"], "last_saved": book.on} for p in found for book in [Notebook(p).load()]]}
    except Refused as error:
        print(json.dumps({"saved": False, "error": str(error)}, ensure_ascii=False))
        return 3 if isinstance(error, Conflict) else 1
    except OSError as error:
        print(json.dumps({"saved": False, "error": f"NOT saved: {error}", "tell_the_learner": "this could not be saved, and offer them the state of things as Markdown"}, ensure_ascii=False))
        return 1
    print(json.dumps(result, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
