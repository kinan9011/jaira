---
id: 01MATCEAWWA1XRFA6E3VRN34DW
title: "Web board: change a ticket's assignee from a registered phone, and on a ref-only ticket"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "A person can change the assignee of an open ticket in jaira web from a registered phone, and on this computer also when the ticket is only on its ref"
context: |-
  Wrong today: feat/web-board cannot change an assignee from a phone, or of a ticket that is only on its ref. Upstream master can (ZRAAR3, CW2X0F).
  Why: the merge of master f632334c1 kept the web board's pages; the page these lived on went away. Nobody decided to drop them.
  Kinan approved bringing it back on 2026-12-27. Plan: ~/.claude/plans/why-are-this-removed-delightful-fairy.md (Part 1).
  Still on the branch, unused: core/phone/change.go Store.Carry, core/refsync Syncer.Rewrite, sign(..., 'change', ...) in core/web/ui/src/entities/phone.
  Copy from f632334c1: handleChange (core/web/phone.go), SetAssignee (internal/cli/web_write.go), core/web/change_test.go.
  Out: the New ticket form and /api/form stay removed (PKKCQJ: people create epics, not tickets).
definition-of-done: "POST /api/changes takes a signed 'assign' change from a registered phone and writes it; 'create' and every other kind is refused, covered by tests including unregistered phone, no Face ID, other origin and sent twice"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-26T23:54:41Z
updated-at: 2026-12-26T23:55:18.001Z
updated-by: Kinan
claimed-by: DZQ75T-3200166
claimed-at: 2026-12-26T23:54:59Z
---

# Web board: change a ticket's assignee from a registered phone, and on a ref-only ticket

## Definition of Done

- [ ] POST /api/changes takes a signed 'assign' change from a registered phone and writes it; 'create' and every other kind is refused, covered by tests including unregistered phone, no Face ID, other origin and sent twice
- [ ] The assignee of a ref-only ticket can be changed in the ticket panel without jaira pull; somebody else having changed it meanwhile answers 409 and writes nothing
- [ ] Through --allow-host the panel shows the assignee with an Unlock with Face ID button and sends the change signed; every other field stays read only
- [ ] Release notes CW2X0F and ZRAAR3 describe only what the branch does; docs/PHONE.md and the web-board design spec say how it works
- [ ] go test ./... (only the two TestReap*SSHAlias* failures that master has), npm test, npm run e2e pass and core/web/ui/dist is rebuilt

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-26 23:55 · Kinan** — env: no local Go. Run it as: docker run --rm -u $(id -u):$(id -g) -v ~:/home/rukawa -e HOME=/home/rukawa/.cache/jaira-go-home -e GOFLAGS=-buildvcs=false -w ~/orca/workspaces/jaira/.worktrees/web-board-RN34DW golang:1.27 go test ./... ; node/npm are local, page lives in core/web/ui. Ticket branch feat/rn34dw, worktree ~/orca/workspaces/jaira/.worktrees/web-board-RN34DW; it merges into feat/web-board, no PR per ticket.
