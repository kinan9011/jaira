---
id: 01MAJ9V1QPVR83430HWCERJZCH
title: A filed ticket shown on the board cannot be opened when its file name does not carry its id
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: Every filed ticket the board shows can be opened.
context: |-
  The web board shows a card for a filed ticket, but opening it fails.
  Case 1: .jaira/logbook/<folder>/my-ticket.md with a valid id inside. The card shows, the panel answers 404, jaira show says not found.
  Case 2: a good <id>-t.md in one logbook folder and an unreadable file of the same name in a later folder. The card shows, the panel answers 500 'frontmatter block is not terminated'.
  Cause: FiledAwayIDs and LoadAnywhere (core/ticket/store.go) look a filed ticket up by file name only and try no second file.
  Found by the bug hunt of 29XD4Y at 618f00a3, reproduced with jaira web and jaira show. Older than that ticket (fe864ec70, 44fdb5a45).
definition-of-done: "Both cases open in the panel and in jaira show, each pinned by a Go test"
tags:
  - web
blocked-by: []
related: []
follows: 01MAGPTADPF32Q6QS5Q729XD4Y
commits: []
created-at: 2026-12-23T20:35:16Z
updated-at: 2026-12-23T20:35:16Z
---

# A filed ticket shown on the board cannot be opened when its file name does not carry its id

## Definition of Done

- [ ] Both cases open in the panel and in jaira show, each pinned by a Go test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

