---
id: 01MAEG7KVYBX3R375KJWBGP5QW
title: Self upgrade follows a redirect from https to plain http
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "jaira never fetches release data over plain http from a remote host, also not after a redirect."
context: |-
  A release host reached over https can redirect jaira to plain http, and jaira follows.
  selfupdate.New in core/selfupdate/selfupdate.go builds an http.Client without CheckRedirect. Go follows a redirect from https to http by default.
  checksums.txt and the archive come from the same place, so somebody on the network path could then supply both.
  It needs a release host or mirror that sends such a redirect; GitHub does not. Found by reading while planning 2X6DMR, not run. Older than that ticket.
  Fix direction: a CheckRedirect in New that refuses a step from https to http and keeps the limit of ten redirects. core/market has its own client use, look at it too.
definition-of-done: a redirect from https to plain http is refused with a message that names the target; a redirect from https to https still works; a test for each
tags:
  - release
blocked-by: []
related: []
follows: 01MAEDKPES3AWERYXATH2X6DMR
commits: []
created-at: 2026-12-22T09:10:02Z
updated-at: 2026-12-22T14:43:02Z
updated-by: Kinan
claimed-by: DZQ75T-199472
claimed-at: 2026-12-22T14:41:56Z
---

# Self upgrade follows a redirect from https to plain http

## Definition of Done

- [ ] a redirect from https to plain http is refused with a message that names the target; a redirect from https to https still works; a test for each

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 14:41 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead), reached with orca orchestration send
