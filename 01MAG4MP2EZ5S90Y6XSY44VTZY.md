---
id: 01MAG4MP2EZ5S90Y6XSY44VTZY
title: "Web board redesign: new colours, font, controls and sidebar"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Every page uses the design's colours, type and controls, and the sidebar looks like the design."
context: |-
  The web board does not look like the design Kinan made for it. This ticket is the base the other eight build on.
  Colours sit in app/styles.css, which has only .btn and .field; most components style their own buttons.
  New: near-black/white accent, grey page with white surfaces, hairline shadows, radii 6/10/12, Figtree, 32px buttons, badge, chip, kbd, switch, segmented control.
  Sidebar order becomes logo, search, views, then repos with their boards nested.
  Read board.css 1-106 and Main 54-79.
  Keep the old CSS variable names as aliases so pages not redone yet still work; the settings ticket removes them.
  The tokens come from Astryx theme-neutral 0.7.33 (MIT), so they need a licence notice.
  Decided by Kinan (2026-12-23): the design loads Figtree from Google Fonts; ship the font file inside the binary instead, because the page is local-only.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "The design's tokens and shared control classes are in app/styles.css, for light and dark, with motion off under reduced motion"
tags:
  - web
blocked-by:
  - 01MAFZQTMD13789QP1Z3PKKCQJ
related: []
commits: []
created-at: 2026-12-23T00:25:56Z
updated-at: 2026-12-23T00:46:43Z
updated-by: Kinan
claimed-by: DZQ75T-3314183
claimed-at: 2026-12-23T00:43:18Z
---

# Web board redesign: new colours, font, controls and sidebar

## Definition of Done

- [ ] The design's tokens and shared control classes are in app/styles.css, for light and dark, with motion off under reduced motion
- [ ] The page makes no request outside 127.0.0.1 (e2e)
- [ ] THIRD_PARTY_NOTICES names Astryx and Figtree
- [ ] Sidebar has logo, search button with Ctrl K, views with the needs-me count, repos with nested boards, version on release notes, the rail and the phone drawer
- [ ] Install app and the broken-repo dot still work
- [ ] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
- [ ] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
- [ ] seen by a person: all pages in light and dark; the sidebar wide, as rail and on a phone
- [ ] Figtree is embedded in the binary; the page loads no font from outside (decision Kinan 2026-12-23)
- [ ] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
- [ ] Edge, ticket text: a remote image in markdown (note, body, epic text) is shown as a link and never fetched; one e2e test with a note holding ![x](https://example.invalid/x.png)
- [ ] Edge, old pages: no component of another page inherits a new global class by accident (.chip, .badge, .seg, .kbd, .sw), and old variable names keep their old meaning (--muted is a text colour, --ease a duration plus curve, --track a fill)
- [ ] Edge, needs-me count: it counts the shown board with the same rule as the h key, does not change with the text filter, and is absent at 0, while loading and for a broken repo; unit-tested
- [ ] Edge, sidebar content: a very long repo, board or version text is cut and does not widen the sidebar; many repos scroll while search and footer stay; in the rail the boards, the broken-repo dot and every button name are still there
- [ ] Edge, width: at 759px the phone drawer and its menu button show, at 760px neither does; a closed drawer cannot be reached with Tab; picking a repo, board, view or search closes it (e2e)
- [ ] Edge, Windows checkout: *.woff2 is marked binary in .gitattributes, so line-ending conversion cannot damage the font

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Font: Figtree in the binary, because the board is a local page that contacts no outside server and must still look like the design. Features the design leaves out stay, in the new look: nothing that works today is lost.
