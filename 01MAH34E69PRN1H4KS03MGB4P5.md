---
id: 01MAH34E69PRN1H4KS03MGB4P5
title: "Web board: the reason for a refused drop on the Epics page disappears by itself"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A person who drops a ticket on an epic and is refused can read why, for as long as they need."
context: |-
  On the Epics page of jaira web, the message for a refused drop vanishes as soon as anything on the board changes.
  Seen in the review of 6F39PB: the message was gone 0.5 s after an unrelated ticket was created.
  Cause: load() in core/web/ui/src/pages/epics/ui/EpicsPage.svelte sets error = '' on every reload, and every board change reloads the page. The load error and the drop error share that one variable.
  It is older than 6F39PB: the same line was in feat/web-board before it.
definition-of-done: "After a refused drop, a change elsewhere on the board does not remove the message (e2e)"
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N30P7M4FPR952G6F39PB
commits: []
created-at: 2026-12-23T09:18:50Z
updated-at: 2026-12-23T09:18:50.001Z
updated-by: Kinan
---

# Web board: the reason for a refused drop on the Epics page disappears by itself

## Definition of Done

- [ ] After a refused drop, a change elsewhere on the board does not remove the message (e2e)
- [ ] The next successful drop, or the person closing it, removes the message
- [ ] A failed page load still clears by itself once a load works again

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

