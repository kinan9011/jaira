---
id: 01MADCS4JCQQG3SES03NTQ4YRM
title: "Web: a milestone change that cannot be queued for the remote is reported as saved"
status: pre-process
ready: true
creator: Kinan
assignee: Kinan
goal: "When a milestone change made in the web board will not reach the other clones, the page says so."
context: |-
  Putting a ticket into a milestone in the web board can look saved although teammates never get it.
  The change is written to the local file. If queueing it for the remote fails, the answer is still 200 without push_error, so the page shows no 'not pushed yet'.
  Where: internal/cli/web_write.go:181. A comment there says the push reports the failure; it does not: publishUnsent (core/refsync/refsync.go:610) skips a milestone that already has a ref. The change goes out only with a later write of the same milestone.
  Older than 7VBM68 (commit 56b37844). Found by its bug hunt on 2026-12-21 by reading; it was not run. First step: reproduce it with a queue that cannot be written.
definition-of-done: "A milestone change whose queueing fails answers with push_error, and the panel shows it; a Go test makes the queueing fail"
tags:
  - web
blocked-by: []
related: []
follows: 01MA7AC5ZATBSKW5YFWB7VBM68
commits: []
created-at: 2026-12-21T22:50:27Z
updated-at: 2026-12-22T07:30:11Z
updated-by: Kinan
claimed-by: DZQ75T-3773596
claimed-at: 2026-12-22T07:25:59Z
---

# Web: a milestone change that cannot be queued for the remote is reported as saved

## Definition of Done

- [ ] A milestone change whose queueing fails answers with push_error, and the panel shows it; a Go test makes the queueing fail
- [ ] The queued-later path is checked: the change reaches a second clone without another write to that milestone, or the message says what to do
- [ ] Every milestone write of the page reports it: SetMilestones and the roadmap's create, edit, connect, colour and unplace answer 200 with push_error naming the milestone, the cause and what to do; create still answers the new milestone's id; one table test over all six
- [ ] Unchanged: a refused write (400, 404, 409) keeps its status and error, a write that is queued has no push_error, a push that fails as well shows both texts, and two writes at once never get each other's push_error

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 07:25 · Kinan** — parent session: orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (teamlead); branch feat/tq4yrm carries TQ4YRM, G3FG8F, 17AV52 in this order, base origin/feat/web-board 9c6cc3f4
- **2026-12-22 07:30 · Kinan** — Reproduced on 9c6cc3f4 (after WTHAEG): the finding stands, and it is worse than the context says.
Run: a throwaway Go test in internal/cli (deleted), twoBoards + hubOver, a milestone that already has its ref, the queue made unwritable.
1. POST /tickets/{id}/milestones {"add":["round"]} answers 200 without push_error. The ticket is in ada's milestone file.
2. The change never reaches the second clone. Neither a repaired queue plus another ticket's write nor repeating the same add sends it: the add changes no byte, so nothing is queued.
3. ada's own next fetch (the page runs one every minute) writes the ref's version over the file: the change is gone on ada's disk too, without a word. Making it again after that fetch works and reaches grace.
4. Same silence, 200 without push_error, on every roadmap write: create, PATCH, connect, colour, unplace (all through msDone, internal/cli/web_roadmap.go).
5. A new milestone, which has no ref yet, is the one good case: publishUnsent queues it on the next fetch and grace gets it.
WTHAEG changed what happens to a rejected push; this write never gets into the queue, so it does not help here.
- **2026-12-22 07:30 · Kinan** — How to make the queue fail in the real test: create a DIRECTORY at the entry's own path, <outbox.At(s).Dir>/milestone-ids/<milestone ID>.json. The rename onto it fails at once, also as root, and outbox List skips directories, so the push itself stays silent as in real life. os.Remove repairs it. Do not use a directory at outbox/.lock (5 s wait per write, broken as stale after about 30 s) or chmod (no effect as root).
Core of the throwaway test:
  ada, grace := twoBoards(t); t.Setenv("JAIRA_USER", "ada"); b := hubOver(t, ada); id := b.create("One")
  runAndSend(t, ada, "milestone", "create", "round")
  s, _ := ticket.At(ada); entry := filepath.Join(outbox.At(s).Dir, "milestone-ids", mid+".json"); os.MkdirAll(entry, 0o755)
  b.call("POST", "/"+id+"/milestones", {"add":["round"]})   // today: 200, no push_error, ticket in the file
  os.Remove(entry); runAndSend(t, ada, "fetch", "--send-milestones-only")   // the ticket is gone from ada's file
  the same POST again; runAndSend(t, grace, "fetch")   // now grace has it
- **2026-12-22 07:30 · Kinan** — Decision for definition-of-done item 2: the message says what to do; the change is not sent later by itself.
Why: to send it later, the fetch would have to tell an unqueued change from an old copy or a hand edit by its bytes alone, and the wrong guess puts an old file over a teammate's newer ref (KWQCYZ). docs/COMMANDS.md ('jaira fetch') already names the overwrite of an unsent milestone file a known limit. Keeping the change in the server's memory instead would lose it on restart and race with the fetch.
The advice has to be 'after the next fetch, make it again if it is gone': repeating it before the fetch does nothing (see the reproduction), and a new milestone needs no repeat.
Known limit, accepted: a later write whose push goes through clears the panel's notice (notePush), as it does for every push_error. The answer to the write itself always shows it.
Not the same fault: a ticket write whose queueing fails answers 500, loud, although the ticket was saved. An epic write answers its error and has written nothing.
