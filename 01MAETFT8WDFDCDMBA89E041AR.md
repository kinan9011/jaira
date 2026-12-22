---
id: 01MAETFT8WDFDCDMBA89E041AR
title: A delete refused while a note was being sent stays queued and removes the ticket later
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A delete is either done, or refused and no longer queued."
context: |-
  'jaira note X & jaira delete X --force' in one clone: delete says the ticket stays, but the delete can stay queued and the next fetch or write removes the ticket, note included.
  How: the delete entry inherits the note's lease (outbox.queueKind). The note's send succeeds and Box.settle re-leases the queued delete onto the new commit. The delete's own flush had already listed it with the old lease, is refused, and Box.Settle no longer matches because the lease differs (sameWrite), so the entry stays.
  Older than feat/j4gsj9: a test with two overlapping Box.Flush calls fails the same way on 6517b0ef and on 927015b7.
  Likely fix, not tried: in settle, a refused delete (lease == nil, both entries OpDelete) drops the entry whatever its lease.
  Also seen by the tester on 6517b0ef: the same line is printed although the ref is already gone.
definition-of-done: "Two flushes at once (a note being sent, the ticket deleted): after the delete is refused the outbox holds no delete, and the next fetch or write leaves the ticket; a test in core/outbox proves it"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADK9Y2KTFV58PSZNVJ4GSJ9
commits: []
created-at: 2026-12-22T12:09:16Z
updated-at: 2026-12-22T12:09:16Z
---

# A delete refused while a note was being sent stays queued and removes the ticket later

## Definition of Done

- [ ] Two flushes at once (a note being sent, the ticket deleted): after the delete is refused the outbox holds no delete, and the next fetch or write leaves the ticket; a test in core/outbox proves it
- [ ] The line 'was not taken off the board ... it stays with their change' is not printed for a ticket whose ref is already gone

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

