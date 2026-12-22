---
id: 01MAEK3RYHQSK7DBT9FWSXM5B8
title: Long texts from sync-tasks and move keep control characters that jaira set refuses
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: Every command that writes a text field treats control characters the same way.
context: |-
  An escape code or zero byte is stored and later printed to the terminal.
  Places: the description sync-tasks writes as the goal; --question, --reason, --what, --why and --resolves on move.
  Seen: move --question with an escape code exits 0, the same text with set exits 2.
  Where: internal/cli/sync.go and core/edit/stage.go. Older than branch feat/2x6dmr.
definition-of-done: "Each named writer drops or refuses control characters, with a test over all of them; sync-tasks never stops because of one"
tags: []
blocked-by: []
related: []
follows: 01MADC3SHJ0B1N4MXPQRHFZQ85
commits: []
created-at: 2026-12-22T10:00:22Z
updated-at: 2026-12-22T10:00:22Z
---

# Long texts from sync-tasks and move keep control characters that jaira set refuses

## Definition of Done

- [ ] Each named writer drops or refuses control characters, with a test over all of them; sync-tasks never stops because of one

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

