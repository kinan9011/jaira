---
id: 01MADG762HBTK7ZHRQTBPPS4GF
title: "jaira fetch does not send queued writes, although a refusal says it does"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A person told to send a waiting write has a command that sends it
context: |-
  'jaira fetch' only reads refs; it never sends what waits in the outbox.
  The refusal of 'jaira reject' for a ticket on its ref says the opposite: "send it first ('jaira fetch' sends what is queued)" (core/refsync/refsync.go, Syncer.Reject). Following it changes nothing.
  Cause: internal/cli/fetch.go calls refs.Incoming(), which does not call Flush. flushRefs (internal/cli/refs.go) runs only after a command that itself wrote something.
  So a write queued offline, or merged after a refusal, waits until the next jaira command that writes, or the board's timer.
  Found by reading the code while planning WTHAEG, not by running it.
  Open point: 'jaira fetch' also runs detached in the background, where nobody reads its messages. A send from there must not hide a merge or a held ticket.
definition-of-done: "A typed 'jaira fetch' sends what is queued and reports it like any other command, shown by a test with a write queued offline"
tags:
  - cli
  - concurrency
blocked-by: []
related: []
follows: 01MADEW6A7KMXTPCCFFFWTHAEG
commits: []
created-at: 2026-12-21T23:50:33Z
updated-at: 2026-12-22T09:40:47Z
updated-by: Kinan
claimed-by: DZQ75T-2994734
claimed-at: 2026-12-22T09:26:44Z
---

# jaira fetch does not send queued writes, although a refusal says it does

## Definition of Done

- [ ] A typed 'jaira fetch' sends what is queued and reports it like any other command, shown by a test with a write queued offline
- [ ] The refusal text in Syncer.Reject names a command that really sends
- [ ] The background fetch ('--send-milestones-only', spawned after a command and by 'jaira web') still sends no ticket write: the write stays queued and unreported, and the next typed fetch sends and reports it; shown by a test
- [ ] A typed fetch reports a merged and a held ticket on stderr in the words every other command uses (Report.TicketLine), once per run; shown by a test
- [ ] Every text that tells a person to send a waiting write names a command that sends it: Syncer.Reject, Syncer.Release, the unsent and epic lines in internal/cli/refs.go, README.md, docs/COMMANDS.md and the help of 'jaira fetch'

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 09:27 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50. One worktree (feat/j4gsj9, base origin/feat/web-board 6517b0ef) carries J4GSJ9, R9D7JR, PPS4GF, MKQ650 in this order; at least one commit per ticket. Workers are subagents of the dispatcher.
