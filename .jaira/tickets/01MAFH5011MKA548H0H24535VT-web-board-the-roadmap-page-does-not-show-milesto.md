---
id: 01MAFH5011MKA548H0H24535VT
title: "Web board: the roadmap page does not show milestones that are not placed on it"
status: critique
ready: true
creator: Kinan
assignee: Kinan
goal: "The roadmap page lists the milestones that are not placed on the roadmap, so an empty graph never looks like a board without milestones."
context: |-
  In 'jaira web', open Roadmap from the side menu on a board whose milestones have no 'after:' line. The page says only 'Nothing is on the roadmap yet', while the Milestones button at the top lists them.
  Cause: the graph draws placed milestones only, by design; a milestone is placed once its file has an 'after:' line. The server already sends the rest: 'milestones' in GET /api/repos/<repo>/roadmap, each with placed true or false.
  Where: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte. Its side drawer already copes with an unplaced milestone.
  Ruled out: placing milestones by itself, which would write to the shared board.
  Asked for by Kinan on 2026-12-22 while testing feat/web-board (PR 290).
definition-of-done: "The roadmap page lists every milestone that is not placed, with its done and total count, under the graph"
tags:
  - web
blocked-by: []
related: []
follows: 01MAFGC5KVVZA9HBJJRKH9VFBE
commits: []
created-at: 2026-12-22T18:45:19Z
updated-at: 2026-12-22T18:49:59.001Z
updated-by: Kinan
claimed-by: DZQ75T-2871505
claimed-at: 2026-12-22T18:45:48Z
outcome-what: RoadmapPage.svelte lists unplaced milestones with done/total under the graph; a click opens the drawer; dist rebuilt; browser test; release note
outcome-why: "The graph draws placed milestones only, so a board whose milestones have no after: line looked empty"
outcome-resolves: "Every milestone the server sends is now on the page, in the graph or in the list"
---

# Web board: the roadmap page does not show milestones that are not placed on it

## Definition of Done

- [x] The roadmap page lists every milestone that is not placed, with its done and total count, under the graph
  proof: e2e/move.e2e.ts "the roadmap lists the milestones not placed on it, and opens one", Chromium and Firefox
- [x] A click on a listed milestone opens its drawer; one that gets placed leaves the list
  proof: e2e/move.e2e.ts "the roadmap lists the milestones not placed on it, and opens one", Chromium and Firefox
- [x] With every milestone placed, no list is shown
  proof: e2e/move.e2e.ts "the roadmap lists the milestones not placed on it, and opens one", Chromium and Firefox

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

