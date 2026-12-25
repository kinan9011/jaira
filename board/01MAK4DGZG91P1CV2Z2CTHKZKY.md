---
id: 01MAK4DGZG91P1CV2Z2CTHKZKY
title: herdr-hc.sh can kill a hung hc and say nothing
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: A call cut off by the JAIRA_HC_TIMEOUT budget always says so on stderr.
context: |-
  Sometimes a hung hc is killed and herdr-hc.sh prints nothing: exit 137, empty stderr.
  Where: core/role/builtin/jaira-dispatcher/scripts/herdr-hc.sh, bounded(). The watchdog runs 'kill -KILL $p && echo ... gave no answer'. The parent's 'wait $p' returns as soon as hc dies and sends the watchdog TERM; if that lands before the echo, its trap exits and the line is lost.
  Seen: TestHerdrHcTabListSaysWhichTerminalDidNotAnswer/ls_hangs (core/role/role_test.go:1085) failed once under 'go test -race ./...' at load about 5 on 2026-12-24 while VEA1MT was worked.
  Proof: add 'sleep 0.3 &&' between kill and echo in a copy, run 'tab list' against an hc that sleeps: exit 137, no message, every time.
definition-of-done: "A hung hc always leaves the 'gave no answer' line on stderr, proven by a Go test that widens the gap or by construction"
tags: []
blocked-by: []
related: []
follows: 01MAH3TCPRK70AQCVR9NVEA1MT
commits: []
created-at: 2026-12-24T04:19:45Z
updated-at: 2026-12-24T04:19:45Z
---

# herdr-hc.sh can kill a hung hc and say nothing

## Definition of Done

- [ ] A hung hc always leaves the 'gave no answer' line on stderr, proven by a Go test that widens the gap or by construction

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

