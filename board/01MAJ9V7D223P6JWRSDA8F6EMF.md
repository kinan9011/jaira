---
id: 01MAJ9V7D223P6JWRSDA8F6EMF
title: jaira logbook fails when the logbook lies on another file system
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: A ticket can be filed when checkout and worktree lie on different mounts.
context: |-
  jaira logbook <id> exits 1 with 'invalid cross-device link', and the ticket can never be filed from there. Nothing is lost.
  It happens on a shared board when the main checkout is on one disk and the linked worktree on another mount.
  Cause: a plain os.Rename in Logbook (core/ticket/store.go). LogbookMilestone and RestoreFrom use the same call; those two were read, not run.
  Found by the bug hunt of 29XD4Y at 618f00a3, reproduced in docker with a tmpfs worktree. Older than that ticket (e8bbe2de6).
definition-of-done: "Filing and restoring a ticket and filing a milestone work across two file systems, and a failed copy never loses the original file"
tags:
  - cli
blocked-by: []
related: []
follows: 01MAGPTADPF32Q6QS5Q729XD4Y
commits: []
created-at: 2026-12-23T20:35:22Z
updated-at: 2026-12-23T20:35:22Z
---

# jaira logbook fails when the logbook lies on another file system

## Definition of Done

- [ ] Filing and restoring a ticket and filing a milestone work across two file systems, and a failed copy never loses the original file

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

