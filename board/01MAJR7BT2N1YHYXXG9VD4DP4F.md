---
id: 01MAJR7BT2N1YHYXXG9VD4DP4F
title: "A push whose answer comes back late can undo a teammate's newer lane"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: A push that finishes late never moves a newer waiting write back to an older starting point
context: |-
  A teammate's newer lane, or a value a person put back, is overwritten on the remote without a conflict.
  It takes two jaira processes in one clone, for example 'jaira web' and the CLI:
  1. Process A pushes a write. The remote has it, but A's git push has not returned yet (slow server hook, or the queue lock is busy, up to 5 s).
  2. A teammate changes the lane and sends. Process B merges that and queues the merged write on the teammate's commit.
  3. A returns and settles: the waiting write is set back to A's own older commit, and its merge record is cleared.
  4. The next merge starts from too old a base. If the teammate has moved the ticket back meanwhile, our flush overwrites that.
  Where: settle in core/outbox/outbox.go, about line 463 in feat/web-board. It gives the waiting entry the commit just sent without checking whether that entry has already moved on to a later one.
  Reproduced at 7d0f28a4 and at 13cb32ae, so it is older than K5M5X2. Normally the window is milliseconds.
  Idea, not tried: re-lease the entry only while it still stands on the commit this push started from.
definition-of-done: "a push that settles after the waiting entry was merged onto a newer commit leaves that entry's lease, Base, Over and Merged as they are (Go test that fails today)"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MAF3C67610Z41QVXZ1K5M5X2
commits: []
created-at: 2026-12-24T00:46:40Z
updated-at: 2026-12-24T00:46:40Z
---

# A push whose answer comes back late can undo a teammate's newer lane

## Definition of Done

- [ ] a push that settles after the waiting entry was merged onto a newer commit leaves that entry's lease, Base, Over and Merged as they are (Go test that fails today)
- [ ] a teammate's lane moved back after that merge is still theirs on the remote after our next flush (Go test)

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

