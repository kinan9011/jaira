---
id: 01MAEK3ERS9R151CFNCN635M0M
title: A refused release or market address is dropped without a word
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: jaira says so when it does not use an address the person set.
context: |-
  A refused address in JAIRA_RELEASE_DOWNLOADS, JAIRA_RELEASE_API or JAIRA_MARKET_API is ignored silently and jaira uses GitHub instead.
  Example: JAIRA_RELEASE_DOWNLOADS=http://mirror.example, or a typing mistake.
  Where: core/selfupdate/selfupdate.go, OverrideOf and its callers. Older than branch feat/2x6dmr; found by the bug hunt at 30ff8d05.
definition-of-done: A command that skips a set address prints which variable it skipped and why; a test covers it
tags: []
blocked-by: []
related: []
follows: 01MAEDKPES3AWERYXATH2X6DMR
commits: []
created-at: 2026-12-22T10:00:11Z
updated-at: 2026-12-22T14:48:47Z
updated-by: Kinan
claimed-by: DZQ75T-199472
claimed-at: 2026-12-22T14:42:05Z
---

# A refused release or market address is dropped without a word

## Definition of Done

- [ ] A command that skips a set address prints which variable it skipped and why; a test covers it

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 14:42 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead), reached with orca orchestration send
- **2026-12-22 14:48 · Kinan** — teamlead 2026-12-22: scope frozen. No change in internal/tui (a test there broken by a shared function may be adapted); a ticket that needs one stops with a question to the teamlead. Defects older than this branch: file only data loss or a security fault. Any other: one line in the review notes.
