---
id: 01MACRZY6JKNN0333MT38HWPKK
title: "Web board: ticket address match, board without repo, keys while panel focused"
status: pre-process
ready: true
creator: Kinan
goal: "Fix the three small web board edges review left on 2T196J, each with a test"
context: |-
  2T196J (web board view) was accepted on 2026-12-21 with three edge notes left for a follow-up.
  1. core/web/ui/src/app/App.svelte:43 same() matches only the exact id or exact handle. The server resolves lowercase handles and unique id parts (core/ticket/store.go:1570). So #/<repo>/board?ticket=2t196j opens the panel but highlights no card.
  2. core/web/ui/src/shared/lib/live.ts:82: #/?board=ops (a board but no repository) drops the board with no notice. live.test.ts:368 asserts that silence today.
  3. core/web/ui/src/pages/board/ui/BoardPage.svelte binds z/c/b on window, so they also fire while the ticket panel (an <aside>, not role=dialog) has focus. Harmless today; it clashes once the panel gets the TUI drawer key b (open the blocker).
  MF8HD1 (detail panel) touches the same files; start this after MF8HD1 lands.
definition-of-done: "?ticket= with a lowercase handle or a unique id prefix highlights the card, matched as the server resolves it, with a test"
tags:
  - web
blocked-by: []
related: []
follows: 01MA7AB0N5P69YHSDPQV2T196J
commits: []
created-at: 2026-12-21T17:04:39Z
updated-at: 2026-12-22T07:30:00Z
assignee: Kinan
updated-by: Kinan
claimed-by: DZQ75T-3770686
claimed-at: 2026-12-22T07:25:48Z
---

# Web board: ticket address match, board without repo, keys while panel focused

## Definition of Done

- [ ] ?ticket= with a lowercase handle or a unique id prefix highlights the card, matched as the server resolves it, with a test
- [ ] #/?board=<name> without a repository keeps the board choice or shows a notice, never drops it silently; live.test.ts updated
- [ ] z/c/b do nothing while focus is inside the ticket panel, with a test
- [ ] an ambiguous or unknown ?ticket= highlights no card; j and k step from the ticket a lowercase handle or id prefix opened
- [ ] z and c still work with the panel open while focus is on the board, and m still moves the open ticket with focus inside the panel

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 07:25 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead); one worktree feat/1ke1pc for 1KE1PC, 7QZGSR, 8HWPKK
