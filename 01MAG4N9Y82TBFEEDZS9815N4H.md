---
id: 01MAG4N9Y82TBFEEDZS9815N4H
title: "Web board redesign: settings and release notes in the new look"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Every setting is visible and changed in one click, and the redesign is complete."
context: |-
  Settings are dropdowns, the ring and the empty-lane width exist only as keys c and z, and release notes show one version at a time.
  New: segmented controls and switches, compact or detailed cards, lane rows with up, down and on/off, and all release notes on one page.
  Code: pages/settings, widgets/lane-editor, features/release-notes/ui, entities/board/model/view.svelte.ts.
  Read Main 203-223, 852-854 and board.css 228-232.
  Long choice lists stay a dropdown. Logbook days keep a Save button, so a half-typed number is not saved.
  This ticket comes last because it removes the old CSS variable aliases the first redesign ticket kept.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "Segmented controls, plus switches for ring, empty lanes and notifications"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:16Z
updated-at: 2026-12-23T14:09:04Z
updated-by: Kinan
claimed-by: DZQ75T-588637
claimed-at: 2026-12-23T14:06:06Z
---

# Web board redesign: settings and release notes in the new look

## Definition of Done

- [ ] Segmented controls, plus switches for ring, empty lanes and notifications
- [ ] Compact or detailed cards, remembered by the browser
- [ ] Lane rows have up, down and on/off; switching off a lane that holds tickets is refused
- [ ] The Default board section and lane edit, new, publish, refresh and adopt are still there
- [ ] All release notes are on one page, unread ones marked
- [ ] The old CSS variable aliases are gone from app/styles.css and unused
- [ ] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
- [ ] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
- [ ] seen by a person: settings and release notes in light, dark and at phone width
- [ ] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
- [ ] On the roadmap at 390px the arrow keys scroll the selected box fully into view (RoadmapGraph.svelte focusTarget; e2e); it worked before AE8R5G
- [ ] A long epic short name can be read in full on the epic's sheet (EpicList.svelte), also without a mouse
- [ ] At 390px an epic's ticket row that counts through another ticket and says its file is behind the ref stays inside its frame (TicketCard.svelte; checked in a browser)
- [ ] a choice of up to four values is a segmented control, a longer one (also when the file holds a hand-written value) a dropdown; the value the file holds is always shown, and a refused pick goes back to it with the server's words under its row; unit test and e2e
- [ ] switching a lane off asks once before its file is deleted from the board, switching on is one click; a refusal (tickets in it, also when another session just moved one in) leaves the switch on and is shown at that row; e2e
- [ ] the Notify me switch is the header's bell: blocked or unsupported it is off, disabled and says why, and a dismissed browser question leaves it off; e2e
- [ ] the release notes keep the important mark, code in backticks, the loading, empty and error texts, and the arrow keys (left goes to the older version, right to the newer); e2e
- [ ] at 390px no combination of marks on an epic's ticket row (via, unfinished, rejected, only on ref, file behind ref, take-out button) leaves its frame; e2e over the combinations
- [ ] acceptance rule: a second click is better than losing an edited lane file, and a ticket row on two lines is better than one that is cut
- [ ] seen by a person: the Notify me switch in Settings in a real browser asks for permission once, and stays off with its reason after Block

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Default board, lane edit, new, publish, refresh and adopt stay, although the design leaves them out. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 14:05 · Kinan** — teamlead 2026-12-23: started before 6NACPE and ZQGNKV are merged, to save time. Settings, lane rows, release notes and the three added edges (from the reviews of AE8R5G and 6F39PB) can be built now. Definition-of-done item 6 (old CSS variable aliases) comes last, after both are in feat/web-board, because their branches may still use the aliases. blocked-by was cleared for that reason only.
- **2026-12-23 14:06 · Kinan** — dispatcher: order of work. Now: everything except definition-of-done item 6 (old CSS variable aliases). Leave the aliases in app/styles.css and item 6 unticked until 6NACPE and ZQGNKV are merged into feat/web-board; then a second in-progress round removes them. An open item 6 is therefore no finding in the first critique and optimize round. Full suites run in testing; before that, targeted tests.
- **2026-12-23 14:06 · Kinan** — dispatcher: files two open tickets change, so stay out of them where possible: app/App.svelte, pages/board/ui/BoardPage.svelte, widgets/ticket-panel, widgets/panel-slot, widgets/key-map, features/edit-ticket, features/move-ticket, features/global-search, shared/lib/keys.ts. See git diff origin/feat/web-board...origin/feat/6nacpe --stat, same for feat/zqgnkv. Where a line in one of them is unavoidable, keep it to that line. ZQGNKV brings a shared toast (shared/ui/Toast.svelte): do not build a second one. Reuse Popover.svelte (align), Icon.svelte, ticketState in columns.ts, atWork() in session.ts. Before planning compact or detailed cards read BoardCard.svelte (XE0N4S). Temporary files go into /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/815n4h/ and nowhere else in the scratchpad.
