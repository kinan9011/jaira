---
id: 01MAEG7P97A1WV91ESCPXKW1VW
title: A create that fails after writing the file makes a second ticket on retry
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Saving a follow-up again after a failed create makes one ticket, not two."
context: |-
  In the terminal board, a follow-up whose first save fails late is on the board twice after the second save.
  edit.Create in core/edit/create.go writes the ticket file first. Then it records the write for the remote and derives readiness. If one of these fails it returns an error and no ticket.
  saveFollowUp in internal/tui/followup.go then does not know the id, and the next save creates another ticket.
  Run on 2026-12-22 with a recorder that fails on the first or on the second write: two new tickets each time. Older than H7EMA0.
  Fix direction: return the created ticket together with the error, and let the callers (terminal board, CLI, web) decide.
definition-of-done: "a create that fails after the file was written, followed by a second save of the same draft, leaves exactly one new ticket; test with a recorder that fails once"
tags:
  - tui
blocked-by: []
related: []
follows: 01MADB7FA6APBMRBR0H6H7EMA0
commits: []
created-at: 2026-12-22T09:10:04Z
updated-at: 2026-12-22T10:14:36Z
updated-by: Kinan
claimed-by: DZQ75T-1625907
claimed-at: 2026-12-22T10:14:27Z
---

# A create that fails after writing the file makes a second ticket on retry

## Definition of Done

- [ ] a create that fails after the file was written, followed by a second save of the same draft, leaves exactly one new ticket; test with a recorder that fails once

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

