---
id: 01MAEMS5EMRQVAX45YQXAFJHRA
title: Command and terminal board delete a ticket that a milestone or epic still lists
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: Deleting a ticket never leaves a milestone or an epic that lists a ticket that is gone.
context: |-
  Delete a ticket that sits in a milestone with 'jaira delete' or in the terminal board: it is deleted, and the milestone keeps an entry for a ticket that no longer exists.
  The web refuses the same delete: function listed in internal/cli/web_write.go looks at milestones and epics.
  Referencing in core/edit/file.go, which the command and the terminal board use, looks only at blocked-by and follows.
  Run with the command and a milestone on 2026-12-22; the terminal board and epics were only read.
  Fix direction: move the check from web_write.go into core/edit, so all three share it. K50FPJ (parent links) is about the same function. Found by the review of FZBPD2; older than that branch.
definition-of-done: "The command without --force and the terminal board refuse to delete a ticket that a milestone or an epic lists, and name it; a test each"
tags:
  - cli
  - tui
blocked-by: []
related: []
follows: 01MADABJG17PNVFERXMRFZBPD2
commits: []
created-at: 2026-12-22T10:29:31Z
updated-at: 2026-12-22T10:29:31Z
---

# Command and terminal board delete a ticket that a milestone or epic still lists

## Definition of Done

- [ ] The command without --force and the terminal board refuse to delete a ticket that a milestone or an epic lists, and name it; a test each
- [ ] The web answers as before; the check exists once

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

