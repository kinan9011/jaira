---
id: 01MADC2JRHJ4TFZV2W4T7JB5TH
title: "Web roadmap page shows the previous repo's milestones after a late write answer"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A write answer on the web roadmap page is applied only to the repo it was sent for.
context: |-
  After switching repos, the roadmap page can show the other repo's milestones until the next live change.
  Where: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte, the write at about line 91 applies its answer without checking the shown repo; reading++ above it also discards the new repo's own read. activatePlus (about line 111) has the same gap, read from the code only.
  Seen: two repos, POST .../colour stalled, 'Next colour' in repo one, switch to repo two: address says repo2, page shows repo1's milestones.
  Older than 8BKBNK (blame 1a38b1dd), found by its bug hunt.
definition-of-done: "A write answer for a repo or board no longer shown changes nothing on screen, for every write of the roadmap page; a node or browser check covers the colour write and activatePlus"
tags:
  - web
blocked-by: []
related: []
follows: 01MA7AB4MYB8N2TQ1GMJ8BKBNK
commits: []
created-at: 2026-12-21T22:38:08Z
updated-at: 2026-12-22T07:26:06Z
updated-by: Kinan
claimed-by: DZQ75T-3771844
claimed-at: 2026-12-22T07:25:49Z
---

# Web roadmap page shows the previous repo's milestones after a late write answer

## Definition of Done

- [ ] A write answer for a repo or board no longer shown changes nothing on screen, for every write of the roadmap page; a node or browser check covers the colour write and activatePlus
- [ ] npm test and npm run e2e green; dist rebuilt and a release note line added

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 07:25 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (orca orchestration send --to term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50)
