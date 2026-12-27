---
id: 01MAW7GK1879ZXN6RXZYXZ5F2P
title: "A ticket's lock is not taken for stale while its writer waits for three more locks"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: A ticket write can never have its own lock broken because it waited too long for other locks.
context: |-
  The comment at lockMaxWait in core/ticket/store.go counts two more lock waits while a ticket's lock is held. With the web board there are three.
  Record waits for Box.Remember, then QueueBased, and the journal. Each wait may take up to 10 s (lockMaxWait), and a lock counts as stale after 30 s (lockStale). Three waits just under the limit reach it, and another process breaks the lock under the writer.
  Found by reading in the review of the merge of master 0.8.0 (2026-12-27). Not reproduced; it needs extreme contention, because a wait that times out ends the write.
definition-of-done: "The sum of all waits a write can make while holding a ticket's lock is provably below lockStale, held by a test or by one shared budget"
tags:
  - concurrency
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-27T17:07:01Z
updated-at: 2026-12-27T17:07:01.001Z
updated-by: Kinan
---

# A ticket's lock is not taken for stale while its writer waits for three more locks

## Definition of Done

- [ ] The sum of all waits a write can make while holding a ticket's lock is provably below lockStale, held by a test or by one shared budget
- [ ] The comment at lockMaxWait names the real number of locks

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

