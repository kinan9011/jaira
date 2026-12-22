---
id: 01MAEDKPES3AWERYXATH2X6DMR
title: Release override accepts a remote host disguised as loopback
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: A plain-http release override is accepted only when the host really is loopback.
context: |-
  JAIRA_RELEASE_API or JAIRA_RELEASE_DOWNLOADS = http://localhost:80@evil.example.com/dl is accepted.
  The request then goes in cleartext to evil.example.com, and 'jaira self upgrade' would install what it serves.
  Cause: OverrideOf in core/selfupdate/selfupdate.go splits the string by hand and reads userinfo as the host. Parse with net/url and check Hostname().
  Found by the bug hunt of 17AV52; older than that branch.
definition-of-done: "OverrideOf refuses a plain-http URL with userinfo or a non-loopback hostname; a table test covers localhost:80@host, 127.0.0.1@host, [::1] with a port and the plain loopback forms"
tags:
  - release
blocked-by: []
related: []
follows: 01MACS596QTPXG0PV45817AV52
commits: []
created-at: 2026-12-22T08:24:12Z
updated-at: 2026-12-22T09:05:41Z
updated-by: Kinan
claimed-by: DZQ75T-2320391
claimed-at: 2026-12-22T09:04:42Z
---

# Release override accepts a remote host disguised as loopback

## Definition of Done

- [ ] OverrideOf refuses a plain-http URL with userinfo or a non-loopback hostname; a table test covers localhost:80@host, 127.0.0.1@host, [::1] with a port and the plain loopback forms

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

