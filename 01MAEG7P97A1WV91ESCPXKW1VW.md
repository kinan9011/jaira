---
id: 01MAEG7P97A1WV91ESCPXKW1VW
title: A create that fails after writing the file makes a second ticket on retry
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Saving a follow-up again after a failed create makes one ticket, not two."
context: |-
  In the terminal board, a follow-up whose first save fails late is on the board twice after the second save.
  edit.Create in core/edit/create.go writes the ticket file first. Then it records the write for the remote and derives readiness. If one of these fails it returns an error and no ticket.
  saveFollowUp in internal/tui/followup.go then does not know the id, and the next save creates another ticket.
  Run on 2026-12-22 with a recorder that fails on the first or on the second write: two new tickets each time. Older than H7EMA0.
  Fix direction: return the created ticket together with the error, and let the callers (terminal board, CLI, web) decide.
definition-of-done: "a create that fails after the file was written, followed by a second save of the same draft, leaves exactly one new ticket; test with a recorder that fails once"
tags:
  - tui
blocked-by: []
related: []
follows: 01MADB7FA6APBMRBR0H6H7EMA0
commits: []
created-at: 2026-12-22T09:10:04Z
updated-at: 2026-12-22T10:18:06Z
updated-by: Kinan
claimed-by: DZQ75T-1625907
claimed-at: 2026-12-22T10:14:27Z
---

# A create that fails after writing the file makes a second ticket on retry

## Definition of Done

- [ ] a create that fails after the file was written, followed by a second save of the same draft, leaves exactly one new ticket; test with a recorder that fails once
- [ ] After a create that failed after writing the file, text the person typed is on the ticket or still on screen; test
- [ ] CLI create, web create and sync-tasks answer a create that failed after writing the file as they do today: same exit code, same answer; a test each, or the existing one named in the proof
- [ ] edit.Create returns a ticket exactly when its file is on the disk, beside the error when a later step failed; one table test over the three late failures (recording, readiness, tag list) and one refusal with no file and no ticket
- [ ] the store create leaves no file behind when the new ticket cannot be read back; test
- [ ] the plain 'new ticket' prompt and the follow-up from the sign-off open the written ticket with the warning as well; a test each
- [ ] a second sync-tasks run after a late failure finds the ticket of the first run instead of making another; test
- [ ] acceptance rule: showing a ticket that exists with a warning is better than an error that hides it; the CLI and the web never call it a success

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 10:14 · Kinan** — Teamlead decision, 2026-12-22: worked on feat/2x6dmr beside H7EMA0, own commit, own release note. Conditions: a ticket returned beside an error must never be read as success by another caller of edit.Create or the store create (CLI, web, sync-tasks): exit codes and answers stay as today, each with a test or an existing one named. internal/cli/web_write.go is not touched (feat/0z7v07 works on it for T6WC9A). core/ticket/store.go is also changed by feat/j4gsj9: keep the change in the store create small.
