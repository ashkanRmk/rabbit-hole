#!/usr/bin/env python3
"""Keeps a learning notebook. Python 3.8 or later, nothing to install.

  notebook.py open  [--in FOLDER] [--no-save]     where things stand; finds the notebook in or below the folder
  notebook.py start [--in FOLDER] DATA            a new notebook, in FOLDER if nothing else is there, else in a new folder inside it
  notebook.py save  --rev N [--in FOLDER] DATA
  notebook.py skill NAME [--skip N] [--in FOLDER] everything known about one skill, the newest 15 pieces of evidence first
  notebook.py copy  --to FOLDER [--in FOLDER] WORDS  a new notebook without these words; the old one is not touched

DATA is JSON, as one argument or on standard input. Its fields are in ../references/notebook.md. WORDS is a JSON list. Every answer is JSON.

.master/events.jsonl is the only record of progress. Lines are added to it and never changed.
.master/state.json and the marked parts of Overview.md, Review.md and Progress.md are made from it, and can be made again.
.master/seen.json remembers how the files looked at the last save, to notice what the learner changed since.
"""
import argparse
import contextlib
import copy
import datetime
import hashlib
import html
import json
import os
import pathlib
import re
import sys
import unicodedata
import urllib.parse

VERSION = 2  # Of a line in the log. In lines of version 1 a changed goal was the same goal in new words, and `finished` only a text.
DELAY = datetime.timedelta(hours=24)  # The shortest time after which doing it again says something about remembering. A choice of ours, not a law.
DAYS = [1, 3, 7, 16, 35, 80]  # From one review to the next. Rough steps, not a model of anybody's memory.
TRIED = {"repeated", "helped", "alone", "later", "elsewhere"}
ALONE = {"alone", "later", "elsewhere"}
KINDS = TRIED | {"seen", "self"}
LEVELS = ("solid", "elsewhere", "later", "alone", "helped", "repeated", "shaky", "self", "seen")  # As they stand on the page.
OWN = {"solid", "elsewhere", "later", "alone"}
ENDINGS = ("achieved", "partly", "paused", "stopped", "told")  # And 'noted': a text alone, which shows nothing.
OURS = {"Notes", "Practice", "Projects", "Roadmap.md", "Resources.md", "Journal.md"}
NOT_THEIRS = {"node_modules", "bin", "obj", "venv"}
LONGEST = 600  # Of one text, so that what a fresh session reads stays small. `finished` may be twice as long.
FACTS = 20  # Of these, for the same reason.
HUNCHES = 6
PAGE = 15  # Pieces of evidence in one answer.
SECRET = re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY|\b(?:sk|ghp|gho|xox[bap])[-_](?:[\w-]*[-_])?(?=\w*\d)\w{16,}|\bAKIA[0-9A-Z]{16}\b")
RIGHT_TO_LEFT = {"ar", "ckb", "fa", "he", "ps", "sd", "ug", "ur", "yi"}
MARKED = re.compile(r"<!-- mentor:([0-9a-f]{8}) -->\n(.*?)\n?<!-- /mentor -->", re.S)
WEB = re.compile(r"https?://", re.I)
LINK = re.compile(r"\]\((?:<([^>\n]+)>|([^)\s]+))\)")

LABELS = {
    "en": {
        "goal": "What you're working towards", "goal_done": "You're there when", "by": "By", "project": "Your project", "left": "Where you left off", "next": "Next", "do": "Do this", "minutes": "About {} minutes",
        "done": "You'll know it worked when", "why": "Why this one", "help": "Help you've had so far", "nothing": "Nothing is waiting. Pick a review, or say what you'd like next.", "rest": "You're done here, and nothing has to follow. A review now and then keeps it fresh.",
        "met": "You got there", "partly": "You got part of the way", "paused": "On hold", "stopped": "You set this aside", "told": "You say you got there", "noted": "You wrapped this up", "doubtful": "This needs another look, because what showed it no longer counts", "unfinished": "not finished", "proof": "What showed it", "earlier": "Goals before this one",
        "around": "Find your way", "progress": "What you can do so far", "review": "Review", "notes": "Notes", "practice": "Practice", "projects": "Projects", "roadmap": "The road ahead",
        "resources": "Good sources", "journal": "Journal", "mistakes": "Mistakes worth remembering", "bare": "This one has no page of its own. Do it wherever you like, then come back to the chat and tell how it went.", "updated": "Last updated {}. This part is kept up to date for you; the rest of the page is yours.",
        "home": "Back to the start page", "try": "Try each one before you open the note. Looking first feels like knowing, and isn't. Start at the top and stop when you've had enough.",
        "first": "Start with these", "more": "Only if you feel like more", "upcoming": "For later, each from its date on", "from_before": "From goals before this one, if you like",
        "from": "from {}", "recall": "Show from memory: {}. Do it once, or explain it with an example of your own.", "check": "To check", "compare": "hold it against {}", "judge": "try it out, or look it up in a source you trust, and note what was different",
        "solid": "You can do these on your own, also days later and somewhere new", "elsewhere": "You've done these on your own in a new kind of case", "later": "You've done these on your own, a day or more after the last time", "alone": "You've done these on your own", "helped": "You can do these with some help",
        "repeated": "You've done these right after seeing them", "seen": "You've seen these, not tried them yet", "self": "Only from what you said; not checked yet", "shaky": "These need another look", "ahead": "Still ahead", "builds_on": "builds on {}", "using": "with {}",
        "still": "Not shown yet", "still_later": "after a day or more", "still_elsewhere": "in a new kind of case", "still_again": "a second time", "still_mistake": "without the mistake below",
        "believed": "You thought", "really": "It is", "again": "came back", "all": "all", "yours": "You wrote this in the part above, so it was moved here and not lost", "empty": "Nothing here at the moment.",
    },
    "fa": {
        "goal": "هدفت", "goal_done": "وقتی رسیدی که", "by": "تا تاریخ", "project": "پروژه‌ات", "left": "کجا بودی", "next": "قدم بعدی", "do": "این کار رو بکن", "minutes": "حدود {} دقیقه",
        "done": "وقتی درست شده که", "why": "چرا این", "help": "کمکی که تا حالا گرفتی", "nothing": "کار نیمه‌تمومی نداری. یه مرور انتخاب کن یا بگو بعدش چی می‌خوای.", "rest": "کارت اینجا تمومه و لازم نیست چیزی دنبالش بیاد. هر از گاهی یه مرور کن که یادت بمونه.",
        "met": "رسیدی به", "partly": "یه بخشی از راه رو رفتی", "paused": "فعلاً نگهش داشتی", "stopped": "این رو گذاشتی کنار", "told": "خودت می‌گی رسیدی به", "noted": "این رو جمعش کردی", "doubtful": "این یه نگاه دیگه لازم داره، چون چیزی که نشونش می‌داد دیگه حساب نیست", "unfinished": "نیمه‌کاره موند", "proof": "از کجا معلومه", "earlier": "هدف‌های قبلی",
        "around": "بقیه‌ی دفتر", "progress": "چیزهایی که تا حالا بلدی", "review": "مرور", "notes": "یادداشت‌ها", "practice": "تمرین‌ها", "projects": "پروژه‌ها", "roadmap": "مسیر پیش رو",
        "resources": "منبع‌های خوب", "journal": "دفترچه‌ی خاطرات یادگیری", "mistakes": "اشتباه‌هایی که خوبه یادت بمونه", "bare": "این یکی صفحه‌ی جدا نداره. هر جا راحتی انجامش بده، بعد بیا توی چت بگو چی شد.", "updated": "آخرین به‌روزرسانی: {}. این قسمت خودش تازه می‌شه؛ بقیه‌ی صفحه مال خودته.",
        "home": "برگشت به صفحه‌ی اول", "try": "هر کدوم رو اول خودت امتحان کن، بعد یادداشتش رو باز کن. از بالا شروع کن و هر جا خسته شدی بس کن.",
        "first": "از این‌ها شروع کن", "more": "فقط اگه حالش رو داشتی", "upcoming": "برای بعد، هر کدوم از تاریخ خودش", "from_before": "از هدف‌های قبلی، اگه دوست داشتی",
        "from": "از {}", "recall": "از حفظ نشون بده: {}. یه بار انجامش بده، یا با یه مثال از خودت توضیحش بده.", "check": "برای بررسی", "compare": "با {} مقایسه‌اش کن", "judge": "امتحانش کن یا توی یه منبع مطمئن نگاه کن، و بنویس چی فرق داشت",
        "solid": "این‌ها رو خودت بلدی، چند روز بعد و یه جای تازه هم", "elsewhere": "این‌ها رو توی یه موقعیت تازه هم تنهایی انجام دادی", "later": "این‌ها رو بعد از یکی دو روز هم تنهایی انجام دادی", "alone": "این‌ها رو تنهایی انجام دادی", "helped": "این‌ها رو با کمی کمک انجام می‌دی",
        "repeated": "این‌ها رو همون موقع که دیدی انجام دادی", "seen": "این‌ها رو دیدی، ولی هنوز امتحان نکردی", "self": "این‌ها فقط از حرف خودته؛ هنوز بررسی نشده", "shaky": "این‌ها یه نگاه دیگه لازم دارن", "ahead": "این‌ها هنوز مونده", "builds_on": "بعد از {}", "using": "با {}",
        "still": "هنوز معلوم نشده", "still_later": "بعد از یکی دو روز", "still_elsewhere": "توی یه موقعیت تازه", "still_again": "یه بار دیگه", "still_mistake": "بدون اشتباهی که پایین نوشته شده",
        "believed": "فکر می‌کردی", "really": "درستش اینه", "again": "دوباره پیش اومد", "all": "همه", "yours": "این رو توی قسمت بالا نوشته بودی؛ اومد اینجا که گم نشه", "empty": "فعلاً چیزی اینجا نیست.",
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


def plain(text):
    return " ".join(str(text or "").split()).casefold()


def is_date(text):
    try:
        return isinstance(text, str) and datetime.date.fromisoformat(text).isoformat() == text
    except ValueError:
        return False


def after(date, days):
    return (datetime.date.fromisoformat(date) + datetime.timedelta(days=days)).isoformat()


def instant(at):
    """A point in time, or None when the offset is missing: a date alone says nothing about how long it was."""
    try:
        moment = datetime.datetime.fromisoformat(re.sub(r"[zZ]$", "+00:00", at))
    except ValueError:
        return None
    return moment if moment.tzinfo else None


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


NOTHING = type(None)
ABOUT_SKILL = {"title": str, "note": (str, NOTHING), "ask": (str, NOTHING), "check": (str, NOTHING), "important": bool}
SHAPES = {  # Of a field that is an object, or of each entry of a list.
    "now": {"task": str, "help": list, "minutes": (int, float, str, NOTHING), **dict.fromkeys(("link", "done_when", "why", "left_off", "private"), (str, NOTHING))},
    "evidence": {"skill": str, "kind": str, "did": str, "task": str, "ok": bool, "slip": bool, "help": list, "allowed": (list, str), "ref": str, **ABOUT_SKILL},
    "mistakes": {"id": str, "skill": str, "believed": str, "really": str, "state": str, "note": (str, NOTHING), "tried": list, "worked": str, "retest": str},
    "retract": {"evidence": str, "why": str},
    "skills": {**ABOUT_SKILL, "due": str, "needs": list},
    "hunches": {"think": str, "because": str, "next": str},
    "finished": {"outcome": str, "text": str, "proof": list},
}
FIELDS = {
    "title": str, "lang": str, "labels": dict, "goal": dict, "now": (dict, NOTHING), "evidence": list, "mistakes": list, "skills": dict,
    "facts": dict, "decisions": list, "hunches": dict, "retract": list, "finished": (str, dict, NOTHING),
}
GOAL = ("text", "done_when", "by", "use", "limits", "depth", "skip", "project", "same")  # What is usual. Another name is taken too.


CALLED = {str: "text", bool: "true or false", list: "a list", dict: "an object", int: "a number", float: "a number", NOTHING: "null"}


def right(value, kinds, where):
    kinds = kinds if isinstance(kinds, tuple) else (kinds,)
    need(isinstance(value, kinds) and not (isinstance(value, bool) and bool not in kinds), f"{where} must be {' or '.join(dict.fromkeys(CALLED[kind] for kind in kinds))}")


def fits(item, shape, where, strict):
    need(isinstance(item, dict), f"{where} must be an object with {', '.join(shape)}")
    for name, value in item.items():
        need(name in shape or not strict, f"{where} has no {name!r}; there are: {', '.join(shape)}")
        if name in shape:
            right(value, shape[name], f"{where}.{name}")
        need(name not in ("help", "tried", "needs", "proof") or all(isinstance(one, str) for one in value), f"{where}.{name} must be a list of texts")


def check(data, strict):
    """What the rest relies on. Lines of the log are read without `strict`, so that a new rule never costs an old line."""
    need(isinstance(data, dict) and data, "nothing to save")
    for name, value in data.items():
        need(name in FIELDS, f"unknown field {name!r}; there are: {', '.join(FIELDS)}")
        right(value, FIELDS[name], name)
    need(all((name in LABELS["en"] or not strict) and isinstance(value, str) for name, value in data.get("labels", {}).items()), f"labels are texts, and there are: {', '.join(LABELS['en'])}")
    goal = data.get("goal", {})
    need(all(isinstance(goal.get(name) or "", str) for name in ("text", "done_when")), "goal.text and goal.done_when are texts")
    need(all(isinstance(one, str) for one in data.get("decisions", [])), "decisions is a list of texts")
    if data.get("now") is not None:
        fits(data["now"], SHAPES["now"], "now", strict)
        need(data["now"].get("task"), "'now' needs a 'task': the one thing to do next")
    for name in ("evidence", "mistakes", "retract"):
        for item in data.get(name, []):
            fits(item, SHAPES[name], name, strict)
    for field in ("skills", "hunches"):
        for name, change in data.get(field, {}).items():
            if change is not None:
                fits(change, SHAPES[field], f"{field}.{name}", strict)
    if isinstance(data.get("finished"), dict):
        fits(data["finished"], SHAPES["finished"], "finished", strict)
    for item in data.get("evidence", []):
        need(item.get("skill") and item.get("did"), "each piece of evidence needs a 'skill' and what the learner 'did'")
        need(item.get("kind") in KINDS, f"'kind' must be one of {', '.join(sorted(KINDS))}, not {item.get('kind')!r}")
    for item in data.get("mistakes", []):
        need(item.get("id"), "each mistake needs an 'id'")
        need(item.get("state", "open") in ("open", "fixed", "back"), "a mistake is 'open', 'fixed' or 'back'")
    for item in data.get("retract", []):
        need(item.get("evidence") and item.get("why"), "'retract' needs the id of a piece of 'evidence' and 'why'. `skill NAME` lists the ids")


def validate(data, state, at, n):
    """What is new, against what is known so far. It is tried on a copy, so that what is judged here is what a reader of the log will find."""
    check(data, True)
    ending = data.get("finished")
    longer = ending.get("text") if isinstance(ending, dict) else ending
    need(len(longer or "") <= 2 * LONGEST, f"keep 'finished' under {2 * LONGEST} characters")
    for text in texts({name: value for name, value in data.items() if name != "labels"}):
        need(len(text) <= LONGEST or text == longer, f"keep each text under {LONGEST} characters and put the rest in a note: {text[:60]}...")
        need(not SECRET.search(text), "this looks like a key or password, which does not belong in the notebook")
    goal, skills = data.get("goal", {}), data.get("skills", {})
    for name, value in goal.items():
        need(isinstance(value, bool) if name == "same" else value is None or isinstance(value, str) or isinstance(value, list) and all(isinstance(one, str) for one in value), f"goal.{name} is {'true or false' if name == 'same' else 'a text, a list of texts, or null to drop it'}")
    need("text" not in goal or goal["text"], "goal.text says what they want to be able to do. To end a goal, save `finished`")
    for value, what in [(goal.get("by"), "goal.by")] + [((change or {}).get("due"), f"skills.{name}.due") for name, change in skills.items()]:
        need(value is None or is_date(value), f"{what} must be a date that exists, such as 2027-01-31")
    link = (data.get("now") or {}).get("link")
    for path, what in [(link, "now.link")] * (not WEB.match(link or "")) + [((item or {}).get("note"), "note") for item in [*data.get("evidence", []), *data.get("mistakes", []), *skills.values()]]:
        if path:
            inside(path, what)
    for path, what in [(item.get("ref"), "ref") for item in data.get("evidence", [])] + [(goal.get("project"), "goal.project")]:
        need(not re.match(r"[/\\~]|[A-Za-z]:", str(path or "")), f"'{what}' is a path seen from the notebook, or it says nothing on another machine")
    for item in data.get("mistakes", []):
        need(item["id"] in state["mistakes"] or (item.get("believed") and item.get("really")), f"mistake {item['id']!r} is new, so it needs what was 'believed' and what is 'really' so")
    known = {e["id"] for skill in state["skills"].values() for e in skill["evidence"]}
    for item in data.get("retract", []):
        need(item["evidence"] in known, "'retract' needs the id of a piece of 'evidence' that is on record. `skill NAME` lists the ids")
    for name, change in skills.items():
        need(change is not None or not state["skills"].get(name, {}).get("evidence"), f"{name} has evidence on record, so it stays. Only a step that was planned can be dropped")
    if isinstance(ending, dict):
        need(ending.get("outcome") in ENDINGS, f"'finished' needs an 'outcome': one of {', '.join(ENDINGS)}")

    after_it = copy.deepcopy(state)
    apply(after_it, data, "new", at.date().isoformat(), at, n)
    need(len(after_it["facts"]) <= FACTS or "facts" not in data, f"more than {FACTS} facts would hide the older ones from the next mentor. Forget one with null, or join some: {', '.join(state['facts'])}")
    need(len(after_it["hunches"]) <= HUNCHES or "hunches" not in data, f"more than {HUNCHES} hunches are a file on somebody and no help. Drop with null what no longer holds: {', '.join(state['hunches'])}")
    for item in data.get("mistakes", []):
        need(not item.get("skill") or item["skill"] in after_it["skills"], f"mistake {item['id']!r} belongs to a skill that is not there: {item.get('skill')!r}")
    for name, change in skills.items():
        for other in (change or {}).get("needs", []):
            need(other in after_it["skills"], f"{name} needs {other!r}, which is no skill here. Name it under 'skills' in the same save")
            need(other != name, f"{name} cannot need itself")
            need(name not in below(after_it["skills"], other), f"{name} and {other} would need each other: a circle, in which nothing can come first")
    for i, item in enumerate(data.get("evidence", []), 1):
        attempts_allowed(item, after_it["skills"][item["skill"]], f"new.{i}")
    if isinstance(ending, dict) and ending["outcome"] == "achieved":
        closed = after_it["finished"] or after_it["earlier"][-1]["finished"]
        wanted = after_it["goal"] if after_it["finished"] else after_it["earlier"][-1]["goal"]
        need(ending.get("proof"), "'achieved' needs 'proof': the ids of what they did alone that shows it, or \".1\" for the first piece of evidence in this save. Without it they can still stop: 'partly', 'paused', 'stopped', or 'told' when it is their own word")
        need(wanted.get("done_when"), "'achieved' is measured by goal.done_when, and there is none. Save the 'done_when' they agreed to, or another outcome")
        for name, one in zip(ending["proof"], closed["proof"]):
            why = no_proof(after_it, one, closed["stretch"])
            need(not why, f"{name} is no proof: {why}")


def attempts_allowed(item, skill, own_id):
    """What the kind of evidence claims must fit what is on record."""
    name, kind = item["skill"], item["kind"]
    need(not item.get("slip") or item.get("ok") is False, f"{name}: a 'slip' is a failure that says nothing about the skill, so it goes with \"ok\": false")
    if kind not in ALONE:
        return
    need(not item.get("help"), f"{name}: with help it is 'helped', not {kind!r}. What they were free to use goes into 'allowed'")
    counted = [e for e in skill["evidence"] if not e.get("retracted")]
    mine = next(e for e in counted if e["id"] == own_id)
    earlier = counted[:counted.index(mine)]
    if kind == "later":
        need(any(e["ok"] and e["kind"] in TRIED and apart(e, mine) for e in earlier), f"{name}: 'later' means after a real delay, and there is no success on record from a day or more before. Use 'alone'")
    if mine["ok"] and mine.get("task"):
        twins = [e for e in earlier if plain(e.get("task")) == plain(mine["task"]) and gives_away(e)]
        need(kind != "elsewhere" or not twins, f"{name}: 'elsewhere' is a kind of case they had not met, and the same task is on record already. Use 'alone' or 'later'")
        need(not any(e["kind"] not in ALONE and not apart(e, mine) for e in twins), f"{name}: they had seen the same task, or had help with it, less than a day before. Then it is 'repeated' or 'helped'")


# ---------- From the log to the state ----------

def fresh():
    return {"title": "", "lang": "en", "labels": {}, "goal": {}, "now": None, "finished": None, "stretch": 1, "stretches": 1, "earlier": [], "skills": {}, "mistakes": {}, "facts": {}, "decisions": [], "hunches": {}, "links": []}


def skill_of(state, name):
    skill = state["skills"].setdefault(name, {"title": name, "note": None, "ask": None, "check": None, "important": False, "needs": [], "evidence": [], "moved": None, "stretches": []})
    if state["stretch"] not in skill["stretches"]:
        skill["stretches"].append(state["stretch"])
    return skill


def apply(state, data, record, on, at=None, n=0, version=VERSION):
    """One line of the log. `n` is its place, which decides what came last also within one day."""
    ending, goal = data.get("finished"), data.get("goal", {})
    other = bool(goal.get("text")) and plain(goal["text"]) != plain(state["goal"].get("text")) and bool(state["goal"].get("text") or state["finished"])
    switch = other and (not goal.get("same") if version > 1 else bool(state["finished"]) and not ending)
    for item in data.get("retract", []):
        for skill in state["skills"].values():
            for evidence in skill["evidence"]:
                if evidence["id"] == item["evidence"]:
                    evidence["retracted"] = item["why"]
    if switch and ending:  # What was done and how it ended belong to the goal before, all else to the new one.
        add_evidence(state, data, record, on, at, n, version)
        end(state, ending, record, on)
        change_goal(state, goal, on, True)
    else:
        change_goal(state, goal, on, switch)
        add_evidence(state, data, record, on, at, n, version)
        if "finished" in data:
            end(state, ending, record, on)
        elif data.get("now") and state["finished"] and state["finished"]["outcome"] in ("paused", "stopped"):
            state["finished"] = None  # They have taken it up again.
    if "now" in data:
        state["now"] = data["now"]
        link = (data["now"] or {}).get("link")
        if link:
            state["links"] = [link] + [one for one in state["links"] if one != link]
    for name in ("title", "lang"):
        if name in data:
            state[name] = data[name]
    state["labels"].update(data.get("labels", {}))
    for field, keep in (("facts", lambda value: value), ("hunches", lambda value: {**value, "on": on})):
        for name, value in data.get(field, {}).items():
            state[field].pop(name, None)
            if value is not None:
                state[field][name] = keep(value)
    state["decisions"] += [{"on": on, "what": what, "stretch": state["stretch"]} for what in data.get("decisions", [])]
    for name, change in data.get("skills", {}).items():
        if change is None:
            if not state["skills"].get(name, {}).get("evidence"):
                state["skills"].pop(name, None)
            continue
        skill = skill_of(state, name)
        skill.update({key: change[key] for key in (*ABOUT_SKILL, "needs") if key in change})
        if is_date(change.get("due")):  # Version 1 took a 31st of February.
            skill["moved"] = {"due": change["due"], "n": 2 * n + 1}


def change_goal(state, goal, on, switch):
    if switch:
        ended = state["finished"]
        state["earlier"].append({**{key: state[key] for key in ("stretch", "goal", "now", "finished")}, "on": ended["on"] if ended else on})
        back = next((one for one in state["earlier"] if plain(one["goal"].get("text")) == plain(goal["text"]) and (one["finished"] or {}).get("outcome", "paused") in ("partly", "paused", "stopped")), None)
        if back:
            state["earlier"].remove(back)
            state.update(stretch=back["stretch"], goal=back["goal"], now=back["now"], finished=None)
        else:
            state["stretches"] += 1
            state.update(stretch=state["stretches"], goal={}, now=None, finished=None)
    state["goal"] = {name: value for name, value in {**state["goal"], **goal}.items() if value is not None and name != "same"}


def end(state, ending, record, on):
    if not ending:
        state["finished"] = None
        return
    given = ending if isinstance(ending, dict) else {"text": ending}
    outcome = given.get("outcome") if given.get("outcome") in ENDINGS else "noted"
    state["finished"] = {"outcome": outcome, "text": given.get("text", ""), "on": on, "stretch": state["stretch"], "proof": [record + one if re.match(r"\.\d", one) else one for one in given.get("proof", [])]}
    if outcome != "paused":  # Whoever is done has nothing open.
        state["now"] = None


def add_evidence(state, data, record, on, at, n, version):
    items = data.get("evidence", [])
    for i, item in enumerate(items, 1):
        skill = skill_of(state, item["skill"])
        skill.update({key: item[key] for key in ABOUT_SKILL if key in item})
        skill["evidence"].append({"id": f"{record}.{i}", "on": on, "at": at, "n": 2 * n, "stretch": state["stretch"], "kind": item["kind"], "ok": item.get("ok", True), "did": item["did"],
                                  **{key: item[key] for key in ("task", "slip", "help", "allowed", "ref") if item.get(key)}})
    for item in data.get("mistakes", []):
        mistake = state["mistakes"].setdefault(item["id"], {"state": "open", "tried": [], "stretches": []})
        if "state" in item or "n" not in mistake:
            names = {one["skill"] for one in items}
            of = item.get("skill") or mistake.get("skill") or (names.pop() if version > 1 and len(names) == 1 else None)
            mistake.update(skill=of, n=2 * n + 1, since=on, rests_on=[f"{record}.{i}" for i, one in enumerate(items, 1) if one["skill"] == of])
        mistake.update({key: value for key, value in item.items() if key not in ("id", "tried")}, on=on)
        mistake["tried"] += [one for one in item.get("tried", []) if one not in mistake["tried"]]
        if state["stretch"] not in mistake["stretches"]:
            mistake["stretches"].append(state["stretch"])


# ---------- What the evidence bears ----------

def apart(first, second):
    """Whether a real delay lies between two pieces of evidence. When it is not known, it does not."""
    return bool(first["at"] and second["at"]) and second["at"] - first["at"] >= DELAY


def same(first, second):
    """The same problem: by its name if both have one, or else by what was done."""
    key = "task" if first.get("task") and second.get("task") else "did"
    return plain(first[key]) == plain(second[key])


def gives_away(e):
    """Whoever only failed at it alone has not been shown anything yet."""
    return e["kind"] not in ALONE or e["ok"]


def attempts(skill):
    """What counts, in order. `own`: done independently, and no echo of the same problem from just before. `new`: a problem not met yet."""
    found = []
    for e in skill["evidence"]:
        if e.get("retracted") or e["kind"] == "self" or (e.get("slip") and not e["ok"]):
            continue
        met = [one for one in found if gives_away(one) and same(one, e)]
        found.append({**e, "own": e["kind"] in ALONE and e["ok"] and all(apart(one, e) for one in met), "new": not met})
    return found


def judge(skill, holding=()):
    """The level, and what is still to be shown. Never more than the evidence bears: seeing and one's own word prove nothing, and a failure asks for new proof."""
    counted = attempts(skill)
    tried = [e for e in counted if e["kind"] in TRIED]
    if not tried:
        said = any(e["kind"] == "self" and not e.get("retracted") for e in skill["evidence"])
        return ("self" if said else "seen" if counted else "unknown"), []
    if not tried[-1]["ok"]:
        return "shaky", []
    since = counted[max([i for i, e in enumerate(counted) if not e["ok"] and e["kind"] in TRIED], default=-1) + 1:]
    own = [e for e in since if e["own"]]
    if not own:
        return ("helped" if any(e["kind"] == "helped" for e in since) else "repeated"), []
    if any(mistake["n"] > own[-1]["n"] for mistake in holding):
        return "shaky", []
    lasted = any(kept(since, e) for e in own)
    carried = any(e["kind"] == "elsewhere" and e["new"] and e is not counted[0] for e in own)
    missing = ["later"] * (not lasted) + ["elsewhere"] * (not carried)
    missing = missing or ["again"] * (len(own) < 2) + ["mistake"] * bool(holding)
    return ("solid" if not missing else "elsewhere" if carried else "later" if lasted else "alone"), missing


def kept(since, e):
    """Done again after a real delay, with nothing shown or helped with in between."""
    before = since[:since.index(e)]
    first = max([i for i, one in enumerate(before) if one["ok"] and one["kind"] in TRIED and apart(one, e)], default=None)
    return first is not None and all(one["kind"] in ALONE or apart(one, e) for one in before[first + 1:])


def due(skill, holding=(), by=None, today=None):
    """The date of the next review, or None while nothing has been tried."""
    step, since, last, date = None, None, None, None
    for e in attempts(skill):
        if e["kind"] not in TRIED:
            continue
        if not e["ok"]:
            step, since = 0, e
        elif e["own"]:
            if step is None or apart(since, e):  # A second success within a day is no longer gap.
                step, since = 1 if step is None else step + 1, e
        elif e["kind"] in ALONE:
            step, since = step or 0, since or e
        else:
            step, since = min(step or 0, 1), e
        last, date = e, after(e["on"], DAYS[min(step, len(DAYS) - 1)])
    order = last["n"] if last else -1
    for mistake in holding:
        if mistake["n"] > order:
            date = min(date or "9999", after(mistake["since"], 1))
    moved = skill["moved"]
    if moved and moved["n"] >= max([order, *(mistake["n"] for mistake in holding)]):  # What they chose last holds until the next attempt.
        return moved["due"]
    if date and last and is_date(by) and today <= by and last["on"] < after(by, -1) < date and (skill["important"] or not last["ok"]):
        return after(by, -1)  # Once more before the day that counts, and only once.
    return date


def below(skills, name):
    """All that a skill builds on, at any depth. A circle or a name that is gone does no harm."""
    found, queue = set(), [name]
    while queue:
        for other in skills.get(queue.pop(), {}).get("needs", []):
            if other in skills and other not in found:
                found.add(other)
                queue.append(other)
    return found


def no_proof(state, wanted, stretch):
    """Why a piece of evidence cannot carry "achieved", or None."""
    for skill in state["skills"].values():
        for e in skill["evidence"]:
            if e["id"] == wanted:
                if e.get("retracted"):
                    return "it was taken back"
                if e["stretch"] != stretch:
                    return "it belongs to another goal"
                if e["kind"] not in ALONE or not e["ok"]:
                    return "it is not something they managed alone"
                if not any(one["own"] for one in attempts(skill) if one["id"] == wanted):
                    return "they had just seen or done the same task"
                return None
    return "there is no such evidence. A save answers with the `ids` of its evidence, and `skill NAME` lists them"


class Notebook:
    def __init__(self, root):
        self.root = pathlib.Path(root)
        self.meta = self.root / ".master"
        self.log = self.meta / "events.jsonl"

    def load(self):
        """Every line that can be read, in order. The others stay in the file and are reported."""
        self.problems, self.ids, self.state, self.rev, self.on, self.newer, self.records = [], {}, fresh(), 0, None, False, []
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
                apply(self.state, data, key[:8], on, instant(record["at"]), self.rev + 1, record["v"])
                seen.add(key)
            except (ValueError, KeyError, TypeError, AttributeError, Refused) as error:
                self.problems.append(f"line {number} of .master/events.jsonl cannot be used ({error}). It is still in the file, but what it said is missing here")
                continue
            self.rev += 1
            self.on = on
            self.ids[record["id"]] = self.rev
            self.records.append((record, data, key[:8]))
        self.today = now().date().isoformat()
        self.judged = {}
        return self

    def card(self):
        try:
            self.load()
        except OSError as error:
            return {"folder": str(self.root), "cannot_be_read": str(error)}
        return {"folder": str(self.root), "title": self.state["title"], "last_saved": self.on}

    # ---------- What is known, and what comes next ----------

    def judgement(self, name):
        """(level, what is missing, date of the next review) of one skill."""
        if name not in self.judged:
            skill = self.state["skills"][name]
            gone = {e["id"] for e in skill["evidence"] if e.get("retracted")}
            holding = [m for m in self.state["mistakes"].values() if m.get("skill") == name and m["state"] != "fixed" and not (m["rests_on"] and gone.issuperset(m["rests_on"]))]
            by = None if self.state["finished"] else self.state["goal"].get("by")
            self.judged[name] = (*judge(skill, holding), due(skill, holding, by if name in self.current() else None, self.today))
        return self.judged[name]

    def level(self, name):
        return self.judgement(name)[0]

    def current(self):
        """The skills of the goal they have now: named or used under it, and all that those build on."""
        skills = self.state["skills"]
        ours = [name for name, skill in skills.items() if self.state["stretch"] in skill["stretches"]]
        return set(ours).union(*(below(skills, name) for name in ours))

    def reviews(self):
        """The one order of reviews, for the agent and for the pages: what is due now, what comes later, and what belongs to an earlier goal."""
        dated = [(self.judgement(name)[2], name, skill) for name, skill in self.state["skills"].items()]
        urgency = lambda row: (self.level(row[1]) != "shaky", not row[2]["important"], row[0], row[1])
        ours = self.current()
        rows = [row for row in dated if row[0]]
        now_due = sorted((row for row in rows if row[1] in ours and row[0] <= self.today), key=urgency)
        coming = sorted((row for row in rows if row[1] in ours and row[0] > self.today), key=lambda row: (row[0], *urgency(row)))
        return now_due, coming, sorted((row for row in rows if row[1] not in ours), key=lambda row: (row[0] > self.today, *urgency(row)))

    def gaps(self):
        """What of the goal is not yet done independently, the most useful first."""
        if self.state["finished"]:
            return []
        skills, ours = self.state["skills"], self.current()
        open_ones = [name for name in skills if name in ours and self.level(name) not in OWN]
        holds_up = set().union(*(below(skills, name) for name in ours if skills[name]["important"]))
        missing = lambda name: {other: self.level(other) for other in skills[name]["needs"] if other in open_ones}
        open_ones.sort(key=lambda name: (not (skills[name]["important"] or name in holds_up), bool(missing(name))))
        return [{"skill": name, "title": skills[name]["title"], "level": self.level(name), **({"needs": missing(name)} if missing(name) else {})} for name in open_ones]

    def outcome(self, ending):
        """An end counts as achieved only as long as all of its proof does."""
        if ending["outcome"] == "achieved" and (not ending["proof"] or any(no_proof(self.state, one, ending["stretch"]) for one in ending["proof"])):
            return "doubtful"
        return ending["outcome"]

    def ending(self, ending):
        """For a fresh session. A claim that has lost its proof is not repeated."""
        outcome = self.outcome(ending)
        return {"outcome": outcome, "on": ending["on"], **({"why": "what showed it was taken back or is missing, so it is open again whether they can. Ask what they want before you set anything"} if outcome == "doubtful" else {"text": ending["text"]} if ending["text"] else {})}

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
                return self.answer(saved=True, already=True, **self.ids_of(record_id))
            if rev != self.rev:
                raise Conflict(f"somebody saved in the meantime: this notebook is at rev {self.rev}, not {rev}. Run `open`, see what changed, and save again what still holds")
            validate(data, self.state, at, self.rev + 1)
            before = self.standing()
            self.add({"v": VERSION, "id": record_id, "at": at.isoformat(), "data": data})
            self.load()
            if record_id not in self.ids:
                raise OSError("it was written, but cannot be read back")
            return self.answer(saved=True, **self.ids_of(record_id), **self.told(data, before), **self.changes())

    def add(self, *records):
        whole = b"\n" if getattr(self, "torn", False) else b""  # Half a line from an interrupted save is closed off and kept.
        whole += b"".join(json.dumps(record, ensure_ascii=False).encode("utf-8") + b"\n" for record in records)
        handle = os.open(self.log, os.O_WRONLY | os.O_APPEND | os.O_CREAT | getattr(os, "O_BINARY", 0), 0o644)
        try:
            if os.write(handle, whole) != len(whole):
                raise OSError("the disk took only part of it")
            os.fsync(handle)
        finally:
            os.close(handle)

    def ids_of(self, record_id):
        """Of the evidence in one save, for whoever wants to rest something on it or take it back."""
        record, data, key = self.records[self.ids[record_id] - 1]
        return {"ids": [f"{key}.{i}" for i, _ in enumerate(data["evidence"], 1)]} if data.get("evidence") else {}

    def standing(self):
        """What a save can change without being asked to."""
        s = self.state
        endings = [(one["goal"].get("text") or s["title"], one["finished"]) for one in s["earlier"]] + [(s["goal"].get("text") or s["title"], s["finished"])]
        return {"stretch": s["stretch"], "goal": s["goal"].get("text"), "facts": {**s["facts"], **s["hunches"]}, "doubtful": [text for text, ending in endings if ending and self.outcome(ending) == "doubtful"]}

    def told(self, data, before):
        after_it, more = self.standing(), {}
        if after_it["stretch"] != before["stretch"]:
            more["goal_switched"] = {"from": before["goal"] or self.state["title"], "to": after_it["goal"], "title": f"the notebook is still called {self.state['title']!r}. Send a 'title' if that no longer fits", "if_it_is_the_same_goal": "save the old text again, and then the new one with \"same\": true"}
        lost = [text for text in after_it["doubtful"] if text not in before["doubtful"]]
        if lost:
            more["no_longer_shown"] = {"goals": lost, "why": "their proof was taken back, so the pages no longer call them reached. Tell the learner"}
        forgotten = [name for name in before["facts"] if any(name in data.get(field, {}) and data[field][name] is None for field in ("facts", "hunches"))]
        if forgotten:
            more["forgotten"] = {"names": forgotten, "still_in": ".master/events.jsonl, whose lines are never changed. `copy` makes a notebook without them, if they want it gone for real"}
        return more

    def answer(self, keep_news=False, **more):
        """Brings everything that is made from the log up to date, and says what could not be. The log is written by now, so nothing here may fail."""
        result = {**more, "rev": self.rev, "folder": str(self.root)}
        if self.newer:  # Pages made from the lines that this version understands would be wrong.
            return {**result, "problems": self.problems}
        try:
            before, news = self.seen().get("files", {}), self.changes(None)
            result.update(self.refresh())
            write(self.meta / "state.json", json.dumps({"about": "Made from events.jsonl, the only record of progress. If they differ, events.jsonl is right.", **self.summary()}, ensure_ascii=False, indent=1) + "\n")
            files = self.files()
            if keep_news:  # Only opened: what the learner changed stays news until the next save.
                files = {**before, **{name: files[name] for name in result.get("pages", []) if name in files and name not in news}}
            write(self.meta / "seen.json", json.dumps({"rev": self.rev, "title": self.readable(self.state["title"]), "blocks": self.blocks, "files": files}, ensure_ascii=False) + "\n")
            result.update(self.wrong())
        except Exception as error:  # Whatever it was, it must not hide that the progress is safe.
            result["pages_not_updated"] = f"{type(error).__name__}: {error}"
        if "pages_not_updated" in result:
            result["pages_not_updated"] += ". Progress itself is saved; the pages will be refreshed the next time the notebook is opened"
        return result

    # ---------- The pages ----------

    def refresh(self):
        before = self.seen()
        seen = before.get("blocks", {})
        self.blocks, kept_lines, wrote, failed = {}, [], [], []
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
                kept_lines.append(name)
        return {name: found for name, found in (("pages", wrote), ("learner_edits_moved_below_in", kept_lines), ("pages_not_updated", "; ".join(failed))) if found}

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

    def strong(self, name, text):
        return f"**{self.label(name)}:** {text}"

    def to_do(self, skill):
        """What a review asks for. Without a question on record it still says what to do."""
        text = skill["ask"] or self.label("recall", skill["title"])
        return text + "." * text[-1].isalnum()  # What follows on the same line must not run into it.

    def pages(self):
        """The marked parts. Every line begins with a word of the learner's language, so that right-to-left text reads well."""
        s, t, strong = self.state, self.label, self.strong
        home, goal, ending = [], s["goal"], s["finished"]
        if ending:
            outcome = self.outcome(ending)
            home.append(strong("met" if outcome == "achieved" else outcome, goal.get("text") or s["title"]))
            if ending["text"] and outcome != "doubtful":
                home.append(ending["text"])
            if outcome == "achieved":
                home.append(strong("proof", "; ".join(f"{e['did']} ({e['on']})" for skill in s["skills"].values() for e in skill["evidence"] if e["id"] in ending["proof"])))
        else:
            home += [strong(name, goal[key]) for name, key in (("goal", "text"), ("goal_done", "done_when"), ("by", "by")) if isinstance(goal.get(key), str) and goal[key]]
            if isinstance(goal.get("project"), str) and self.there(goal["project"]):
                home.append(strong("project", self.link(goal["project"])))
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
            home.append(t("rest" if ending and self.outcome(ending) not in ("doubtful", "paused") else "nothing"))
        others = self.lists()
        around = []
        if "Progress.md" in others:
            around.append(f"[{t('progress')}](Progress.md)")
            if s["mistakes"]:
                around.append(f"[{t('mistakes')}](Progress.md)")
        if "Review.md" in others:
            now_due, coming, _ = self.reviews()
            around.append(f"[{t('review')}](Review.md)" + (f" ({t('from', now_due[0][0])}): {self.to_do(now_due[0][2])}" if now_due else f" ({t('from', coming[0][0])})" if coming else ""))
        around += [f"[{t(name)}]({file})" for name, file in (("roadmap", "Roadmap.md"), ("resources", "Resources.md"), ("journal", "Journal.md")) if self.there(file)]
        for name, found in (("projects", self.pages_in("Projects")), ("notes", self.pages_in("Notes")), ("practice", self.pages_in("Practice"))):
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

    def review_page(self):
        t, (now_due, coming, before) = self.label, self.reviews()
        if not now_due and not coming and not before:
            return None

        def lines(rows):
            for date, _, skill in rows:
                note = self.link(skill["note"]) if skill["note"] and self.there(skill["note"]) else None
                how = skill["check"] + (f" ({note})" if note else "") if skill["check"] else t("compare", note) if note else t("judge")
                yield f"- **{t('from', date)}:** {self.to_do(skill)} *{t('check')}:* {how}"
        page = [f"[{t('home')}](Overview.md)", t("try")]
        for name, rows in (("first", now_due[:2]), ("more", now_due[2:]), ("upcoming", coming), ("from_before", before)):
            if rows:
                page += [f"## {t(name)}", "\n".join(lines(rows))]
        return "\n\n".join(page)

    def lists(self):
        """Progress.md and Review.md. Once made they are always made again, or they would go on saying what was taken back."""
        s, t = self.state, self.label
        pages, back = {}, f"[{t('home')}](Overview.md)"
        review = self.review_page()
        if review or self.made("Review.md"):
            pages["Review.md"] = (t("review"), review or f"{back}\n\n{t('empty')}")
        progress = [back]
        name_of = lambda skill: self.link(skill["note"], skill["title"]) if skill["note"] else skill["title"]
        for wanted in LEVELS:
            lines = []
            for name, skill in s["skills"].items():
                if skill["evidence"] and self.level(name) == wanted:
                    counted = [e for e in skill["evidence"] if not e.get("retracted")]
                    last = ([e for e in attempts(skill) if e["kind"] in TRIED] or counted)[-1]
                    used = last.get("allowed")
                    line = f"- {name_of(skill)}: {last['did']} ({last['on']}" + (f", {t('using', ', '.join([used] if isinstance(used, str) else map(str, used)))}" if used else "") + ")"
                    missing = self.judgement(name)[1]
                    lines.append(line + (f". {t('still')}: {', '.join(t('still_' + one) for one in missing)}" if missing else ""))
            if lines:
                progress += [f"## {t(wanted)}", "\n".join(lines)]
        ours = self.current()
        ahead = [(name, skill) for name, skill in s["skills"].items() if name in ours and self.level(name) == "unknown"]
        if ahead:
            needs = lambda skill: [s["skills"][other]["title"] for other in skill["needs"] if other in s["skills"]]
            progress += [f"## {t('ahead')}", "\n".join(f"- {name_of(skill)}" + (f" ({t('builds_on', ', '.join(needs(skill)))})" if needs(skill) else "") for _, skill in ahead)]
        if s["mistakes"]:
            lines = [f"- **{t('believed')}:** {m['believed']} **{t('really')}:** {m['really']}" + (f" ({t('again')}, {m['on']})" if m["state"] == "back" else "") + (f" {self.link(m['note'])}" if m.get("note") and self.there(m["note"]) else "") for m in s["mistakes"].values() if m.get("believed") and m.get("really")]
            if lines:
                progress += [f"## {t('mistakes')}", "\n".join(lines)]
        lines = []
        for one in s["earlier"]:
            outcome = self.outcome(one["finished"]) if one["finished"] else "unfinished"
            lines.append(f"- **{one['goal'].get('text') or s['title']}**: {t('met' if outcome == 'achieved' else outcome)} ({one['on']})" + (f". {one['finished']['text']}" if outcome not in ("unfinished", "doubtful") and one["finished"]["text"] else ""))
        if lines:
            progress += [f"## {t('earlier')}", "\n".join(lines)]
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
            folders[:] = sorted(name for name in folders if not name.startswith(".") and name not in NOT_THEIRS and not is_notebook(pathlib.Path(folder, name)))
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
        return {"changed_since_last_save": {"changed": shorter(changed, longest), "gone": shorter(gone, longest)}} if changed or gone else {}

    def seen(self):
        try:
            seen = json.loads((self.meta / "seen.json").read_text("utf-8"))
            return seen if isinstance(seen["files"], dict) and isinstance(seen["blocks"], dict) else {}
        except (OSError, ValueError, KeyError, TypeError):
            return {}

    def wrong(self):
        return {name: found for name, found in (("problems", self.problems), ("fix", self.fix()), ("pages_lack", self.lacks())) if found}

    def private(self):
        """(what it is, its text) of all that the learner should not come across."""
        s = self.state
        yield "now.private", (s["now"] or {}).get("private")
        for name, m in s["mistakes"].items():
            for key in ("tried", "worked", "retest"):
                yield from ((f"mistakes.{name}.{key}", text) for text in (m[key] if key == "tried" else [m.get(key)]))
        for name, hunch in s["hunches"].items():
            yield from ((f"hunches.{name}", hunch.get(key)) for key in SHAPES["hunches"])

    def fix(self):
        """Links that lead nowhere, pages without a way home, and private notes on a page."""
        found = []
        wanted = [(self.state["now"] or {}).get("link")] + [skill["note"] for skill in self.state["skills"].values()]
        found += [f"{name} is on record and not in the folder. Write it, or save its new path if it was renamed" for name in dict.fromkeys(wanted) if name and not self.there(name)]
        secrets = [(what, plain(text)) for what, text in self.private() if len(plain(text)) > 11]
        for path in self.markdown():
            name, whole = path.relative_to(self.root).as_posix(), text_of(path)
            text = re.sub(r"^(```|~~~).*?^\1|`[^`\n]*`", "", whole, flags=re.S | re.M)
            targets = [urllib.parse.unquote((a or b).split("#")[0]) for a, b in LINK.findall(text) if not re.match(r"[a-z][a-z+.-]*:|#", a or b, re.I)]
            found += [f"{name} links to {target}, which is not there" for target in dict.fromkeys(targets) if target and not self.there(path.parent / target)]
            if name.split("/")[0] in ("Notes", "Practice", "Projects") and not any(target.endswith("Overview.md") for target in targets):
                found.append(f"{name} has no link home to Overview.md")
            if secrets:
                on_page = plain(whole)
                found += [f"{name} shows what is private: {what}. Take it out of the page" for what, secret in secrets if secret in on_page]
        return shorter(found, 6)

    def lacks(self):
        """What would leave the learner alone with a page. It never keeps a save from going through."""
        found, s = [], self.state
        if s["now"] and not s["now"].get("done_when"):
            found.append("now has no 'done_when': how will they know that it worked?")
        now_due, coming, _ = self.reviews()
        found += [f"{name} has no 'ask': a question or task they can do without you" for _, name, skill in now_due + coming if not skill["ask"]]
        if s["lang"][:2] not in LABELS and len(s["labels"]) < len(LABELS["en"]):
            words = [name for name in LABELS["en"] if name not in s["labels"]]
            found.append(f"{len(words)} labels of the made pages are still English: {', '.join(shorter(words, 12))}")
        return shorter(found, 4)

    def summary(self):
        """All a fresh session needs to carry on, however long the history is."""
        s, clip = self.state, lambda text: text if len(text) <= 240 else text[:239] + "…"
        now_due, _, before = self.reviews()
        by_level, gaps = {}, self.gaps()
        for name, skill in sorted(s["skills"].items(), key=lambda item: item[1]["evidence"][-1]["on"] if item[1]["evidence"] else "", reverse=True):
            by_level.setdefault(self.level(name), []).append(name)
        ours = self.current()
        mistakes = sorted(((name, m) for name, m in s["mistakes"].items() if s["stretch"] in m["stretches"] or m.get("skill") in ours), key=lambda item: item[1]["on"], reverse=True)
        still = [(name, m) for name, m in mistakes if m["state"] != "fixed"]
        decisions = [{"on": one["on"], "what": one["what"]} for one in s["decisions"] if one["stretch"] == s["stretch"]]
        what_is_known = lambda m: {**{key: m.get(key) for key in ("believed", "really", "state")}, **{key: clip(m[key]) for key in ("skill", "worked", "retest") if m.get(key)}, **({"tried": [clip(text) for text in m["tried"][-3:]]} if m["tried"] else {})}
        return {
            "rev": self.rev, "title": s["title"], "lang": s["lang"], "today": self.today, "last_saved": self.on, "goal": s["goal"], "now": s["now"], "finished": s["finished"] and self.ending(s["finished"]),
            **({"earlier_goals": [{"goal": one["goal"].get("text") or s["title"], "outcome": self.outcome(one["finished"]) if one["finished"] else "unfinished", "on": one["on"]} for one in s["earlier"][-5:]]} if s["earlier"] else {}),
            "facts": dict(list(s["facts"].items())[-FACTS:]), "decisions": decisions[-3:], **({"older_decisions": len(decisions) - 3} if len(decisions) > 3 else {}),
            "skills": {name: shorter(names, 12) for name, names in by_level.items()}, **({"gaps": gaps[:4]} if gaps else {}),
            "review_waiting": len(now_due), "review_first": [{"skill": name, "since": date, "ask": skill["ask"], **({"check": skill["check"]} if skill["check"] else {}), "level": self.level(name)} for date, name, skill in now_due[:3]],
            **({"reviews_of_earlier_goals": len(before)} if before else {}),
            "mistakes": {name: what_is_known(m) for name, m in still[:4]}, **({"more_mistakes": [name for name, _ in still[4:24]]} if len(still) > 4 else {}),
            "fixed_mistakes": {name: m.get("believed") for name, m in reversed([one for one in mistakes if one[1]["state"] == "fixed"][:6])},  # One of them may come back.
            **({"hunches": {name: {key: clip(value) for key, value in hunch.items()} for name, hunch in s["hunches"].items()}} if s["hunches"] else {}),
        }

    def open(self, no_save=False):
        self.load()
        if no_save:
            extra = {"nothing_written": True, **self.wrong()}
            news = self.changes()
        else:
            try:
                with self.locked():
                    self.load()  # Again, or a save that came between would be undone on the pages.
                    news = self.changes()
                    extra = self.answer(keep_news=True)
            except OSError as error:
                news, extra = {}, {"read_only": f"{error}. Nothing can be saved here", **({"problems": self.problems} if self.problems else {})}
        return {**self.summary(), "folder": str(self.root), **{key: value for key, value in extra.items() if key not in ("rev", "folder", "pages")}, **news}

    def about(self, name, skip=0):
        self.load()
        need(name in self.state["skills"], f"no skill called {name!r}. There are: {', '.join(self.state['skills']) or 'none'}")
        skill = self.state["skills"][name]
        level, missing, date = self.judgement(name)
        until = max(0, len(skill["evidence"]) - max(0, skip))
        evidence = [{key: value for key, value in e.items() if key not in ("at", "n", "stretch")} for e in skill["evidence"][max(0, until - PAGE):until]]
        mistakes = {key: {part: m[part] for part in ("believed", "really", "state", "tried", "worked", "retest") if m.get(part)} for key, m in self.state["mistakes"].items() if m.get("skill") == name}
        return {**{key: skill[key] for key in ABOUT_SKILL}, "needs": [other for other in skill["needs"] if other in self.state["skills"]], "level": level, "still_to_show": missing, "due": date,
                **({"mistakes": mistakes} if mistakes else {}), "evidence": evidence, "older": max(0, until - PAGE)}

    # ---------- A copy without certain words ----------

    def everything(self):
        """(path, the folder or file that sets it apart) of all that lies here. What only a program reads is named and not entered."""
        for folder, folders, names in os.walk(self.root):
            aside = {}
            for name in sorted(folders + names):
                parts = pathlib.Path(folder, name).relative_to(self.root).parts
                apart_at = next((i for i, part in enumerate(parts) if part.startswith(".") or part in NOT_THEIRS or is_notebook(self.root.joinpath(*parts[:i + 1]))), None)
                aside[name] = None if apart_at is None else "/".join(parts[:apart_at + 1])
                yield pathlib.Path(folder, name), aside[name]
            folders[:] = sorted(name for name in folders if name != ".git" and name not in NOT_THEIRS)

    def copy(self, words, target):
        """Lines of a log are never changed, so what must go for real goes by leaving the notebook behind. Nothing here writes to the old one."""
        need(isinstance(words, list) and words and all(isinstance(word, str) and len(word.strip()) > 1 for word in words), "say which words to leave out, as a JSON list of texts of two letters or more, such as '[\"Marc\", \"Contoso\"]'")
        need(target, "name a new folder with --to")
        target = pathlib.Path(target).expanduser().resolve()
        need(self.root not in [target, *target.parents], "the copy cannot lie inside the notebook that it is a copy of")
        need(not target.exists() or target.is_dir() and not any(target.iterdir()), f"{target} is not empty. Name a new folder")
        self.load()
        need(not self.newer, self.problems[-1] if self.problems else "")
        without = Without(words)
        keep, left_out, holds = {}, {}, []
        for path, aside in self.everything():
            name = path.relative_to(self.root).as_posix()
            if aside and name.split("/")[0] != ".master":
                left_out[aside] = "hidden, made by a program, or a notebook of its own"
            if path.is_dir() and not path.is_symlink():
                continue
            text = None if path.is_symlink() else readable_text(path)
            if without.found(name) or text is not None and without.found(text):
                holds.append(name)
            if aside:
                continue
            if text is None:
                left_out[name] = "a link to another place, or no plain text, so it could not be looked into"
            elif without.found(name):
                left_out[name] = "its name holds one of the words"
            elif without.found(without.page(text)):
                left_out[name] = "it holds one of the words in a form that cannot be taken out safely"
            else:
                keep[name] = (without.page(text), text)
        everything = "\n".join(text for _, data, _ in self.records for text in texts(data))
        unknown = [word for word in words if not Without([word]).found(everything) and not any(Without([word]).found(f"{name}\n{readable_text(self.root / name) or ''}") for name in holds)]
        need(len(unknown) < len(words), f"none of these words is in this notebook: {', '.join(words)}")

        new, renamed, lines = Notebook(target), {}, []
        moved = lambda one: ".".join([renamed.get(one.partition(".")[0], one.partition(".")[0]), one.partition(".")[2]])
        for rev, (record, data, key) in enumerate(self.records):
            changed = without.data(data)
            for old, item in zip(data.get("retract", []), changed.get("retract", [])):
                item["evidence"] = moved(old["evidence"])
            if isinstance(data.get("finished"), dict) and data["finished"].get("proof"):
                changed["finished"]["proof"] = [moved(one) for one in data["finished"]["proof"]]
            changed = clean(changed)
            line = {"v": record["v"], "id": digest(json.dumps([rev, changed], sort_keys=True))[:16], "at": record["at"], "data": changed}
            renamed[key] = digest(json.dumps([line["id"], changed], sort_keys=True))[:8]
            lines.append(line)
        new.meta.mkdir(parents=True, exist_ok=True)
        new.add(*lines)
        for name, (text, _) in keep.items():
            (target / name).parent.mkdir(parents=True, exist_ok=True)
            (target / name).write_bytes(text.encode("utf-8"))
        with new.locked():
            new.load()
            result = new.answer()
        still = [path.relative_to(target).as_posix() for path in sorted(target.rglob("*")) if path.is_file() and without.found(f"{path.relative_to(target).as_posix()}\n{path.read_bytes().decode('utf-8', 'replace')}")]
        gits = [str(place / ".git") for place in [self.root, *self.root.parents] if (place / ".git").exists()]
        return {
            "copy": str(target), **{key: value for key, value in result.items() if key not in ("folder", "pages")}, "same_number_of_steps": new.rev == self.rev, "words_found_in_the_copy": still, **({"words_not_in_the_notebook": unknown} if unknown else {}),
            "changed_in_the_copy": [name for name, (text, old) in keep.items() if text != old], "not_copied": left_out, **({"damaged_lines_left_out": len(self.problems)} if self.problems else {}),
            "original_still_holds_them": holds + [f"{place}, which keeps every earlier version" for place in gits],
            "not_reached": "The original was not touched: whether to delete it is up to the learner. Synced folders, backups, files they sent, and the chats themselves may hold it too, and nothing here can reach those",
        }


class Without:
    """Takes words out of texts, however they were typed: in capitals, with Arabic or Persian letters, with or without the space between."""

    ALIKE = ("یيىې", "کك", "هةۀە", "اأإآٱ", "وؤ", *(f"{i}{chr(0x6F0 + i)}{chr(0x660 + i)}" for i in range(10)))
    BETWEEN = "[\u200b-\u200f\u0300-\u036f\u0640\u064b-\u065f\u0670\u2060\ufeff]*"  # Vowel signs, joiners and what else is not seen.
    NAMES = {name for shape in SHAPES.values() for name in shape} | set(FIELDS) | set(GOAL) | set(LABELS["en"])
    FIXED = {"kind", "state", "outcome", "due", "by", "lang"}  # Words of the log and not of the learner.

    def __init__(self, words):
        self.finders = [(re.compile(self.BETWEEN.join(self.any_form(char) for char in unicodedata.normalize("NFC", " ".join(word.split())))), "[…]" if len(words) == 1 else f"[…{i}]") for i, word in enumerate(words, 1)]

    def any_form(self, char):
        if char in " \u200c":
            return r"[\s\u200c._+-]*"
        forms = {form for one in next((group for group in self.ALIKE if char in group), char) for form in (one, one.lower(), one.upper(), unicodedata.normalize("NFD", one))}
        return f"(?:{'|'.join(re.escape(form) for form in sorted(forms, key=len, reverse=True))})"

    def found(self, text):
        forms = (text, urllib.parse.unquote(text), html.unescape(text), re.sub(r"\\u([0-9a-fA-F]{4})", lambda code: chr(int(code[1], 16)), text))
        return any(finder.search(form) for finder, _ in self.finders for form in forms)

    def text(self, text):
        for finder, instead in self.finders:
            text = finder.sub(lambda _: instead, text)
        for coded in set(re.findall(r"[^\s()<>\"']*%[0-9A-Fa-f]{2}[^\s()<>\"']*", text)):  # As in a link to a file with a Persian name.
            if self.found(coded):
                text = text.replace(coded, urllib.parse.quote(self.text(urllib.parse.unquote(coded)), safe="/#:?&=…[]"))
        return text

    def page(self, text):
        """The marked parts stay recognisable as made, unless the learner had written in them."""
        def marked(part):
            body = self.text(part[2])
            return f"<!-- mentor:{digest(body)[:8]} -->\n{body}\n<!-- /mentor -->" if digest(part[2])[:8] == part[1] else part[0]
        return self.text(MARKED.sub(marked, text))

    def data(self, value):
        if isinstance(value, dict):
            return {name if name in self.NAMES else self.text(name): inner if name in self.FIXED else self.data(inner) for name, inner in value.items()}
        return self.text(value) if isinstance(value, str) else [self.data(inner) for inner in value] if isinstance(value, list) else value


def shorter(names, longest):
    return names[:longest] + ([f"and {len(names) - longest} more"] if len(names) > longest else [])


def readable_text(path):
    try:
        text = path.read_bytes().decode("utf-8")
        return None if "\0" in text else text
    except (OSError, ValueError):
        return None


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
    validate(data, fresh(), now(), 1)  # Before a folder is made for it.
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
    parser.add_argument("command", choices=["open", "start", "save", "skill", "copy"])
    parser.add_argument("what", nargs="?", metavar="DATA, NAME or WORDS")
    parser.add_argument("--in", dest="folder")
    parser.add_argument("--rev", type=int)
    parser.add_argument("--skip", type=int, default=0)
    parser.add_argument("--to")
    parser.add_argument("--no-save", action="store_true")
    args = parser.parse_intermixed_args(argv)  # Older versions stumble over DATA after an option.
    folder = pathlib.Path(args.folder or ".").expanduser().resolve()
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        need(not args.no_save or args.command in ("open", "skill"), f"--no-save writes nothing, so it cannot go with {args.command}")
        if args.command in ("start", "save", "copy"):
            try:
                data = json.loads(args.what or sys.stdin.buffer.read().decode("utf-8"))
            except ValueError as error:
                raise Refused(f"what came in is not JSON: {error}")
            data = clean(data, one_line=args.command != "copy")
        if args.command == "start":
            result = start(folder, data)
        elif args.command == "save":
            need(args.rev is not None, "save needs --rev, the number that `open` or the last save gave")
            result = only(folder, args.folder).save(data, args.rev)
        elif args.command == "skill":
            result = only(folder, args.folder).about(args.what, args.skip)
        elif args.command == "copy":
            result = only(folder, args.folder).copy(data, args.to)
        else:
            found = find(folder, args.folder)
            result = Notebook(found[0]).open(args.no_save) if len(found) == 1 else {"notebooks": [Notebook(p).card() for p in found]}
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
