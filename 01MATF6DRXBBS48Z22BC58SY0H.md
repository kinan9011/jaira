---
id: 01MATF6DRXBBS48Z22BC58SY0H
title: "Web board: edit fields, checklist, notes and tags of a ticket that is only on its ref, and archive or delete it"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "The ticket panel is fully editable for a ticket without a file in this checkout, and no text sends the person to 'jaira pull'."
context: |-
  On the web board a ticket whose file is not in the served checkout is read only: the panel tells the person to run 'jaira pull'. Kinan does not want to use a terminal and decided on 2026-12-27 that every action the panel offers for a normal ticket must work there too.
  6WAKAA does the decisions (Accept, Give back, answer) and builds the shared way to write such a ticket. This ticket uses that way for more actions; it does not invent a second one.
  Which place allows which action is in core/web/ui/src/features/edit-ticket/model/places.json; TestWebPlacesTableMatchesTheAPI holds it against the server.
definition-of-done: "Title, goal, context and the other fields, checklist items, notes and tags can be edited on a ref-only ticket"
tags:
  - web
blocked-by:
  - 01MATF134C8BDF9YPMRZ6WAKAA
related: []
follows: 01MATF134C8BDF9YPMRZ6WAKAA
commits: []
created-at: 2026-12-27T00:42:47Z
updated-at: 2026-12-27T16:38:24.001Z
updated-by: Kinan
claimed-by: DZQ75T-658268
claimed-at: 2026-12-27T16:38:15Z
---

# Web board: edit fields, checklist, notes and tags of a ticket that is only on its ref, and archive or delete it

## Definition of Done

- [ ] Title, goal, context and the other fields, checklist items, notes and tags can be edited on a ref-only ticket
- [ ] Archive and delete work on a ref-only ticket, with the same confirmation as for one with a file
- [ ] The same works for a ticket whose file here is older than its ref, and no unsent change in that file is lost
- [ ] No ticket file is left in the served checkout, and the assignee changes only when the person edits it
- [ ] Remote not reachable, or changed by somebody else meanwhile: the page says so, writes nothing and keeps the typed text
- [ ] The panel and the card no longer call such a ticket read only or name 'jaira pull'
- [ ] Go tests, an e2e test, release note and design spec cover it

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-27 16:38 · Kinan** — Kinan, 2026-12-27: goes into the web board pull request, together with 7BHXAN and 2YEXWV.
