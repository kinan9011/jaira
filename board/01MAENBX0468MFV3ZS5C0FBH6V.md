---
id: 01MAENBX0468MFV3ZS5C0FBH6V
title: A sync-tasks run that stops on an error forgets the tickets it already created
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Every ticket a sync run wrote is remembered, however the run ends."
context: |-
  The task map is saved only at the end of a run. When a later step fails, the next run creates an earlier ticket again.
  Found by the bug hunt at a5d131d8, with a temporary test.
  Where: internal/cli/sync.go around lines 204, 217 and 228. Older than branch feat/2x6dmr. GWWYJT is about two runs at once, not this.
definition-of-done: "A run that fails after creating a ticket leaves it in the task map, and the next run creates no second one; a test"
tags: []
blocked-by: []
related: []
follows: 01MAEG7P97A1WV91ESCPXKW1VW
commits: []
created-at: 2026-12-22T10:39:45Z
updated-at: 2026-12-22T10:39:45Z
---

# A sync-tasks run that stops on an error forgets the tickets it already created

## Definition of Done

- [ ] A run that fails after creating a ticket leaves it in the task map, and the next run creates no second one; a test

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

