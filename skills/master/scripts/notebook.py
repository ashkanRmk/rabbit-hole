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
LONGEST = 600  # Of one text, so that what a fresh session reads stays small. `finished` may be twice as long.
FACTS = 20  # Of these, for the same reason.
SECRET = re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY|\b(?:sk|ghp|gho|xox[bap])[-_](?:[\w-]*[-_])?(?=\w*\d)\w{16,}|\bAKIA[0-9A-Z]{16}\b")
RIGHT_TO_LEFT = {"ar", "ckb", "fa", "he", "ps", "sd", "ug", "ur", "yi"}
MARKED = re.compile(r"<!-- mentor:([0-9a-f]{8}) -->\n(.*?)\n?<!-- /mentor -->", re.S)
WEB = re.compile(r"https?://", re.I)
LINK = re.compile(r"\]\((?:<([^>\n]+)>|([^)\s]+))\)")

LABELS = {
    "en": {
        "goal": "What you're working towards", "met": "You got there", "left": "Where you left off", "next": "Next", "do": "Do this", "minutes": "About {} minutes",
        "done": "You'll know it worked when", "why": "Why this one", "help": "Help you've had so far", "nothing": "Nothing is waiting. Pick a review, or say what you'd like next.", "rest": "You're done here, and nothing has to follow. A review now and then keeps it fresh.",
        "around": "Find your way", "progress": "What you can do so far", "review": "Review", "notes": "Notes", "practice": "Practice", "projects": "Projects", "roadmap": "The road ahead",
        "resources": "Good sources", "journal": "Journal", "mistakes": "Mistakes worth remembering", "bare": "This one has no page of its own. Do it wherever you like, then come back to the chat and tell how it went.", "updated": "Last updated {}. This part is kept up to date for you; the rest of the page is yours.",
        "home": "Back to the start page", "try": "Try each one before you open the note. Looking first feels like knowing, and isn't. Start at the top and stop when you've had enough.",
        "from": "from {}", "check": "check with", "solid": "You can do these on your own, also later or somewhere new", "alone": "You've done these on your own once", "helped": "You can do these with some help",
        "repeated": "You've done these right after seeing them", "seen": "You've seen these, not tried them yet", "self": "Only from what you said; not checked yet", "shaky": "These need another look", "believed": "You thought", "really": "It is", "again": "came back", "all": "all",
        "yours": "You wrote this in the part above, so it was moved here and not lost", "empty": "Nothing here at the moment.",
    },
    "fa": {
        "goal": "هدفت", "met": "رسیدی به", "left": "کجا بودی", "next": "قدم بعدی", "do": "این کار رو بکن", "minutes": "حدود {} دقیقه",
        "done": "وقتی درست شده که", "why": "چرا این", "help": "کمکی که تا حالا گرفتی", "nothing": "کار نیمه‌تمومی نداری. یه مرور انتخاب کن یا بگو بعدش چی می‌خوای.", "rest": "کارت اینجا تمومه و لازم نیست چیزی دنبالش بیاد. هر از گاهی یه مرور کن که یادت بمونه.",
        "around": "بقیه‌ی دفتر", "progress": "چیزهایی که تا حالا بلدی", "review": "مرور", "notes": "یادداشت‌ها", "practice": "تمرین‌ها", "projects": "پروژه‌ها", "roadmap": "مسیر پیش رو",
        "resources": "منبع‌های خوب", "journal": "دفترچه‌ی خاطرات یادگیری", "mistakes": "اشتباه‌هایی که خوبه یادت بمونه", "bare": "این یکی صفحه‌ی جدا نداره. هر جا راحتی انجامش بده، بعد بیا توی چت بگو چی شد.", "updated": "آخرین به‌روزرسانی: {}. این قسمت خودش تازه می‌شه؛ بقیه‌ی صفحه مال خودته.",
        "home": "برگشت به صفحه‌ی اول", "try": "هر کدوم رو اول خودت امتحان کن، بعد یادداشتش رو باز کن. از بالا شروع کن و هر جا خسته شدی بس کن.",
        "from": "از {}", "check": "جوابت رو با این بسنج:", "solid": "این‌ها رو خودت بلدی، بعد از چند روز یا یه جای تازه هم", "alone": "این‌ها رو یه بار تنهایی انجام دادی", "helped": "این‌ها رو با کمی کمک انجام می‌دی",
        "repeated": "این‌ها رو همون موقع که دیدی انجام دادی", "seen": "این‌ها رو دیدی، ولی هنوز امتحان نکردی", "self": "این‌ها فقط از حرف خودته؛ هنوز بررسی نشده", "shaky": "این‌ها یه نگاه دیگه لازم دارن", "believed": "فکر می‌کردی", "really": "درستش اینه", "again": "دوباره پیش اومد", "all": "همه",
        "yours": "این رو توی قسمت بالا نوشته بودی؛ اومد اینجا که گم نشه", "empty": "فعلاً چیزی اینجا نیست.",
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


def inside(name, what):
    """A path in the notebook, as it is written in links: relative, with forward slashes."""
    need(isinstance(name, str) and 0 < len(name) <= 200 and not re.match(r"[/\\~]|[A-Za-z]:", name) and ".." not in re.split(r"[/\\]", name), f"{what} must be a path inside the notebook, such as Notes/loops.md, and not {str(name)[:80]!r}")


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


def clean(value, one_line=False):
    """Half a character, which JSON allows, becomes a question mark. What stands on a page is one line; `private` does not."""
    if isinstance(value, str):
        value = value.encode("utf-8", "replace").decode("utf-8")
        need(not one_line or not re.search(r"```|\n[ \t]+\S", value.strip()), f"code of several lines belongs on a page, and here a link to it: {value.strip()[:60]}...")
        return " ".join(value.split()) if one_line else value
    if isinstance(value, dict):
        return {clean(key, one_line): clean(inner, one_line and key != "private") for key, inner in value.items()}
    return [clean(inner, one_line) for inner in value] if isinstance(value, list) else value


ABOUT_SKILL = {"title": str, "note": (str, type(None)), "ask": (str, type(None)), "important": bool}
SHAPES = {  # Of a field that is an object, or of each entry of a list.
    "now": {"task": str, "help": list, "minutes": (int, float, str, type(None)), **dict.fromkeys(("link", "done_when", "why", "left_off", "private"), (str, type(None)))},
    "evidence": {"skill": str, "kind": str, "did": str, "ok": bool, "help": list, "allowed": (list, str), "ref": str, **ABOUT_SKILL},
    "mistakes": {"id": str, "believed": str, "really": str, "state": str, "note": (str, type(None))},
    "retract": {"evidence": str, "why": str},
}
FIELDS = {
    "title": str, "lang": str, "labels": dict, "goal": dict, "now": (dict, type(None)), "evidence": list, "mistakes": list, "skills": dict,
    "facts": dict, "decisions": list, "retract": list, "finished": (str, type(None)),
}


CALLED = {str: "text", bool: "true or false", list: "a list", dict: "an object", int: "a number", float: "a number", type(None): "null"}


def right(value, kinds, where):
    kinds = kinds if isinstance(kinds, tuple) else (kinds,)
    need(isinstance(value, kinds) and not (isinstance(value, bool) and bool not in kinds), f"{where} must be {' or '.join(dict.fromkeys(CALLED[kind] for kind in kinds))}")


def fits(item, shape, where, strict):
    need(isinstance(item, dict), f"{where} must be an object with {', '.join(shape)}")
    for name, value in item.items():
        need(name in shape or not strict, f"{where} has no {name!r}; there are: {', '.join(shape)}")
        if name in shape:
            right(value, shape[name], f"{where}.{name}")
        need(name != "help" or all(isinstance(one, str) for one in value), f"{where}.help must be a list of texts: what was given")


def check(data, strict):
    """What the rest relies on. Lines of the log are read with this alone, so that one bad line costs only itself."""
    need(isinstance(data, dict) and data, "nothing to save")
    for name, value in data.items():
        need(name in FIELDS, f"unknown field {name!r}; there are: {', '.join(FIELDS)}")
        right(value, FIELDS[name], name)
    need(all(name in LABELS["en"] and isinstance(value, str) for name, value in data.get("labels", {}).items()), f"labels are texts, and there are: {', '.join(LABELS['en'])}")
    need(all(isinstance(data.get("goal", {}).get(name, ""), str) for name in ("text", "done_when")), "goal.text and goal.done_when are texts")
    need(all(isinstance(one, str) for one in data.get("decisions", [])), "decisions is a list of texts")
    if data.get("now") is not None:
        fits(data["now"], SHAPES["now"], "now", strict)
        need(data["now"].get("task"), "'now' needs a 'task': the one thing to do next")
    for name in ("evidence", "mistakes", "retract"):
        for item in data.get(name, []):
            fits(item, SHAPES[name], name, strict)
    for name, change in data.get("skills", {}).items():
        fits(change, {**ABOUT_SKILL, "due": str}, f"skills.{name}", strict)
        need("due" not in change or re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])", change["due"]), "'due' is a date such as 2027-01-31")
    for item in data.get("evidence", []):
        need(item.get("skill") and item.get("did"), "each piece of evidence needs a 'skill' and what the learner 'did'")
        need(item.get("kind") in KINDS, f"'kind' must be one of {', '.join(sorted(KINDS))}, not {item.get('kind')!r}")
    for item in data.get("mistakes", []):
        need(item.get("id"), "each mistake needs an 'id'")
        need(item.get("state", "open") in ("open", "fixed", "back"), "a mistake is 'open', 'fixed' or 'back'")
    for item in data.get("retract", []):
        need(item.get("evidence") and item.get("why"), "'retract' needs the id of a piece of 'evidence' and 'why'. `skill NAME` lists the ids")


def validate(data, state, day):
    """What is new, against what is known so far."""
    check(data, True)
    need(len(data.get("finished") or "") <= 2 * LONGEST, f"keep 'finished' under {2 * LONGEST} characters")
    for text in texts({name: value for name, value in data.items() if name != "labels"}):
        need(len(text) <= LONGEST or text == data.get("finished"), f"keep each text under {LONGEST} characters and put the rest in a note: {text[:60]}...")
        need(not SECRET.search(text), "this looks like a key or password, which does not belong in the notebook")
    facts = {**state["facts"], **data.get("facts", {})}
    need("facts" not in data or sum(value is not None for value in facts.values()) <= FACTS, f"more than {FACTS} facts would hide the older ones from the next mentor. Forget one with null, or join some: {', '.join(state['facts'])}")
    link = (data.get("now") or {}).get("link")
    for path, what in [(link, "now.link")] * (not WEB.match(link or "")) + [(item.get("note"), "note") for item in [*data.get("evidence", []), *data.get("mistakes", []), *data.get("skills", {}).values()]]:
        if path:
            inside(path, what)
    for item in data.get("evidence", []):
        need(not re.match(r"[/\\~]|[A-Za-z]:", item.get("ref", "")), "'ref' is a path seen from the notebook, or it says nothing on another machine")
        kind, name = item["kind"], item["skill"]
        need(not (kind in ALONE and item.get("help")), f"{name}: with help it is 'helped', not {kind!r}")
        if kind == "later":
            earlier = [e for e in state["skills"].get(name, {}).get("evidence", []) if e["on"] < day and e["ok"] and e["kind"] in TRIED and not e.get("retracted")]
            need(earlier, f"{name}: 'later' means after a real delay, and there is no success on record from an earlier day. Use 'alone'")
    for item in data.get("mistakes", []):
        need(item["id"] in state["mistakes"] or (item.get("believed") and item.get("really")), f"mistake {item['id']!r} is new, so it needs what was 'believed' and what is 'really' so")
    known = {e["id"] for skill in state["skills"].values() for e in skill["evidence"]}
    for item in data.get("retract", []):
        need(item["evidence"] in known, "'retract' needs the id of a piece of 'evidence' that is on record. `skill NAME` lists the ids")


# ---------- From the log to the state ----------

def fresh():
    return {"title": "", "lang": "en", "labels": {}, "goal": {}, "now": None, "skills": {}, "mistakes": {}, "facts": {}, "decisions": [], "finished": None, "reached": [], "links": []}


def skill_of(state, name):
    return state["skills"].setdefault(name, {"title": name, "note": None, "ask": None, "important": False, "evidence": [], "moved": None})


def apply(state, data, record, on):
    goal = data.get("goal", {}).get("text")
    if state["finished"] and goal and goal != state["goal"].get("text") and not data.get("finished"):  # A new goal: what was reached stays reached.
        state["reached"].append({"goal": state["goal"].get("text") or state["title"], "finished": state["finished"], "on": state["on"]})
        state.update(goal={}, finished=None)
    if data.get("finished"):
        state["on"] = on
    for name in ("title", "lang", "finished"):
        if name in data:
            state[name] = data[name]
    for name in ("labels", "goal"):
        state[name].update(data.get(name, {}))
    if "now" in data or data.get("finished"):  # Whoever is done has nothing open.
        state["now"] = data.get("now")
        link = (state["now"] or {}).get("link")
        if link:
            state["links"] = [link] + [one for one in state["links"] if one != link]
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
        skill["evidence"].append({"id": f"{record}.{i}", "on": on, "kind": item["kind"], "ok": item.get("ok", True), "did": item["did"],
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
    if len(alone) > 1 and (len({e["on"] for e in alone}) > 1 or any(e["kind"] == "elsewhere" for e in alone)):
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
        raw, seen = self.log.read_bytes(), set()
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
                data = clean(record["data"])
                key = digest(json.dumps([str(record["id"]), data], sort_keys=True))  # Of a line written by hand, the id alone may not be unique.
                if key in seen:
                    continue
                on = datetime.date.fromisoformat(record["at"][:10]).isoformat()
                check(data, False)
                apply(self.state, data, key[:8], on)
                seen.add(key)
            except (ValueError, KeyError, TypeError, AttributeError, Refused) as error:
                self.problems.append(f"line {number} of .master/events.jsonl cannot be used ({error}). It is still in the file, but what it said is missing here")
                continue
            self.rev += 1
            self.on = on
            self.ids[record["id"]] = self.rev
        return self

    def card(self):
        try:
            self.load()
        except OSError as error:
            return {"folder": str(self.root), "cannot_be_read": str(error)}
        return {"folder": str(self.root), "title": self.state["title"], "last_saved": self.on}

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
            validate(data, self.state, day)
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
            return self.answer(saved=True, **self.changes())

    def answer(self, keep_news=False, **more):
        """Brings everything that is made from the log up to date, and says what could not be. The log is written by now, so nothing here may fail."""
        result = {**more, "rev": self.rev, "folder": str(self.root)}
        try:
            before, news = self.seen().get("files", {}), self.changes(None)
            result.update(self.refresh())
            write(self.meta / "state.json", json.dumps({"about": "Made from events.jsonl, the only record of progress. If they differ, events.jsonl is right.", **self.summary()}, ensure_ascii=False, indent=1) + "\n")
            files = self.files()
            if keep_news:  # Only opened: what the learner changed stays news until the next save.
                files = {**before, **{name: files[name] for name in result.get("pages", []) if name in files and name not in news}}
            write(self.meta / "seen.json", json.dumps({"rev": self.rev, "title": self.readable(self.state["title"]), "blocks": self.blocks, "files": files}, ensure_ascii=False) + "\n")
            result.update({name: found for name, found in (("problems", self.problems), ("fix", self.fix())) if found})
        except Exception as error:  # Whatever it was, it must not hide that the progress is safe.
            result["pages_not_updated"] = f"{type(error).__name__}: {error}"
        if "pages_not_updated" in result:
            result["pages_not_updated"] += ". Progress itself is saved; the pages will be refreshed the next time the notebook is opened"
        return result

    # ---------- The pages ----------

    def refresh(self):
        before = self.seen()
        seen = before.get("blocks", {})
        self.blocks, kept, wrote, failed = {}, [], [], []
        for name, (title, body) in self.pages().items():
            try:
                result = put(self.root / name, title, body, seen.get(name), self.label("yours"), before.get("title") if name == "Overview.md" else None)
            except (OSError, ValueError) as error:  # One page that cannot be written keeps no other from it.
                failed.append(f"{name} is not UTF-8 text and was left alone" if isinstance(error, ValueError) else str(error))
                if name in seen:
                    self.blocks[name] = seen[name]
                continue
            self.blocks[name] = body
            if result:
                wrote.append(name)
            if result == "kept":
                kept.append(name)
        return {name: found for name, found in (("pages", wrote), ("learner_edits_moved_below_in", kept), ("pages_not_updated", "; ".join(failed))) if found}

    def there(self, name):
        try:
            return bool(WEB.match(str(name))) or (self.root / name).exists() or (self.root / str(name).split("#")[0]).is_file()
        except (OSError, ValueError):  # Not a name that a file can have.
            return False

    def made(self, name):
        """A page of ours, which has to follow the record also when nothing is left to say in it."""
        return "<!-- mentor:" in text_of(self.root / name)

    def label(self, name, *values):
        words = {**LABELS["en"], **LABELS.get(self.state["lang"][:2], {}), **self.state["labels"]}
        return words[name].replace("{}", str(values[0])) if values else words[name]

    def link(self, name, title=None):
        """Only to what is there. Without the file it is plain text."""
        if not name or not self.there(name):
            return title or name
        shown = re.sub(r"(?<!\\)[][]", r"\\\g<0>", title or self.heading(name))
        whole = WEB.match(name) or (self.root / name).exists()
        path, part = (name, "") if whole else (name.split("#")[0], "#" + name.split("#", 1)[1])
        target = re.sub(r"[\s()<>]" if WEB.match(name) else r"[\s()<>%#?]", lambda found: urllib.parse.quote(found[0], safe=""), path) + part.replace(" ", "%20")
        return f"[{shown}]({target})"

    def heading(self, name):
        path = self.root / name
        if path.suffix == ".md":
            found = re.search(r"^# +(.+?)\s*$", text_of(path), re.M)
            if found:
                return found[1]
        return path.stem

    def pages_in(self, folder):
        found = [name for name in (path.relative_to(self.root).as_posix() for path in self.markdown()) if name.startswith(folder + "/")]
        # What was worked on last comes first, by the record and not by the date of a file, which a copy changes.
        used = [link.split("#")[0] for link in self.state["links"]] + [skill["note"] for skill in sorted(self.state["skills"].values(), key=lambda s: s["evidence"][-1]["on"] if s["evidence"] else "", reverse=True)]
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
            if not (task.get("link") and self.there(task["link"])):
                home.append(t("bare"))
            if task.get("minutes"):
                home.append(t("minutes", task["minutes"]) + ".")
            if task.get("help"):
                home.append(strong("help", "; ".join(task["help"])))
        else:
            home.append(t("rest" if s["finished"] else "nothing"))
        others = self.lists(reviews)
        around = []
        if "Progress.md" in others:
            around.append(f"[{t('progress')}](Progress.md)")
            if s["mistakes"]:
                around.append(f"[{t('mistakes')}](Progress.md)")
        if "Review.md" in others:
            around.append(f"[{t('review')}](Review.md)" + (f" ({t('from', reviews[0][0])})" if reviews else ""))
        around += [f"[{t(name)}]({file})" for name, file in (("roadmap", "Roadmap.md"), ("resources", "Resources.md"), ("journal", "Journal.md")) if self.there(file)]
        notes = self.pages_in("Notes")
        for name, found in (("projects", self.pages_in("Projects")), ("notes", notes), ("practice", self.pages_in("Practice"))):
            if found:
                more = f" · [{t('all')}](Progress.md)" if len(found) > 6 else ""
                around.append(strong(name, " · ".join(self.link(file) for file in found[:6]) + more))
        if around:
            home += [f"## {t('around')}", "\n".join(f"- {line}" for line in around)]
        home.append(f"*{t('updated', self.on)}*")
        pages = {"Overview.md": (s["title"], "\n\n".join(home)), **others}
        return {name: (self.readable(title), self.readable(body)) for name, (title, body) in pages.items()}

    def readable(self, body):
        """A tag that was only quoted stays visible. In a right-to-left language a line that begins with a Latin word is told to run from the right."""
        body = re.sub(r"(`[^`\n]*`)|<(?=[A-Za-z/!])", lambda found: re.sub(r"<(?=!-- /?mentor)", "&lt;", found[1]) if found[1] else "&lt;", body)
        if re.split(r"[-_]", self.state["lang"].lower())[0] not in RIGHT_TO_LEFT:
            return body
        return re.sub(r"^((?:[-#>]+ )?)(?=[^\w\n]*[A-Za-z])", "\\1\u200f", body, flags=re.M)

    def lists(self, reviews):
        """Progress.md and Review.md. Once made they are always made again, or they would go on saying what was taken back."""
        s, t = self.state, self.label
        pages = {}
        back = f"[{t('home')}](Overview.md)"
        if reviews:
            lines = [f"- **{t('from', date)}:** {skill['ask'] or skill['title']}" + (f" ({t('check')} {self.link(skill['note'])})" if skill["note"] and self.there(skill["note"]) else "") for date, skill, _ in reviews]
            pages["Review.md"] = (t("review"), "\n\n".join([back, t("try"), "\n".join(lines)]))
        elif self.made("Review.md"):
            pages["Review.md"] = (t("review"), f"{back}\n\n{t('empty')}")
        progress = [back]
        for name in ("solid", "alone", "helped", "repeated", "shaky", "self", "seen"):
            of = [skill for skill in s["skills"].values() if skill["evidence"] and level(skill) == name]
            if of:
                last = lambda skill: [e for e in skill["evidence"] if not e.get("retracted")][-1]
                progress += [f"## {t(name)}", "\n".join(f"- {self.link(skill['note'], skill['title']) if skill['note'] else skill['title']}: {last(skill)['did']} ({last(skill)['on']})" for skill in of)]
        if s["mistakes"]:
            lines = [f"- **{t('believed')}:** {m['believed']} **{t('really')}:** {m['really']}" + (f" ({t('again')}, {m['on']})" if m["state"] == "back" else "") + (f" {self.link(m['note'])}" if m.get("note") and self.there(m["note"]) else "") for m in s["mistakes"].values() if m.get("believed") and m.get("really")]
            progress += [f"## {t('mistakes')}", "\n".join(lines)]
        if s["reached"]:
            progress += [f"## {t('met')}", "\n".join(f"- **{one['goal']}** ({one['on']}): {one['finished']}" for one in s["reached"])]
        for label, folder in (("projects", "Projects"), ("notes", "Notes"), ("practice", "Practice")):
            found = self.pages_in(folder)
            if len(found) > 6:
                progress += [f"## {t(label)}", "\n".join(f"- {self.link(name)}" for name in found)]
        if len(progress) == 1 and self.made("Progress.md"):
            progress.append(t("empty"))
        if len(progress) > 1:
            pages["Progress.md"] = (t("progress"), "\n\n".join(progress))
        return pages

    # ---------- What changed, and what is broken ----------

    def markdown(self, only=(".",), ending=".md"):
        for folder, folders, names in (found for start in only for found in os.walk(self.root / start)):
            folders[:] = sorted(name for name in folders if not name.startswith(".") and name not in ("node_modules", "bin", "obj", "venv") and not is_notebook(pathlib.Path(folder, name)))
            for name in sorted(names):
                if name.endswith(ending) and not name.startswith("."):
                    yield pathlib.Path(folder, name)

    def files(self):
        """What cannot be read is left out: it is no page anybody could open."""
        found = {}
        for path in [*self.markdown(), *self.markdown(("Practice", "Projects"), "")][:500]:
            with contextlib.suppress(OSError):
                if path.stat().st_size < 1_000_000:
                    found[path.relative_to(self.root).as_posix()] = hashlib.sha256(path.read_bytes()).hexdigest()[:12]
        return found

    def changes(self, longest=10):
        """Since the last save, whoever changed them: the learner, or the mentor. With None, only the names."""
        before, files = self.seen().get("files"), self.files()
        changed = [name for name, value in files.items() if before.get(name) != value] if before is not None else []
        gone = [name for name in before if name not in files] if before is not None else []
        if longest is None:
            return changed
        cut = lambda names: names[:longest] + ([f"and {len(names) - longest} more"] if len(names) > longest else [])
        return {"changed_since_last_save": {"changed": cut(changed), "gone": cut(gone)}} if changed or gone else {}

    def seen(self):
        try:
            seen = json.loads((self.meta / "seen.json").read_text("utf-8"))
            return seen if isinstance(seen["files"], dict) and isinstance(seen["blocks"], dict) else {}
        except (OSError, ValueError, KeyError, TypeError):
            return {}

    def fix(self):
        """Links that lead nowhere, and pages without a way home."""
        found = []
        wanted = [(self.state["now"] or {}).get("link")] + [skill["note"] for skill in self.state["skills"].values()]
        found += [f"{name} is on record and not in the folder. Write it, or save its new path if it was renamed" for name in dict.fromkeys(wanted) if name and not self.there(name)]
        for path in self.markdown():
            name = path.relative_to(self.root).as_posix()
            text = re.sub(r"^(```|~~~).*?^\1|`[^`\n]*`", "", text_of(path), flags=re.S | re.M)
            targets = [urllib.parse.unquote((a or b).split("#")[0]) for a, b in LINK.findall(text) if not re.match(r"[a-z][a-z+.-]*:|#", a or b, re.I)]
            found += [f"{name} links to {target}, which is not there" for target in dict.fromkeys(targets) if target and not self.there(path.parent / target)]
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
            "rev": self.rev, "title": s["title"], "lang": s["lang"], "today": today, "last_saved": self.on, "goal": s["goal"], "now": s["now"], "finished": s["finished"], **({"reached": [one["goal"] for one in s["reached"][-5:]]} if s["reached"] else {}),
            "facts": dict(list(s["facts"].items())[-FACTS:]), "decisions": s["decisions"][-3:], **({"older_decisions": len(s["decisions"]) - 3} if len(s["decisions"]) > 3 else {}),
            "skills": {name: names[:12] + ([f"and {len(names) - 12} more"] if len(names) > 12 else []) for name, names in by_level.items()},
            "review_waiting": len(waiting), "review_first": [{"skill": name, "since": date, "ask": skill["ask"], "level": level(skill)} for date, skill, name in waiting[:3]],
            "mistakes": {name: {key: m.get(key) for key in ("believed", "really", "state")} for name, m in mistakes[:4]}, **({"more_mistakes": [name for name, _ in mistakes[4:24]]} if len(mistakes) > 4 else {}),
            "fixed_mistakes": dict(sorted(((name, m.get("believed")) for name, m in s["mistakes"].items() if m["state"] == "fixed"), key=lambda item: s["mistakes"][item[0]]["on"])[-6:]),  # One of them may come back.
        }

    def open(self):
        self.load()
        try:
            with self.locked():
                self.load()  # Again, or a save that came between would be undone on the pages.
                news = self.changes()
                extra = self.answer(keep_news=True)
        except OSError as error:
            news, extra = {}, {"read_only": f"{error}. Nothing can be saved here", **({"problems": self.problems} if self.problems else {})}
        return {**self.summary(), "folder": str(self.root), **{key: value for key, value in extra.items() if key not in ("rev", "folder", "pages")}, **news}

    def about(self, name):
        self.load()
        need(name in self.state["skills"], f"no skill called {name!r}. There are: {', '.join(self.state['skills']) or 'none'}")
        skill = self.state["skills"][name]
        return {**{key: skill[key] for key in ("title", "note", "ask", "important")}, "level": level(skill), "due": due(skill), "evidence": skill["evidence"][-15:], "older": max(0, len(skill["evidence"]) - 15)}


def text_of(path):
    try:
        return path.read_text("utf-8", "replace")
    except OSError:
        return ""


def write(path, text):
    """All of it or nothing: a reader never meets half a file."""
    if path.is_symlink():
        raise OSError(f"{path.name} is a link to another place and was left alone")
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


def put(path, title, body, last, yours, old_title=None):
    """Replaces the marked part of a page, and the heading if it is still the old one, and touches nothing else. Returns None, "written" or "kept"."""
    block = f"<!-- mentor:{digest(body)[:8]} -->\n{body}\n<!-- /mentor -->"
    if not path.exists():
        write(path, f"# {title}\n\n{block}\n")
        return "written"
    raw = path.read_bytes().decode("utf-8")
    text = before = raw.replace("\r\n", "\n")
    if old_title and old_title != title and text.startswith(f"# {old_title}\n"):
        text = f"# {title}\n" + text[len(old_title) + 3:]
    found = MARKED.search(text)
    result = "written"
    if found:
        after = text[found.end():]
        if digest(found[2])[:8] != found[1]:  # The learner wrote in the marked part.
            ours = {*(last or "").split("\n"), *body.split("\n")}
            theirs = [line for line in found[2].split("\n") if line.strip() and line not in ours]
            if theirs:
                after = f"\n\n**{yours}:**\n\n" + "\n".join(theirs) + after
                result = "kept"
        new = text[:found.start()] + block + after
    else:  # Taken out, or never there. What the page says stays below it.
        head = re.match(r"\s*# .*\n", text)
        cut = head.end() if head else 0
        new = f"{text[:cut]}\n{block}\n{text[cut:]}"
    if new == before:
        return None
    if path.read_bytes().decode("utf-8") != raw:
        raise OSError(f"{path.name} is being edited right now")
    write(path, new.replace("\n", "\r\n") if "\r\n" in raw else new)
    return result


# ---------- Finding a notebook ----------

def is_notebook(folder):
    try:
        return (folder / ".master" / "events.jsonl").stat().st_size > 0
    except OSError:  # Not there, or not ours to look into.
        return False


def find(folder, named):
    """This folder, or else the one it lies in, and those directly below. A folder that was named is meant alone, and nothing above it."""
    need(folder.is_dir(), f"there is no folder {folder}")
    if named and is_notebook(folder):
        return [folder]
    here = [place for place in [folder, *([] if named else list(folder.parents)[:3])] if is_notebook(place)][:1]
    return here + sorted(place for place in folder.iterdir() if is_notebook(place))


def only(folder, named):
    found = find(folder, named)
    need(found, f"no notebook in {folder}")
    need(len(found) == 1, "several notebooks here, so name one with --in: " + ", ".join(os.path.relpath(p, folder) for p in found))
    return Notebook(found[0])


def start(folder, data):
    validate(data, fresh(), now().date().isoformat())  # Before a folder is made for it.
    need(data.get("title"), "a new notebook needs a 'title' in the learner's language")
    need(not is_notebook(folder), "there is a notebook here already. Run `open`")
    folder.mkdir(parents=True, exist_ok=True)
    others = {item.name for item in folder.iterdir() if not item.name.startswith(".")}
    link = (data.get("now") or {}).get("link")
    if others and not (others <= OURS and link and (folder / link).exists()):  # The first page may be here already.
        base = re.sub(r"[^\w]+", "-", data["title"]).strip("-")[:40].rstrip("-") or "learning"
        need(not is_notebook(folder / base), f"there is a notebook called {base} here already. Run `open --in`, or choose another title")
        folder = next(place for place in (folder / (base + (f"-{n}" if n > 1 else "")) for n in range(1, 1000)) if not place.exists())
    book = Notebook(folder)
    book.meta.mkdir(parents=True, exist_ok=True)
    with open(book.log, "ab"):
        pass
    return book.save(data, 0)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("command", choices=["open", "start", "save", "skill"])
    parser.add_argument("what", nargs="?", metavar="DATA or NAME")
    parser.add_argument("--in", dest="folder")
    parser.add_argument("--rev", type=int)
    args = parser.parse_intermixed_args(argv)  # Older versions stumble over DATA after an option.
    folder = pathlib.Path(args.folder or ".").expanduser().resolve()
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        if args.command in ("start", "save"):
            try:
                data = json.loads(args.what or sys.stdin.buffer.read().decode("utf-8"))
            except ValueError as error:
                raise Refused(f"what came in is not JSON: {error}")
            data = clean(data, one_line=True)
        if args.command == "start":
            result = start(folder, data)
        elif args.command == "save":
            need(args.rev is not None, "save needs --rev, the number that `open` or the last save gave")
            result = only(folder, args.folder).save(data, args.rev)
        elif args.command == "skill":
            result = only(folder, args.folder).about(args.what)
        else:
            found = find(folder, args.folder)
            result = Notebook(found[0]).open() if len(found) == 1 else {"notebooks": [Notebook(p).card() for p in found]}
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
