---
id: 01MADC3SHJ0B1N4MXPQRHFZQ85
title: sync-tasks and move --executed-by still store line breaks that split a row in jaira list
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: No jaira command can store a line break in a field that is shown as one row.
context: |-
  A ticket title with a line break splits its row in 'jaira list', so one ticket reads as two.
  7VBM68 stopped this for 'jaira set', 'jaira create', the terminal board and the web: the rule is edit.CleanLine in core/edit, which turns a line break into a space.
  Two older CLI writers bypass core/edit and still store the break:
  - 'jaira sync-tasks' writes the task subject as the title (internal/cli/sync.go:178 for a new ticket, :341 for a changed one)
  - 'jaira move --executed-by' (internal/cli/flow.go:163)
  The new-ticket case and the move case were reproduced on a throwaway board on 2026-12-21; :341 was only read.
  Suggested fix: call edit.CleanLine at the three places. It needs 7VBM68 merged first.
definition-of-done: "A task subject with a line break becomes a one-line title, for a new and for a changed ticket, with a test each"
tags:
  - cli
blocked-by: []
related: []
follows: 01MA7AC5ZATBSKW5YFWB7VBM68
commits: []
created-at: 2026-12-21T22:38:48Z
updated-at: 2026-12-22T09:11:13Z
updated-by: Kinan
claimed-by: DZQ75T-2325999
claimed-at: 2026-12-22T09:05:14Z
---

# sync-tasks and move --executed-by still store line breaks that split a row in jaira list

## Definition of Done

- [ ] A task subject with a line break becomes a one-line title, for a new and for a changed ticket, with a test each
- [ ] 'jaira move --executed-by' with a line break stores one line, with a test
- [ ] Any other CLI writer of a one-line field that bypasses core/edit is found and fixed or named in a note; release note added
- [ ] 'jaira dod <id> --option' with a line break adds one unticked item and cannot add a second, ticked one; test
- [ ] commits, the session id of 'jaira claim --session', the owner of a synced task and 'jaira checkpoint --focus' are stored as one line; one table test or one test each
- [ ] a second 'jaira sync-tasks' with the same broken subject and a changed description reports 0 updated: the stored one-line title counts as the same title; test
- [ ] acceptance rule: a synced task is never dropped and never stops the sync because of a control character in its subject; the character is removed

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

