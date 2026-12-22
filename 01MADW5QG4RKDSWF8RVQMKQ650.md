---
id: 01MADW5QG4RKDSWF8RVQMKQ650
title: "Archive, File away and Reject move a ticket off the board without the ticket lock"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "A write that runs beside archive, logbook, reject or delete is either kept or refused: a ticket never ends up both on the board and in the archive, and only a ticket still in the terminal lane is filed"
context: |-
  Archiving or filing a ticket while another session writes it can leave it in two places or file unfinished work.
  Seen at 6d2fb769 on a scratch board: 'jaira note <id> x & jaira archive <id> & wait' left the ticket on the board AND in the archive (1 of 60).
  'jaira logbook <id>' beside 'jaira move <id> --to todo --force' filed a ticket whose status was todo (2 of 50).
  Cause: core/ticket/store.go Archive (line 414), Reject (466), Delete without a version (543) and Logbook (582) check the ticket, then move the file without the ticket lock. core/edit/file.go Logbook checks the terminal lane once and never again.
  The web panel's Archive, File away and Reject reach the same functions.
  Delete was read, not reproduced. Older than Z5WFVA and 82PDE7; found by their bug hunt.
definition-of-done: "Archive, logbook, reject and delete check and move the ticket under the ticket lock; logbook checks the terminal lane inside it; a test runs a parallel write against each and finds the ticket in one place only"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADG3KC9HPF2BEVQ0H82PDE7
commits: []
created-at: 2026-12-22T03:19:29Z
updated-at: 2026-12-22T09:41:24Z
updated-by: Kinan
claimed-by: DZQ75T-2994734
claimed-at: 2026-12-22T09:26:47Z
---

# Archive, File away and Reject move a ticket off the board without the ticket lock

## Definition of Done

- [ ] Archive, logbook, reject and delete check and move the ticket under the ticket lock; logbook checks the terminal lane inside it; a test runs a parallel write against each and finds the ticket in one place only
- [ ] A write that waited for the lock finds the ticket gone, is refused as not found (ticket.ErrNotFound, exit code of not_found) and does not write the file again; shown for archive, logbook and reject, and for a write that comes before delete
- [ ] 'jaira logbook --all', a lane that files on entry and a lane cap leave a ticket on the board that left the lane after the list was read; shown by a test
- [ ] 'jaira pull' of a file older than its ref does not write the ticket back beside an archive; shown by a test
- [ ] No path takes the lock of one ticket twice: the full suites of core and internal pass without 'timed out waiting for lock'

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 09:27 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50. One worktree (feat/j4gsj9, base origin/feat/web-board 6517b0ef) carries J4GSJ9, R9D7JR, PPS4GF, MKQ650 in this order; at least one commit per ticket. Workers are subagents of the dispatcher.
