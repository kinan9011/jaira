---
id: 01MAENBTFQ88RACWCMT5203HNH
title: "jaira create that fails after writing the ticket prints no id, so a rerun makes a second one"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: A person whose create half failed can see that the ticket exists and does not create it again.
context: |-
  When recording for the remote or the tag list fails, the ticket file is written but jaira create only prints the error.
  Seen at a5d131d8: two runs of the same create made two tickets.
  Where: internal/cli/tickets.go around line 252, which drops the ticket edit.Create returns beside the error. XKW1VW kept the old answer on purpose; EDH4T7 does not list create.
definition-of-done: "A create that wrote the file names the ticket in its answer, so nobody needs to run it twice; a test with a failing recorder"
tags: []
blocked-by: []
related: []
follows: 01MAEG7P97A1WV91ESCPXKW1VW
commits: []
created-at: 2026-12-22T10:39:43Z
updated-at: 2026-12-22T10:39:43Z
---

# jaira create that fails after writing the ticket prints no id, so a rerun makes a second one

## Definition of Done

- [ ] A create that wrote the file names the ticket in its answer, so nobody needs to run it twice; a test with a failing recorder

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

