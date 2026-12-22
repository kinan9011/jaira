---
id: 01MAEK3HCXCV8J7V40BEK50FPJ
title: Deleting a ticket that others name as their parent is not refused
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Delete refuses a ticket that is still named as a parent, as it does for blocked-by and follows."
context: |-
  Delete checks blocked-by and follows links only.
  Seen: set parent on one ticket, delete the other: exit 0, then jaira validate exits 3 with 'part of ..., which exists nowhere here'.
  Where: core/edit/file.go, Delete. Older than branch feat/2x6dmr.
definition-of-done: "Delete refuses and names the tickets that have the deleted ticket as parent, with a test"
tags: []
blocked-by: []
related: []
follows: 01MADABJG17PNVFERXMRFZBPD2
commits: []
created-at: 2026-12-22T10:00:14Z
updated-at: 2026-12-22T10:00:14Z
---

# Deleting a ticket that others name as their parent is not refused

## Definition of Done

- [ ] Delete refuses and names the tickets that have the deleted ticket as parent, with a test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

