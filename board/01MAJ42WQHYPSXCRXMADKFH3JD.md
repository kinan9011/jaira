---
id: 01MAJ42WQHYPSXCRXMADKFH3JD
title: "Web board: a move by drag or m hides the warning that no definition-of-done item is ticked"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: The web board shows the same warning after a move as the ticket panel and the CLI.
context: |-
  Drag a ticket with 0 of 1 definition-of-done items ticked to another lane in 'jaira web': the page says only 'moved to Review'.
  The server does send the warning: the answer of POST tickets/move holds dod_unticked.
  The type MoveResult and the function worthTelling() in core/web/ui/src/features/move-ticket/model/moves.ts do not know that field, so it is dropped.
  A move out of the ticket panel shows it (moveNote in features/edit-ticket/model/notices.ts), and the CLI prints it.
  Found by the bug hunt of ZQGNKV on 2026-12-23. It was like this before that ticket.
definition-of-done: "A drag, a move with m and a move of several cards show the dod_unticked warning, naming the ticket; a unit test and an e2e test cover it"
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N0GERBQDRX12RXZQGNKV
commits: []
created-at: 2026-12-23T18:54:42Z
updated-at: 2026-12-23T18:54:42Z
---

# Web board: a move by drag or m hides the warning that no definition-of-done item is ticked

## Definition of Done

- [ ] A drag, a move with m and a move of several cards show the dod_unticked warning, naming the ticket; a unit test and an e2e test cover it
- [ ] npm test and npm run e2e pass, core/web/ui/dist is rebuilt, a release note says it

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

