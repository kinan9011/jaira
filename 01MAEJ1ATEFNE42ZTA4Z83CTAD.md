---
id: 01MAEJ1ATEFNE42ZTA4Z83CTAD
title: "Release, restore and putting a ticket on its ref move the ticket file without the ticket lock"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A write that runs beside release, restore or a send to the ref is kept or refused and never leaves a second copy of the ticket file"
context: |-
  Three places remove or move a ticket file without the lock that every ticket write holds.
  A write running at the same moment can create the file again after it was taken away.
  - core/refsync/refsync.go Release: os.Remove of the local file after the ref was cleared. The ticket is then released and still a file here.
  - internal/cli/refs.go fileOnRefOnly: os.Remove after the send ('jaira create', 'jaira release' of a ticket without a ref).
  - core/ticket/store.go RestoreFrom: unreject and os.Rename from the archive or logbook. The merge of a refused write (core/refsync/ticketmerge.go) writes a filed ticket under the lock and can put the file back into the archive after the restore.
  Found by reading the code while planning MKQ650, not reproduced. Older than feat/j4gsj9.
  MKQ650 covers archive, logbook, reject, delete and the refresh of a stale file by 'jaira pull'; it adds Store.hold (lock, then read again), which these three can use.
  Known limit: the lock is not reentrant, and restore already holds the milestone lock.
definition-of-done: "Release, fileOnRefOnly and RestoreFrom take the ticket lock around their last look at the file and its removal or move; for each a test with a parallel write that fails before the change finds the ticket file in one place at most"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADW5QG4RKDSWF8RVQMKQ650
commits: []
created-at: 2026-12-22T09:41:33Z
updated-at: 2026-12-22T09:41:33Z
---

# Release, restore and putting a ticket on its ref move the ticket file without the ticket lock

## Definition of Done

- [ ] Release, fileOnRefOnly and RestoreFrom take the ticket lock around their last look at the file and its removal or move; for each a test with a parallel write that fails before the change finds the ticket file in one place at most

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

