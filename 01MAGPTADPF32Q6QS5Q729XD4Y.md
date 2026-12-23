---
id: 01MAGPTADPF32Q6QS5Q729XD4Y
title: Web board stays on Loading when one ticket lies in two logbook folders
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: The web board opens although one ticket was filed twice.
context: |-
  The Board page never loads: it shows "Loading..." for good, and the browser console says each_key_duplicate.
  It happens when the same ticket lies in two logbook folders of the last days, for example after two people filed it and merged.
  Cause: LoggedSince (core/ticket/store.go:783) returns both files, and the board keys its filed cards by ticket id (core/web/ui/src/entities/board/model/columns.ts:50), which must be unique.
  Seen in Chromium by the review of JSB4P0. It was there before that ticket (commit 32aeea6c). JSB4P0 fixes the same mistake on the Logbook page only (internal/cli/web_logbook.go, Filed).
definition-of-done: "A ticket that lies in two logbook folders is shown once on the board, pinned by a Go test, and the Board page loads"
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N7SSGPXX973DVXJSB4P0
commits: []
created-at: 2026-12-23T05:43:35Z
updated-at: 2026-12-23T15:50:34Z
updated-by: Kinan
claimed-by: DZQ75T-2723295
claimed-at: 2026-12-23T15:48:00Z
---

# Web board stays on Loading when one ticket lies in two logbook folders

## Definition of Done

- [ ] A ticket that lies in two logbook folders is shown once on the board, pinned by a Go test, and the Board page loads

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-23 15:47 · Kinan** — decision (Kinan 2026-12-23, teamlead chat): start now, beside ZQGNKV and 815N4H, and merge into feat/web-board with the redesign, not as its own pull request.
- **2026-12-23 15:50 · Kinan** — decision: which of the two files the board shows. The one FiledAwayIDs (core/ticket/store.go:1278) already picks: the last folder in folder order, and a file named for the ticket id before a hand copy ('copy of <id>-...md').
Why this one: the ticket panel (LoadAnywhere), the Logbook page (Filed, JSB4P0) and Restore all take that file, so card, panel and Logbook page agree on text and filed day. 'Newest folder wins' was ruled out: it would be a second rule, and the card could show another version than the panel it opens.
Cost, accepted: with aa-<today> and zz-<yesterday> the card says 'Filed yesterday'.
Only files inside the logbook window are compared. If the FiledAwayIDs file is older than the window, the board shows the copy inside it: a ticket filed today must not vanish because an older copy exists. Then the panel can read the older file.
