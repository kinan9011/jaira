---
id: 01MAW7GA7AX22HD89K75B39BDQ
title: "Web board: create a ticket from a registered phone again"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "A registered phone can create a ticket in the web board, signed with Face ID, as in release 0.7.3."
context: |-
  The web board branch removes a released feature: creating a ticket from a registered phone.
  It shipped in 0.7.3 (core/release/notes/0.7.3/CW2X0F.md and ZRAAR3.md). The branch replaced the page that held the 'New ticket' tab, and its signed route now takes only the kind 'assign' (handleChange in core/web/phone.go).
  Kinan decided on 2026-12-27 that it comes back before the pull request.
  Already there: the 'Create ticket' form on the computer (RNHVRK), the signed POST /api/changes, 'Unlock with Face ID' and the phone's assignee field (RN34DW).
  Master's version to port from: commit e9eff1e72, core/web/change_test.go (the 'create' cases, sent twice included) and the handler they test.
  Not wanted: the old 'New ticket' tab and /api/form. The board data already holds the names.
definition-of-done: "On a registered phone through the proxy the board shows Create ticket; after the unlock the same form as on the computer creates the ticket, signed as kind 'create' on /api/changes"
tags:
  - web
blocked-by: []
related: []
follows: 01MATKVYTH23RSCH5EXJRNHVRK
commits: []
created-at: 2026-12-27T17:06:52Z
updated-at: 2026-12-27T17:07:28Z
updated-by: Kinan
claimed-by: DZQ75T-1186357
claimed-at: 2026-12-27T17:07:16Z
---

# Web board: create a ticket from a registered phone again

## Definition of Done

- [ ] On a registered phone through the proxy the board shows Create ticket; after the unlock the same form as on the computer creates the ticket, signed as kind 'create' on /api/changes
- [ ] A phone that is not registered, a missing Face ID check, another site and a changed body are refused; the same signed request sent twice creates one ticket. Go tests ported from master cover each
- [ ] Missing required fields are named in the form, and what was typed stays after a refusal
- [ ] What was typed survives a reload, per repository, until the ticket is created or the form is emptied, on the phone and on the computer
- [ ] Create epic and Create milestone stay off the phone
- [ ] An e2e test at 390 px covers unlock, fill in, create, and the new ticket opening
- [ ] core/release/notes/ZRAAR3.md no longer says a phone cannot create a ticket; docs/PHONE.md and the design spec describe it; no file in a version folder is changed

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-27 17:07 · Kinan** — Kinan, 2026-12-27: goes into the web board pull request.
