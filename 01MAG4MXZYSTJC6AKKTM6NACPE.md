---
id: 01MAG4MXZYSTJC6AKKTM6NACPE
title: "Web board redesign: ticket panel with tabs, and sign-off or answer on top"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A person can decide on a waiting ticket without scrolling.
context: |-
  Accept sits far down one long scroll (widgets/ticket-panel, features/edit-ticket/ui/Actions.svelte), and an agent's question has no answer field.
  New: tabs Overview, Review, Notes and Links; a box on top with either Accept and Give back or the question and an answer field; Move and a "..." menu at the bottom.
  Read Main 229-270, 782-805, board.css 181-204, and Ticket.dc.html and PhoneTicket.dc.html for the states.
  Fields the design leaves out: body, after-done, tier, mode, creator and waiting-on go in Overview; lane fields and executed-by in Review; follow-up, Restore, Reject, Archive, File away and Delete in "...".
  Decided by Kinan (2026-12-23): "Answer and resume" in the design always moves to in-progress. Save the answer as a note, preselect in-progress if the board has that lane, otherwise ask for the lane.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: Four tabs with counts and arrow keys; the panel opens on Review for a ticket in signoff
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:04Z
updated-at: 2026-12-23T02:47:01Z
updated-by: Kinan
claimed-by: DZQ75T-1389486
claimed-at: 2026-12-23T02:43:12Z
---

# Web board redesign: ticket panel with tabs, and sign-off or answer on top

## Definition of Done

- [ ] Four tabs with counts and arrow keys; the panel opens on Review for a ticket in signoff
- [ ] Accept, Give back (asks for a note) and Answer work, and show a refusal in place
- [ ] Checklist boxes step todo, doing, done; superseded and proof can still be set
- [ ] Every field editable today is still editable
- [ ] Reject, Delete and Give back are dialogs; a, R and X still work
- [ ] Drafts and the not-saved and not-queued warnings survive a tab change (e2e)
- [ ] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
- [ ] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
- [ ] seen by a person: a signoff, a question, a blocked and a normal ticket, in light and dark and at phone width
- [ ] Answering saves the answer as a note, preselects in-progress and lets the person change the lane; a board without in-progress asks for one (decision Kinan 2026-12-23)
- [ ] Changed-by, commits, epic, last model and plan count are in the panel, because the new card drops them (decision Kinan 2026-12-23)
- [ ] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
- [ ] Accept, Give back and the answer field with its button are in view without scrolling at 1440x900 and 390x844, also with a 300-character title and a 60-line question or verdict (e2e)
- [ ] An answer is written once: a double press sends one, a refused or lost request keeps the text and the lane choice, a ticket another session moved meanwhile is refused and not moved; after it landed the question field is empty, unless somebody asked a new question meanwhile (e2e)
- [ ] The box, Move, the menu and a, R, X offer only what the place takes (board, ref, behind, logbook, archive, unknown lane), and a ticket of another board gets its own board's lanes (unit test over places.json, Go test for panel.lanes)
- [ ] Text typed for Give back, Reject or an answer stays when its dialog or tab is closed: it is listed as unsaved text at the top and can be discarded there; a tab with unsaved or refused text says so on the tab (e2e)
- [ ] acceptance rule: a ticket left where it is with the typed text kept is the lesser mistake than a move, a rejection or a delete the person did not mean

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Answer: boards can name lanes differently, so the design's fixed move to in-progress is only the preselected lane. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 02:42 · Kinan** — teamlead 2026-12-23: blocker 44VTZY is met, merged into feat/web-board at 52f8e735; it sits in signoff for Kinan's look.
- **2026-12-23 02:43 · Kinan** — dispatcher: subagents transport, one agent per lane. Open decisions: none left. The answer lane and the fields the design drops are decided by Kinan above.
- **2026-12-23 02:46 · Kinan** — Claim: this lane did not take the claim. 'jaira claim' said DZQ75T-1389486 held it for moments; that shell is gone and it wrote nothing after the claim, so it is most likely the dispatcher's own. Not stolen.
- **2026-12-23 02:46 · Kinan** — pre-process, how Answer works. One POST /tickets/{id}/move carries {to, from, note}: the server writes the note and the lane in the same write (core/move/move.go), so a failure halfway cannot lose or double the answer.
A move to the lane the ticket is already in writes nothing, its note included (web_move.go, Unchanged). There the answer goes to POST /notes instead.
Nothing in jaira clears 'question' on a move, and the page counts every ticket with a question under Needs me. So after the answer landed the page empties the field, as the dispatcher skill does with 'jaira set <id> question='. It sends the version the move answered and only when the question still reads as it did at the click: a newer question stays.
The note ends with 'Question was: <question on one line>', so nothing is lost. On one line, because CleanNote refuses a later line that looks like a heading or a checklist item, and the question would then block every answer.
- **2026-12-23 02:46 · Kinan** — pre-process, small points settled.
Keys: a, R and X do not work on the page today. The spec's key map lists them, shared/lib/keys.ts never got them. This ticket adds them to the 'panel' rows; the look of the key list stays with ZQGNKV.
Counts: Notes and Links carry a number, Overview and Review none, as in the design (Main 856).
Lanes: Give back and Answer need the lanes of the ticket's OWN board, which may not be the board on screen. The server adds panel.lanes; accept_to is worked out the same way.
Preselected lane: in-progress, for Give back too, by the rule Kinan set for Answer. No such lane: nothing is chosen and the button stays off until one is.
Question outside the human lane (testing sets one at its round limit): the box shows it there too. In signoff the question is text above Accept and Give back.
Move button: the lane picker and the refusal dialog are drawn by BoardPage only, so Move would do nothing on Epics or Roadmap. They go into one small MoveHost that App draws on every page. XE0N4S edits BoardPage and ZQGNKV the dialogs: keep that change small.
Tabs stay mounted and are hidden, not removed: a half-typed field, an open picker and a warning survive without extra code.
