---
id: 01MAF2RRW7KXJ4MX8734SBS7R9
title: "The board's news lines run two cells past the terminal edge"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Every news line in the terminal board's footer fits the terminal width"
context: |-
  A long news line in the footer of the terminal board is up to two cells wider than the terminal, so its end is cut off or breaks the layout.
  Measured at 01e4b021 with a long line: 81 cells at width 80, 121 at width 120.
  Cause: newsBlock in internal/tui/view.go calls wrap(text, m.width, 2); wrap adds the two-cell indent of the following lines on top of the width.
  Tried: m.width-2 in that call; all tests of internal/tui passed.
  Whether a line overflows depends on where its words break, so most texts do not show it. Found while making the 'held, not sent' text longer (R0FRJ0), which avoids it only by its length.
definition-of-done: "A test with a long news line at widths 80 and 120: no footer line is wider than the terminal"
tags:
  - tui
blocked-by: []
related: []
follows: 01MAF1V76V6YBS2ZFQ5VR0FRJ0
commits: []
created-at: 2026-12-22T14:33:58Z
updated-at: 2026-12-22T14:33:58Z
---

# The board's news lines run two cells past the terminal edge

## Definition of Done

- [ ] A test with a long news line at widths 80 and 120: no footer line is wider than the terminal

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

