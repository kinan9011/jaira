---
id: 01MAJMQF1SMQP2KVNR22QH48XN
title: Web board drops typed text in the Delete dialog and the epic edit form when the error screen shows
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Text typed into any web board form survives a short 'This repository cannot be opened' screen."
context: |-
  Today: if the repository cannot be read for a moment (even 0.2 s), the error screen replaces the page and typed text is gone.
  Lost: the ticket id typed in the Delete dialog, title and body of an epic edit. A half-typed note in the panel is kept.
  Cause: the text lives only in the component and core/web/ui/src/app/App.svelte (about lines 95 and 314) unmounts it (Ask.svelte:43, EditEpicForm.svelte). Older than ZQGNKV.
  Reproduce: Epics, edit an epic, type a title, rename .jaira/tickets away for a few seconds and back.
definition-of-done: An e2e test breaks and repairs the repository with an epic edit and the Delete dialog open and finds the typed text again
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N0GERBQDRX12RXZQGNKV
commits: []
created-at: 2026-12-23T23:45:33Z
updated-at: 2026-12-23T23:45:33Z
---

# Web board drops typed text in the Delete dialog and the epic edit form when the error screen shows

## Definition of Done

- [ ] An e2e test breaks and repairs the repository with an epic edit and the Delete dialog open and finds the typed text again

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

