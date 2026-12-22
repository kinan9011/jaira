---
id: 01MAEJF989XFAD6FABZ4XDKS0M
title: ctrl+s in the ticket editor hides a refused save and drops the text
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A save the terminal board refuses is shown, and the typed text is still in the editor afterwards."
context: |-
  In the terminal board, a refused save of a field on an existing ticket looks like a successful one.
  Example: open a ticket, edit the field mode, type 'conversatonal', press ctrl+s. The ticket view comes back, no message is shown, the text is gone and the field is unchanged.
  Cause: editKey in internal/tui/edit.go calls commitEdit, which raises the message, and then sets the mode to the ticket view and empties the buffer. That hides the message.
  tab and shift+tab do show the message, but move on to the next field, so the typed text is lost there too.
  Seen with a throwaway test on 2026-12-22 during the critique of H7EMA0. The fault is older than H7EMA0, which repaired only the draft of a new follow-up.
definition-of-done: ctrl+s on an existing ticket with a value that is refused shows the reason; a test presses the real keys
tags: []
blocked-by: []
related: []
follows: 01MADB7FA6APBMRBR0H6H7EMA0
commits: []
created-at: 2026-12-22T09:49:10Z
updated-at: 2026-12-22T09:49:10Z
---

# ctrl+s in the ticket editor hides a refused save and drops the text

## Definition of Done

- [ ] ctrl+s on an existing ticket with a value that is refused shows the reason; a test presses the real keys
- [ ] after closing the message the editor is on the same field with the typed text still in it, for ctrl+s, tab and shift+tab; a test for each
- [ ] a save that works still returns to the ticket view

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

