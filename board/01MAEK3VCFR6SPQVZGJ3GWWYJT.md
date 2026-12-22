---
id: 01MAEK3VCFR6SPQVZGJ3GWWYJT
title: Two sync-tasks runs at the same moment create the same task twice
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "One task becomes one ticket, also when two sync runs overlap."
context: |-
  Seen at 30ff8d05 on a scratch board: two parallel sync-tasks with the same new task both reported 1 created, and jaira list showed it twice.
  The task map is read and written without a lock. Older than branch feat/2x6dmr.
  Where: internal/cli/sync.go, loadTaskMap and save.
definition-of-done: "Two overlapping runs with the same new task leave one ticket, with a test"
tags: []
blocked-by: []
related: []
follows: 01MADC3SHJ0B1N4MXPQRHFZQ85
commits: []
created-at: 2026-12-22T10:00:24Z
updated-at: 2026-12-22T10:00:24Z
---

# Two sync-tasks runs at the same moment create the same task twice

## Definition of Done

- [ ] Two overlapping runs with the same new task leave one ticket, with a test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

