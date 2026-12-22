---
id: 01MAEE4B7FCGW4NSDSMKFXDNZS
title: "Web Settings: saving the default board undoes a change made elsewhere since the page was read"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: Saving the default board on the web Settings page never silently undoes a lane or option that was changed somewhere else in the meantime.
context: |-
  What is wrong: the default board is saved as one whole selection, with no check whether it changed since the page was read.
  Where: core/web/ui/src/features/edit-settings/model/settings.ts selection(), sent from core/web/ui/src/pages/settings/ui/SettingsPage.svelte.
  Seen: page open; another tab or the terminal turns lane backlog off; change only another box and press Save default board. Backlog is on again on disk and nothing is said.
  Older than CF12T1 (blame 8f934035b), found by its bug hunt and reproduced in a browser on the build before that ticket.
  Possible ways: send only the boxes that were changed, or send the version that was read and refuse when it is old.
definition-of-done: "a default-board save changes only what the person changed on this page, or is refused with a message when the board changed elsewhere; test"
tags:
  - web
blocked-by: []
related: []
follows: 01MAD5QC7QA7YAADA2KMCF12T1
commits: []
created-at: 2026-12-22T08:33:18Z
updated-at: 2026-12-22T10:14:21Z
updated-by: Kinan
claimed-by: DZQ75T-1165988
claimed-at: 2026-12-22T10:07:31Z
---

# Web Settings: saving the default board undoes a change made elsewhere since the page was read

## Definition of Done

- [ ] a default-board save changes only what the person changed on this page, or is refused with a message when the board changed elsewhere; test
- [ ] npm test, npm run e2e and go test ./... -race green; dist rebuilt; release note line added
- [ ] the version is required and covers every way the board can change: a save without it, or with an old one, is refused 409 and writes nothing (also no other field of the same request), whether the change came from another tab, another repository's page, the terminal or an edit of the file; Go test
- [ ] after the refusal the person's own ticks stay, every other box shows what is on disk now, and pressing Save default board again saves both changes; the page's own earlier save never causes a refusal; browser test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

