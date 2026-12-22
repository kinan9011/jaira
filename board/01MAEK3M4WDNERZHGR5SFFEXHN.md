---
id: 01MAEK3M4WDNERZHGR5SFFEXHN
title: Delete can leave a link to a deleted ticket when another session adds one at the same moment
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: No link to a deleted ticket is left behind by two sessions working at once.
context: |-
  Delete checks for links and then removes the file, with no lock between the two steps.
  Found by reading only, not reproduced.
  Where: core/edit/file.go, around lines 139 to 166. Older than branch feat/2x6dmr.
definition-of-done: "A link added between the check and the removal either makes the delete refuse or is itself refused, with a test"
tags: []
blocked-by: []
related: []
follows: 01MADABJG17PNVFERXMRFZBPD2
commits: []
created-at: 2026-12-22T10:00:17Z
updated-at: 2026-12-22T10:00:17Z
---

# Delete can leave a link to a deleted ticket when another session adds one at the same moment

## Definition of Done

- [ ] A link added between the check and the removal either makes the delete refuse or is itself refused, with a test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

