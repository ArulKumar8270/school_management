#!/usr/bin/env python3
"""Walk InstiKit drawer + chrome and save screenshots."""
from __future__ import annotations

import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from instikit_adb import (  # noqa: E402
    any_text,
    ensure_app,
    find,
    key,
    shot,
    swipe,
    tap,
    tap_node,
    ui,
)
from login_instikit import close_overlays, go_home, is_home  # noqa: E402

SLUG_RE = re.compile(r"[^a-z0-9]+")


def slug(s):
    s = (s or "").strip().lower()
    s = SLUG_RE.sub("-", s).strip("-")
    return s or "item"


def drawer_open(nodes=None):
    nodes = nodes if nodes is not None else ui()
    return any(n["desc"] == "Close drawer" for n in nodes)


def open_drawer():
    ensure_app()
    go_home()
    nodes = ui()
    if drawer_open(nodes):
        return True
    ham = [n for n in nodes if n["desc"] == "\uf451" and n["clickable"]]
    if ham:
        tap_node(ham[0], wait=1.0)
    else:
        tap(110, 230, wait=1.0)
    return drawer_open()


def close_drawer():
    nodes = ui()
    if not drawer_open(nodes):
        return
    close_btn = [n for n in nodes if n["desc"] == "\uf24a"]
    if close_btn:
        tap_node(close_btn[0], wait=0.6)
    else:
        tap(1100, 1200, wait=0.6)


def parse_module(desc):
    parts = [p.strip() for p in desc.split(",")]
    if len(parts) >= 3 and parts[-1] in ("\uf232", "\uf241"):
        return parts[1], parts[-1] == "\uf241"
    return None


def parse_submenu(desc):
    parts = [p.strip() for p in desc.split(",")]
    if len(parts) == 2 and parts[0] and ord(parts[0][0]) >= 0xE000:
        name = parts[1]
        if name and name not in ("\uf232", "\uf241"):
            return name
    return None


def module_rows(nodes):
    rows = []
    for n in nodes:
        parsed = parse_module(n["desc"])
        if parsed and n["clickable"] and n["bounds"][0] <= 40:
            rows.append({"name": parsed[0], "expanded": parsed[1], "node": n})
    return rows


def submenu_rows(nodes):
    rows = []
    for n in nodes:
        name = parse_submenu(n["desc"])
        if name and n["clickable"] and n["bounds"][0] < 200:
            rows.append({"name": name, "node": n})
    return rows


def header_tap_point(row):
    name = row["name"]
    for n in ui():
        x1, y1, x2, y2 = n["bounds"]
        if (
            n["text"] == name
            and 180 <= n["bounds"][0] <= 260
            and x2 <= 700
            and y2 > y1 + 20
            and 430 <= n["cy"] <= 2480
        ):
            return n["cx"], n["cy"]
    n = row["node"]
    y1, y2 = n["bounds"][1], n["bounds"][3]
    return n["cx"], min(y1 + 80, (y1 + y2) // 2)


def wait_ready(timeout=8.0):
    end = time.time() + timeout
    last = []
    while time.time() < end:
        ensure_app()
        try:
            last = ui()
        except Exception:
            time.sleep(0.6)
            continue
        if any_text(last, "Loading") and not any_text(last, "No record"):
            time.sleep(0.5)
            continue
        return last
    return last or ui()


def go_back():
    nodes = ui()
    # inner header back
    backs = [
        n
        for n in nodes
        if n["clickable"] and n["cy"] < 360 and n["cx"] < 180 and n["w"] < 220
    ]
    if backs and not drawer_open(nodes):
        tap_node(backs[0], wait=0.8)
        return
    key(4, wait=0.6)


def capture_file(out_dir, name):
    path = os.path.join(out_dir, f"{name}.png")
    wait_ready()
    shot(path)
    print("saved", path)
    return path


def scroll_drawer_top():
    for _ in range(4):
        swipe(400, 900, 400, 2100, ms=280, wait=0.35)


def find_module(name):
    scroll_drawer_top()
    for _ in range(8):
        rows = module_rows(ui())
        for r in rows:
            if r["name"] == name:
                return r
        swipe(400, 2000, 400, 1000, ms=320, wait=0.4)
    return None


def expand_module(name):
    open_drawer()
    row = find_module(name)
    if not row:
        print("module missing", name)
        return False
    if not row["expanded"]:
        x, y = header_tap_point(row)
        tap(x, y, wait=0.9)
    return True


def capture_drawer(out_dir):
    open_drawer()
    scroll_drawer_top()
    capture_file(out_dir, "drawer")
    # discover modules by scrolling
    modules = []
    seen = set()
    for _ in range(8):
        for r in module_rows(ui()):
            if r["name"] not in seen:
                seen.add(r["name"])
                modules.append(r["name"])
        before = seen.copy()
        swipe(400, 2000, 400, 1000, ms=320, wait=0.4)
        if module_rows(ui()) and {r["name"] for r in module_rows(ui())} <= before and len(before) == len(seen):
            # still try a couple more times if new ones appear
            pass
        if {r["name"] for r in module_rows(ui())} <= seen and _ >= 2:
            # if last swipe added nothing new
            if {r["name"] for r in module_rows(ui())} <= before:
                break
    print("modules:", modules)
    for mod in modules:
        open_drawer()
        scroll_drawer_top()
        if not expand_module(mod):
            continue
        capture_file(out_dir, f"{slug(mod)}-menu")
        # collect submenus, scrolling if needed
        subs = []
        sub_seen = set()
        for _ in range(5):
            for s in submenu_rows(ui()):
                if s["name"] not in sub_seen:
                    sub_seen.add(s["name"])
                    subs.append(s["name"])
            swipe(400, 2000, 400, 1100, ms=300, wait=0.35)
        if not subs:
            # maybe tapping module navigated directly
            nodes = ui()
            if not drawer_open(nodes) and not is_home(nodes):
                capture_file(out_dir, slug(mod))
                go_back()
            continue
        print(" ", mod, subs)
        for sub in subs:
            open_drawer()
            scroll_drawer_top()
            expand_module(mod)
            # find submenu, scroll if needed
            target = None
            for _ in range(5):
                for s in submenu_rows(ui()):
                    if s["name"] == sub:
                        target = s
                        break
                if target:
                    break
                swipe(400, 2000, 400, 1100, ms=300, wait=0.35)
            if not target:
                print("  submenu missing", mod, sub)
                continue
            tap_node(target["node"], wait=1.3)
            wait_ready()
            # if still in drawer, tap failed
            if drawer_open():
                tap_node(target["node"], wait=1.3)
            capture_file(out_dir, f"{slug(mod)}-{slug(sub)}")
            go_back()
            wait_ready(4)
            if not is_home():
                go_home()
    close_drawer()
    go_home()


def capture_home_extras(out_dir):
    go_home()
    nodes = wait_ready()
    # profile / inner tabs
    for label, fname in (
        ("About", "home-about"),
        ("Subjects", "home-subjects"),
        ("Timesheet", "home-timesheet"),
        ("Timetable", "home-timetable"),
        ("Transport", "home-transport-tab"),
        ("Edit Request", "home-edit-request"),
        ("Mess", "home-mess"),
        ("Transport", "home-transport-chip"),
    ):
        go_home()
        nodes = ui()
        hits = [n for n in nodes if n["text"] == label or n["desc"] == label]
        # prefer clickable
        hits = sorted(hits, key=lambda n: (not n["clickable"], n["cy"]))
        if not hits:
            continue
        tap_node(hits[0], wait=1.1)
        wait_ready()
        nodes = ui()
        if is_home(nodes) and label in ("About", "Subjects", "Timetable", "Transport", "Mess"):
            capture_file(out_dir, fname)
            continue
        capture_file(out_dir, fname)
        if not is_home():
            go_back()
            go_home()
    # swipe student cards if multiple
    go_home()
    swipe(1100, 740, 200, 740, ms=320, wait=0.8)
    nodes = ui()
    if not is_home(nodes):
        go_back()
        go_home()
    else:
        capture_file(out_dir, "home-child-swiped")
        swipe(200, 740, 1100, 740, ms=320, wait=0.6)
    # scroll home
    go_home()
    swipe(640, 2000, 640, 900, ms=350, wait=0.6)
    capture_file(out_dir, "home-scrolled")
    go_home()


def capture_chrome(out_dir):
    go_home()
    # bottom tabs by icon desc
    tabs = [
        ("\uf47f", "tab-notifications"),
        ("\uf218", "tab-chat"),
        ("\uf103", "tab-plus"),
        ("\uf1d6", "tab-calendar"),
        ("\uf2b4", "tab-fee"),
        ("\uf21b", "tab-tasks"),
        ("\uf110", "tab-more"),
    ]
    for icon, fname in tabs:
        go_home()
        nodes = ui()
        hits = [n for n in nodes if n["clickable"] and (n["desc"] == icon or n["desc"].startswith(icon + ","))]
        if not hits:
            # fee/tasks might be another icon for staff/admin
            if fname in ("tab-tasks", "tab-fee"):
                hits = [
                    n
                    for n in nodes
                    if n["clickable"] and n["cy"] > 2550 and 850 < n["cx"] < 1070
                ]
                if fname == "tab-fee" and not any(
                    n["desc"].startswith("\uf2b4") for n in nodes
                ):
                    hits = []
                if fname == "tab-tasks" and not any(
                    n["desc"].startswith("\uf21b") or n["desc"].startswith("\uf2b4")
                    for n in nodes
                ):
                    # keep fallback only if the 5th tab exists
                    pass
            elif fname == "tab-more":
                hits = [
                    n
                    for n in nodes
                    if n["clickable"] and n["cy"] > 2550 and n["cx"] > 1050
                ]
        if not hits:
            print("tab missing", fname)
            continue
        tap_node(hits[0], wait=1.2)
        wait_ready()
        capture_file(out_dir, fname)
        if fname == "tab-plus":
            key(4, wait=0.5)
        go_home()
    # settings
    go_home()
    nodes = ui()
    gear = [n for n in nodes if n["desc"] == "\uf56c" and n["clickable"]]
    if gear:
        tap_node(gear[0], wait=1.1)
    else:
        tap(1176, 230, wait=1.1)
    wait_ready()
    capture_file(out_dir, "settings")
    swipe(640, 2100, 640, 900, ms=350, wait=0.6)
    capture_file(out_dir, "settings-scrolled")
    go_back()
    go_home()


def main():
    if len(sys.argv) < 2:
        print("usage: capture_native.py <out_dir>")
        sys.exit(2)
    out_dir = sys.argv[1]
    os.makedirs(out_dir, exist_ok=True)
    ensure_app()
    go_home()
    capture_file(out_dir, "home")
    capture_drawer(out_dir)
    capture_home_extras(out_dir)
    capture_chrome(out_dir)
    capture_file(out_dir, "home-end")
    print("DONE", out_dir)


if __name__ == "__main__":
    main()
