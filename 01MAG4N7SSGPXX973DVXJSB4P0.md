---
id: 01MAG4N7SSGPXX973DVXJSB4P0
title: "Web board redesign: logbook page, and File away for all finished tickets"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "A person can see what was finished or rejected, by day, and bring a ticket back."
context: |-
  The sidebar links to a Logbook page that only says "is coming" (app/App.svelte:272), and the header tells people to run `jaira logbook --all` in a terminal (widgets/header/ui/Header.svelte:71).
  New: tickets grouped by day with how each ended and Restore, and a File away button on the last lane.
  Read Main 136, 199-201, 848-851.
  Decided by Kinan (2026-12-23): File away asks once, with the count, because there is no Undo.
  Server: Restore and filing exist per ticket only (core/web/write.go). Needed: a list endpoint, and one that files the whole last lane.
  Reuse what `jaira logbook --all` does (internal/cli/logbook.go); do not write a second version of it.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "GET /api/repos/{repo}/logbook lists filed, archived and rejected tickets with day, who and reason (Go test)"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:14Z
updated-at: 2026-12-23T00:46:31Z
updated-by: Kinan
claimed-by: DZQ75T-3315255
claimed-at: 2026-12-23T00:43:23Z
---

# Web board redesign: logbook page, and File away for all finished tickets

## Definition of Done

- [ ] GET /api/repos/{repo}/logbook lists filed, archived and rejected tickets with day, who and reason (Go test)
- [ ] One endpoint files the last lane as jaira logbook --all does and names the tickets it kept (Go test)
- [ ] The page is grouped by day, Restore works, and an empty logbook says so
- [ ] File away is on the last lane; the terminal hint in the header is gone
- [ ] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
- [ ] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
- [ ] seen by a person: file all, open the logbook, restore one
- [ ] File away asks once and names the count; the message afterwards names the tickets that were kept and links to the logbook (decision Kinan 2026-12-23)
- [ ] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
- [ ] File away files exactly the tickets its question counted: one that left the lane meanwhile is named and not filed, one that arrived meanwhile stays, tickets on their ref only and tickets of another board are never counted or filed, and a second identical request files nothing (Go test)
- [ ] The list endpoint handles, each pinned by a Go test: an empty logbook, a folder without a date, a milestone file, a file that does not parse, the same ticket on the board and filed, a duplicate, an obsolete and a wontfix rejection, and a ticket rejected on its ref (listed, no Restore)
- [ ] acceptance rule: leaving a ticket on the board is the lesser mistake than filing one the person was not asked about

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. File away: there is no Undo and Restore works one ticket at a time, so the button asks first. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 00:42 · Kinan** — decision (teamlead 2026-12-23): started beside 44VTZY and before XE0N4S, because Kinan asked for parallel work. Server endpoints and Go tests first; the page is styled after 44VTZY is in feat/web-board. File away goes on the last lane's header as it is then; whoever merges second takes the other in.
