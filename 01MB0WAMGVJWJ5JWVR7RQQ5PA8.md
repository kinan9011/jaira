---
id: 01MB0WAMGVJWJ5JWVR7RQQ5PA8
title: A merge brings back a field a teammate emptied
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "After a refused send, a field a teammate has emptied stays empty in the merge, or the ticket is held on it."
context: |-
  A value a teammate deleted comes back on the ticket without a note.
  Steps: grace sets question and sends. ada's local write is merged on top of that, but the remote refuses the push (a hook, no permission). ada writes again. grace empties question and changes goal. ada's next send holds goal only, and grace's old question is back.
  Cause: mergeBase in core/refsync/ticketmerge.go merges from the lease the queue entry was first made on, which is older than the state ada's chain already contained.
  Idea, not tried: where the refused local chain (Local.Refused) contains the entry's content, merge from the merge-base of that chain and the ref.
  Found by a review of the 0.8.8 merge into feat/web-board; feat/web-board had it before that merge too. Code is on feat/web-board, not on master.
definition-of-done: A test plays these steps and the emptied question does not come back unsaid
tags:
  - refs
  - concurrency
blocked-by: []
related: []
commits: []
created-at: 2026-12-29T12:27:44Z
updated-at: 2026-12-29T12:27:44.001Z
updated-by: Kinan
---

# A merge brings back a field a teammate emptied

## Definition of Done

- [ ] A test plays these steps and the emptied question does not come back unsaid

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

