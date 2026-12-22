---
id: 01MAESWA6AHE09WCMNJ5A5N81Q
title: Commits written onto a ticket just before it is filed are lost
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: Stamping commits onto a ticket never drops commits another session wrote meanwhile
context: |-
  Commits on a ticket can vanish when it leaves the board, and the archive then lacks them.
  StampCommits (core/ticket/trim.go, line 131) writes the list it worked out from the copy the caller read earlier. It does not look at what the file holds by then.
  Callers with that older copy: core/edit/file.go (Archive, Logbook, Reject) and the move and logbook paths.
  Reproduced at 9c041827 in a scratch Go test: create a ticket, write commits [abc1234] with Mutate, call StampCommits with the copy read before: commits are empty on disk.
  Older than feat/j4gsj9 (blame: 04074c52). Found by the bug hunt on MKQ650, which put the move itself under the ticket lock but not this stamp.
  Idea, not tried: build the union inside the Mutate that writes it.
definition-of-done: "A test in which commits are written between the caller's read and StampCommits finds both lists on the ticket"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADW5QG4RKDSWF8RVQMKQ650
commits: []
created-at: 2026-12-22T11:58:37Z
updated-at: 2026-12-22T11:58:37Z
---

# Commits written onto a ticket just before it is filed are lost

## Definition of Done

- [ ] A test in which commits are written between the caller's read and StampCommits finds both lists on the ticket

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

