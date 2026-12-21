---
id: 01MADABJG17PNVFERXMRFZBPD2
title: TUI delete removes a ticket that others still reference
status: backlog
ready: false
creator: Kinan
goal: "Deleting in the TUI refuses a referenced ticket, as CLI and web do"
context: |-
  Delete a blocker in the TUI: the blocked-by can never clear.
  internal/tui/model.go:2217 passes force=true, which also skips the still-referenced refusal that CLI and web apply.
  Found by the bug hunt on YWGZM3, older than it (e33b6a97 only added the version argument). Found by reading, not run.
definition-of-done: "The TUI delete of a referenced ticket is refused with the referencing tickets named, with a test"
tags:
  - tui
blocked-by: []
related: []
follows: 01MA7AC9XJVA2EWBB890YWGZM3
commits: []
created-at: 2026-12-21T22:08:06Z
updated-at: 2026-12-21T23:20:04Z
assignee: Kinan
updated-by: Kinan
---

# TUI delete removes a ticket that others still reference

## Definition of Done

- [ ] The TUI delete of a referenced ticket is refused with the referencing tickets named, with a test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

