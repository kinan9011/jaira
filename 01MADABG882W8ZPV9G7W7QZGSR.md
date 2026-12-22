---
id: 01MADABG882W8ZPV9G7W7QZGSR
title: Web board stays on Loading after a broken repo is fixed
status: pre-process
ready: true
creator: Kinan
goal: "The selected repo shows its board again once it can be opened, without pressing r"
context: |-
  Selected repo fails to open, then gets fixed: the page stays on Loading with the old boardError until r or a ticket change.
  core/web/ui/src/shared/lib/live.ts:195-203: a 'repos' event only reloads the list; reconcile() returns early for an unchanged repo and board.
  Found by the bug hunt on YWGZM3, older than it (b4f9e80b). Reproduced with a script: only /api/repos is fetched.
definition-of-done: "A repos event for a selected repo that had a boardError refetches its board, with a test in live.test.ts"
tags:
  - web
blocked-by: []
related: []
follows: 01MA7AC9XJVA2EWBB890YWGZM3
commits: []
created-at: 2026-12-21T22:08:03Z
updated-at: 2026-12-22T07:29:51Z
assignee: Kinan
updated-by: Kinan
claimed-by: DZQ75T-3770686
claimed-at: 2026-12-22T07:25:43Z
---

# Web board stays on Loading after a broken repo is fixed

## Definition of Done

- [ ] A repos event for a selected repo that had a boardError refetches its board, with a test in live.test.ts
- [ ] the same holds when the repair is seen through r, a reconnect or a change event, and for a repo that broke while its board was on screen (node tests)
- [ ] no endless reload: a board answered with 404 while /api/repos still lists the repo is read once per event, not in a loop (node test)
- [ ] a repos event that arrives while the failing board read, or an older /api/repos answer, is still in flight leads to one more board read (node tests)

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 07:25 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead); one worktree feat/1ke1pc for 1KE1PC, 7QZGSR, 8HWPKK
