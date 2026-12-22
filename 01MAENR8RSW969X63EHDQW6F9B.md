---
id: 01MAENR8RSW969X63EHDQW6F9B
title: A write of a hand-edited file puts a deleted ticket back on the remote
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: A write never recreates a ticket ref that somebody took off the remote
context: |-
  A ticket somebody took off the remote comes back for everybody, reported as 'sent'.
  Steps: ada holds the ticket file, sent. She edits it by hand and changes updated-at (or removes it). A teammate's snapshot or delete removes the ref on the remote. Ada runs 'jaira set <id> external=x'. The push creates refs/jaira/tickets/<id> anew.
  Expected: 'was not sent: the ticket was taken off the board; your file is unchanged', which is what happens when updated-at was left alone.
  Cause: CheckFresh (core/refsync/refsync.go) finds no ref state the file was built on (builtOn returns an empty string) and Record queues an empty lease. gitref.Write reads an empty lease as 'no ref exists yet', so on a remote without the ref the push succeeds. The same empty string means two things: 'never had a ref' and 'had one, base unknown'.
  Older than feat/j4gsj9: reproduced on 6517b0ef with a changed updated-at. New with J4GSJ9 (0f328a2e): also when updated-at is unchanged and only updated-by differs, and when reading the ref's history fails; 6517b0ef refused both.
  Idea, not tried: mark the queued entry as 'had a ref, base unknown', and report it as gone when the fetch before the push finds no ref.
definition-of-done: "Two-clone test: hand edit with a changed updated-at, one with a removed updated-at and one with another updated-by, ref deleted on the remote, then a set: the ref stays deleted and the write is reported as not sent"
tags:
  - concurrency
  - cli
blocked-by: []
related: []
follows: 01MADK9Y2KTFV58PSZNVJ4GSJ9
commits: []
created-at: 2026-12-22T10:46:30Z
updated-at: 2026-12-22T11:29:15Z
updated-by: Kinan
---

# A write of a hand-edited file puts a deleted ticket back on the remote

## Definition of Done

- [ ] Two-clone test: hand edit with a changed updated-at, one with a removed updated-at and one with another updated-by, ref deleted on the remote, then a set: the ref stays deleted and the write is reported as not sent
- [ ] A ticket that never had a ref is still sent

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

