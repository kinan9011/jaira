---
id: 01MAJMQCWKCEX9ABSQVSRWG9W5
title: jaira web stops watching a tickets folder that went away and came back
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "After a tickets folder disappears and returns, the web board shows later writes as fast as before, without a server restart."
context: |-
  Today: after .jaira/tickets is gone for a moment (git switch, a move) jaira web never watches it again until it is restarted.
  The 2 s rescan still picks changes up, so the board is slow, not wrong.
  Cause: core/web/hub.go (about line 558) with core/watch/watch.go:46 add the directories once per opened repository handle. Older than ZQGNKV (e5986728, HQD6AT).
  Seen at 812bc071: folder away 5 s and back, then hand-written ticket files: watcher announced 5 of 5 before, 0 of 5 after. Same on 7d0f28a4.
definition-of-done: A Go test removes and recreates a watched tickets folder and sees the watcher announce a later write
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N0GERBQDRX12RXZQGNKV
commits: []
created-at: 2026-12-23T23:45:31Z
updated-at: 2026-12-23T23:45:31Z
---

# jaira web stops watching a tickets folder that went away and came back

## Definition of Done

- [ ] A Go test removes and recreates a watched tickets folder and sees the watcher announce a later write

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

