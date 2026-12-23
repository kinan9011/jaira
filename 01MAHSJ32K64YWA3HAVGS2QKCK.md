---
id: 01MAHSJ32K64YWA3HAVGS2QKCK
title: Web board stays on the placeholder when two files in .jaira/tickets/ carry one ticket id
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: The web board opens although two files on the board carry the same ticket id.
context: |-
  The Board page never loads: grey placeholder boxes for good, and the browser console says each_key_duplicate.
  It happens when .jaira/tickets/ holds two files with the same id in their frontmatter, for example <id>-title.md and a copy <id>-title-old.md.
  Cause: Store.List (core/ticket/store.go:1149) returns both files and only adds a warning about the repeat. The web board keys its cards by ticket id (columns in core/web/ui/src/entities/board/model/columns.ts), and that key must be unique.
  Seen in Chromium on 2026-12-23 with a build of 7d0f28a4 while planning 29XD4Y. That ticket fixes the same blank page for two files in the logbook only (LoggedSince).
  Not decided: which file the card shows. A command that names the id has a rule for a repeated id already (idIndex and dupIDs in core/ticket/store.go); read it first and show the same file. The warning about the repeat must stay visible, because a person has to delete one of the files.
definition-of-done: "With two files of one id in .jaira/tickets/ the Board page loads with one card, and the warning naming the repeat is still shown (Go test, and seen in a browser)"
tags:
  - web
blocked-by: []
related: []
follows: 01MAGPTADPF32Q6QS5Q729XD4Y
commits: []
created-at: 2026-12-23T15:50:46Z
updated-at: 2026-12-23T15:50:46.001Z
updated-by: Kinan
---

# Web board stays on the placeholder when two files in .jaira/tickets/ carry one ticket id

## Definition of Done

- [ ] With two files of one id in .jaira/tickets/ the Board page loads with one card, and the warning naming the repeat is still shown (Go test, and seen in a browser)

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

