---
id: 01MAJKP35937JEZXNRH3GJQGEG
title: Ctrl K search shows nothing when a ticket has a hand copy
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: The search dialog lists every ticket once although one ticket file was copied by hand.
context: |-
  Ctrl K shows no rows at all, commands included, when .jaira holds 'copy of <id>-t.md' beside '<id>-t.md' (board, logbook or archive).
  internal/cli/web_search.go:70 takes the id from the file name, so /api/search returns the ticket twice.
  SearchDialog.svelte keys rows by ticket id and throws each_key_duplicate.
  Older than 29XD4Y (e33b6a976); found by its bug hunt. 29XD4Y only fixed the Board page. Two logbook folders with the same file name are fine.
definition-of-done: "A Go test with a hand copy gets each ticket id once from /api/search, and the Ctrl K dialog shows its rows"
tags: []
blocked-by: []
related: []
follows: 01MAGPTADPF32Q6QS5Q729XD4Y
commits: []
created-at: 2026-12-23T23:27:20Z
updated-at: 2026-12-23T23:27:20Z
---

# Ctrl K search shows nothing when a ticket has a hand copy

## Definition of Done

- [ ] A Go test with a hand copy gets each ticket id once from /api/search, and the Ctrl K dialog shows its rows

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

