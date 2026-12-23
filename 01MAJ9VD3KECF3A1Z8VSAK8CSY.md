---
id: 01MAJ9VD3KECF3A1Z8VSAK8CSY
title: jaira set corrupts a hand-written value that runs over several lines
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: Setting a field replaces the whole old value.
context: |-
  jaira set replaces only the first line of a multi-line YAML value and glues the rest to the new one. It exits 0, so nobody notices.
  Example: 'goal: first half' with an indented 'second half' on the next line. jaira set <id> goal=new gives the goal 'new second half'. A list item over two lines set to 'c' reads 'c two'.
  Cause: SetScalar and SetList in core/ticket/frontmatter.go. A flow list over several lines is refused with an error and is fine.
  Found by the bug hunt of 29XD4Y at 618f00a3, reproduced with jaira set. Older than that ticket (06a0bc876).
definition-of-done: "Setting a scalar and a list item that ran over several lines leaves only the new value, pinned by a Go test each"
tags:
  - cli
blocked-by: []
related: []
follows: 01MAGPTADPF32Q6QS5Q729XD4Y
commits: []
created-at: 2026-12-23T20:35:28Z
updated-at: 2026-12-23T20:35:28Z
---

# jaira set corrupts a hand-written value that runs over several lines

## Definition of Done

- [ ] Setting a scalar and a list item that ran over several lines leaves only the new value, pinned by a Go test each

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

