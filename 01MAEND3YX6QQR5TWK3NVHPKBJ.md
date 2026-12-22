---
id: 01MAEND3YX6QQR5TWK3NVHPKBJ
title: m in an open ticket can move a different ticket than the one on screen
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: In the terminal board the key m moves the ticket that is open on screen.
context: |-
  In the terminal board, m in an open ticket moves the card under the board cursor. That is not always the ticket on screen.
  Example: open a ticket that waits on another one, press b to walk to that other ticket, press m and pick a lane. The first ticket is moved, not the one shown.
  Cause: openMove and applyMove in internal/tui/model.go ask m.selected(), the card under the cursor. b changes only m.detail, the open ticket.
  The link window had the same question and solved it: openLinks in internal/tui/links.go takes m.detail when a ticket is open.
  Seen on 2026-12-22 with a throwaway test during the critique of XKW1VW. The fault is older than XKW1VW, which only has to put the cursor back after a follow-up.
definition-of-done: "after b in an open ticket, m and a lane move the ticket on screen and leave the first one where it was; a test presses the real keys"
tags: []
blocked-by: []
related: []
follows: 01MAEG7P97A1WV91ESCPXKW1VW
commits: []
created-at: 2026-12-22T10:40:25Z
updated-at: 2026-12-22T10:40:25Z
---

# m in an open ticket can move a different ticket than the one on screen

## Definition of Done

- [ ] after b in an open ticket, m and a lane move the ticket on screen and leave the first one where it was; a test presses the real keys
- [ ] m on the board without an open ticket still moves the card under the cursor

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

