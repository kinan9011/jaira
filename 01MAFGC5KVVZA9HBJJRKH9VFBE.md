---
id: 01MAFGC5KVVZA9HBJJRKH9VFBE
title: "Web board: a click outside a picker or search popup does not close it"
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: "A click outside the search, people, tags, milestones, lane or key map popup of the web board closes it, as Esc does."
context: |-
  In 'jaira web', click Milestones, Tags or the search box at the top: a popup opens. A click beside it does nothing; only Esc, Cancel or the popup's own key closes it.
  Cause: each popup is a native <dialog> opened with showModal(). A browser does not close such a dialog on an outside click unless it carries closedby="any", and none of them does.
  Files: SearchDialog.svelte, TickPicker.svelte (people, tags, milestones), LanePicker.svelte, KeyMap.svelte under core/web/ui/src.
  Support: Chrome 134, Firefox 141, Safari 27.3. Older browsers keep today's behaviour.
  Left out on purpose: MoveDialog and the roadmap's dialog hold typed text or a confirmation, which a stray click would lose.
  Found by Kinan while testing feat/web-board (PR 290) on 2026-12-22.
definition-of-done: "A click outside the search, people, tags, milestones, lane and key map popups closes them, and a click inside does not"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-22T18:31:46Z
updated-at: 2026-12-22T18:50:14Z
updated-by: Kinan
claimed-by: DZQ75T-2552611
claimed-at: 2026-12-22T18:32:10Z
outcome-what: "Four popups (search, people/tags/milestones picker, lane picker, key map) carry closedby=\"any\"; dist rebuilt; two browser tests; release note"
outcome-why: "A modal <dialog> ignores outside clicks unless closedby=\"any\" is set"
outcome-resolves: "A click beside those popups closes them through the same onclose path as Esc, so nothing is applied"
review-summary: none
review-gaps: "none; left alone: the chip picker in the ticket panel (shared/ui/Picker.svelte) is an inline list, not a dialog, and stays open on an outside click as before"
test-verdict: "pass: at 311b9b4f, 146 e2e tests in Chromium and in Firefox, 495 unit tests, go vet and go test ./...; the new popup test fails on the build before the change"
---

# Web board: a click outside a picker or search popup does not close it

## Definition of Done

- [x] A click outside the search, people, tags, milestones, lane and key map popups closes them, and a click inside does not
  proof: e2e/move.e2e.ts "a click beside a popup that holds nothing typed closes it, a click inside does not", Chromium and Firefox
- [x] An outside click on a picker leaves the filter as it was, like Esc
  proof: same test: a tag ticked, then a click beside; the address holds no tag: filter
- [x] The move dialog and the roadmap dialog still stay open on an outside click
  proof: roadmap: e2e "a click beside the roadmap form keeps it and what was typed"; MoveDialog.svelte:43 unchanged, carries no closedby

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 18:41 · Kinan** — closedby="any" instead of an own click handler: a click on the dialog's padding also has the dialog as target, so a handler needs geometry and drag cases the browser already covers. The e2e popup test must stand before the roadmap tests, which leave the page on another repo.
