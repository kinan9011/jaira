---
id: 01MAEXBAZ21RGKVAKE0Y6ZEWGE
title: "Web: draft.svelte.ts uses the type Draft without importing it"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A type check of the web code reports no unknown name in draft.svelte.ts.
context: |-
  core/web/ui/src/features/create-ticket/model/draft.svelte.ts uses the type Draft but never imports it.
  tsc says TS2304. Nothing breaks when the page runs: types are stripped before that, and no check of this repository runs tsc.
  Found while working T6WC9A. Older than that branch: the same line is at 3f4b63a9.
  Likely fix: import type { Draft } from the file that defines it.
definition-of-done: tsc reports no TS2304 for core/web/ui/src/features/create-ticket/model/draft.svelte.ts; npm test green
tags:
  - web
blocked-by: []
related: []
follows: 01MAEAH58VPDAJEHSXT6T6WC9A
commits: []
created-at: 2026-12-22T12:59:15Z
updated-at: 2026-12-22T14:43:01Z
updated-by: Kinan
claimed-by: DZQ75T-199544
claimed-at: 2026-12-22T14:42:15Z
---

# Web: draft.svelte.ts uses the type Draft without importing it

## Definition of Done

- [ ] tsc reports no TS2304 for core/web/ui/src/features/create-ticket/model/draft.svelte.ts; npm test green

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

