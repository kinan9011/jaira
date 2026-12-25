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
updated-at: 2026-12-22T14:44:24Z
updated-by: Kinan
---

# A write of a hand-edited file puts a deleted ticket back on the remote

## Definition of Done

- [ ] Two-clone test: hand edit with a changed updated-at, one with a removed updated-at and one with another updated-by, ref deleted on the remote, then a set: the ref stays deleted and the write is reported as not sent
- [ ] A ticket that never had a ref is still sent
- [ ] Every write to a ticket taken off the remote is refused, however often it is tried, with a message naming the command that brings the ticket back; only that explicit restore does; the 10 rows skipped for this in the J4GSJ9 pair table run and pass (decision Kinan 2026-12-22)

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 11:29 · Kinan** — From critique round 2 of J4GSJ9: commit 663c4423 on feat/j4gsj9 covers every case in this definition of done (changed updated-at, removed updated-at, other updated-by, never had a ref); tests in core/refsync/goneref_test.go. One repair on that commit is still open, see J4GSJ9.
What is left, seen on 2f7672f0 and on 0d825d58: once the clone has fetched the removal, nothing says the ticket ever had a ref. The next write of the file, hand edited or not, is sent and puts the ticket back on the remote without a word. That is also so for the write after the one refused with 'was not sent: the ticket was taken off the board'.
To decide: is that second write a wish to bring the ticket back, or must it be refused too? If it is a wish, close this ticket with J4GSJ9.
- **2026-12-22 13:35 · Kinan** — Also for archive, logbook and reject: once the removal is fetched and nothing was queued before, filing the ticket puts it back on the remote too, and so does any of them, or a write, over a queued delete. Ten rows of TestNoPairOfQueuedAndNewEntryLosesTheTeammate (core/refsync/nobase_test.go) are skipped for this; all ten are red on 6517b0ef.
- **2026-12-22 14:44 · Kinan** — decision (Kinan, 2026-12-22): a write to a ticket that was taken off the remote is refused every time, also the second try and also after a hand edit; it never puts the ticket back. Only an explicit restore brings it back. Reason: a deleted ticket must not return by accident. The 10 rows skipped by name in the pair table of J4GSJ9 belong to this.
