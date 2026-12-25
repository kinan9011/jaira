---
id: 01MAKA739FPS6FBK5XDH4VDFJP
title: A forced move in the terminal board moves a ticket another session moved meanwhile
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "The terminal board refuses a move, forced or not, when the ticket has left the lane the screen showed."
context: |-
  In the terminal board, a forced move can move a ticket that another session moved in the meantime.
  Example: move human to done is refused; another session moves the ticket to in-progress; f then y forces it to done from in-progress, and the message lists the refusals of the first try.
  Cause: forceMove (internal/tui/model.go:2145) and moveTo (:2081) never set move.Request.From. Only confirmSendBack compares the lane.
  Seen 2026-12-24 by the bug hunt of VEA1MT (scratch test, status=done). Older than VEA1MT (47b17371e).
definition-of-done: a forced move and a plain move from the terminal board are refused with a message when the ticket left the lane it was in when the move started; a test covers both
tags:
  - tui
  - concurrency
blocked-by: []
related: []
follows: 01MAH3TCPRK70AQCVR9NVEA1MT
commits: []
created-at: 2026-12-24T06:01:06Z
updated-at: 2026-12-24T06:01:06Z
---

# A forced move in the terminal board moves a ticket another session moved meanwhile

## Definition of Done

- [ ] a forced move and a plain move from the terminal board are refused with a message when the ticket left the lane it was in when the move started; a test covers both

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

