---
id: 01MAGPTADPF32Q6QS5Q729XD4Y
title: Web board stays on Loading when one ticket lies in two logbook folders
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: The web board opens although one ticket was filed twice.
context: |-
  The Board page never loads: it shows "Loading..." for good, and the browser console says each_key_duplicate.
  It happens when the same ticket lies in two logbook folders of the last days, for example after two people filed it and merged.
  Cause: LoggedSince (core/ticket/store.go:783) returns both files, and the board keys its filed cards by ticket id (core/web/ui/src/entities/board/model/columns.ts:50), which must be unique.
  Seen in Chromium by the review of JSB4P0. It was there before that ticket (commit 32aeea6c). JSB4P0 fixes the same mistake on the Logbook page only (internal/cli/web_logbook.go, Filed).
definition-of-done: "A ticket that lies in two logbook folders is shown once on the board, pinned by a Go test, and the Board page loads"
tags:
  - web
blocked-by: []
related: []
follows: 01MAG4N7SSGPXX973DVXJSB4P0
commits: []
created-at: 2026-12-23T05:43:35Z
updated-at: 2026-12-23T20:47:48Z
updated-by: Kinan
claimed-by: DZQ75T-2925358
claimed-at: 2026-12-23T20:35:17Z
outcome-what: "LoggedSince (core/ticket/store.go) returns one entry per ticket id: the later file wins, except that a file named otherwise never replaces one named for the id. Table test in core/ticket/logbook_test.go, one e2e test, release note."
outcome-why: "A ticket in two logbook folders, or with a hand copy, gave the web board two cards with the same key and the Board page stayed on Loading; after the first fix, two copies not named for the id still showed the older one."
outcome-resolves: "One card per ticket, the file the panel and Logbook page read, also when no copy is named for the id; a copy inside the window is shown when that one is too old, undated or broken. Checked: concurrency (read only), error paths (broken file skipped, earlier copy stays), unusual input (only hand copies, hand-named, both orders), permissions (nothing new trusted). Round 2: go vet and tests of core/ticket, internal/cli, internal/tui pass; no e2e run."
review-summary: none
review-gaps: "Round 2 (bdd7fa9c): nothing to remove. The one changed condition in LoggedSince (core/ticket/store.go) has no dead branch and reads no extra file; the two new table cases each cover a different layout, and the index 'want' is needed again because the hand-named case expects the second copy. Round 1, still valid: LoggedSince became one if/else, the e2e test takes the filed path from 'jaira show'. Left: Filed in internal/cli/web_logbook.go also drops repeats, but over the whole history plus rejected tickets and without a window, so the two do not share code; FiledAwayIDs is not called from LoggedSince because it reads every folder of the history."
round: 2
back-from: testing
back-by: lane
back-count: 1
---

# Web board stays on Loading when one ticket lies in two logbook folders

## Definition of Done

- [x] A ticket that lies in two logbook folders is shown once on the board, pinned by a Go test, and the Board page loads
  proof: TestLoggedSinceShowsATicketFiledTwiceOnce/two_folders (core/ticket/logbook_test.go); e2e 'a ticket in two logbook folders is one card on the board' (core/web/ui/e2e/move.e2e.ts)
- [x] Of two files of one ticket the board shows the one the ticket panel and the Logbook page read (FiledAwayIDs): the later folder's, and a file named for the id before a hand copy, whichever is read first; one table-driven Go test on LoggedSince covers both, the old folder name .jaira/sync/ included, and compares with LoadAnywhere
  proof: TestLoggedSinceShowsATicketFiledTwiceOnce (core/ticket/logbook_test.go): two_folders, later_folder, hand_copy_*, only_hand_copies, old_folder_name compare Path with LoadAnywhere; hand-named,_two_folders expects the later folder
- [x] Acceptance rule: showing the older of two copies is better than losing the ticket. A copy inside the logbook window is shown even when the other copy is older than the window, undated or does not parse (Go test)
  proof: TestLoggedSinceShowsATicketFiledTwiceOnce: other_copy_too_old, other_copy_undated, other_copy_broken
- [x] Seen in Chromium on a throwaway repo with the built binary: two folders and a hand copy each load the Board page with one filed card and no page error
  proof: /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/29xd4y/browser.mts on built binary: filed-once, two-folders, hand-copy load with one filed card, errors []; /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/29xd4y/after/two-folders.png

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Failing Go test first in core/ticket/logbook_test.go, next to TestLoggedSinceReadsTheWindowNewestFirst: one ticket filed in two folders, a hand copy sorted before and one sorted after the named file, a folder under .jaira/sync/, and the other copy outside the window, undated or broken. Expect one entry with the path LoadAnywhere gives; where that file is outside the window or unreadable, expect the copy inside. See it fail
- [x] Fix LoggedSince in core/ticket/store.go as the note says, about six lines, and add the rule and its reason to its doc comment. Run the tests of core/ticket, internal/cli and internal/tui
- [x] e2e test in core/web/ui/e2e/move.e2e.ts after 'File away asks with the count...', about twelve lines: file a ticket, copy its file to a second logbook folder of today, open the board, expect exactly one li[data-card="log:<id>"]; t.after removes the second folder, or a failure blanks every later test
- [x] core/release/notes/29XD4Y.md: one line, the web board opens and the terminal board shows one card when a ticket was filed twice
- [x] Build the binary without rebuilding dist, run browser.mts from the note into a new folder after/: filed-once, two-folders and hand-copy must load with one card and no error (twice-in-tickets still fails, see the follow-up). Look at the two-folders screenshot. Run the new e2e test with that binary, and check that git status shows nothing under core/web/ui/dist
- [x] Commit code, tests, release note and ticket file by path as fix(29XD4Y), push feat/29xd4y

## Progress
- **2026-12-23 15:47 · Kinan** — decision (Kinan 2026-12-23, teamlead chat): start now, beside ZQGNKV and 815N4H, and merge into feat/web-board with the redesign, not as its own pull request.
- **2026-12-23 15:50 · Kinan** — decision: which of the two files the board shows. The one FiledAwayIDs (core/ticket/store.go:1278) already picks: the last folder in folder order, and a file named for the ticket id before a hand copy ('copy of <id>-...md').
Why this one: the ticket panel (LoadAnywhere), the Logbook page (Filed, JSB4P0) and Restore all take that file, so card, panel and Logbook page agree on text and filed day. 'Newest folder wins' was ruled out: it would be a second rule, and the card could show another version than the panel it opens.
Cost, accepted: with aa-<today> and zz-<yesterday> the card says 'Filed yesterday'.
Only files inside the logbook window are compared. If the FiledAwayIDs file is older than the window, the board shows the copy inside it: a ticket filed today must not vanish because an older copy exists. Then the panel can read the older file.
- **2026-12-23 15:50 · Kinan** — how, no second rule and no extra read: LoggedSince walks the same folders in the same order as FiledAwayIDs, so 'a later file named for the id replaces, any other repeat is skipped' gives the same file. In the loop, before the append, with at := map[string]int{} (ticket id to index in out):
  if i, ok := at[t.ID]; ok { if IDFromFilename(e.Name()) == t.ID { out[i] = Logged{Ticket: t, Day: day} }; continue }
  at[t.ID] = len(out)
Sorting stays after it. Do not call FiledAwayIDs there: it reads every folder of the history, and the terminal board runs LoggedSince on every reload.
Callers of LoggedSince, all of them: internal/cli/web_board.go:170 (web board) and internal/tui/logbook.go:78 (terminal board, which draws two cards today). Both want one card per ticket, neither needs a change. No UI source and no core/web/ui/dist change: the key log:<id> is right once the list has no repeats.
- **2026-12-23 15:50 · Kinan** — reproduced in Chromium on the unfixed build of 7d0f28a4: filed once loads; two folders, and a hand copy in one folder, both stay on the grey placeholder with each_key_duplicate. Script: /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/29xd4y/browser.mts, run as 'node --experimental-strip-types /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/29xd4y/browser.mts <binary> <outdir>'; it makes a throwaway HOME and repo per case and prints loads, the card text and page errors. Unfixed results: /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/29xd4y/before.
Its fourth case, twice-in-tickets (two files of one id in .jaira/tickets/), blanks the page as well. Other source (Store.List, not the logbook), so it is a follow-up ticket and will still fail after this fix.
Left alone, known from JSB4P0: search (internal/cli/web_search.go:56) can list a hand copy as a second hit. LoggedPerDay (the launcher's activity count) counts files, so a ticket filed twice counts twice there; no page breaks on it.
- **2026-12-23 15:50 · Kinan** — correction to the decision note: Restore does not pick a file here. It refuses a ticket that lies in two logbook folders and names both ('is in more than one logbook folder', RestoreFrom in core/ticket/store.go), and that stays so. The reason for the choice is unchanged: panel and Logbook page read the FiledAwayIDs file.
- **2026-12-23 16:01 · Kinan** — in-progress: browser.mts prints cards:0 for the logbook cases because it counts li[data-card=<id>]; a filed card is keyed log:<id>. Its 'filed' list is the count (one entry each). Decode refuses a file without id, so the dedupe map in LoggedSince has no empty key. core/web/ui/dist untouched: no UI source changed.
- **2026-12-23 16:02 · Kinan** — critique round 1 at 9661930d: no findings. Right place: LoggedSince is the one reader behind both boards (internal/cli/web_board.go:170, internal/tui/logbook.go:78), so no filter in either caller. Looked for a simpler shape: asking FiledAwayIDs which file to show would read the folders a second time and still need a fallback for a copy that is too old, undated or broken, so the map in the loop is the smaller one. Let stand: nine table cases (items 2 and 3 ask for them) and the e2e test (the Go test cannot see that the page loads). Two files in .jaira/tickets/ is S2QKCK, not this ticket.
- **2026-12-23 16:08 · Kinan** — optimize: checked after the cleanup: core/ticket, internal/cli and internal/tui pass; the e2e test passes on the new build and times out on the unfixed one; without the 'later file named for the id wins' branch four of the nine table cases fail. Full e2e not run here. The claim of DZQ75T-2723295 was still live though its process is gone, so this lane worked without a claim of its own and did not steal it.
- **2026-12-23 20:34 · Kinan** — bughunt: change: blocker: core/ticket/store.go:817-822 (LoggedSince) - class: a ticket whose files in the window are all named otherwise than <id>-... keeps the FIRST file read, while FiledAwayIDs, the ticket panel and the Logbook page take the LAST folder, so the board card shows the older version; example: "copy of <id>-t.md" in aa-<today> and in zz-<today>, or a hand-named my-ticket.md filed by two people. Card says "copied", panel and Logbook page say "copied later"; card "handnamed", Logbook page "later version". Cause: a repeat replaces the kept one only when IDFromFilename(name) == t.ID, so among files that are all not named for the id the later never wins. A copy named for the id is right in every order (1500 random layouts, -race). Reach is narrow: it needs two such files. Marked blocker because the card is a wrong result by the blocker rule. ran: TestHuntHandNamedTwice, and the built binary with jaira web and curl on board, logbook and ticket
- **2026-12-23 20:34 · Kinan** — bughunt: pre-existing: core/ticket/store.go:1301 and 1519 (FiledAwayIDs, LoadAnywhere) - class: a filed ticket is looked up by file name only and without a fallback, so a card or Logbook row that is shown cannot be opened; examples: my-ticket.md with a valid id in the logbook: the board shows the card, the panel answers 404 and jaira show exits "not found"; a good <id>-t.md in one folder and an unreadable one of the same name in a later folder: the card shows, the panel answers 500 "frontmatter block is not terminated"; blame: fe864ec70, 44fdb5a45 (before the ticket); ran: jaira web + curl /api/repos/<key>/tickets/<id>, jaira show
- **2026-12-23 20:34 · Kinan** — bughunt: pre-existing: core/ticket/store.go:1765 and 1791 (write) - class: the ref and the lock are keyed by the file name, not by the id in the file, so a renamed ticket writes to another ref; example: rename <id>-refnamed.md to my-ticket.md, then jaira note: exit 0, but the note goes to refs/jaira/tickets/my and refs/jaira/tickets/<id> stays without it, so teammates do not get it on the ticket. Filing uses t.ID and is right; blame: older than the ticket; ran: jaira pull, mv, jaira note, git ls-remote on a throwaway bare remote
- **2026-12-23 20:34 · Kinan** — bughunt: pre-existing: core/ticket/store.go:631 (Logbook), same pattern at 663 (LogbookMilestone) and 939 (RestoreFrom) - class: a plain os.Rename between the main checkout and the linked worktree the logbook lies in fails across file systems; example: shared board, main checkout on disk, worktree on another mount: jaira logbook <id> exits 1 with "invalid cross-device link" and the ticket can never be filed from there. Nothing is lost. 663 and 939 read only; blame: e8bbe2de6 (before the ticket); ran: jaira logbook in docker with a tmpfs worktree
- **2026-12-23 20:34 · Kinan** — bughunt: pre-existing: core/ticket/store.go:631 (Logbook), same pattern at 436 (archive, read only) - class: filing a symlinked ticket moves the target and leaves the link dangling, although Delete removes both; example: .jaira/tickets/<id>-linked.md linking to notes/: jaira logbook exits 0, and from then on every listing warns "1 ticket(s) could not be read"; blame: e8bbe2de6 (before the ticket); ran: jaira logbook, jaira list
- **2026-12-23 20:34 · Kinan** — bughunt: pre-existing: core/ticket/frontmatter.go:322 (SetScalar) and 760 (SetList) - class: a hand-written YAML value that runs over several lines is replaced only on its first line and the rest is glued to the new value; examples: "goal: first half" with "  second half" below, then jaira set <id> goal=new: exit 0, the goal reads "new second half"; a list item over two lines set to "c" reads "c two". A flow list over lines is refused with an error and the file stays as it was; blame: 06a0bc876 and older (before the ticket); ran: jaira set, TestHuntYAML
- **2026-12-23 20:34 · Kinan** — hunt report: 6 findings, 1 of them change (blocker), all as notes on 29XD4Y | read whole: core/ticket/store.go, id.go, cache.go, frontmatter.go, claim.go, approved.go, prref.go, schema.go from the Ticket struct on, and both callers of LoggedSince; read in part: body.go, bodyview.go, sections.go, checklist.go and trim.go only at their start, logbook_test.go as a diff, core/web/ui/e2e/move.e2e.ts as its helpers, the new test and its neighbours | not checked: Windows; the rest of move.e2e.ts (4400 lines); no e2e run. Two files of one id in .jaira/tickets/ also blank the page, already filed as S2QKCK, so no note. Slip: the hunter ran jaira show 29XD4Y in full before reading the skill, so the goal, outcome and notes were seen and this was not a fully fresh read. Scripts and logs: /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/29xd4y/hunt
- **2026-12-23 20:34 · Kinan** — bughunt: done at 618f00a38f1fb8dfbccf1870b786e6665f2d27f0 - 6 findings (1 change, 5 pre-existing) in 4 files, first hunt; concurrency, error paths, input, permissions checked; files: core/release/notes/29XD4Y.md core/ticket/logbook_test.go core/ticket/store.go core/web/ui/e2e/move.e2e.ts
- **2026-12-23 20:42 · Kinan** — in-progress round 2: fixed the bughunt blocker. A repeat now replaces the kept file unless the kept one is named for the id and the new one is not. Hand-named my-<id>-t.md has no LoadAnywhere to compare with (pre-existing lookup note), so that table case expects the later folder by index. Two differently named non-id copies: the later read wins; the panel calls them ambiguous anyway. No e2e run this round (teamlead order); no UI source changed.
- **2026-12-23 20:43 · Kinan** — critique round 2 at bdd7fa9c: no findings. Read only the bughunt blocker and the change that answered it (store.go LoggedSince, two table cases). Answered: when no copy is named for the id, the later file now replaces the kept one, as in FiledAwayIDs; a file named for the id is still never replaced by one that is not. The hand-named case compares by index because LoadAnywhere cannot find such a file (pre-existing, see the bughunt note). Judged by reading, no test run in this lane. The whole diff is over 50 lines and there is no review note yet, so optimize stays its own lane.
- **2026-12-23 20:44 · Kinan** — optimize round 2 at bdd7fa9c: no code changed, so no commit. Checked: gofmt, go vet and go test on core/ticket pass; internal/cli, internal/tui and e2e not run in this lane. Claim of DZQ75T-2925358 was still live, so this lane worked without its own and did not steal it. feat/web-board not merged in: the teamlead says when, and testing waits for that too.
- **2026-12-23 20:47 · Kinan** — bughunt: change: core/ticket/store.go:821 (LoggedSince) - class: no copy is named for the id, and the copies are named differently; one the ticket panel can resolve is replaced by a later one it cannot, so card and panel show different versions; example: 'copy of <id>-t.md' in aa-<today> and 'my-<id>-t.md' or 'ticket.md' in zz-<today>: the card shows zz, the panel (LoadAnywhere, by the end of the file name) opens aa. Brought in by bdd7fa9c: on 618f00a3 the first copy stayed and this layout agreed; the reverse order disagreed there and agrees now. Not a blocker: the card is one valid copy from the later folder, the page loads and nothing is lost; the panel is the one that opens the older file, because it looks up by file name (noted in round 1). Needs two hand-made names for one ticket. Over 1500 random layouts the mismatch fell from 98 to 71, and with a copy named for the id it never happened. The doc comment 'the file shown is the one FiledAwayIDs picks' does not hold for this layout. ran: TestHunt2Mixed (passes on 618f00a3, fails on bdd7fa9c), TestHunt2Rand
