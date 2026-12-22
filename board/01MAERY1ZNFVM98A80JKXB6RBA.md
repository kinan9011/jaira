---
id: 01MAERY1ZNFVM98A80JKXB6RBA
title: Writes to a hand-named ticket file go to a ref named after the file
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A write or move of a ticket reaches the ref of the id the file declares, whatever the file is called"
context: |-
  A ticket file somebody renamed by hand (1-fix.md) no longer shares its changes with the team.
  'jaira set' and 'jaira move' send the file to refs/jaira/tickets/1, a ref named after the part of the file name before the first '-'. The ticket's own ref keeps the old lane and goal.
  Seen with a scratch board on 6517b0ef and on aded576a: create, fetch, pull, rename the file to 1-fix.md, set goal, move to todo, fetch. 'jaira fetch' then lists the ticket twice, once as '1' in todo and once under its own id in backlog.
  Archiving it afterwards uses the right id, but is held: 'goal changed on both sides'. The ref '1' stays on the remote.
  Cause: core/ticket/store.go, write (on 6517b0ef it is in Mutate) takes the id for record from IDFromFilename(path). archive and CheckFresh use t.ID, the declared one.
  Same source, look at it too: the lock taken in Store.hold is named after the file, while 'jaira pull' and the merge of a refused write lock the declared id; and refsync localPath finds files by name only.
  Found by the worker of MKQ650, checked in its critique. Older than that branch.
definition-of-done: "Test: a sent ticket's file is renamed by hand to 1-fix.md, then set and move: the ref of its declared id holds both changes and no ref named 1 exists"
tags:
  - cli
blocked-by: []
related: []
follows: 01MADW5QG4RKDSWF8RVQMKQ650
commits: []
created-at: 2026-12-22T11:42:06Z
updated-at: 2026-12-22T11:42:06Z
---

# Writes to a hand-named ticket file go to a ref named after the file

## Definition of Done

- [ ] Test: a sent ticket's file is renamed by hand to 1-fix.md, then set and move: the ref of its declared id holds both changes and no ref named 1 exists
- [ ] A write to a hand-named file and a pull or merge of the same ticket take the same lock

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

