---
id: 01MAJR7DV4JWAYESPF77GTRBGH
title: Deleting a ticket is dropped when an earlier push landed but was not recorded
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Our own push that landed without being recorded never counts as someone else's write when the ticket is deleted"
context: |-
  A deleted ticket stays on the remote, and jaira says 'someone else wrote it first, and it stays with their change' although nobody else wrote.
  Steps: jaira is killed after a push landed and before the queue entry was settled. Then the ticket is deleted. The delete is refused by our own push and dropped.
  Second form: a merged write lands without being settled, the ticket is deleted, the file is put back and a value is changed back. The merge starts from the old commit and silently undoes that value.
  Where: core/outbox/outbox.go, about lines 250 and 725 in feat/web-board. K5M5X2 added 'Over', the list of our own replaced writes, so that such a push is recognised. It covers writes only, not a delete queued over the entry.
  Reproduced at 31eb8648 and before K5M5X2, so it is older.
  Related but different: E041AR (a refused delete stays queued), YWVG42 (a copy put back after merge and delete).
  Idea, not tried: carry 'Over' on to the delete entry too.
definition-of-done: "after a push that landed but was not settled, deleting the ticket removes it from the remote (Go test that fails today)"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MAF3C67610Z41QVXZ1K5M5X2
commits: []
created-at: 2026-12-24T00:46:42Z
updated-at: 2026-12-24T00:46:42Z
---

# Deleting a ticket is dropped when an earlier push landed but was not recorded

## Definition of Done

- [ ] after a push that landed but was not settled, deleting the ticket removes it from the remote (Go test that fails today)
- [ ] a value changed back after such a landed merge, a delete and a restored file stays as the person left it (Go test)

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

