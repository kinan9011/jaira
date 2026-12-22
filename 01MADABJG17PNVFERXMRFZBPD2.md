---
id: 01MADABJG17PNVFERXMRFZBPD2
title: TUI delete removes a ticket that others still reference
status: pre-process
ready: true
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
updated-at: 2026-12-22T09:10:55Z
assignee: Kinan
updated-by: Kinan
claimed-by: DZQ75T-2323436
claimed-at: 2026-12-22T09:04:59Z
---

# TUI delete removes a ticket that others still reference

## Definition of Done

- [ ] The TUI delete of a referenced ticket is refused with the referencing tickets named, with a test
- [ ] an unreferenced ticket is still deleted after its handle is typed once, with no second question; a wrong handle still deletes nothing
- [ ] the refusal in the terminal board and in the web does not offer --force, which neither has; 'jaira delete' still offers it; a test for the shared text and one for the command
- [ ] a ticket that only follows the deleted one counts as a reference too, as in CLI and web

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

