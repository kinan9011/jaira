---
id: 01MAEKY3VBWV24WPZ82E3MK5JX
title: "Terminal default board screen: a save undoes a change made elsewhere since it was opened"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: Saving the default board in the terminal never silently undoes a lane or option that was changed somewhere else in the meantime.
context: |-
  What is wrong: the terminal's default board screen saves the whole selection it read when it was opened. A change made since then is overwritten and nothing is said.
  Where: internal/tui/defaultboard.go save(), opened from internal/tui/home.go and internal/tui/model.go (settings screen).
  Example: open the screen, turn lane backlog off on the web Settings page, tick another box in the terminal, press s. Backlog is on again.
  Found from the code while planning FXDNZS, which fixes the same fault on the web page; not reproduced in a terminal.
  Also: the web save takes the lock file default-board.md.lock from FXDNZS on, the terminal does not.
definition-of-done: "a save on the terminal's default board screen after the board changed elsewhere is refused with a message or keeps that change; test"
tags:
  - tui
blocked-by: []
related: []
follows: 01MAEE4B7FCGW4NSDSMKFXDNZS
commits: []
created-at: 2026-12-22T10:14:45Z
updated-at: 2026-12-22T10:14:45Z
---

# Terminal default board screen: a save undoes a change made elsewhere since it was opened

## Definition of Done

- [ ] a save on the terminal's default board screen after the board changed elsewhere is refused with a message or keeps that change; test
- [ ] go test ./... -race green; release note line added

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

