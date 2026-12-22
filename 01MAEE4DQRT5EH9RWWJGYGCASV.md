---
id: 01MAEE4DQRT5EH9RWWJGYGCASV
title: "Web roadmap: a write refused after its dialog was closed is reported nowhere"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: Whoever closes a roadmap dialog while its change is still being saved is told when the server refuses it.
context: |-
  What is wrong: close a roadmap dialog while its request is out, and a refusal from the server shows no text anywhere. The person takes the change for done.
  Where: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte remove(); by reading also pick(), and create/edit through MilestoneForm.svelte.
  Seen: Remove from roadmap, Remove, Escape while the request is out, server answers 409: no message on the page.
  Older than 7JB5TH (blame 1a38b1dd2), found by its bug hunt and reproduced in a browser on the build before that ticket.
  The page already has a notice line for messages without a dialog; the refusal could go there when the same repo is still shown.
definition-of-done: "a refusal of create, edit, connect or remove whose dialog was closed shows its text on the page while the same repo is shown; browser test"
tags:
  - web
blocked-by: []
related: []
follows: 01MADC2JRHJ4TFZV2W4T7JB5TH
commits: []
created-at: 2026-12-22T08:33:20Z
updated-at: 2026-12-22T10:12:57Z
updated-by: Kinan
claimed-by: DZQ75T-1165988
claimed-at: 2026-12-22T10:07:50Z
---

# Web roadmap: a write refused after its dialog was closed is reported nowhere

## Definition of Done

- [ ] a refusal of create, edit, connect or remove whose dialog was closed shows its text on the page while the same repo is shown; browser test
- [ ] npm test and npm run e2e green; dist rebuilt; release note line added
- [ ] the refusal on the page stays when another write succeeds meanwhile, until it is dismissed, the same change is sent again or another repo is shown; it never appears in a dialog opened since; browser test
- [ ] a refusal whose dialog is still open shows in that dialog only, as before; browser test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

