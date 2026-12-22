---
id: 01MAEMS34KX5NN672V3GNWV399
title: Release override warning prints the password in the address
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A warning about an overridden release or market address never shows a password.
context: |-
  The warning 'release host overridden by ...' prints the whole address, with the password in it.
  Example: JAIRA_RELEASE_DOWNLOADS=https://user:password@mirror.example/dl and 'jaira self upgrade'. In CI the password then stands in the log.
  Places: internal/cli/self.go lines 181 and 239, through Overridden in core/selfupdate/selfupdate.go; and Overridden in core/market/market.go for JAIRA_MARKET_API.
  An https address with a user and a password is allowed on purpose, for private mirrors.
  Fix direction: net/url has URL.Redacted(). Found by the review of 2X6DMR by reading; older than that branch.
definition-of-done: "The override warnings of self upgrade, self upgrade --check and the market show the host but not the password; a test for each of the three variables"
tags:
  - release
blocked-by: []
related: []
follows: 01MAEDKPES3AWERYXATH2X6DMR
commits: []
created-at: 2026-12-22T10:29:29Z
updated-at: 2026-12-22T14:48:50Z
updated-by: Kinan
claimed-by: DZQ75T-199472
claimed-at: 2026-12-22T14:42:13Z
---

# Release override warning prints the password in the address

## Definition of Done

- [ ] The override warnings of self upgrade, self upgrade --check and the market show the host but not the password; a test for each of the three variables

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 14:42 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead), reached with orca orchestration send
- **2026-12-22 14:48 · Kinan** — teamlead 2026-12-22: scope frozen. No change in internal/tui (a test there broken by a shared function may be adapted); a ticket that needs one stops with a question to the teamlead. Defects older than this branch: file only data loss or a security fault. Any other: one line in the review notes.
