---
id: 01MAV2SDTM525E1R25KS8B2KQP
title: TestWorkerStartsListsReadsAndStops/herdr fails now and then
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: The herdr case of TestWorkerStartsListsReadsAndStops passes every time
context: |-
  go test ./core/role fails about 1 run in 10, also on a1d383bc3 (before RNHVRK): 2 of 40 runs there, 2 of 20 on 368106d26.
  Failure: core/role/worker_test.go:262 'after a second start' - the list holds two workers, p1 State gone and p2 State idle.
  Run: go test -count=40 ./core/role -run '^TestWorkerStartsListsReadsAndStops$' (golang:1.27 in docker with --init).
  Not known yet: whether the test or the worker listing is wrong.
definition-of-done: "go test -count=100 ./core/role -run '^TestWorkerStartsListsReadsAndStops$' passes, and the cause is written on the ticket"
tags:
  - core
blocked-by: []
related: []
follows: 01MATKVYTH23RSCH5EXJRNHVRK
commits: []
created-at: 2026-12-27T06:25:13Z
updated-at: 2026-12-27T06:25:13.001Z
updated-by: Kinan
---

# TestWorkerStartsListsReadsAndStops/herdr fails now and then

## Definition of Done

- [ ] go test -count=100 ./core/role -run '^TestWorkerStartsListsReadsAndStops$' passes, and the cause is written on the ticket

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

