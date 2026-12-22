---
id: 01MADBY55XVA8Y9HAR2WG3FG8F
title: Web panel hides body text typed under Progress or inside a checklist section
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Whatever stands in a ticket's markdown body is visible in the web panel, wherever it was typed."
context: |-
  The web ticket panel leaves out part of a ticket's body without saying so.
  Two places: text under '## Progress' before the first note, and prose lines inside Plan, Definition of Done or After done.
  The text is saved in the file and shows in the panel's body editor (Edit), but not in the rendered panel. A reader does not know it is there.
  Cause: StripNotes and StripChecklistSections in core/ticket/bodyview.go cut the whole section; internal/cli/web_panel.go builds 'rest' from what is left. Both came with MF8HD1 (1a32ee40, 9aef0077, f5db0bcb).
  It matters more since 7VBM68, which lets people type into the body in the panel. Text after a note is fine: it shows as part of that note.
  Found while testing 7VBM68 on 2026-12-21. The terminal board uses the same functions; what it shows was not checked.
definition-of-done: "Prose under '## Progress' before the first note, and with no note at all, shows in the web panel"
tags:
  - web
blocked-by: []
related: []
follows: 01MA7AC5ZATBSKW5YFWB7VBM68
commits: []
created-at: 2026-12-21T22:35:43Z
updated-at: 2026-12-22T07:38:52Z
updated-by: Kinan
claimed-by: DZQ75T-3956308
claimed-at: 2026-12-22T07:38:46Z
---

# Web panel hides body text typed under Progress or inside a checklist section

## Definition of Done

- [ ] Prose under '## Progress' before the first note, and with no note at all, shows in the web panel
- [ ] Prose lines inside Plan, Definition of Done and After done show in the web panel beside their items
- [ ] Notes and checklist items still show once each; a Go test covers each case; the terminal detail view is checked for the same loss
- **2026-12-22 07:25 · Kinan** — parent session: orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead); branch feat/tq4yrm carries TQ4YRM, G3FG8F, 17AV52 in this order, base origin/feat/web-board 9c6cc3f4

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

