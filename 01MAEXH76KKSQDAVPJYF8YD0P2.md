---
id: 01MAEXH76KKSQDAVPJYF8YD0P2
title: "Web: a ticket write whose later step fails is answered as failed although it is saved"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "The page says a ticket write is saved when it is saved, whichever later step failed."
context: |-
  Adding a tag in the web board can answer 500 although the tag is on the ticket.
  Seen on 65265fbc: with .jaira/tags unreadable (a directory in its place), POST /tickets/{id}/tags answers 500 and the tag is written.
  Where: SetTags, AddItems, SetItem and PatchTicket in internal/cli/web_write.go, over core/edit/tags.go (tag.Register runs after the ticket write) and AddItems in core/edit.
  By reading only: when AddItems fails after its write, pressing the button again adds the items a second time.
  T6WC9A solved this for a failed queueing, and for create for every later step (it answers 200 with a warning). Use the same way: lateRecorder.warn in internal/cli/web_late.go.
  Rare: it needs a broken .jaira/tags or a failed lock. Older than T6WC9A.
definition-of-done: "tag, add items, tick item and patch answer 200 with the warning when the ticket was written and a later step failed, and an error when nothing was written; Go test for each"
tags:
  - web
blocked-by: []
related: []
follows: 01MAEAH58VPDAJEHSXT6T6WC9A
commits: []
created-at: 2026-12-22T13:02:28Z
updated-at: 2026-12-22T14:43:05Z
updated-by: Kinan
claimed-by: DZQ75T-199544
claimed-at: 2026-12-22T14:42:22Z
---

# Web: a ticket write whose later step fails is answered as failed although it is saved

## Definition of Done

- [ ] tag, add items, tick item and patch answer 200 with the warning when the ticket was written and a later step failed, and an error when nothing was written; Go test for each
- [ ] pressing again after such an answer adds no item twice; Go test
- [ ] release note line in core/release/notes/<ID>.md

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

