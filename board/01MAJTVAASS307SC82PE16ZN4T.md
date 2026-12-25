---
id: 01MAJTVAASS307SC82PE16ZN4T
title: "web: a focused ticket box is not saved when the address changes under it"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Text typed in a ticket box of 'jaira web' is saved, in every browser, when the address changes while the box has focus."
context: |-
  In Firefox, typed text in a ticket box is not saved when the address changes (other repo, settings, notes, other ticket). It stays an unsaved draft; closing the page loses it.
  Cause: core/web/ui/src/features/edit-ticket/ui/SavedText.svelte saves only on blur (leave); Firefox fires no blur for a removed box.
  Chromium also: address changes from ticket A to ticket B with A's Goal box focused: page error 'Cannot read properties of null (reading id)', old goal stays.
  Older than 815N4H (same on 6f3e067a). Found by its bug hunt, see the bughunt notes there.
definition-of-done: "A browser test types in a ticket box, changes the address to another ticket, another repository and the settings page, and the text is saved on the right ticket, in Chromium and Firefox"
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N9Y82TBFEEDZS9815N4H
commits: []
created-at: 2026-12-24T01:32:31Z
updated-at: 2026-12-24T01:32:31Z
---

# web: a focused ticket box is not saved when the address changes under it

## Definition of Done

- [ ] A browser test types in a ticket box, changes the address to another ticket, another repository and the settings page, and the text is saved on the right ticket, in Chromium and Firefox

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

