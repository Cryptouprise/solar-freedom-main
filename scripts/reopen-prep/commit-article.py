#!/usr/bin/env python3
"""Commit ONE article's rewrite even when other articles in the same data file
are mid-edit by a parallel writer.

Stages HEAD's version of the file with only the named article's object block
replaced by the working-tree block, then commits under a lock.

Usage: python3 scripts/reopen-prep/commit-article.py <file> <slug> <message-file>
"""
from __future__ import annotations

import fcntl
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def block(text: str, slug: str) -> tuple[int, int]:
    lines = text.splitlines(keepends=True)
    pat = re.compile(r"^\s*slug:\s*[`'\"]" + re.escape(slug) + r"[`'\"]")
    idx = next(i for i, l in enumerate(lines) if pat.match(l))
    indent = None
    start = idx
    while start > 0:
        start -= 1
        m = re.match(r"^(\s*)\{\s*$", lines[start])
        if m:
            indent = m.group(1)
            break
    end = idx
    close = re.compile("^(?:" + re.escape(indent) + r"|)\},?\s*$")  # some batch files close at column 0
    while not close.match(lines[end]):
        end += 1
    off = lambda n: sum(len(l) for l in lines[:n])
    return off(start), off(end + 1)


def main() -> int:
    file, slug, msg_file = sys.argv[1:4]
    with open("/tmp/reopen-prep-commit.lock", "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        head = subprocess.run(["git", "show", f"HEAD:{file}"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
        work = (ROOT / file).read_text(encoding="utf-8")
        hs, he = block(head, slug)
        ws, we = block(work, slug)
        staged = head[:hs] + work[ws:we] + head[he:]
        sha = subprocess.run(["git", "hash-object", "-w", "--stdin"], cwd=ROOT, input=staged, capture_output=True, text=True, check=True).stdout.strip()
        subprocess.run(["git", "update-index", "--cacheinfo", f"100644,{sha},{file}"], cwd=ROOT, check=True)
        subprocess.run(["git", "commit", "-F", msg_file], cwd=ROOT, check=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
