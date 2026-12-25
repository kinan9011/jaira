---
id: 01MAF7ANGYGZAVPT83FPDR0HN0
title: install.sh follows a redirect from https to plain http
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A first install with scripts/install.sh never fetches the release list, the archive or checksums.txt over plain http."
context: |-
  scripts/install.sh follows a redirect from https to plain http.
  Lines 20 and 33 call curl with -L and no protocol limit; line 22 calls wget the same way.
  On such a redirect somebody on the network can swap the archive and checksums.txt together. The checksum then matches and the script installs and runs a foreign binary.
  It needs the https host to send that redirect; GitHub does not do so today.
  Found in the review of BGP5QW, which closed the same hole in jaira self upgrade and jaira lanes market. The script is older than that branch and was not touched.
  curl can be limited with --proto '=https' --proto-redir '=https'. wget has --https-only, but only for recursive downloads, so its --max-redirect or a check of its own is needed: try it first.
  scripts/install.ps1:112 and :114 download with Invoke-WebRequest. Not checked: whether Windows PowerShell 5.1 follows https to http there.
definition-of-done: "scripts/install.sh refuses a redirect from https to plain http with curl and with wget, and installs nothing; a test for each"
tags:
  - release
blocked-by: []
related: []
follows: 01MAEG7KVYBX3R375KJWBGP5QW
commits: []
created-at: 2026-12-22T15:53:39Z
updated-at: 2026-12-22T15:53:39Z
---

# install.sh follows a redirect from https to plain http

## Definition of Done

- [ ] scripts/install.sh refuses a redirect from https to plain http with curl and with wget, and installs nothing; a test for each
- [ ] A redirect from https to https still installs
- [ ] scripts/install.ps1 is checked on the same point and fixed if it follows such a redirect

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

