---
id: 01MAES9EF1DJ043BNRGMKK1RZX
title: Removing a milestone names only the first milestone that could not be queued
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: Whoever removes a milestone from the roadmap is told every milestone whose change could not be queued for the remote.
context: |-
  What is wrong: removing a milestone also rewrites the milestones that came after it, but only the first one that could not be queued is reported.
  Example: a is removed, b and c came after it, and the queue cannot be written. The message names a. The new places of b and c are only on this disk and the next fetch overwrites them; nobody was told.
  Where: core/milestone/write.go saveAll() keeps the first *RecordError and drops the rest. EditAll() in the same file does the same.
  Who sees it: the web roadmap (Remove from roadmap), the terminal roadmap (x) and 'jaira milestone set --no-roadmap', because all three end in milestone.Edit.
  Found by reading in the critique of 63W0N2, not reproduced. Older than that ticket, which only keeps the one message on screen longer.
definition-of-done: "removing a milestone whose own ref and whose successors' refs cannot be queued names every one of them, on the web page and in the command; Go test"
tags:
  - web
  - cli
blocked-by: []
related: []
follows: 01MAEF979NTMF1WFWACH63W0N2
commits: []
created-at: 2026-12-22T11:48:19Z
updated-at: 2026-12-22T14:49:23Z
updated-by: Kinan
claimed-by: DZQ75T-199544
claimed-at: 2026-12-22T14:42:29Z
---

# Removing a milestone names only the first milestone that could not be queued

## Definition of Done

- [ ] removing a milestone whose own ref and whose successors' refs cannot be queued names every one of them, on the web page and in the command; Go test
- [ ] a removal where everything was queued says nothing new; go test ./... -race green; release note line added
- [ ] the terminal roadmap (x) names every one of them too; Go test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 14:48 · Kinan** — Scope freeze by Kinan (2026-12-22, via the teamlead): no new change in internal/tui on this branch; a test there that breaks through a shared function may be adapted. If the terminal roadmap needs its own change to name every milestone, stop and ask.
