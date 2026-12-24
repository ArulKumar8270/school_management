#!/usr/bin/env python3
"""ADB helpers for InstiKit native capture."""
from __future__ import annotations

import os
import re
import subprocess
import time
import xml.etree.ElementTree as ET

SERIAL = os.environ.get("ADB_SERIAL", "AE79GUPBK7TCEIMN")
PKG = "com.instikit.erp"
ACTIVITY = f"{PKG}/.MainActivity"
REMOTE_XML = "/sdcard/ui.xml"
DUMP_XML = "/tmp/instikit-phone/ui.xml"
BOUNDS_RE = re.compile(r"\[(\d+),(\d+)\]\[(\d+),(\d+)\]")


def adb(*args, check=True, timeout=25):
    cmd = ["adb", "-s", SERIAL, *args]
    return subprocess.run(
        cmd,
        check=check,
        timeout=timeout,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )


def adb_out(*args, timeout=25):
    r = adb(*args, check=False, timeout=timeout)
    return r.stdout.decode("utf-8", "replace")


def parse_bounds(s):
    m = BOUNDS_RE.search(s or "")
    if not m:
        return (0, 0, 0, 0)
    return tuple(int(x) for x in m.groups())


def nodes_from_root(root):
    out = []
    for n in root.iter("node"):
        b = parse_bounds(n.attrib.get("bounds"))
        x1, y1, x2, y2 = b
        out.append(
            {
                "text": n.attrib.get("text") or "",
                "desc": n.attrib.get("content-desc") or "",
                "clickable": n.attrib.get("clickable") == "true",
                "bounds": b,
                "cx": (x1 + x2) // 2,
                "cy": (y1 + y2) // 2,
                "w": max(0, x2 - x1),
                "h": max(0, y2 - y1),
            }
        )
    return out


def dump():
    os.makedirs("/tmp/instikit-phone", exist_ok=True)
    last_err = None
    for _ in range(5):
        adb("shell", "uiautomator", "dump", REMOTE_XML, check=False)
        adb("pull", REMOTE_XML, DUMP_XML, check=False)
        try:
            if os.path.exists(DUMP_XML) and os.path.getsize(DUMP_XML) > 50:
                return ET.parse(DUMP_XML).getroot()
        except Exception as e:
            last_err = e
        time.sleep(0.7)
    raise last_err or RuntimeError("uiautomator dump failed")


def ui():
    return nodes_from_root(dump())


def current_focus():
    out = adb_out("shell", "dumpsys", "window")
    for line in out.splitlines():
        if "mCurrentFocus" in line:
            return line.strip()
    return ""


def ensure_app():
    adb("shell", "input", "keyevent", "KEYCODE_WAKEUP", check=False)
    adb("shell", "cmd", "statusbar", "collapse", check=False)
    focus = current_focus()
    if PKG not in focus:
        adb("shell", "input", "keyevent", "KEYCODE_BACK", check=False)
        time.sleep(0.3)
        adb("shell", "am", "start", "-n", ACTIVITY, check=False)
        time.sleep(1.4)
    time.sleep(0.1)


def tap(x, y, wait=0.8):
    adb("shell", "input", "tap", str(int(x)), str(int(y)))
    time.sleep(wait)


def swipe(x1, y1, x2, y2, ms=350, wait=0.6):
    adb(
        "shell",
        "input",
        "swipe",
        str(int(x1)),
        str(int(y1)),
        str(int(x2)),
        str(int(y2)),
        str(int(ms)),
    )
    time.sleep(wait)


def key(code, wait=0.4):
    adb("shell", "input", "keyevent", str(code))
    time.sleep(wait)


def type_text(text):
    # adb input text cannot handle spaces well; replace with %s
    safe = text.replace(" ", "%s").replace("'", "\\'")
    adb("shell", "input", "text", safe)
    time.sleep(0.3)


def shot(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    data = adb("exec-out", "screencap", "-p", timeout=20).stdout
    with open(path, "wb") as f:
        f.write(data)
    return path


def find(nodes, *, text=None, desc=None, contains=False, clickable=None):
    hits = []
    for n in nodes:
        ok = True
        if text is not None:
            ok = text in n["text"] if contains else n["text"] == text
        if ok and desc is not None:
            ok = desc in n["desc"] if contains else n["desc"] == desc
        if ok and clickable is not None:
            ok = n["clickable"] is clickable
        if ok:
            hits.append(n)
    return hits


def any_text(nodes, needle):
    needle = needle.lower()
    for n in nodes:
        if needle in (n["text"] or "").lower() or needle in (n["desc"] or "").lower():
            return True
    return False


def tap_node(n, wait=0.9):
    tap(n["cx"], n["cy"], wait=wait)
