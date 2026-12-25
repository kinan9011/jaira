---
id: 01MAJTVCDR31DCYRQYPPGADJBX
title: "web: an address naming an unknown repository is not corrected when it matches what is shown"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "An address that names a repository that does not exist is corrected and announced, also when the first repository is already on screen."
context: |-
  With the first repo on screen, changing the address to #/nope/settings keeps showing and writing the first repo. The address keeps saying 'nope' and no 'does not exist' notice comes.
  From any other repo it is corrected.
  core/web/ui/src/app/App.svelte: the address is corrected only when the store changes; reconcile() in core/web/ui/src/shared/lib/live.ts returns early without a state change.
  Older than 815N4H (same on 6f3e067a). Found by its bug hunt.
definition-of-done: "A browser test with the first repository on screen opens #/nope/settings and sees the notice and a corrected address"
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N9Y82TBFEEDZS9815N4H
commits: []
created-at: 2026-12-24T01:32:33Z
updated-at: 2026-12-24T01:32:33Z
---

# web: an address naming an unknown repository is not corrected when it matches what is shown

## Definition of Done

- [ ] A browser test with the first repository on screen opens #/nope/settings and sees the notice and a corrected address

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

