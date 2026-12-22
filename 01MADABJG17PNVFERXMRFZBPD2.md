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
updated-at: 2026-12-22T09:10:58Z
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

- [ ] internal/tui/delete_test.go, seen failing first: X and the right handle on a ticket that another one is blocked by. Expect: the file is still there, the message names the other ticket, closing the message leads back to the open ticket. Second case with follows instead of blocked-by
- [ ] internal/tui/model.go, confirmDelete: call edit.Delete with force=false and an ask function that returns the text already typed. Delete then checks the handle itself, so the separate ConfirmHandle call before it goes away. The version argument stays empty, as today
- [ ] core/edit/file.go, Delete: end the refusal at 'delete or repair those first' and drop 'or pass --force'. The web shows this text unchanged today, so this corrects the web without touching web_write.go
- [ ] internal/cli/delete.go: when the refusal's Reason is 'referenced', add ', or pass --force' to its message, so the command reads as before. Extend TestDeleteRefusesAReferencedTicket to look for it
- [ ] release note core/release/notes/FZBPD2.md, one line: remove the link first when the terminal board refuses to delete a ticket that others point at
- [ ] gofmt, vet, go test -race ./core/edit/ ./internal/tui/, then ./internal/cli/; commit code, note and ticket file together

## Progress

