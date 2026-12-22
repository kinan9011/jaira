---
id: 01MAENTHKHCGYCCGT89CFYW1R9
title: "Delete, reject or accept of a saved follow-up leaves the two-pane view behind"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Once the ticket on screen is gone, the terminal board shows one pane again."
context: |-
  Delete a saved follow-up with X: the two-pane view stays set. The next ticket opened is drawn beside the old source, and esc goes to that source.
  Seen for delete in a temporary test at 84e39066. Reject and accept look the same by reading only.
  Where: internal/tui/model.go around lines 2272, 2352 and 2377, and internal/tui/signoff.go around line 203. Older than branch feat/2x6dmr.
definition-of-done: "After delete, reject and accept of a saved follow-up, opening a ticket shows it alone and esc goes to the board; a test each"
tags: []
blocked-by: []
related: []
follows: 01MAEG7P97A1WV91ESCPXKW1VW
commits: []
created-at: 2026-12-22T10:47:45Z
updated-at: 2026-12-22T10:47:45Z
---

# Delete, reject or accept of a saved follow-up leaves the two-pane view behind

## Definition of Done

- [ ] After delete, reject and accept of a saved follow-up, opening a ticket shows it alone and esc goes to the board; a test each

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

