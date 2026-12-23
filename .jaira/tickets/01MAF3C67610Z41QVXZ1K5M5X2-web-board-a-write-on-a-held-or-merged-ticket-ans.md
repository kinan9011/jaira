---
id: 01MAF3C67610Z41QVXZ1K5M5X2
title: "Web board: a write on a held or merged ticket answers 409 when the outbox cannot be written"
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: "A web write whose text is saved but cannot be queued always answers 200 with not_queued, whatever waits in the outbox"
context: |-
  The person typed text, it is saved in the ticket file, but the web board says 'run jaira pull'. Following that replaces the typed text.
  Steps: a ticket whose waiting write was merged or is held; make the outbox folder unwritable; change the ticket in 'jaira web' twice.
  Answer: 409 without not_queued for a field edit, a checklist tick, archive, logbook and reject. Delete and move answer 200 with not_queued. With nothing queued, or a plain waiting write, all of them answer 200 with not_queued.
  Cause: the last line of detached in core/refsync/refsync.go refuses a file whose updated-at differs from a merged or held entry. The first write that could not be queued has moved the file's stamp on.
  Second fault in the same place: the text in internal/cli/web_late.go says one more change 'sends all of it'. That next write is held although nobody else wrote.
  Seen the same at 01e4b021 and 5e76db70, with a real web server and curl; T6WC9A brought not_queued.
definition-of-done: "With a merged and with a held entry and an unwritable outbox: edit, tick, archive, logbook and reject answer 200 with not_queued; Go test"
tags:
  - web
  - concurrency
blocked-by: []
related: []
follows: 01MADK9Y2KTFV58PSZNVJ4GSJ9
commits: []
created-at: 2026-12-22T14:44:35Z
updated-at: 2026-12-23T16:28:21Z
updated-by: Kinan
claimed-by: DZQ75T-3814805
claimed-at: 2026-12-23T16:22:43Z
outcome-what: "refsync records a write of ours that could not be queued (state dir, unqueued/<id>.json) and detached lets a file with that write's stamp and author through over the same waiting entry; same record when a merge rewrites the file but cannot replace the entry; a merge that ends at the teammate's text settles the entry before it touches the file; web not_queued text corrected; release note added"
outcome-why: "the first unqueued write moved the file's stamp past a merged or held entry, so the next write was refused with 409 and told the person to run 'jaira pull', which replaced the saved text"
outcome-resolves: "DoD 1: the second write answers 200 with not_queued for merged and held. DoD 2: the text says the next change queues all of it and can be held although nobody else wrote. DoD 3: foreign files and changed entries are still refused with StaleError. DoD 4: holds after a new web process, after jaira pull, after a failed entry replace and after a failed settle. Checked: concurrency (settle and write under the ticket lock), error paths (failed settle leaves file and entry untouched; a failure after it loses nothing, the ref holds the write), unusual input and permissions as in round 1. Targeted tests only, no full suite, per scope note."
review-summary: "none"
round: 2
back-from: critique
back-by: lane
back-count: 1
review-gaps: "Removed: test helper putFile in core/refsync/ticketmerge_test.go, a second copy of put + ticketPath in ticketstates_test.go; a hoisted variable in the same test. Left: production code unchanged, nothing dead or duplicated found; the two 'if same' blocks in mergeRefusedTicket (settle must come before the file write, the Sent report after it); the Store nil checks (the package does this elsewhere, a Syncer without a Store exists in tests); unwritableOutbox and denyQueue (two test packages, sharing needs a new one); older inline copies of put in ticketmerge_test.go, there before this change."
---

# Web board: a write on a held or merged ticket answers 409 when the outbox cannot be written

## Definition of Done

- [x] With a merged and with a held entry and an unwritable outbox: edit, tick, archive, logbook and reject answer 200 with not_queued; Go test
  proof: TestWebUnqueuedWriteOverAMergedOrHeldEntry (internal/cli/web_late_test.go): merged and held, outbox and outbox/tickets unwritable; edit, tick, archive, logbook, reject, move all 200 with not_queued
- [x] The text of web_late.go says what really happens to the next write; Go test that follows it
  proof: internal/cli/web_late.go Record text; TestWebNotQueuedAdviceOverAWaitingEntry follows it for nothing, merged and held
- [x] Protection stays: over a merged and over a held entry, a file somebody else wrote (a teammate's newer version put in place of ours after our unqueued write, ours restored over a queue entry that has changed since) is still refused with StaleError, with and without a remembered unqueued write; Go test in core/refsync
  proof: TestAForeignFileStaysRefusedBesideAnUnqueuedWrite (core/refsync/ticketmerge_test.go), with and without the record
- [x] It holds beyond one process and one push: the second write also answers 200 after 'jaira web' is restarted, 'jaira pull' leaves the saved text in the file, and a push that rewrites the file but cannot replace the queue entry does not bring the 409 back; Go test for each
  proof: TestAnUnqueuedWriteIsNotTakenForAStrangers (fresh Syncer, Pull), TestAMergeThatCannotReplaceTheEntryDoesNotRefuseTheNextWrite, TestAMergeThatCannotSettleTheEntryDoesNotRefuseTheNextWrite, TestWebUnqueuedWriteOverAMergedOrHeldEntry (new hub and jaira pull between the writes)

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Failing web test first, internal/cli/web_late_test.go: TestWebUnqueuedWriteOverAMergedOrHeldEntry. twoBoards + keepDone + hubOver, one board per state (merged: grace sets context, ada PATCHes goal; held: both set goal), one ticket per write in it: edit, tick, archive, logbook (ticket moved to done before the setup), reject, and move. Assert outbox.Pending really is Merged / has Held() before going on. Then an unwritable outbox, a first PATCH goal and the write itself: both want 200 and checkUnqueued. Run it for the outbox folder and for outbox/tickets. It must fail with 409 on the second write.
- [x] Test helper denyQueue(t, dir, sub) beside breakQueue in web_write_test.go: chmod 0555, repair func, t.Cleanup back to 0755, skip on Windows and as root (as core/project/worktree_test.go:383 does). breakQueue itself does not fit: it needs an empty tickets folder and hides the waiting entry.
- [x] Failing tests in core/refsync/ticketmerge_test.go on bothHold: after an unqueued write over a merged and over a held entry the next Mutate passes (only the queue error), also with a fresh Syncer on the same store; Pull leaves the file; then the refusals of definition-of-done item 3 as guards (they pass before the fix and must pass after it).
- [x] core/refsync/refsync.go, Record: when Remember or QueueBased fails and the waiting entry is an OpWrite, keep {over: that entry's Content, content: the bytes just written} as JSON in StateDir()/unqueued/<id>.json (beside 'replaced', outside the outbox). Written with ticket.WriteAtomic, best effort, nothing when Store is nil. Remove the file when a write is queued. The queue error is returned as before.
- [x] core/refsync/refsync.go, detached: only its last line changes. A stamp that differs from the merged or held entry also passes when the kept record's over equals e.Content and its updated-at and updated-by equal the file's. All checks before it (Past, ref state, older than the entry) stay in front. Say in the doc comment why this is no foreign write.
- [x] core/refsync/ticketmerge.go, mergeRefusedTicket: when Box.Replace fails after the merged file was written (path not empty), keep the same record for the merged bytes over e. Test: a queue entry whose ref has moved, only outbox/tickets unwritable, flush, then a write: no StaleError.
- [x] internal/cli/web_late.go, text of Record: replace 'that sends all of it' by: 'that queues all of it. It is then sent or held, and it can be held although nobody else wrote.' Keep the last sentence ('If it is held then, ...') word for word. No behaviour change there.
- [x] Test that follows that text, web_late_test.go: for nothing queued, a merged and a held entry: unqueued PATCH, repair, one more note answers 200; held: 'jaira resolve <id> --take-ours'; then grace fetches and has both the text and the note. Assert that the nothing-queued case is held, so the text's claim is pinned. For merged and held also follow the RecordFiled text once with reject: restore, pull, reject again, grace sees the reason.
- [x] core/release/notes/K5M5X2.md, one line: change the ticket again instead of running 'jaira pull' when a change could not be queued; the board no longer refuses it and no longer names pull.
- [x] Targeted run: go test ./core/refsync ./core/outbox, go test ./internal/cli -run 'Web|Merge|Held|Pull', go vet, gofmt on the changed files. No full suite before ZQGNKV is in feat/web-board. Commit code, note and ticket file together, push.

## Progress
- **2026-12-23 15:47 · Kinan** — decision (Kinan 2026-12-23, teamlead chat): start now, beside ZQGNKV and 815N4H, and merge into feat/web-board with the redesign, not as its own pull request.
- **2026-12-23 15:48 · Kinan** — Scope from the teamlead (2026-12-23), for every lane:
- First reproduce with a failing Go test, for the merged and for the held entry; then fix at the cause.
- The refusal in detached (core/refsync/refsync.go) protects another person's write from being overwritten. The fix must not weaken it: keep or add a test where somebody else really wrote in between, which must still be refused.
- Read every caller of detached, also those of the CLI and the terminal board, and what T6WC9A did with not_queued.
- EDH4T7 (the same kind of error in the CLI and the terminal board) is not part of this ticket. Note it if the fix changes something there.
- Go only. core/web/ui stays untouched.
- After optimize the dispatcher stops and reports; the full test round runs only once, after ZQGNKV has landed in feat/web-board. Until then run targeted tests.
- Temporary files: a subfolder named k5m5x2.
- **2026-12-23 16:00 · Kinan** — pre-process, reproduced on 7d0f28a4 with a throwaway probe (real hub, two clones, outbox chmod 0555, once the whole folder and once only outbox/tickets). The first write answers 200 with not_queued, the second 409 for edit, tick, archive, logbook, reject and also move, over a merged and over a held entry. The context says move answers 200: not so for a single move, it has the same cause.
- **2026-12-23 16:01 · Kinan** — Cause: detached takes a file whose stamp differs from a merged or held entry for a foreign one. A write of our own that could not be queued looks exactly like that, because nothing records it. So the fix records it, and the stamp rule stays.
Why on disk and not in memory: 'jaira pull' and a flush run in other processes and judge the file with the same detached (callers: CheckFresh, restore, mergeRefusedTicket). In memory only, a restart of 'jaira web' brings the 409 back and pull still replaces the typed text. The state folder is writable whenever a ticket can be written at all, the ticket locks live there.
Why bound to the entry's content: if a merge has changed the entry since, it holds a teammate's text the saved file lacks, and the file must be refused again.
Ruled out: letting every write pass while the outbox is unwritable (a foreign file would pass too, and the 409 comes back after the repair); trusting updated-by alone (the same person's file from another branch would pass).
- **2026-12-23 16:01 · Kinan** — Second hole, seen in 4 of 6 probe runs with only outbox/tickets unwritable: the push after a write merges, rewrites the ticket file, then cannot replace the queue entry. The next write is 409 again. That is what the step for mergeRefusedTicket is for. With both spots covered all probe writes answered 200, and go test ./core/refsync ./core/outbox was green with the prototype.
- **2026-12-23 16:01 · Kinan** — The text: with nothing queued, the next write after the repair was held in all 4 probe runs although nobody else wrote (CheckFresh finds no base for the unsent file and leases NoBase). After 'jaira resolve --take-ours' the other clone had the text and the note, for nothing queued, merged and held. Only the text is corrected, as the definition of done asks. Making that write go out unheld means keeping the lease and the base as well, which touches the protection against overwriting: left out on purpose, a ticket of its own if wanted.
- **2026-12-23 16:01 · Kinan** — Edges. Somebody else's write in between, whether file or entry: refused as before (item 3). Two processes: record and check run under the ticket's lock. Failure halfway: the record itself cannot be written, then the old refusal stands, nothing is lost. CRLF: only stamp, author and the entry's content are compared. Hand edit on top of the saved text: passes like one on the queued write, same stamp and author. Windows: chmod does not make a folder unwritable there, the tests skip. Empty or very large text, paths with spaces: nothing new. Permissions: this is the ticket. No heuristic beyond the stamp rule; if in doubt refuse.
EDH4T7: the CLI and the terminal board use the same Syncer, so their second write after a failed queueing is no longer refused either. Their exit code and message stay as they are, that is EDH4T7.
- **2026-12-23 16:01 · Kinan** — Not run in the probe, only read from the code: a restart of 'jaira web', 'jaira pull' over the saved text, and the refusal of a foreign file with a record present. The tests of items 3 and 4 have to prove them.
- **2026-12-23 16:13 · Kinan** — in-progress: the fix sits in refsync, so the CLI and the terminal board get it too (their write goes through the same Record and detached). That touches EDH4T7's case over a merged or held entry; their messages were not looked at or tested. Found while testing: stamps have second resolution, so a foreign file written in the same second as the entry passes the stamp rule; that was so before and is unchanged. Over a held entry, reject after restore stays held: the held line's own steps (restore, resolve --take-ours, reject again) send the reason.
- **2026-12-23 16:17 · Kinan** — critique, round 1: one finding, breaks definition of done 4.
- What: core/refsync/ticketmerge.go, mergeRefusedTicket. A push is refused, and the merge result is exactly the teammate's text ('same'). The file is rewritten, then Box.Settle(e) fails because outbox/tickets is unwritable. The next write gets StaleError and names 'jaira pull': the 409 is back.
- Reproduced on acbddb00 in core/refsync: bothHold; ada sets goal SAME; grace sets goal SAME and question more, sent; ada's outbox/tickets 0555; flush (failed, file rewritten); ada's next Mutate is a StaleError. No record is kept in this branch, and one would not help: detached refuses the ref's own bytes before it asks for the record.
- Change: in the 'same' case call Box.Settle(e) before Box.Remember and before the file write; the block that sets Sent stays where it is. If Settle fails, file and entry are both untouched and the next write passes. It has to be before Remember too, which marks the file as a past state. If the process dies after Settle, the ref already holds everything and the file is only behind it.
- Tried on a copy: the case above passes, go test ./core/refsync ./core/outbox is green.
- Add that case as a Go test beside TestAMergeThatCannotReplaceTheEntryDoesNotRefuseTheNextWrite.
- **2026-12-23 16:17 · Kinan** — critique, round 1: read and let stand.
- The record on disk, bound to the entry's content: stands on the pre-process note 'Why on disk and not in memory'. Its place beside 'replaced' in the state folder fits.
- The record keeps the whole text although only stamp and author are read: storing the two alone saves nothing in code.
- Record returns before keepUnqueued when git cannot name the ref (Repo.SHA). CheckFresh asks the same git moments earlier and refuses the write, so only a git failure between the two gets there; the old refusal then stands and nothing is lost.
- unwritableOutbox and denyQueue do the same in two test packages; sharing them would need a package of its own.
- **2026-12-23 16:22 · Kinan** — in-progress, round 2: critique finding fixed as described. mergeRefusedTicket settles a 'same' merge before Remember and the file write; new test was red before (StaleError naming pull), green after. Siblings read: the milestone merge already settles before it writes, the epic merge writes no file. If Remember or the file write now fails after the settle, the entry is gone while the report says failed; the ref already holds the write, so nothing is lost. Targeted tests only (refsync, outbox, cli -run Web|Merge|Held|Pull, vet, gofmt); no full suite.
- **2026-12-23 16:23 · Kinan** — critique, round 2: nothing left. The finding of round 1 is fixed in ab8594f4 as described, with its test.
- Let stand: Settle succeeds, then Remember fails (only outbox/past unwritable, probed). The entry is gone and the file is behind the ref, so the next write is refused and names 'jaira pull'. This is no case of definition of done 4: the file was not rewritten and no typed text is at stake, the ref already holds all of it. Probed: 'jaira pull' keeps the text, the write after it passes. The other order brings back the finding of round 1.
- Run: go test ./core/refsync -run 'TestAMerge|Unqueued', green. No full suite, per the scope note.
- **2026-12-23 16:28 · Kinan** — optimize: only a test helper folded, no behaviour change. go test ./core/refsync ./core/outbox, ./internal/cli -run 'Web|Merge|Held|Pull', vet and gofmt green. No full suite, per the scope note: the testing lane waits until ZQGNKV is in feat/web-board.
