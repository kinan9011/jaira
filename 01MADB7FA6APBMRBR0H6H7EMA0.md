---
id: 01MADB7FA6APBMRBR0H6H7EMA0
title: "TUI follow-up: saving again after a failed save drops the edits made in between"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A follow-up draft saved a second time in the TUI writes every field as it stands then
context: |-
  In the TUI, a retried follow-up save loses edits, without a message.
  internal/tui/followup.go, saveFollowUp: the first save creates the ticket, then writes question, mode and waiting-on (setExtras).
  If setExtras fails (lock, disk error), d.created is already set.
  The person changes title or context and presses ctrl+s again: createOnly is skipped, only the three extra fields are written, the draft closes, the old title stays.
  Found by the bug hunt of 7VBM68 by reading the code; not reproduced by running. Older than 7VBM68 (blame 619a2e01).
definition-of-done: "After a failed second write, a changed title, goal, context or body is on the ticket after the next save, or the draft stays open and says what was not written; test that makes setExtras fail once"
tags:
  - tui
blocked-by: []
related: []
follows: 01MA7AC5ZATBSKW5YFWB7VBM68
commits: []
created-at: 2026-12-21T22:23:20Z
updated-at: 2026-12-22T09:11:07Z
updated-by: Kinan
claimed-by: DZQ75T-2324415
claimed-at: 2026-12-22T09:05:07Z
---

# TUI follow-up: saving again after a failed save drops the edits made in between

## Definition of Done

- [ ] After a failed second write, a changed title, goal, context or body is on the ticket after the next save, or the draft stays open and says what was not written; test that makes setExtras fail once
- [ ] after a failed save, closing the message leads back to the draft in the editor, with everything typed still there; driven by real key presses in the test
- [ ] the message after a failed second write names the ticket that already exists and says that its last changes are not written yet
- [ ] the retry writes only fields the draft changed or whose write is in doubt: a change somebody else made to another field of the new ticket survives; test
- [ ] a field emptied again before the retry is empty on the ticket, also when the failed write had in fact reached the file; test
- [ ] acceptance rule: when both sides changed the same field, the text the person just saved wins, as in the normal field editor

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [ ] failing test in internal/tui/followup_test.go: m.store.Recorder is a fake that also has CheckFresh. CheckFresh runs before a write, once for the readiness write of the create and once for setExtras; failing the second call makes setExtras fail once with nothing written. Then change title, goal, context, assignee and tier, press ctrl+s, expect one ticket with all new values
- [ ] second failing case: the fake's Record fails on its third call. The extra fields are then in the file although an error came back. Empty the question before the retry and expect it empty
- [ ] internal/tui/model.go, notify: add modeEdit to the modes a message returns to, and a case modeEdit in underlying in modal.go so the editor stays visible behind the message. Today the message leads to the board and the draft cannot be reached
- [ ] internal/tui/followup.go: the draft remembers the field values the create wrote. The second write goes over editableFields: skip a field whose remembered value equals the draft; for a field without a remembered value skip it when the ticket on disk already holds the draft's value; write all others in one edit.Set. Forget the remembered value of every field in that write before it starts, so a failed write leaves them in doubt
- [ ] this one write replaces setExtras on the first save and on every retry. createFrom is then only used by the sign-off follow-up, whose fields never hold question, mode or waiting-on: let it call createOnly and delete createFrom and setExtras
- [ ] message of a failed second write: the new ticket's id, that its last changes are not written, the reason, and ctrl+s to try again
- [ ] tests for the remaining edges: another process changes the goal between the two saves while the draft changes only the title; the new ticket is gone from the board at the retry (draft stays open, no second ticket); an emptied title is refused and the draft stays open
- [ ] release note core/release/notes/H7EMA0.md, one line; gofmt, vet, go test -race ./internal/tui/; commit code, note and ticket file together

## Progress

