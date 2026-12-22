---
id: 01MAEXH4QV1YGTBJ2VKW7SM3HX
title: "Web lane editor: a refused or closed save loses text or is told nowhere"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Whatever is typed in the lane editor survives a refused save, and every refusal is shown."
context: |-
  The lane editor on the web Settings page can throw typed text away, or say nothing when a save failed.
  Where: core/web/ui/src/widgets/lane-editor/ui/LaneEditor.svelte, save(), reloadFile() and the Close button.
  1. Every 409 is taken for 'the file changed on disk'. Change the id in an open lane file and save: the server refuses, and the 'Reload from disk' it offers throws the typed text away. For a new lane whose id exists the same button does nothing.
  2. Press Save, then Close while the save is out. When it goes through, the closed file opens again. When it is refused, the message is kept where no form shows it, so the person takes it for saved.
  Found by reading in the bug hunt of 0Z7V07, not seen in a browser. Older than that branch.
definition-of-done: "'Reload from disk' is offered only when the file did change on disk; another refusal shows its reason and keeps the typed text; browser test for an edit and for a new lane"
tags:
  - web
blocked-by: []
related: []
follows: 01MAEAJ11SE2RQ4AN06D0Z7V07
commits: []
created-at: 2026-12-22T13:02:26Z
updated-at: 2026-12-22T14:48:49Z
updated-by: Kinan
claimed-by: DZQ75T-199544
claimed-at: 2026-12-22T14:41:54Z
---

# Web lane editor: a refused or closed save loses text or is told nowhere

## Definition of Done

- [ ] 'Reload from disk' is offered only when the file did change on disk; another refusal shows its reason and keeps the typed text; browser test for an edit and for a new lane
- [ ] Close while a save is out keeps the file closed, and a refusal that arrives after it is shown on the page; browser test
- [ ] npm test and npm run e2e green; dist rebuilt from source; release note line in core/release/notes/<ID>.md
- [ ] a lane action or a lane file save that is refused after a switch to another repository and back is named on the page; while the other repository is shown nothing appears there; browser test
- [ ] the text of a save refused after Close is not lost: its line has 'Open again', which shows the file with the typed text and the reason; browser test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 14:43 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50. One dispatcher and one worktree (feat/7sm3hx, base bd43c45c) for 7SM3HX, XBXT15, 739NXS, 6ZEWGE, 8YD0P2, KK1RZX, in that order.
