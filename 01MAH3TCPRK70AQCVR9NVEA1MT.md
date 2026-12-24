---
id: 01MAH3TCPRK70AQCVR9NVEA1MT
title: An answered question no longer counts as open once the ticket moves on
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "The question field says one thing only: a question is open right now."
context: |-
  After a question is answered, the ticket still counts as waiting for a person, in every later lane up to done.
  Example: 'jaira move <id> --to human --question "blue or red?"', then move it on to in-progress, signoff, done. 'jaira show <id> --json' still has question "blue or red?" in done.
  Cause: no move clears the field, neither 'jaira move' (core/move/move.go) nor a move from the web board (internal/cli/web_move.go).
  What a user sees: the count beside Board and the needs-me filter (key h) in the web board list tickets nobody has to answer. The rule is waitsForPerson in core/web/ui/src/entities/board/model/columns.ts.
  Found by the bug hunt on XE0N4S (2026-12-23). The fault is older than XE0N4S. There the card was made to ask by its lane only, so the card is right without this ticket.
  Known: a worker may also set the question field in a work lane and stop there; that question is open and must stay until it is answered. So clear the field when the ticket leaves the lane that requires a question, and keep the text as a note so the record is not lost.
  ZWK0PF wants an open question to show in every lane; it needs this first.
definition-of-done: "A ticket that leaves a lane requiring a question has an empty question field afterwards, from the CLI and from the web board (Go tests)"
tags:
  - web
  - cli
blocked-by: []
related:
  - 01M263PXWYJ9F6TG6EQSZWK0PF
follows: 01MAG4MVBDFWPVRN58WYXE0N4S
commits: []
created-at: 2026-12-23T09:30:49Z
updated-at: 2026-12-24T04:04:27Z
updated-by: Kinan
claimed-by: DZQ75T-3162272
claimed-at: 2026-12-24T04:01:09Z
---

# An answered question no longer counts as open once the ticket moves on

## Definition of Done

- [ ] A ticket that leaves a lane requiring a question has an empty question field afterwards, from the CLI and from the web board (Go tests)
- [ ] The question text is still readable on the ticket after that move
- [ ] A question set in a work lane stays until somebody clears it (Go test)
- [ ] An open question makes a ticket wait for a person in every lane before the last one again: the card says Asks you, with ring and flow map mark, in a work lane too; once the ticket has left a question lane it no longer does (e2e test; Kinan's decision of 2026-12-23, widens XE0N4S item 13 again)
- [ ] npm test, e2e in Chromium and Firefox and go test -race ./... pass; core/web/ui/dist is rebuilt; core/release/notes/VEA1MT.md tells the user what changed; the web board spec and every doc, role or lane prompt that says how the question field behaves match the new behaviour
- [ ] Every way out of a question lane does it, because it happens once in core/move.Move: 'jaira move' with and without --force, the web board (drag, m, Move it, bulk, Answer, Give back, forced), the terminal board (move, forced move, send-back), parking in blocked too (going back into the question lane then asks for a question again). A move from one question lane to another keeps the question. A question that came after the answered one stays: one given with the move itself (--question), or one set by another session after the page or command read the ticket
- [ ] The text is kept in one note, 'Question was: <question on one line>', at the end of the move's own note when it has one; not written a second time when the note already holds it (the web answer). Tested with: no question, a blank one, several lines, a line that reads like a heading or a checklist item, two processes moving the same ticket at once (one note)
- [ ] acceptance rule: losing the text of a question, or emptying one nobody has read, is worse than showing an answered one once too often
- [ ] Tickets that already carry an old answered question: nothing rewrites them. In done and in the logbook they no longer count anywhere (count beside Board, h, card, flow map); in an open lane they say Asks you until answered or emptied, and the release note names the command, jaira set <id> question=
- [ ] An open question on a parked ticket says Asks you too, and the panel then offers the answer box, with the parked lane preselected so that answering alone does not unpark it (unit tests)

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-23 15:47 · Kinan** — decision (Kinan 2026-12-23, teamlead chat): start after ZQGNKV and 815N4H are merged, into feat/web-board. After the fix a card may show Asks you for an open question in every lane again, as Kinan first decided for XE0N4S (its definition-of-done item 13).
- **2026-12-24 04:01 · Kinan** — brief (dispatcher 2026-12-24), for pre-process. Settle these in the plan: (1) every way a ticket leaves a question lane: jaira move, web board (drag, m, Move it, Answer, Give back, forced move), terminal board, parking in blocked and back, a send-back; find all callers, fix once in the shared code. (2) A question a worker sets in a work lane and stops with stays until somebody clears it. (3) The text stays readable as a note, written once, also with two writers at the same time. (4) Tickets that already carry an old answered question: do they still count? Say what happens to them; the smallest honest answer is enough. (5) jaira-cockpit, roles, lane prompts and docs that read the question field. History: XE0N4S item 13, its notes of 2026-12-23 09:28 and 11:18, and columns.ts ticketState / waitsForPerson.
