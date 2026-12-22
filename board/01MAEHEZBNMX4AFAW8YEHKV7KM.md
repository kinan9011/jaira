---
id: 01MAEHEZBNMX4AFAW8YEHKV7KM
title: Saving a follow-up again can create a second ticket
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: A follow-up saved again in the terminal board never creates the same ticket twice
context: |-
  The terminal board can make two tickets from one follow-up draft.
  It happens when the create fails after the ticket file is already written: recording to the remote, the readiness write or the tag list fails.
  core/edit/create.go Create then returns only the error, so internal/tui/followup.go saveFollowUp does not know a ticket exists and creates again on the next ctrl+s.
  Older than H7EMA0, which fixed only the failure of the second write. Found by reading the code, not run.
definition-of-done: "After a create that wrote the file and then failed, saving the draft again writes no second ticket, with a test"
tags: []
blocked-by: []
related: []
follows: 01MADB7FA6APBMRBR0H6H7EMA0
commits: []
created-at: 2026-12-22T09:31:32Z
updated-at: 2026-12-22T09:31:32Z
---

# Saving a follow-up again can create a second ticket

## Definition of Done

- [ ] After a create that wrote the file and then failed, saving the draft again writes no second ticket, with a test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

