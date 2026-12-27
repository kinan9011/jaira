---
id: 01MAVG3CSN3ZES53Y6VWZYH5NV
title: Web tests no longer fail at random while deleting their temp folder
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "The internal/cli web tests pass under load: nothing still writes into a test's folder when the test ends"
context: |-
  Two web test groups in internal/cli fail at random with "TempDir RemoveAll cleanup: directory not empty" and no assertion. The CI run of the web board pull request can turn red for no real reason.
  Seen on 2026-12-27 in full runs on feat/6wakaa. Older than that ticket: feat/web-board (d1a5f8c19) has both. The tests are not on master.

  Cause 1, proven: TestThePagesOwnFetchLeavesNoTicketSilentlyUnsent/held.
  - The page's fetch is a child process, "jaira fetch --background" (fetchInChild, internal/cli/web.go:473).
  - The cleanup in internal/cli/web_unsent_test.go:32 kills only "jaira web". The child keeps writing to home/repo and home/state.
  - Under load (2 CPUs) it failed 12 of 90 on d1a5f8c19 and 13 of 90 on 74f420c8a.
  - Fix that gave 0 of 90: in the runningWeb cleanup, after cmd.Wait(), take and release HoldFetch(20*time.Second) for the clone.

  Cause 2, inferred: TestWebBulkMoveFromIsKeyedByTicket failed once.
  - Hub.Close (core/web/hub.go:274) does not wait for the watcher goroutine (hub.go:584). A scan still running calls lane.Load, which sets the board up again while the folder is being deleted.
  - Not reproduced unmodified (0 of 120). With the scan slowed down, the sibling TestWebMoveRefusesATicketThatLeftTheLaneShown failed 3 of 100, and 0 of 100 once Close waited.
  - Fix: a sync.WaitGroup in Hub, Add/Done around the watcher goroutine, Wait at the end of Close. A hanging scan would then block Close.

  A person is not affected (read in the code, not tested): a fetch that outlives a killed "jaira web" finishes under its lock with atomic writes.
  Not part of this ticket: if .jaira/lanes is deleted while "jaira web" runs, the watcher recreates the 13 default lane files. lane.Load does that by design.
definition-of-done: TestThePagesOwnFetchLeavesNoTicketSilentlyUnsent passes 90 of 90 with docker --cpus 2 under parallel load
tags:
  - web
  - ci
blocked-by: []
related: []
commits: []
created-at: 2026-12-27T10:17:51Z
updated-at: 2026-12-27T10:17:51.001Z
updated-by: Kinan
---

# Web tests no longer fail at random while deleting their temp folder

## Definition of Done

- [ ] TestThePagesOwnFetchLeavesNoTicketSilentlyUnsent passes 90 of 90 with docker --cpus 2 under parallel load
- [ ] Hub.Close returns only after the watcher goroutine has ended, covered by a test in core/web that fails without the wait
- [ ] one full go test ./internal/cli run has no 'TempDir RemoveAll cleanup' failure

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

