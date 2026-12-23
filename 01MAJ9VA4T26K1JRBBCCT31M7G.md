---
id: 01MAJ9VA4T26K1JRBBCCT31M7G
title: Filing a symlinked ticket leaves a dangling link that every listing warns about
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: Filing a ticket that is a symlink leaves the board clean.
context: |-
  After jaira logbook on a ticket file that is a symlink, every listing warns '1 ticket(s) could not be read'.
  Example: .jaira/tickets/<id>-linked.md links to a file under notes/. jaira logbook exits 0, moves the target and leaves the link pointing at nothing.
  Cause: Logbook (core/ticket/store.go) moves the target only; Delete removes both. Archive has the same pattern; it was read, not run.
  Found by the bug hunt of 29XD4Y at 618f00a3, reproduced with jaira logbook and jaira list. Older than that ticket (e8bbe2de6).
definition-of-done: "After filing or archiving a symlinked ticket no dangling link is left and jaira list gives no warning, pinned by a Go test"
tags:
  - cli
blocked-by: []
related: []
follows: 01MAGPTADPF32Q6QS5Q729XD4Y
commits: []
created-at: 2026-12-23T20:35:25Z
updated-at: 2026-12-23T20:35:25Z
---

# Filing a symlinked ticket leaves a dangling link that every listing warns about

## Definition of Done

- [ ] After filing or archiving a symlinked ticket no dangling link is left and jaira list gives no warning, pinned by a Go test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

