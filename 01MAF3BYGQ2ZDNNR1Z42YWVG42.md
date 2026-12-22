---
id: 01MAF3BYGQ2ZDNNR1Z42YWVG42
title: "A copy put back after a merge and a delete overwrites a teammate's change"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A file put back over a queued delete never replaces a teammate's change it did not contain, also when the entry before was a merge"
context: |-
  A teammate's field vanishes from the remote without a word. It needs this whole order:
  1. A teammate sets goal. Offline you set context and keep a copy of the ticket file.
  2. 'jaira fetch' reaches the remote and merges both; the merged write waits.
  3. Offline again: you delete the ticket, put the old copy back, change context in it by hand, and add a note.
  4. The next send puts your copy over the teammate's goal. Nothing is held.
  Measured 5 of 5 runs on 6517b0ef, 9c041827, 01e4b021 and 5e76db70, with the teammate's stamp earlier or in the same second. Without step 2 the goal is kept.
  Where: queueKind in core/outbox/outbox.go. A ticket write that replaces a queued delete takes over the delete's lease when that entry was merged (!old.Merged). df045519 held this case but lost another one, where a merge result carries the teammate's updated-by with a new stamp and so looks like their write; 83bbc94a chose this one, as old as before.
  Idea, not tried: of the two leases, the delete's and the write's own, take the one that lies further back in the ref's history.
definition-of-done: "Two-clone test of the order above, teammate's stamp earlier, same second and later: the teammate's goal is on the remote or the write is held"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADK9Y2KTFV58PSZNVJ4GSJ9
commits: []
created-at: 2026-12-22T14:44:27Z
updated-at: 2026-12-22T14:44:27Z
---

# A copy put back after a merge and a delete overwrites a teammate's change

## Definition of Done

- [ ] Two-clone test of the order above, teammate's stamp earlier, same second and later: the teammate's goal is on the remote or the write is held
- [ ] The pair table in core/refsync/nobase_test.go stays green

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

