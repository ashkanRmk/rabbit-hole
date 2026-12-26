"""Runs the shipped notebook.py with a clock and with faults that the tests choose. The skill itself knows nothing of this.

DRIVE_NOW    the time it is, ISO with an offset
DRIVE_HELPER another notebook.py to run in its place, such as the frozen one in ../history/
DRIVE_FAIL   where the process dies or the disk fails: before-log, half-log, after-log, disk-full, replace:<file>, fail-replace:<file>
             slow: waits between looking and writing, and slow-look: between reading the record and making the pages, so that others get in
"""
import datetime
import importlib.util
import os
import sys
import time

sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("notebook", os.environ.get("DRIVE_HELPER") or os.path.join(os.path.dirname(__file__), "../../../skills/master/scripts/notebook.py"))
notebook = importlib.util.module_from_spec(spec)
spec.loader.exec_module(notebook)

if os.environ.get("DRIVE_NOW"):
    notebook.now = lambda: datetime.datetime.fromisoformat(os.environ["DRIVE_NOW"])

fail = os.environ.get("DRIVE_FAIL", "")
real_write, real_replace = os.write, os.replace


def write(handle, data):
    if fail == "slow":
        time.sleep(0.3)
    if fail == "before-log":
        os._exit(9)
    if fail in ("half-log", "disk-full"):
        done = real_write(handle, data[: len(data) // 2])
        if fail == "half-log":
            os._exit(9)
        return done
    done = real_write(handle, data)
    if fail == "after-log":
        os._exit(9)
    return done


def replace(source, target):
    if fail == f"replace:{os.path.basename(target)}":
        os._exit(9)
    if fail == f"fail-replace:{os.path.basename(target)}":
        raise PermissionError(f"cannot replace {os.path.basename(target)}")
    return real_replace(source, target)


os.write, os.replace = write, replace
if fail == "slow-look":
    real_answer = notebook.Notebook.answer
    notebook.Notebook.answer = lambda *args, **more: (time.sleep(0.6), real_answer(*args, **more))[1]
sys.exit(notebook.main())
