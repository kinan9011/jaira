---
id: 01MAET39Q7QKJTFD1TN1BP933M
title: A ticket deleted before it was ever sent comes back at the next send
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Deleting a ticket that has not reached the remote yet also drops its unsent write, so nothing creates it later"
context: |-
  A deleted ticket returns for everybody; 'jaira delete' had said it is gone.
  Steps, offline (remote unreachable): 'jaira create', then 'jaira delete <id> --force' (exit 0). Back online, run any command that sends (for example another 'jaira create').
  Result: the deleted ticket is on refs/jaira/tickets again and on the board.
  Reproduced with a CLI built from 6517b0ef, so older than feat/j4gsj9. Not rerun on that branch.
  Cause (from reading): RecordDelete in core/refsync/refsync.go returns early when the ticket has no ref ('nothing to delete'), and the queued write in the outbox stays.
  Care needed: a send may be running at the same moment, and the ticket may then have a ref after all.
definition-of-done: "Test: create offline, delete, send: no ref exists and the outbox holds nothing for the ticket"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADK9Y2KTFV58PSZNVJ4GSJ9
commits: []
created-at: 2026-12-22T12:02:26Z
updated-at: 2026-12-22T12:02:26Z
---

# A ticket deleted before it was ever sent comes back at the next send

## Definition of Done

- [ ] Test: create offline, delete, send: no ref exists and the outbox holds nothing for the ticket
- [ ] The same with a further edit between create and delete
- [ ] A delete of a ticket that already has a ref still removes that ref

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

