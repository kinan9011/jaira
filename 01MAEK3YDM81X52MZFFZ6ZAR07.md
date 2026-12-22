---
id: 01MAEK3YDM81X52MZFFZ6ZAR07
title: "A project folder with [ ] * or ? in its name loads the lanes of another folder"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Lane files are read from the project's own folder, whatever the folder is called."
context: |-
  The lanes folder path is used as a search pattern, so in a folder named x[1] the board shows the lanes of the folder x1 next to it.
  Where: core/lane/lane.go around lines 570 and 751. Older than branch feat/2x6dmr.
  The same fault in lane remove is new on that branch and is fixed on KPGDZK itself.
definition-of-done: "Loading lanes in a folder named x[1] reads that folder only, with a test"
tags: []
blocked-by: []
related: []
follows: 01MAD5QEH5FJ8TPSK7X9KPGDZK
commits: []
created-at: 2026-12-22T10:00:27Z
updated-at: 2026-12-22T14:49:03Z
updated-by: Kinan
claimed-by: DZQ75T-199472
claimed-at: 2026-12-22T14:42:43Z
---

# A project folder with [ ] * or ? in its name loads the lanes of another folder

## Definition of Done

- [ ] Loading lanes in a folder named x[1] reads that folder only, with a test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 14:42 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead), reached with orca orchestration send
- **2026-12-22 14:49 · Kinan** — teamlead 2026-12-22: scope frozen. No change in internal/tui (a test there broken by a shared function may be adapted); a ticket that needs one stops with a question to the teamlead. Defects older than this branch: file only data loss or a security fault. Any other: one line in the review notes.
