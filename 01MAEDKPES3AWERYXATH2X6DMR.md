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
updated-at: 2026-12-22T09:09:50Z
updated-by: Kinan
claimed-by: DZQ75T-2320391
claimed-at: 2026-12-22T09:04:42Z
---

# Release override accepts a remote host disguised as loopback

## Definition of Done

- [ ] OverrideOf refuses a plain-http URL with userinfo or a non-loopback hostname; a table test covers localhost:80@host, 127.0.0.1@host, [::1] with a port and the plain loopback forms
- [ ] every form that is not plainly loopback is refused, one table test over all of them: userinfo (also empty, and in front of a loopback host), backslash before @, localhost.evil.com, percent-encoded host, empty host, 'localhost.' with a trailing dot, 127.0.0.2, 0.0.0.0, an IPv6 zone, http:localhost without slashes
- [ ] https stays accepted, also with user:password for a private mirror; https without a host is refused; an upper-case scheme counts as the same scheme
- [ ] acceptance rule: refusing a strange but harmless loopback address is better than accepting one remote host over plain http

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [ ] core/selfupdate/override_test.go: extend the two existing table tests with the refused and accepted forms from the definition of done; run them and see localhost:80@evil.example.com and 127.0.0.1@evil.example.com fail on today's code, and http://[::1]:8080 too (today it is wrongly refused)
- [ ] core/selfupdate/selfupdate.go, OverrideOf: replace the hand splitting with url.Parse. Parse error or empty Hostname(): refuse. https: accept. http: accept only when User is nil and Hostname() is exactly localhost, 127.0.0.1 or ::1. Anything else: refuse. Return the text as given, as today
- [ ] correct the comment on OverrideOf: the host is read by the same parser http.Client uses, so the host that is checked is the host that is dialled
- [ ] add one test that OverrideOf for JAIRA_MARKET_API refuses the disguised host as well: core/market calls the same function, no change there
- [ ] release note core/release/notes/2X6DMR.md, one line: use https or a plain localhost, 127.0.0.1 or [::1] address in JAIRA_RELEASE_API, JAIRA_RELEASE_DOWNLOADS and JAIRA_MARKET_API; an http address with a user name in front of the host is ignored now
- [ ] gofmt and vet; go test -race ./core/selfupdate/ ./core/market/ and the self and market tests in ./internal/cli/; commit code, note and ticket file together. cache.go stays untouched

## Progress

