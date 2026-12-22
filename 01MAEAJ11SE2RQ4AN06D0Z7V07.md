---
id: 01MAEAJ11SE2RQ4AN06D0Z7V07
title: "Web lane editor shows and saves the previous repo's lanes after a repo switch"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: The lane editor on the web Settings page only ever shows and writes the repo in the address.
context: |-
  Switch repos on the web Settings page and the lane editor can show the other repo's lanes.
  Where: core/web/ui/src/widgets/lane-editor/ui/LaneEditor.svelte. act(), save(), openEdit() and reloadFile() apply their answer without checking which repo is shown.
  Seen 2026-12-22 in Chromium with two repos: 'Move right' in repo one stalled, switch to repo two, answer let through: repo two shows repo one's lane order until the page is opened again.
  Also seen: a lane file opened with Edit in repo one stays open after the switch. From the code: its Save then goes to repo two; an unchanged-version check refuses most edits, but a new lane would be created in repo two.
  Same class as CF12T1 (settings rows) and 7JB5TH (roadmap). CF12T1 adds core/web/ui/src/shared/lib/shown.ts for it; reuse that here.
  Older than CF12T1, came with 095710.
definition-of-done: "an answer or refusal of act(), save(), openEdit() or reloadFile() for a repo no longer shown changes nothing on screen; test"
tags:
  - web
blocked-by: []
related: []
follows: 01MAD5QC7QA7YAADA2KMCF12T1
commits: []
created-at: 2026-12-22T07:30:52Z
updated-at: 2026-12-22T10:14:38Z
updated-by: Kinan
claimed-by: DZQ75T-1165988
claimed-at: 2026-12-22T10:07:43Z
---

# Web lane editor shows and saves the previous repo's lanes after a repo switch

## Definition of Done

- [ ] an answer or refusal of act(), save(), openEdit() or reloadFile() for a repo no longer shown changes nothing on screen; test
- [ ] a repo switch closes an open lane file and its remove and adopt questions, so nothing typed for repo one can be saved into repo two; test
- [ ] npm test and npm run e2e green; dist rebuilt from source; release note line in core/release/notes/<ID>.md
- [ ] while an action of repo one is still out, repo two's buttons work at once; coming back to repo one shows what that action saved, not the order from before it; browser test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

