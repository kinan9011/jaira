---
id: 01MATKVYTH23RSCH5EXJRNHVRK
title: "Web board: each page's create button makes what the page shows: a ticket, an epic or a milestone"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "The button at the top right always creates the thing the page is about, and a person can create a ticket on the board page again."
context: |-
  The button at the top right of jaira web says "Create epic" on every page. On the board page it does not make what the page shows, and the Roadmap page has no such button for a milestone, only the [+] in the map.
  Asked for by Kinan on 2026-12-27.
  This replaces part of PKKCQJ (2026-12-23), where Kinan decided that a person creates epics only. Kinan was shown that decision and chose to allow both: a person can create tickets, and the teamlead still splits epics into tickets.
  PKKCQJ deleted features/create-ticket (commit ae982aa68), and since then POST /api/repos/{repo}/tickets answers 400 when follows is blank. The old form is in git history.
  Decided by Kinan the same day: the ticket form requires everything a ticket needs to leave the backlog, and pages with nothing of their own to create (Waiting, Logbook, Settings) show no button.
  Places that say "Create epic" today: widgets/header/ui/Header.svelte, app/App.svelte (dialog, key n, command list), pages/board/ui/BoardPage.svelte (empty board), shared/lib/keys.ts, the design spec.
definition-of-done: "The header button reads 'Create ticket' on the board page, 'Create epic' on the Epics page and 'Create milestone' on the Roadmap page, and opens that form"
tags:
  - web
blocked-by: []
related: []
follows: 01MAFZQTMD13789QP1Z3PKKCQJ
commits: []
created-at: 2026-12-27T02:04:27Z
updated-at: 2026-12-27T02:08:16Z
updated-by: Kinan
claimed-by: DZQ75T-1806174
claimed-at: 2026-12-27T02:04:56Z
---

# Web board: each page's create button makes what the page shows: a ticket, an epic or a milestone

## Definition of Done

- [ ] The header button reads 'Create ticket' on the board page, 'Create epic' on the Epics page and 'Create milestone' on the Roadmap page, and opens that form
- [ ] Waiting, Logbook and Settings show no create button, and the key n does nothing there
- [ ] The key n, the key list and the command list offer the same thing as the button of the page; n on a selected [+] of the Roadmap still makes a milestone at that place
- [ ] The ticket form requires title, goal, context, at least one definition of done item and an assignee, who is preset to the person; tags and epic are optional. Create stays off, and says what is missing, until all are filled in
- [ ] The new ticket lands in the backlog of the board that is shown, appears without a reload even when a filter would hide it, and can leave the backlog without further edits
- [ ] The server accepts a ticket without follows only when those required fields are filled in, and answers 400 naming the missing ones otherwise; follow-ups work as before
- [ ] A milestone created from the header button can be given its place on the roadmap in the form, and the [+] works as before
- [ ] A refused or failed create keeps the typed text, and pressing Create twice makes one ticket
- [ ] The empty board offers 'Create ticket'
- [ ] Go tests and e2e tests cover it, also at 390px; release note, design spec and the unreleased notes that say a person creates epics only are corrected; dist rebuilt
- [ ] Release notes, a page with nothing of its own to create, shows no create button either, and n does nothing there; a page added later gets one by one entry in one table, and none without it
- [ ] Where nothing can be written the button does not pretend: broken repository, or board not loaded yet: shown but off, n and the command list offer nothing; page opened through --allow-host: no button, no n, no command, no 'Create ticket' on the empty board. The server still answers 403 there
- [ ] Ticket input, checked in Go and in the form: only spaces or blank lines count as missing, blank definition of done lines are dropped, NUL is refused with 400, quotes, umlauts, CRLF and several lines of context arrive unchanged; a board template neither fills in a missing field nor moves the ticket to another board
- [ ] Half failures: a create whose answer is lost says the ticket may already exist and to look on the board first; a ticket made but not put into its epic is reported as made, with the reason, and that dialog offers no second Create
- [ ] The dialog writes to the repository and board it was opened on, also when the page behind it changes; a predecessor milestone taken away meanwhile is refused by the server, never silently turned into a swimlane of its own
- [ ] acceptance rule: telling the person to look before pressing Create again is better than making a second ticket
- [ ] seen by a person: on a real phone-sized screen the ticket form can be filled in and sent with the on-screen keyboard open

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-27 02:04 · Kinan** — env: no Go on this machine. Run Go in docker: docker run --rm -u $(id -u):$(id -g) -v ~:/home/rukawa -e HOME=/home/rukawa/.cache/jaira-go-home -e GOFLAGS=-buildvcs=false -w <this worktree> golang:1.27 go test <packages>. Node and npm are local; the page is core/web/ui, its built dist is committed. Start a full e2e or multi-package Go run as: flock ~/.cache/jaira-heavy.lock <command>. TestReapLooksUpAnSSHAlias and TestReapTellsGlabTheProjectBehindAnSSHAlias also fail on clean master.
