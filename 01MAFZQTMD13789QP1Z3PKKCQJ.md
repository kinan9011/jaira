---
id: 01MAFZQTMD13789QP1Z3PKKCQJ
title: "Web board: people create epics, the teamlead creates the tickets"
status: in-progress
ready: true
creator: Kinan
assignee: Kinan
goal: "A person describes features only: the web board offers New epic instead of New ticket, and the teamlead splits an epic into tickets after a yes."
context: |-
  Today a person can create tickets in the web board: header button, key n, the + of a lane (features/create-ticket).
  Kinan wants people to create only epics; the AI teamlead creates the tickets.
  The teamlead role (core/role/builtin/jaira-teamlead/SKILL.md) does not mention epics, so an empty epic would sit unnoticed.
  Decided by Kinan (2026-12-23): web board only, terminal n and jaira create stay; Raise follow-up stays; a repo without a remote gets no fallback, the epic form says to run jaira share; teamlead proposes the ticket list, creates after a yes.
  Plan: /home/rukawa/.claude/plans/i-want-to-disable-valiant-umbrella.md
definition-of-done: "The web board has no New ticket control (header, lane +, title box, draft form); n and the header button open the New epic form; features/create-ticket is deleted and core/web/ui/dist rebuilt"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-22T23:00:16Z
updated-at: 2026-12-22T23:23:15Z
updated-by: Kinan
claimed-by: DZQ75T-1546410
claimed-at: 2026-12-22T23:00:27Z
outcome-what: "Web board: ticket create form and lane + removed, New epic (header, n) instead; POST tickets needs follows; no-remote epic create names jaira share; teamlead role splits empty epics"
outcome-why: People create epics only; the AI teamlead creates the tickets
outcome-resolves: "DoD 1-5 proven by Go, node and browser tests; DoD 6 needs a person in a browser"
review-summary: |-
  internal/cli/web_write.go:263-303 the delete-with-version path existed only so the page could take back an empty new ticket; the deleted form was its one caller (Actions.svelte:86 sends only confirm, the CLI and terminal board pass ""). Remove it: version in the DELETE body (core/web/write.go:412) and in the Writer interface (core/web/write.go:268), webSource.listed, the version parameter and check in core/edit/file.go:137-166, TestWebDeleteWithAVersionKeepsWhatHoldsAnything, and version? in the DELETE row of docs/superpowers/specs/2026-12-19-web-board-design.md. Leave ticket.Store.Delete and its check alone: offboard_race_test.go hooks into it (MKQ650)
  core/web/web.go:147 Lane.Default was read only by the deleted newTicket(). Remove the field, its setting at internal/cli/web_board.go:139-142, core/web/ui/src/entities/board/model/types.ts:17-18 and the defaults count in internal/cli/web_search_test.go:54-62
  core/web/ui/src/app/App.svelte:127 filterBy now only forwards to go. Delete it and call go at its four callers
  docs/COMMANDS.md:57 says n opens the epic form "from anywhere", but n is a board-scope key (keys.ts:50). Write: `n` on the board, or "New epic" in the header of any view
  core/web/ui/e2e/move.e2e.ts:1169 the comment still names the title box. Drop it
round: 2
back-from: critique
back-by: lane
back-count: 1
---

# Web board: people create epics, the teamlead creates the tickets

## Definition of Done

- [x] The web board has no New ticket control (header, lane +, title box, draft form); n and the header button open the New epic form; features/create-ticket is deleted and core/web/ui/dist rebuilt
  proof: core/web/ui/e2e/move.e2e.ts 'a person creates an epic, not a ticket'; features/create-ticket deleted, dist rebuilt
- [x] POST /api/repos/{repo}/tickets without follows answers 400 and writes no file; with follows it still creates the ticket (Go test)
  proof: TestWebCreateNeedsATicketToFollow
- [x] Creating an epic on a board without a remote shows a message that names jaira share (Go test)
  proof: TestWebHubPicksUpARemoteAddedAndRemovedWhileRunning asserts 'jaira share'
- [x] jaira-teamlead SKILL.md lists epics when reading the board and describes proposing and creating tickets for an epic with none
  proof: core/role/builtin/jaira-teamlead/SKILL.md 'An epic without tickets is yours to split'
- [x] Release note, docs/COMMANDS.md and the web board spec say the same; go test ./... (except a failure that already happens on feat/web-board), npm test and npm run e2e pass
  proof: go test ./... green after shipped.sha256 line, npm test 318 pass, npm run e2e 144/144, core/release/notes/PKKCQJ.md
- [ ] seen by a person: the web board header, lanes and Epics view in a browser, New epic opened with n

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] web: delete features/create-ticket, New epic button and n open the epic form, remove lane + and title box
- [x] server: POST tickets needs follows; CreateEpic names jaira share when there is no remote
- [x] teamlead role: list epics, propose tickets for an empty epic, create after yes
- [x] tests: Go (follows, no remote, changed create helpers), node tests, e2e
- [x] docs, release note, drop YWGZM3 create line, rebuild dist

## Progress
- **2026-12-22 23:21 · Kinan** — Run Go tests in docker golang:1.27 (no Go on host). Tests that need a plain ticket use the CLI create + 'jaira pull': with a remote, CLI create lands on the ref only. Removed the unreleased notes about the deleted create form (4BJWPB, YWGZM3 line, T6WC9A line).
- **2026-12-22 23:23 · Kinan** — critique round 1: the approach stands (refuse on the server, reuse CreateEpicForm, shared open flag). Fix what the deleted form left behind, then rebuild core/web/ui/dist:
internal/cli/web_write.go:263-303 the delete-with-version path existed only so the page could take back an empty new ticket; the deleted form was its one caller (Actions.svelte:86 sends only confirm, the CLI and terminal board pass ""). Remove it: version in the DELETE body (core/web/write.go:412) and in the Writer interface (core/web/write.go:268), webSource.listed, the version parameter and check in core/edit/file.go:137-166, TestWebDeleteWithAVersionKeepsWhatHoldsAnything, and version? in the DELETE row of docs/superpowers/specs/2026-12-19-web-board-design.md. Leave ticket.Store.Delete and its check alone: offboard_race_test.go hooks into it (MKQ650)
core/web/web.go:147 Lane.Default was read only by the deleted newTicket(). Remove the field, its setting at internal/cli/web_board.go:139-142, core/web/ui/src/entities/board/model/types.ts:17-18 and the defaults count in internal/cli/web_search_test.go:54-62
core/web/ui/src/app/App.svelte:127 filterBy now only forwards to go. Delete it and call go at its four callers
docs/COMMANDS.md:57 says n opens the epic form "from anywhere", but n is a board-scope key (keys.ts:50). Write: `n` on the board, or "New epic" in the header of any view
core/web/ui/e2e/move.e2e.ts:1169 the comment still names the title box. Drop it
