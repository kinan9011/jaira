---
id: 01MAG4MVBDFWPVRN58WYXE0N4S
title: "Web board redesign: new cards, lanes and a pipeline overview"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "One look at the board shows where every ticket is, which ones agents work on and which ones wait for you."
context: |-
  A card shows up to 13 text flags between two colour bars (entities/ticket/ui/BoardCard.svelte, entities/ticket/model/card.ts), and there is no overview once lanes scroll off screen.
  New card: id, milestone, avatar, two-line title, goal, one badge, round, progress ticks, two tags, and what the agent is doing.
  New above the lanes: a flow map with one mark per ticket, at most 5 per lane (3 with more than 10 lanes) and then +n; a click jumps to the lane and it takes drops.
  Lanes become 288px, frameless, with sticky headers and one shared scroller.
  Read Main 123-161, 422-437, 719-747 and board.css 126-179.
  Agent text comes from `sessions` by ticket id; the round is already in the ticket JSON.
  The board answer sends kind "work" for agent and manual lanes alike (core/web/web.go, the Lane kinds), so different icons need a new `agentic` flag.
  Keep the browser's own drag; the e2e tests rely on it.
  Decided by Kinan (2026-12-23): the spec's "Card spec" asks for the same facts as the terminal card. Follow the design instead: changed-by, commits, epic, last model and plan count move to the ticket panel; pull, filed and read-only stay on the card.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "The card matches the design; badge, ticks and round are unit-tested"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:01Z
updated-at: 2026-12-23T06:53:08.001Z
updated-by: Kinan
claimed-by: DZQ75T-3846705
claimed-at: 2026-12-23T06:53:02Z
---

# Web board redesign: new cards, lanes and a pipeline overview

## Definition of Done

- [ ] The card matches the design; badge, ticks and round are unit-tested
- [ ] Pull, filed and read-only cards still say so on the card
- [ ] Flow map shows one mark per ticket, capped as in the design with +n for the rest, jumps on click, takes drops and shows the visible range
- [ ] Agent and manual lanes have different icons, from `agentic` in the board answer (Go test)
- [ ] Empty lanes still take drops; z, c and dragging several cards still work
- [ ] The Card spec section is rewritten to the new card
- [ ] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
- [ ] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
- [ ] seen by a person: a full board in light and dark, a drag of one and of three cards, phone width
- [ ] Changed-by, commits, epic, last model and plan count are not on the card; pull, filed and read-only are (decision Kinan 2026-12-23)
- [ ] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
- [ ] File away stays reachable on the last lane when a filter or Needs me hides all its cards, and an empty lane drawn thin still offers it if it holds finished tickets (from the review of JSB4P0)

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Cards: the design wins over the spec rule that web and terminal cards show the same facts. The dropped facts are shown in the ticket panel (6NACPE). Features the design leaves out stay, in the new look: nothing that works today is lost. Teamlead: a ticket in several milestones shows the first one and +n, since the design draws only one.
- **2026-12-23 06:52 · Kinan** — decision (teamlead 2026-12-23): started before S95K9J is merged, because Kinan asked for parallel work. S95K9J owns header, chips and page states; when it lands in feat/web-board, take it in. JSB4P0 (File away on the last lane) is already in. From the review of 44VTZY: Board.svelte shades every second card almost like the lane's grey in light mode; the design has no alternating shade, so drop it.
