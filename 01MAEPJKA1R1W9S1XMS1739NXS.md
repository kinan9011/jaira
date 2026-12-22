---
id: 01MAEPJKA1R1W9S1XMS1739NXS
title: "Web Settings: an old refusal stays beside Saved when a newer save of the same row goes through"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A row on the web Settings page shows no error once its newest save has gone through.
context: |-
  A settings row can show an error and 'Saved' at the same time, so nobody can tell whether the choice was saved.
  Where: core/web/ui/src/pages/settings/ui/SettingsPage.svelte, write(). It clears errors[row] when a save starts, not when it succeeds.
  How: pick a value, then pick another in the same row before the first is answered. The server refuses the first, then saves the second. The first refusal arrives after the second save started, so its text stays under the row.
  Nothing wrong is saved, only the text is wrong. A reload clears it.
  Found by reading during the critique of AD3K6D, not seen in a browser. Older than that branch: write() is the same at 3f4b63a9.
definition-of-done: "when the newest save of a row goes through, an error of an older save of that row is gone; an error of the newest save stays; browser test"
tags:
  - web
blocked-by: []
related: []
follows: 01MAEAJ3A3DC628ZDQ4MAD3K6D
commits: []
created-at: 2026-12-22T11:00:53Z
updated-at: 2026-12-22T14:49:03Z
updated-by: Kinan
claimed-by: DZQ75T-199544
claimed-at: 2026-12-22T14:42:08Z
---

# Web Settings: an old refusal stays beside Saved when a newer save of the same row goes through

## Definition of Done

- [ ] when the newest save of a row goes through, an error of an older save of that row is gone; an error of the newest save stays; browser test
- [ ] npm test and npm run e2e green; dist rebuilt from source; release note line in core/release/notes/<ID>.md
- [ ] an older save answered late says nothing: its refusal does not appear after the newest save went through, does not replace the newest refusal, and its success does not clear the newest refusal or a typed value refused by the page; browser test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

