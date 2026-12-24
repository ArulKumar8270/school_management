#!/usr/bin/env python3
"""Login / logout InstiKit on the connected phone."""
from __future__ import annotations

import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from instikit_adb import (  # noqa: E402
    ACTIVITY,
    PKG,
    adb,
    any_text,
    dump,
    ensure_app,
    find,
    key,
    shot,
    swipe,
    tap,
    tap_node,
    type_text,
    ui,
)


def texts(nodes):
    return " | ".join((n["text"] or n["desc"]) for n in nodes if n["text"] or n["desc"])


def is_home(nodes=None):
    nodes = nodes if nodes is not None else ui()
    if any_text(nodes, "Welcome Back") or any_text(nodes, "Sign in to your account"):
        return False
    return any(n["text"].startswith("Welcome ") for n in nodes)


def is_login(nodes=None):
    nodes = nodes if nodes is not None else ui()
    return any_text(nodes, "Sign In") or any_text(nodes, "Username") or any_text(
        nodes, "Institute"
    )


def close_overlays(nodes=None):
    nodes = nodes if nodes is not None else ui()
    for n in nodes:
        if n["desc"] == "Close drawer":
            # tap dimmed area on the right
            tap(1100, 1200, wait=0.5)
            return True
    return False


def go_home():
    ensure_app()
    close_overlays()
    for _ in range(8):
        nodes = ui()
        if is_home(nodes):
            return True
        # bottom home tab
        home = [n for n in nodes if n["desc"] == "\uf382" and n["clickable"]]
        if home:
            tap_node(home[0], wait=0.8)
            continue
        key(4, wait=0.5)
    return is_home()


def logout():
    ensure_app()
    go_home()
    nodes = ui()
    if is_login(nodes) and not is_home(nodes):
        print("already on login")
        return True
    # settings gear
    gear = [n for n in nodes if n["desc"] == "\uf56c" and n["clickable"]]
    if gear:
        tap_node(gear[0], wait=1.1)
    else:
        tap(1176, 230, wait=1.1)
    time.sleep(0.4)
    # scroll settings
    for _ in range(6):
        nodes = ui()
        logout_btns = (
            find(nodes, desc="Logout", clickable=True)
            or find(nodes, text="Logout", clickable=True)
            or find(nodes, desc="Logout")
            or find(nodes, text="Logout")
        )
        if logout_btns:
            tap_node(logout_btns[0], wait=1.0)
            break
        swipe(640, 2100, 640, 900, ms=350, wait=0.6)
    else:
        print("Logout button not found")
        return False
    nodes = ui()
    confirm = (
        find(nodes, text="Confirm", clickable=True)
        or find(nodes, desc="Confirm", clickable=True)
        or find(nodes, text="Confirm")
        or find(nodes, desc="Confirm")
    )
    if confirm:
        tap_node(confirm[0], wait=1.6)
    else:
        tap(846, 2529, wait=1.6)
    time.sleep(1.2)
    nodes = ui()
    ok = is_login(nodes)
    print("logout -> login" if ok else "logout may have failed: " + texts(nodes)[:200])
    return ok


def institute_letters(nodes):
    letters = []
    for n in nodes:
        t = (n["text"] or n["desc"] or "").strip()
        if len(t) == 1 and t.isalnum() and 900 < n["cy"] < 1300:
            letters.append((n["cx"], t.upper()))
    letters.sort()
    return "".join(ch for _, ch in letters)


def ensure_institute(code="TESTDM"):
    nodes = ui()
    if any_text(nodes, code) or institute_letters(nodes) == code:
        print("institute already", code)
        verify = find(nodes, desc="Verify Institute") or find(nodes, text="Verify Institute")
        if verify:
            tap_node(verify[0], wait=1.6)
        return True
    # login screen already has Change Institute; skip if username field present
    if any_text(nodes, "Email or Username") or any_text(nodes, "Sign In"):
        print("on login; institute previously selected")
        return True
    change = find(nodes, text="Change Institute") or find(nodes, desc="Change Institute")
    if change:
        tap_node(change[0], wait=1.0)
        nodes = ui()
    if institute_letters(nodes) != code:
        boxes = [n for n in nodes if n["clickable"] and n["w"] < 250 and 900 < n["cy"] < 1300]
        boxes = sorted(boxes, key=lambda n: n["cx"])
        if boxes:
            tap_node(boxes[0], wait=0.3)
            type_text(code)
    nodes = ui()
    verify = (
        find(nodes, desc="Verify Institute", clickable=True)
        or find(nodes, text="Verify Institute")
        or find(nodes, desc="Verify Institute")
    )
    if verify:
        tap_node(verify[0], wait=1.8)
    nodes = ui()
    print("institute screen:", texts(nodes)[:240])
    return is_login(nodes) or institute_letters(nodes) == code


def clear_and_type(node, value):
    tap_node(node, wait=0.35)
    key(123, wait=0.1)  # move end
    for _ in range(24):
        key(67, wait=0.04)
    type_text(value)
    key(111, wait=0.25)  # ESC hide keyboard


def dismiss_password_prompt():
    nodes = ui()
    if any_text(nodes, "Save password") or any_text(nodes, "Password Manager"):
        hits = find(nodes, text="Not now") or find(nodes, desc="Not now")
        if hits:
            tap_node(hits[0], wait=0.8)
            return True
        tap(206, 2632, wait=0.8)
        return True
    return False


def login(username, password, institute="TESTDM", shot_dir=None):
    ensure_app()
    adb("shell", "am", "start", "-n", ACTIVITY, check=False)
    time.sleep(1.2)
    nodes = ui()
    if is_home(nodes):
        print("already logged in:", texts(nodes)[:180])
        return True
    if not is_login(nodes):
        logout()
    ensure_institute(institute)
    if shot_dir:
        shot(os.path.join(shot_dir, "01-login.png"))
    nodes = ui()
    # username / password fields: typically EditText-sized clickable rows
    edits = [
        n
        for n in nodes
        if n["clickable"]
        and n["w"] > 500
        and 200 < n["h"] < 220
        and 700 < n["cy"] < 1900
    ]
    if len(edits) < 2:
        edits = [
            n
            for n in nodes
            if n["clickable"] and n["w"] > 700 and 80 < n["h"] < 250 and n["cy"] > 600
        ]
    if len(edits) < 2:
        print("login fields not found:", texts(nodes)[:300])
        return False
    edits = sorted(edits, key=lambda n: n["cy"])[:2]
    if shot_dir:
        shot(os.path.join(shot_dir, "02-credentials.png"))
    clear_and_type(edits[0], username)
    nodes = ui()
    edits = [
        n
        for n in nodes
        if n["clickable"] and n["w"] > 500 and 80 < n["h"] < 250 and n["cy"] > 600
    ]
    edits = sorted(edits, key=lambda n: n["cy"])
    pwd = edits[1] if len(edits) >= 2 else edits[0]
    clear_and_type(pwd, password)
    if shot_dir:
        shot(os.path.join(shot_dir, "03-filled.png"))
    nodes = ui()
    sign = (
        find(nodes, desc="Sign In", clickable=True)
        or find(nodes, text="Sign In")
        or find(nodes, desc="Sign In")
    )
    if sign:
        tap_node(sign[0], wait=2.8)
    else:
        tap(640, 2600, wait=2.8)
    time.sleep(1.5)
    dismiss_password_prompt()
    # wait for home
    for _ in range(12):
        dismiss_password_prompt()
        nodes = ui()
        if is_home(nodes):
            if shot_dir:
                shot(os.path.join(shot_dir, "04-after-login.png"))
            print("logged in:", texts(nodes)[:180])
            return True
        time.sleep(0.8)
    print("login failed:", texts(nodes)[:300])
    return False


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("usage: login_instikit.py logout|login <user> <pass> [shot_dir]")
        sys.exit(2)
    cmd = sys.argv[1]
    if cmd == "logout":
        ok = logout()
        sys.exit(0 if ok else 1)
    if cmd == "login":
        user, pw = sys.argv[2], sys.argv[3]
        shot_dir = sys.argv[4] if len(sys.argv) > 4 else None
        if shot_dir:
            os.makedirs(shot_dir, exist_ok=True)
        ok = login(user, pw, shot_dir=shot_dir)
        sys.exit(0 if ok else 1)
    print("unknown command")
    sys.exit(2)
