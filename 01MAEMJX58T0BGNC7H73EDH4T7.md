---
id: 01MAEMJX58T0BGNC7H73EDH4T7
title: "CLI and terminal board: a ticket write that was saved exits as failed when it cannot be queued"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A ticket write that is saved is reported as saved, with a warning that teammates do not have it"
context: |-
  jaira note on a ticket can report an error although the note is in the file. Doing it again adds the note twice.
  The file is written first, then the write is queued for the remote. When queueing fails, ticket.ErrNotRecorded comes back.
  Its comment in core/ticket/store.go says the write must be reported as done. No code in internal/cli or internal/tui looks for it (searched on 2026-12-22 on 3f4b63a9; read, not run in the CLI).
  Commands of several steps stop half way: jaira logbook stamps the commits and leaves the ticket on the board.
  T6WC9A solves this for the web board with a recorder that remembers the failure (internal/cli/web_late.go). XKW1VW covers create.
definition-of-done: "a note, a move and a logbook whose queueing fails exit 0, finish all their steps and print one warning that says what to do; a test makes the queueing fail"
tags:
  - cli
  - tui
blocked-by: []
related: []
follows: 01MAEAH58VPDAJEHSXT6T6WC9A
commits: []
created-at: 2026-12-22T10:26:06Z
updated-at: 2026-12-22T10:26:06Z
---

# CLI and terminal board: a ticket write that was saved exits as failed when it cannot be queued

## Definition of Done

- [ ] a note, a move and a logbook whose queueing fails exit 0, finish all their steps and print one warning that says what to do; a test makes the queueing fail
- [ ] the terminal board shows the same warning after a write and does not say it failed

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

