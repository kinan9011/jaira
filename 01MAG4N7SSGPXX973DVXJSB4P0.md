---
id: 01MAG4N7SSGPXX973DVXJSB4P0
title: "Web board redesign: logbook page, and File away for all finished tickets"
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: "A person can see what was finished or rejected, by day, and bring a ticket back."
context: |-
  The sidebar links to a Logbook page that only says "is coming" (app/App.svelte:272), and the header tells people to run `jaira logbook --all` in a terminal (widgets/header/ui/Header.svelte:71).
  New: tickets grouped by day with how each ended and Restore, and a File away button on the last lane.
  Read Main 136, 199-201, 848-851.
  Decided by Kinan (2026-12-23): File away asks once, with the count, because there is no Undo.
  Server: Restore and filing exist per ticket only (core/web/write.go). Needed: a list endpoint, and one that files the whole last lane.
  Reuse what `jaira logbook --all` does (internal/cli/logbook.go); do not write a second version of it.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "GET /api/repos/{repo}/logbook lists filed, archived and rejected tickets with day, who and reason (Go test)"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:14Z
updated-at: 2026-12-23T04:50:24Z
updated-by: Kinan
claimed-by: DZQ75T-3054497
claimed-at: 2026-12-23T03:55:18Z
outcome-what: "Web board: a Logbook page (tickets off the board by day, Restore) and File away for the whole last lane, from the lane header and the 'N to file' chip; two API endpoints behind them. Critique round 1 fixed: left tickets are found by asking the store, a reject reason keeps its commas, one shown rule for board and File away, one File away handler in App"
outcome-why: "The Logbook link said 'is coming' and filing needed 'jaira logbook --all' in a terminal"
outcome-resolves: "The page lists finished and rejected tickets by day and brings one back; File away asks once with the count, files exactly the counted tickets and names every kept or left one, also when an after-done step names its handle. Checked: unusual input (handle in step text, commas in reason, unknown id, load error put into kept); concurrency (ticket left lane or board between question and answer is named); error paths and permissions unchanged by this round"
review-summary: none
round: 2
back-from: critique
back-by: lane
back-count: 1
review-gaps: "Removed: the second full read of every filed ticket on each logbook load (LoadHeader already decodes the rejection); the separate entry builder for a ticket rejected on its ref (logbookEntry takes the place now); a second copy of the yyyy-mm-dd day code (shared/lib/time.ts localDay, used by filter.ts and the logbook); a slice(-6) in place of handleOf; in the File away dialog a once-used text helper, an h2 rule equal to the global one, and the key and close guard for a second question that a modal dialog cannot get. Left: the sort in byDay, though the server already sorts, because it is pinned by a unit test; the logbook page's own .sheet/.set styles (critique let them stand); rejection() in web_source.go still reads the file twice for the epic list and the panel, which was there before; dayLabel beside filedDay in card.ts, which differ (relative day and year against a short badge)."
hunt-verdict: "fail: bughunt done at bff95599, 6 change findings (1 blocker: a repository under a folder named archive shows every filed ticket as archived with the wrong day, web_logbook.go:46), 0 pre-existing"
test-verdict: "pass: at bff95599 go vet and full go test -race -count=1 RC=0, npm test RC=0, dist rebuilt with no diff, e2e 156/156 Chromium and Firefox; DoD 1-6 and 8-12 checked in tree and tests, 7 (seen by a person) left open; scratch board: file, list, restore work, 400/404/409 and unwritable logbook leave the ticket in place, two web writers file 20 tickets once, web plus CLI leaves one copy each (noisy kept lines, edge note); third-party notices check not run (no Go on host, no dependency files changed)"
---

# Web board redesign: logbook page, and File away for all finished tickets

## Definition of Done

- [x] GET /api/repos/{repo}/logbook lists filed, archived and rejected tickets with day, who and reason (Go test)
  proof: internal/cli/web_logbook_test.go TestWebListsTheLogbook, TestWebListsATicketRejectedOnItsRef
- [x] One endpoint files the last lane as jaira logbook --all does and names the tickets it kept (Go test)
  proof: internal/cli/web_logbook_test.go TestWebFilesTheCountedTicketsOfTheLastLane; core/edit/file.go LogbookLane shared with internal/cli/logbook.go
- [x] The page is grouped by day, Restore works, and an empty logbook says so
  proof: core/web/ui/src/pages/logbook/ui/LogbookPage.svelte; model/list.test.ts; e2e 'File away asks with the count...' and 'an empty logbook says so'
- [x] File away is on the last lane; the terminal hint in the header is gone
  proof: widgets/board/ui/Board.svelte File away button, Header.svelte chip; e2e 'the "to file" chip asks the same question and names no command'
- [x] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: npm test 324/324; e2e 156/156 Chromium and Firefox; go test ./... exit 0; dist rebuilt; core/release/notes/JSB4P0.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md Header, Board and Logbook view paragraphs, API tables
- [ ] seen by a person: file all, open the logbook, restore one
- [x] File away asks once and names the count; the message afterwards names the tickets that were kept and links to the logbook (decision Kinan 2026-12-23)
  proof: features/file-away/ui/FileAwayDialog.svelte; e2e 'File away asks with the count, files all but a held one, and the logbook restores'
- [x] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
  proof: e2e 156/156 Chromium and Firefox, no existing check dropped; header chip and filed cards under Done stay
- [x] File away files exactly the tickets its question counted: one that left the lane meanwhile is named and not filed, one that arrived meanwhile stays, tickets on their ref only and tickets of another board are never counted or filed, and a second identical request files nothing (Go test)
  proof: internal/cli/web_logbook_test.go TestWebFilesTheCountedTicketsOfTheLastLane, TestWebFilesAndRestoresOnASharedBoard
- [x] The list endpoint handles, each pinned by a Go test: an empty logbook, a folder without a date, a milestone file, a file that does not parse, the same ticket on the board and filed, a duplicate, an obsolete and a wontfix rejection, and a ticket rejected on its ref (listed, no Restore)
  proof: internal/cli/web_logbook_test.go TestWebListsTheLogbook, TestWebListsATicketRejectedOnItsRef
- [x] acceptance rule: leaving a ticket on the board is the lesser mistake than filing one the person was not asked about
  proof: files only the ids counted at the question (features/file-away/model/form.svelte.ts snapshot; TestWebFilesTheCountedTicketsOfTheLastLane)

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] COMMIT 1, server only. Failing Go tests first, in a new internal/cli/web_logbook_test.go on newWriteBoard/twoBoards (web_write_test.go, web_places_test.go), for both endpoints and every edge named in the definition of done
- [x] core/ticket/trim.go: FileLane takes one more parameter, only func(*Ticket) bool (nil files all), applied where filesInLane lists the lane, so before the after-done check and the commit stamp. Pass nil in core/lane/settle.go and the tests in core/ticket
- [x] core/edit/file.go: move the body of logbookAll (terminal lane or refusal not_terminal, FileLane with StampCommits, PartialError kept apart as the tickets left behind) into edit.LogbookLane(s, lanes, folder, only). internal/cli/logbook.go calls it with only=nil and keeps its printing; holdcap_test.go stays green unchanged
- [x] core/web/logbook.go, built like roadmap.go: a Logbook interface on web.Handle (nil answers 404), GET and POST /api/repos/{repo}/logbook, registered in hub.go. GET answers {tickets:[{id,handle,title,place,day,by,kind,why}]}, newest day first, [] when empty. POST takes {board, ids}, both the shown board and the tickets the question counted; empty ids is 400, an unknown board 404. It answers {lane, filed:[{id,handle,title}], kept:[text]} plus queued, unqueued, not_queued and push_error, with one push after the batch as in moveMany
- [x] internal/cli/web_logbook.go: the list from FiledAwayIDs, LoadHeader, LogbookFolderDay and rejection(), plus RejectedOffBoard after a List. Day and who: logbook = folder date and updated_by; rejected = rejected-at and rejected-by; archived = updated_at and updated_by. Set Logbook in openWebRepo (web_board.go)
- [x] internal/cli/web_logbook.go: filing under w.begin() through edit.LogbookLane with only = this board and these ids; kept holds the after-done refusals, the tickets left behind with their reason, and one line per asked id that is neither filed nor named there ('X is no longer in done')
- [x] Test on a board with a remote: file the lane, then POST tickets/{id}/restore brings one back; go vet, go test for core/ticket, core/edit, core/lane, core/web, internal/cli, then the full suite under go.lock
- [x] Two rows in the Writes and Board tables of docs/superpowers/specs/2026-12-19-web-board-design.md and core/release/notes/JSB4P0.md with the API line; commit 1 with code, tests, spec, note and ticket file; push
- [x] WAIT until 44VTZY is merged into origin/feat/web-board, then merge that into this branch and read its control classes in app/styles.css. Nothing below starts before; nothing is taken from origin/feat/44vtzy itself
- [x] COMMIT 2, page. Unit tests first for the pure parts: grouping by day with Today, Yesterday, date with year, 'No date' last (day strings read as local dates, never as UTC), the line that says how a ticket ended, and which tickets of the last lane File away counts
- [x] pages/logbook, wired into App.svelte in place of 'is coming': loading, error, empty and unopenable-repo states; createShown as in RoadmapPage, read again on every live board change; Main 199-201 with .page, .narrow, .sheet, .set. No Restore on a ticket rejected on its ref: say why instead
- [x] Restore through post() of features/edit-ticket (export it, busyOf and refusalOf), so queue warnings keep working; a refusal shows in its row; success says 'X is back on the board' with Open, which goes to the ticket's own board
- [x] features/file-away: one dialog, opened by module state as epicForm is, holding a snapshot of repo, board, lane and ids. It asks 'File away N finished tickets?', says how many of them the filter hides, and that there is no undo; the button is off while a ticket in it has unsaved text, naming it. The same dialog then shows N filed, the kept tickets with their reasons, a push failure, and a link to the logbook
- [x] widgets/board/ui/Board.svelte: File away in the header of the first terminal lane while it holds a ticket this clone can file. Header.svelte: the 'N to file' chip stays from ten tickets on, but opens the same question instead of naming the terminal command
- [x] e2e in e2e/move.e2e.ts: cancel files nothing; confirm files all but one with an open after-done step and names it; the link opens the logbook; Restore puts the ticket back; empty logbook; the chip opens the question and no 'jaira logbook --all' is on the page; a reason holding HTML is drawn as text
- [x] Look at it with playwright against a throwaway board, light and dark, 1440 and 390px, beside board.css; keyboard and focus in the dialog
- [x] Spec: Header, Board, sidebar links and a new Logbook view paragraph; user lines in core/release/notes/JSB4P0.md; rebuild core/web/ui/dist, then the binary; npm test, npm run e2e in Chromium and Firefox, go test ./...; commit 2; push

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. File away: there is no Undo and Restore works one ticket at a time, so the button asks first. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 00:42 · Kinan** — decision (teamlead 2026-12-23): started beside 44VTZY and before XE0N4S, because Kinan asked for parallel work. Server endpoints and Go tests first; the page is styled after 44VTZY is in feat/web-board. File away goes on the last lane's header as it is then; whoever merges second takes the other in.
- **2026-12-23 00:46 · Kinan** — Why the plan looks like this (pre-process).
- 'jaira logbook --all' files by lane id across every board: a ticket of board 'two' in done goes too. The page shows one board and asks with a count, and there is no undo. So the page sends the board and the counted ids, and the shared sweep gets a filter. The command itself keeps filing all boards.
- Rejected: a loop over edit.Logbook per ticket. It would be the second version of the sweep the ticket forbids (order, after-done holds, leftovers).
- Rejected: a skip signal returned by FileLane's prepare. The after-done check runs before prepare, so tickets of another board would be named as kept.
- File away ignores the board filter and files the whole lane, as its name says; the question tells how many of them the filter hides.
- An archived ticket stores no archive date and no archiver. updated_at and updated_by are what archiving stamps last, so they stand in. A logbook folder holds initials only, so the name comes from updated_by as well; old files without it show no name.
- A ticket rejected on its ref has no file here, so edit.Restore refuses it: listed without Restore.
- Filed milestones are left out of the list: the ticket asks for tickets, and the page has no restore for them. 'jaira logbook' still lists them.
- A file that does not parse is skipped without a word, as the board, the search and the epic list do today.
- The design has no way to open a ticket from the logbook page, so rows do not open one. The search and the board still do.
- ZQGNKV owns the toast. Until then the result shows in the File away dialog. S95K9J owns the header and XE0N4S the lanes: the change there is one button each.
- **2026-12-23 00:46 · Kinan** — Claim: this lane did not take the claim. 'jaira claim' said DZQ75T-3315255 held it for 2 minutes; that shell is gone and the ticket had no writes since the move into this lane, so it is most likely the dispatcher's own claim. Not stolen.
- **2026-12-23 00:54 · Kinan** — Commit 1 (server, plan 1-8) is done; go test ./... green. Next: plan 9, wait for 44VTZY in origin/feat/web-board, then the page. For the page: POST /logbook takes full ticket ids; 'kept' also carries the board's unreadable and duplicate-file lines, as jaira logbook --all prints them, so a list of kept lines can be longer than count minus filed; place 'ref' means no Restore. Old quirk, not changed: POST tickets/{id}/restore on a ticket rejected on its ref answers 404 '. is not in the archive' (core/edit/file.go Restore: empty path equals the missing map entry).
- **2026-12-23 03:53 · Kinan** — Page done. Looked at it in Chromium light/dark, 1440/390px against board.css. Small points for others: (1) the File away button sits in the lane header, so a filter that hides every card of Done turns the lane thin and the button goes with it; the chip (10+) still asks. (2) the header filter box shows on the Logbook page and does nothing there (as on Roadmap): S95K9J owns the header. (3) e2e: earlier tests register a second repository, so a new test must call home() first. (4) kept lines are the CLI's wording and name 'jaira dod' commands.
- **2026-12-23 03:55 · Kinan** — critique round 1, four findings to change:
1. internal/cli/web_logbook.go FileAway decides whether an asked ticket is named by searching its handle in the joined kept text. An open after-done step "close 4D5BRZ" on a held ticket hides that 4D5BRZ left the lane: it is neither filed nor named (breaks the "is named and not filed" criterion; proven with a throwaway test). Do not match prose: for each asked id not in res.Filed, load it from the store and add "is no longer in <lane>" when it is missing, has no file here, or its lane or board is another one.
2. core/web/ui/src/pages/logbook/model/list.ts how() runs .replace(/,(?=$|:)/, '') over the line with the person's reason in it: why "too big, slow," loses its last comma, "same as foo,: bar" loses one too. Build the head without a stray comma (add the comma after "won't fix" only when there is a name) and drop the regex.
3. core/web/ui/src/features/file-away/model/count.ts writes the shown/hidden rule of entities/board/model/columns.ts a second time, in a shorter form that holds only for a terminal lane. Take the rule out of columns() as one exported function (lane, ticket, show) and use it in both places.
4. core/web/ui/src/app/App.svelte has the same onfile lambda twice (Header and BoardPage). Make it one function, as newEpic is, and pass that.
Test for 1: a held ticket whose after-done step names the handle of an asked ticket that left the lane. Test for 2: a won't-fix reason ending in a comma, with a name.
Read and let stand: one shared sweep with a filter (pre-process note), kept lines in the CLI's wording and the board's unreadable files among them (note 00:54, 03:53), the button leaving with a thin lane (note 03:53), result in the dialog until ZQGNKV has the toast, file-away importing draftsOf from edit-ticket, the page's own .sheet/.set styles.
- **2026-12-23 04:01 · Kinan** — critique round 1, all four fixed. (1) FileAway now asks the store about each asked id that was not filed, never the kept text; a load error other than not-found is put into kept with its text, so no id is silent even if that repeats a problem line. (2) how() builds the head without a stray comma, regex gone. (3) isShown() in entities/board columns is the one shown rule; count.ts imports the model file directly, because the slice index pulls view.svelte.ts, which node --test cannot load. (4) App.svelte askFile(). Claim was held by another shell (DZQ75T-3054497, moments old, likely the dispatcher's); not stolen.
- **2026-12-23 04:02 · Kinan** — critique round 2: all four round 1 findings are answered in c5c578f4, nothing new. Read only that fix. Checked behind finding 1: Store.FileLane gives every ticket still in the lane a kept or problem line, so asking the store about the rest leaves no asked id silent; the new test step names the handles of both tickets that left.
- **2026-12-23 04:19 · Kinan** — optimize: one edge differs after the single read: a rejected-at written by hand as a plain date is now read as that day, before it showed No date. jaira itself always writes a full time. Checks on this change: go test ./... exit 0, npm test 324/324, e2e 156/156 in Chromium; Firefox not run in this lane.
- **2026-12-23 04:23 · Kinan** — bughunt: change: blocker: internal/cli/web_logbook.go:46 (link.PlaceOf, core/link/link.go:209) - class: the place is read by looking for "/archive/" anywhere in the absolute path, so on a board whose repository lies under any folder named archive every logbook ticket counts as archived; example: repo at <x>/archive/board, ticket in .jaira/logbook/al-20261001/ is listed as place archive, day 2026-12-23 (its last change) instead of 2026-10-01, and the page says "Archived by ada" instead of "Done, filed by ada". Same helper, older callers: core/link/link.go:299, internal/cli/web_source.go:259, internal/cli/web_search.go:78. PlaceOf itself is older; the wrong day and wording on the Logbook page come from this new call; ran: scratch Go test, GET /logbook answered [Old|archive|2026-12-23|ada]
- **2026-12-23 04:23 · Kinan** — bughunt: change: internal/cli/web_logbook.go:121-132 - class: the check after the sweep judges a ticket by another view than the sweep did, so kept is silent or false; example 1: the file here says done but its ref was moved back to todo and fetched while the question was open: List uses the ref (not in the lane), Load uses the file (still done), so the answer is filed [] kept [] and the dialog says "0 filed" with no word about the ticket; example 2: ids given as handle (the short id, which the ticket routes accept) are compared with == to the full id: the answer is "0FRMBM is no longer in done" while it stands in done; ran: scratch Go tests with two clones and with a handle
- **2026-12-23 04:23 · Kinan** — bughunt: change: internal/cli/web_logbook.go:109-111 (shown under "Kept on the board:" in FileAwayDialog.svelte:48) - class: every reading problem of the whole store is put into kept, also for tickets nobody asked about or that are on another board; example: one ticket asked and filed, kept still holds "01ARZ3...-broken.md: file does not begin with ---" and "KGANV4 is on the board as ... and also filed away ...", neither of them asked for; ran: scratch Go test, POST /logbook with one id
- **2026-12-23 04:23 · Kinan** — bughunt: change: core/web/ui/src/features/file-away/ui/FileAwayDialog.svelte:45,65 - class: the dialog can be left while the request runs (Cancel stays enabled when busy, Esc closes too) and nothing is aborted; example: File away on many tickets, then Cancel before the answer: the server files them all the same, and the dialog that would show the kept tickets, a failed push or an error is unmounted, so the person believes it was cancelled; read: onclose sets fileAway.ask = null, App.svelte:324 unmounts, file() has no abort and writes only into the gone component. The wait is real: deriving commits costs about 0.1 s per ticket in this repository, plus the push
- **2026-12-23 04:23 · Kinan** — bughunt: change: internal/cli/web_logbook.go:48-54 and core/web/ui/src/pages/logbook/ui/LogbookPage.svelte:71 - class: RejectedOffBoard also returns rejected tickets that do have a file under .jaira/tickets/ (store.go List: pulled in before the rejection came), and all of them are listed as place ref; example: a ticket file here carrying rejected-kind wontfix is shown with "Its file is not on this computer", which is false; ran: scratch Go test, listed as [Leftover|ref|2026-10-04|grace|wontfix|no] with the file in tickets/
- **2026-12-23 04:23 · Kinan** — bughunt: change: internal/cli/web_board.go:47 (WatchDirs) and :257 (Scan) - class: .jaira/archive is neither watched nor in the fingerprint, though the new Logbook page lists it and rereads only on a change event; example: a git pull brings an archived ticket that was not on this board: the open Logbook page does not show it until something else changes or the page is opened again; ran: scratch Go test, Scan fingerprint the same before and after a file appeared in archive/ while GET /logbook listed it
- **2026-12-23 04:24 · Kinan** — hunt report: 6 findings, all change, 1 blocker, 0 pre-existing, as notes on JSB4P0 | read whole: core/edit/file.go, core/lane/settle.go, core/ticket/trim.go and the filing, listing and restore parts of store.go, core/web/logbook.go, hub.go, internal/cli/logbook.go, web_board.go, web_logbook.go, web_late.go, and the UI sources of file-away, logbook, board page, board, header, App, filter, time; tests, the design doc and move.e2e.ts only around the logbook; the built dist files not read | not checked: the Cancel finding was read, not run in a browser; two logbook files with the same id in the frontmatter but another file name (a hand copy "copy of ...") come back as two entries with one id, and what the keyed list on the page does with that was not tried
- **2026-12-23 04:24 · Kinan** — bughunt: done at bff95599 - 6 findings (6 change, 0 pre-existing) in 20 modules, first hunt; concurrency, error paths, input, permissions checked; files: core/edit/file.go core/lane/settle.go core/release/notes/JSB4P0.md core/ticket/afterdone_test.go core/ticket/trim.go core/ticket/trim_test.go core/web/hub.go core/web/logbook.go core/web/ui/dist/assets/index-BF7iI06A.js core/web/ui/dist/assets/index-BQUCazc4.css core/web/ui/dist/assets/index-BU_MRXBC.js core/web/ui/dist/assets/index-CrwqXCK8.css core/web/ui/dist/assets/index-Crx3Tva2.css core/web/ui/dist/assets/index-IYgk-fi5.js core/web/ui/dist/index.html core/web/ui/e2e/move.e2e.ts core/web/ui/src/app/App.svelte core/web/ui/src/entities/board/model/columns.ts core/web/ui/src/features/edit-ticket/index.ts core/web/ui/src/features/file-away/api/file.ts core/web/ui/src/features/file-away/index.ts core/web/ui/src/features/file-away/model/count.test.ts core/web/ui/src/features/file-away/model/count.ts core/web/ui/src/features/file-away/model/form.svelte.ts core/web/ui/src/features/file-away/ui/FileAwayDialog.svelte core/web/ui/src/features/filter-tickets/model/filter.ts core/web/ui/src/pages/board/ui/BoardPage.svelte core/web/ui/src/pages/logbook/api/logbook.ts core/web/ui/src/pages/logbook/index.ts core/web/ui/src/pages/logbook/model/list.test.ts core/web/ui/src/pages/logbook/model/list.ts core/web/ui/src/pages/logbook/ui/LogbookPage.svelte core/web/ui/src/shared/lib/time.ts core/web/ui/src/widgets/board/ui/Board.svelte core/web/ui/src/widgets/header/ui/Header.svelte docs/superpowers/specs/2026-12-19-web-board-design.md internal/cli/logbook.go internal/cli/web_board.go internal/cli/web_logbook.go internal/cli/web_logbook_test.go
- **2026-12-23 04:30 · Kinan** — testing: note: edge: class: a File away that races 'jaira logbook --all' in another process lists tickets the other one filed as load errors in kept; example: 20 counted, web filed 13, kept holds 'REVFB8: REVFB8: ticket: not found' although each ticket is filed exactly once, nothing lost; fix: in internal/cli/web_logbook.go treat a not-found line of the sweep as 'is no longer in done' (same function as the bughunt kept findings)
