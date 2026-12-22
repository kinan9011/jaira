---
id: 01MAF9VNY69T54P58EXS4BJWPB
title: "Web: the new-ticket form cannot be dropped after a conflict on a deleted ticket"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "The new-ticket form never gets stuck: when its ticket was deleted elsewhere, the page says so, the typed text can be copied or discarded, and the next new ticket can be created without a reload."
context: |-
  In the web board the new-ticket form gets stuck, and no new ticket can be created until the page is reloaded.

  How it happens:
  - You create a ticket in the web board and type in its form.
  - The same field is changed elsewhere, so the form shows a conflict that is not settled.
  - The ticket is then deleted elsewhere (terminal board, command line, a teammate).
  - Every save now fails with 'not found', also after you clear the field.
  - Pressing n for a new ticket is refused: 'The ticket before this one is not saved yet'.

  Where: core/web/ui/src/features/create-ticket/model/draft.ts, save() reads the ticket first and fails, so left() stays false and make() refuses. The form is ui/DraftForm.svelte.

  Known: reproduced in the first review of YWGZM3 (filed in the logbook) and noted there as an edge. The reload that frees the page throws the typed text away.

  Kinan asked on 2026-12-22 to fix this before feat/web-board goes to master.
definition-of-done: "When the server answers that the form's ticket no longer exists (404), the form says that the ticket was deleted elsewhere, keeps the typed text visible and offers a Discard button"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-22T16:37:54Z
updated-at: 2026-12-22T16:41:29Z
updated-by: Kinan
claimed-by: DZQ75T-1171258
claimed-at: 2026-12-22T16:38:23Z
---

# Web: the new-ticket form cannot be dropped after a conflict on a deleted ticket

## Definition of Done

- [ ] When the server answers that the form's ticket no longer exists (404), the form says that the ticket was deleted elsewhere, keeps the typed text visible and offers a Discard button
- [ ] Discard drops the form, and the next new ticket is created without a reload; nothing brings the deleted ticket back
- [ ] Any other failure (no connection, 409, 500) behaves as before: no Discard button, the typed text stays and a retry saves it
- [ ] Unit tests cover the 404, the Discard and the other failures; a browser test plays the whole case (conflict, deletion elsewhere, Discard, new ticket) in Chromium and Firefox
- [ ] A 404 that does not mean the ticket was deleted (a write to a ticket that was filed away elsewhere, a repository the server does not know) shows neither 'deleted elsewhere' nor Discard, and the typed text stays
- [ ] Discard drops only the draft it was pressed on, and only if the last read still answered 404; a save that is running ends first, and no request goes to the deleted ticket afterwards

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 16:38 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50. Settled by the teamlead: a Discard button, shown only after the server said 404 for the form's ticket; a 404 never drops the typed text by itself. No change in internal/tui, none in Go code unless the page cannot tell a 404 from other failures without it.
