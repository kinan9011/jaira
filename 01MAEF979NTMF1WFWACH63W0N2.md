---
id: 01MAEF979NTMF1WFWACH63W0N2
title: "Web roadmap: a 'could not be queued' warning disappears at the next write"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A not-queued warning on the roadmap page stays until the person dismisses it or the same milestone is written again and queued.
context: |-
  The roadmap page forgets that a change was not queued as soon as any other write goes through.
  The change is then lost at the next fetch and nobody was told twice.
  Where: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte:92, every write replaces 'notice' from push_error.
  Use the answer field not_queued (added by TQ4YRM): the not-queued text alone. push_error still holds it joined in front of a push failure, so do not show it twice.
  The ticket panel already does this: features/edit-ticket/model/notices.ts (pushFailure, noteQueue).
  Left out of TQ4YRM because RoadmapPage.svelte belongs to branch feat/cf12t1.
  The RoadmapData type in entities/milestone/model/types.ts lacks not_queued.
definition-of-done: "A not-queued warning on the roadmap page stays through other successful writes and a second unqueued write of another milestone, until dismissed or that milestone is written and queued; tested"
tags:
  - web
blocked-by: []
related: []
follows: 01MADCS4JCQQG3SES03NTQ4YRM
commits: []
created-at: 2026-12-22T08:53:26Z
updated-at: 2026-12-22T10:13:06Z
updated-by: Kinan
claimed-by: DZQ75T-1165988
claimed-at: 2026-12-22T10:07:56Z
---

# Web roadmap: a 'could not be queued' warning disappears at the next write

## Definition of Done

- [ ] A not-queued warning on the roadmap page stays through other successful writes and a second unqueued write of another milestone, until dismissed or that milestone is written and queued; tested
- [ ] A failed-push notice behaves as before and the not-queued text shows once
- [ ] the warning belongs to its repo: it is still there after going to the board and back or to another repo and back, also when the answer came after the switch, and never shows on another repo; browser test
- [ ] of two overlapping writes of one milestone the one sent last decides: a late answer of the older one neither clears nor restores the warning; browser test
- [ ] npm test and npm run e2e green; dist rebuilt; release note line added

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

