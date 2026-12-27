---
id: 01MATF134C8BDF9YPMRZ6WAKAA
title: "Web board: accept, give back or answer a ticket that is only on its ref, without a terminal"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "Kinan can decide every ticket that waits for a person from the web board alone, wherever its file lies; the page never sends them to 'jaira pull'."
context: |-
  Open a ticket in signoff on the web board whose file is not in this checkout: the panel says "Read only: the ticket is on its ref, not on your disk. 'jaira pull XXXXXX' brings it here." and, below it, "waiting on your sign-off". There is no Accept button.
  Reported by Kinan on 2026-12-27: they do not want to use the terminal for this.
  It is the normal case, not a rare one: a ticket is worked in its own worktree, so the checkout that jaira web serves often has no file for it.
  Cause: in core/web/ui/src/features/edit-ticket/model/places.json the place 'ref' has no 'move', and signsOff and asks in places.ts require it. On the server a move goes through core/move.Move, which needs a ticket file.
  A file older than its ref (place 'behind') has the same gap.
  Known: the cockpit solved this for its own Accept in M7WX00JXRK922S029Q76ERHH (logbook as-20261122) with 'jaira pull', the decision, then removing the pulled copy. Its limit: pull refuses a ticket that somebody else is assigned to.
  Known: refsync.Syncer.Rewrite changes a ticket on its ref and writes no file; reject and assign (RN34DW, core/edit/assign.go) use it already. Which of the two ways to take is for pre-process.
definition-of-done: "In the web board, Accept and Give back work on a ticket in signoff that is only on its ref, with no 'jaira pull' before it; covered by a Go test and an e2e test"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-27T00:39:53Z
updated-at: 2026-12-27T00:43:21Z
updated-by: Kinan
claimed-by: DZQ75T-3998008
claimed-at: 2026-12-27T00:43:21Z
---

# Web board: accept, give back or answer a ticket that is only on its ref, without a terminal

## Definition of Done

- [ ] In the web board, Accept and Give back work on a ticket in signoff that is only on its ref, with no 'jaira pull' before it; covered by a Go test and an e2e test
- [ ] Answering an open question in the human lane works on a ref-only ticket in the same way
- [ ] The same decisions work on a ticket whose file here is older than its ref, and no unsent change in that file is lost
- [ ] The same gates apply as for a ticket on disk: a move that is refused there is refused here with the same reason, and nothing is written
- [ ] After the decision, accepted or refused, the served checkout has no new ticket file, and the assignee is unchanged, also when it is somebody else
- [ ] When the remote cannot be reached, or somebody else changed the ticket meanwhile, the page says so, writes nothing and keeps the typed text
- [ ] The panel of a waiting ref-only ticket no longer tells the person to run 'jaira pull' in order to decide
- [ ] Release note, and the design spec's lines on read-only tickets, say what now works

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-27 00:42 · Kinan** — env: no Go on this machine. Run Go in docker: docker run --rm -u $(id -u):$(id -g) -v ~:/home/rukawa -e HOME=/home/rukawa/.cache/jaira-go-home -e GOFLAGS=-buildvcs=false -w <this worktree> golang:1.27 go test <packages>. Node and npm are local; the page is core/web/ui, its built dist is committed. TestReapLooksUpAnSSHAlias and TestReapTellsGlabTheProjectBehindAnSSHAlias also fail on clean master.
- **2026-12-27 00:42 · Kinan** — decisions (Kinan, 2026-12-27): (1) in the end every panel action must work on a ref-only ticket. This ticket does Accept, Give back and answering, and builds the shared write path so that 7BHXAN (drag, move, claim) and 58SY0H (fields, checklist, notes, tags, archive, delete) can reuse it. (2) A ticket assigned to a colleague may be decided too, and stays assigned to them. The branch starts from feat/rn34dw, because it builds on core/edit/assign.go.
