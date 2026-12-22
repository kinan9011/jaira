---
id: 01MAEHNVXBHSZV5K78BA6XEGVB
title: "A hand-typed '#79 ...' line in a ticket body hides the checklist items below it from the gate"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Every checkbox a person wrote under Plan, Definition of Done or After done is counted, so no ticket passes the last lane with one still open."
context: |-
  The gate can miss an unticked item and let a ticket through.
  Cause 1: core/ticket/schema.go checklistUnder ends the section at any line starting '#', also '#79 is the cause' (no space, not a heading).
  Example: '- [x] one', '#79 is the cause', '- [ ] two' under Definition of Done parses as one item.
  Cause 2: HeadingIn matches a word anywhere, so '### Plan B: after the freeze' inside Definition of Done moves the items below it into Plan.
  Seen with a binary of feat/tq4yrm at 87684229; both older than that branch.
  ticket.HeadingText (core/ticket/bodyview.go, feat/tq4yrm) already says which lines are headings.
  StripChecklistSections' first pass follows the same parser rule; keep them in step.
definition-of-done: |-
  A '#79 ...' line between two items leaves both counted; a test on the gate's parser covers it
  A subheading that only contains the word plan does not move Definition of Done items into Plan; tested
tags:
  - gates
blocked-by: []
related: []
follows: 01MADBY55XVA8Y9HAR2WG3FG8F
commits: []
created-at: 2026-12-22T09:35:17Z
updated-at: 2026-12-22T14:49:15Z
updated-by: Kinan
claimed-by: DZQ75T-199472
claimed-at: 2026-12-22T14:42:23Z
---

# A hand-typed '#79 ...' line in a ticket body hides the checklist items below it from the gate

## Definition of Done

- [ ] A '#79 ...' line between two items leaves both counted; a test on the gate's parser covers it
- [ ] A subheading that only contains the word plan does not move Definition of Done items into Plan; tested
A subheading that only contains the word plan does not move Definition of Done items into Plan; tested

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 14:42 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead), reached with orca orchestration send
- **2026-12-22 14:48 · Kinan** — teamlead 2026-12-22: scope frozen. No change in internal/tui (a test there broken by a shared function may be adapted); a ticket that needs one stops with a question to the teamlead. Defects older than this branch: file only data loss or a security fault. Any other: one line in the review notes.
- **2026-12-22 14:49 · Kinan** — dispatcher: scope freeze noted above, or here if it is missing: no change in internal/tui
