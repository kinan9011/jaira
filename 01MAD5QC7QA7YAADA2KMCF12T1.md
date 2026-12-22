---
id: 01MAD5QC7QA7YAADA2KMCF12T1
title: "web Settings page: stale save answers overwrite unsaved rows"
status: pre-process
ready: true
creator: Kinan
goal: "A save on the web Settings page never overwrites what the person has typed or ticked but not saved, and never shows another repo's settings."
context: |-
  What is wrong: core/web/ui/src/pages/settings/ui/SettingsPage.svelte write() (lines 52-62) puts the server's PATCH answer straight into the page state s.
  Case 1, wrong repo: save a row in repo A, switch to repo B before the answer arrives. write() does reading++, which drops B's in-flight load(), then sets s to A's settings. B now shows A's dispatch, chat model and language, and no reload follows.
  Case 2, out of order: two rows saved back to back; if the older answer arrives last, s holds the older state.
  Case 3, unsaved input lost: an unsaved logbook-days value resets when another row saves. Ticks made while 'Save default board' is in flight are overwritten by its answer.
  Nothing wrong is written to disk: only what the page shows is wrong, during one in-flight PATCH.
  Found by the bug hunt and testing on 095710 (web settings and lane editor); accepted at signoff 2026-12-21 as a follow-up, not a blocker.
  Fix the hunt suggested: capture the repo at call time plus a per-page write sequence number, and drop answers that are stale; keep the local value of rows other than the one saved.
definition-of-done: a PATCH answer for a repo other than the one shown is dropped; test in core/web/ui settings model
tags:
  - web
blocked-by: []
related: []
follows: 01MA7ACNACBM7N415J29095710
commits: []
created-at: 2026-12-21T20:47:10Z
updated-at: 2026-12-22T07:26:01Z
assignee: Kinan
updated-by: Kinan
claimed-by: DZQ75T-3771844
claimed-at: 2026-12-22T07:25:42Z
---

# web Settings page: stale save answers overwrite unsaved rows

## Definition of Done

- [ ] a PATCH answer for a repo other than the one shown is dropped; test in core/web/ui settings model
- [ ] an older PATCH answer arriving after a newer one is dropped; test
- [ ] saving one row keeps unsaved values of other rows (logbook days, default-board ticks); test
- [ ] npm test and go test ./... -race green; dist rebuilt from source; release note line in core/release/notes/<ID>.md

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 07:25 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (orca orchestration send --to term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50)
