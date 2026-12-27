---
id: 01MATCED22FXSK18M9DBDCV69T
title: "Web board: List view of the lanes on a phone"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "On a phone the board can show all lanes below each other to unfold, or one at a time to swipe"
context: |-
  Wrong today: feat/web-board only swipes between lanes on a phone; with 14 lanes that is slow. Upstream master has a List / Swipe switch (N5VFPB).
  Why: the merge of master f632334c1 kept the web board's own Board.svelte. Nobody decided to drop the switch.
  Kinan approved bringing it back on 2026-12-27. Plan: ~/.claude/plans/why-are-this-removed-delightful-fairy.md (Part 2).
  Copy core/web/ui/src/widgets/board/model/view.ts and view.test.ts from f632334c1 unchanged. Style with the branch's own CSS, do not bring back shadcn.
definition-of-done: "Below 760px a Swipe / List switch stands above the lanes; List shows the filled lanes below each other, each unfoldable, and a filter unfolds every lane with a match"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-26T23:54:43Z
updated-at: 2026-12-27T11:37:20.001Z
updated-by: Kinan
claimed-by: DZQ75T-1619912
claimed-at: 2026-12-27T11:37:09Z
---

# Web board: List view of the lanes on a phone

## Definition of Done

- [ ] Below 760px a Swipe / List switch stands above the lanes; List shows the filled lanes below each other, each unfoldable, and a filter unfolds every lane with a match
- [ ] The browser keeps the chosen view, and per project the open lanes, over a reload; an e2e case at 390px shows it
- [ ] Release note N5VFPB and the web-board design spec match the switch
- [ ] npm test and npm run e2e pass and core/web/ui/dist is rebuilt

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

