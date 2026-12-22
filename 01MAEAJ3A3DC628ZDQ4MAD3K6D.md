---
id: 01MAEAJ3A3DC628ZDQ4MAD3K6D
title: "Web Settings page: a refused choice stays selected although it was not saved"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: After a refused save each select on the web Settings page shows what the file holds.
context: |-
  When the server refuses a choice on the web Settings page, the select keeps showing the refused value.
  Where: core/web/ui/src/pages/settings/ui/SettingsPage.svelte, the selects for Agents per ticket, Chat model and Notes language. They use value={s.dispatch} and the like; a refusal leaves s unchanged, so Svelte does not set the select back.
  Seen 2026-12-22 in Chromium: value 'lanes', picked 'worker', PATCH answered 409: the error shows under the row and the select still says 'worker'.
  The comment above write() promised the row shows what the file holds. Nothing wrong is saved; a reload shows the truth.
  Older than CF12T1, came with 095710. CF12T1 changes write() in the same file, so do this after it.
definition-of-done: "after a refused save the select shows the saved value and the error stays under the row, for all three selects; browser test"
tags:
  - web
blocked-by: []
related: []
follows: 01MAD5QC7QA7YAADA2KMCF12T1
commits: []
created-at: 2026-12-22T07:30:54Z
updated-at: 2026-12-22T10:14:30Z
updated-by: Kinan
claimed-by: DZQ75T-1165988
claimed-at: 2026-12-22T10:07:37Z
---

# Web Settings page: a refused choice stays selected although it was not saved

## Definition of Done

- [ ] after a refused save the select shows the saved value and the error stays under the row, for all three selects; browser test
- [ ] npm test and npm run e2e green; dist rebuilt from source; release note line in core/release/notes/<ID>.md
- [ ] the select also ends on what the file holds when two picks of one row overlap (an older refusal does not take away the newer pick) and when the save landed but its answer was lost; browser test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

