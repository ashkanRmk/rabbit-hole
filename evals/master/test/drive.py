"""Runs the shipped notebook.py with a clock and with faults that the tests choose. The skill itself knows nothing of this.

DRIVE_NOW    the time it is, ISO with an offset
DRIVE_FAIL   where the process dies or the disk fails: before-log, half-log, after-log, disk-full, replace:<file>, fail-replace:<file>
"""
import datetime
import importlib.util
import os
import sys

sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("notebook", os.path.join(os.path.dirname(__file__), "../../../skills/master/scripts/notebook.py"))
notebook = importlib.util.module_from_spec(spec)
spec.loader.exec_module(notebook)

if os.environ.get("DRIVE_NOW"):
    notebook.now = lambda: datetime.datetime.fromisoformat(os.environ["DRIVE_NOW"])

fail = os.environ.get("DRIVE_FAIL", "")
real_write, real_replace = os.write, os.replace


def write(handle, data):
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
sys.exit(notebook.main())
