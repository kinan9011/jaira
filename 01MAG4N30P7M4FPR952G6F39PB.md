---
id: 01MAG4N30P7M4FPR952G6F39PB
title: "Web board redesign: Epics page and Create epic dialog"
status: critique
ready: true
creator: Kinan
assignee: Kinan
goal: A person creates an epic from any page and sees at a glance how far each one is.
context: |-
  On the Epics page each ticket takes several lines, and the create form is inline and asks for a short name to type in the terminal.
  New: one line per ticket, a progress meter and Close/Reopen in the epic header, and a Create epic dialog with name and goal. The short name is derived from the name and shown under the field.
  Code: pages/epics, widgets/epic-list, widgets/unassigned-list, features/create-epic, features/filter-tickets/ui.
  Read Main 164-178, 284-286, 763-769, 822 and board.css 206-217.
  Known bug to fix here, found in the review of PKKCQJ: an active filter hides an epic just created (pages/epics/ui/EpicsPage.svelte:68).
  Decided by Kinan (2026-12-23): the design shows "An agent is writing the tickets", which jaira cannot know. Say "No tickets yet. Your teamlead proposes them."
  Decided by Kinan (2026-12-23): the design has no filter bar here; move today's filters into a Filters popover.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: The dialog opens with n and from the header; a taken name shows the refusal and keeps the text
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:09Z
updated-at: 2026-12-23T07:03:54.001Z
updated-by: Kinan
claimed-by: DZQ75T-3542945
claimed-at: 2026-12-23T06:39:21Z
outcome-what: "Epics page redone: two columns, one sheet per epic with meter and one line per ticket, x instead of Remove, one Filters menu with removable chips. Create epic is a dialog over any page (header button, n): name and goal, short name derived and shown; a created epic stays visible under a filter until the filter changes. Round 2: the dialog keeps the focus while writing and after a refusal, the Filters menu opens under its button, removing a chip or filter keeps the focus, a typed short name is repaired and shown like a derived one, help says filed tickets cannot be dragged."
outcome-why: "Tickets took several lines, the create form was inline and asked for a terminal short name, and an active filter hid an epic just created."
outcome-resolves: "Every definition-of-done item except 9 (seen by a person) is met and named in its proof. Look at: light, dark, phone width, one drag between epics. Choices to know: n on the Roadmap with a [+] selected still starts a milestone; on a phone the assignee and the archive mark of rejected/unfinished rows are only in the row tooltip and screen-reader text; S95K9J is not in the umbrella yet, so Popover.svelte and Icon.svelte come from its branch, Popover now with an extra align prop (keep that version at the merge). Self-check: concurrency (dialog sends once, repo fixed at opening, loads ordered), error paths (no remote, taken, network, refused drag), unusual input (short-name table, 300-char title, 40 tickets), permissions (no new server endpoint; name validated server-side, text rendered as text)."
review-summary: |-
  1. core/web/ui/src/features/create-epic/ui/CreateEpicDialog.svelte: pressing Create epic disables the focused button, the focus falls to the page, and page keys work under the open dialog. Seen in Chromium: S during the write goes to Settings, L after a refusal goes to the Roadmap. features/move-ticket/ui/MoveDialog.svelte:24-32 already solves this: an effect on busy gives the focus back to the dialog, which has tabindex="-1". Do the same, and press S during the held write in the e2e.
  2. core/web/ui/src/shared/ui/Popover.svelte: it aligns right edges, but the Epics Filters button sits at the left. At 1440px the menu opens at x=8, over the sidebar, while its button is at x=260. Add an optional prop that aligns the left edges (left = b.left, kept inside the window) and set it in FiltersMenu.svelte. The default stays, so the board's menu from S95K9J does not change; at the merge keep the version with the prop.
  3. core/web/ui/src/features/filter-tickets/ui/FiltersMenu.svelte: removing a chip by keyboard drops the focus to the page. FilterChips.svelte on origin/feat/s95k9j has remove(i): focus the chip that moved up, else Clear all. Do it that way; when the last chip goes, Clear all goes too, so focus the Filters button.
  4. core/web/ui/src/features/create-epic/ui/CreateEpicDialog.svelte: `filed` is a second, untested copy of the server's name rule beside model/name.ts. Drop it: short = derived || shortName(typed) || typed.trim(), send short, use short in the "taken" text and in oncreated, and show "Short name: ..." for a typed name too, so what is shown is what is written. A name shortName cannot repair still reaches the server, which says why.
  5. internal/cli/web.go: the new help text lost that a filed ticket (logbook, archive) opens but cannot be dragged. That still holds (UnassignedList.svelte); add the clause where the help lists the places.
round: 2
back-from: critique
back-by: lane
back-count: 1
---

# Web board redesign: Epics page and Create epic dialog

## Definition of Done

- [x] The dialog opens with n and from the header; a taken name shows the refusal and keeps the text
  proof: e2e 'n and the header open Create epic, and nothing typed is lost'
- [x] The buttons say Create epic
  proof: CreateEpicDialog.svelte button and Header.svelte say Create epic; same e2e finds them by that name
- [x] Ticket rows, meter, drag between epics, the x and Show closed work
  proof: e2e 'the Epics page: one line a ticket, drag, x, meter, close, edit' (Chromium and Firefox)
- [x] Edit, epic text, external keys, sync status, counted-through follow-ups and filters are still there
  proof: e2e 'the Epics page: ...' (Edit, Text, JIRA-9 link, Last sync, via button) and 'the Filters menu narrows the Epics page'
- [x] A new epic is visible although a filter is active (e2e)
  proof: e2e 'a created epic stays under a filter until the person changes it'
- [x] An epic without tickets says that the teamlead proposes them
  proof: widgets/epic-list/ui/EpicList.svelte drophint; e2e 'n and the header open Create epic'
- [x] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: npm test 323/323, npm run e2e Chromium 162/162, go test ./... exit 0; dist rebuilt; core/release/notes/6F39PB.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md: Header, Epics view, Create epic, key n
- [ ] seen by a person: light, dark, phone width, one drag between epics
- [x] An empty epic says: No tickets yet. Your teamlead proposes them. (decision Kinan 2026-12-23)
  proof: EpicList.svelte text; e2e 'n and the header open Create epic'
- [x] The epic filters sit in one Filters menu, as on the board (decision Kinan 2026-12-23)
  proof: features/filter-tickets/ui/FiltersMenu.svelte; e2e 'the Filters menu narrows the Epics page'
- [x] The short name is derived from the name and shown under the field; if it is taken, the dialog says so and keeps the text (decision Kinan 2026-12-23)
  proof: CreateEpicDialog.svelte Short name line; e2e 'n and the header open Create epic' (pay-later taken)
- [x] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
  proof: full Chromium e2e 162/162 with today's tests; Edit, close/reopen, closed drop, filed filters, x, follow-ups covered in 'the Epics page'
- [x] Short name rule, one table test: what the dialog derives always passes the server's rule (tag.Normalize) unchanged. Case, spaces, _, tabs, & / . : quotes, double and outer dashes, digits, ä ö ü ß, accents, 300 characters. Acceptance rule: a letter is never dropped silently; asking the person is the lesser mistake, so a name with letters outside Latin, or with nothing left, shows a Short name field to type in
  proof: features/create-epic/model/name.test.ts 'the short name the dialog derives'
- [x] The create dialog loses nothing: taken name, no remote and a network error keep the text and say why; while the write runs it cannot be sent twice nor closed (Cancel, Esc twice); it writes to the repository it was opened in (e2e)
  proof: e2e 'n and the header open Create epic' and 'the dialog writes to the repository it was opened in'
- [x] A created epic stays visible under an active filter until the person changes the filter, also over a reload and two in a row; an epic whose tickets the filter hides never says No tickets yet (e2e)
  proof: e2e 'a created epic stays under a filter until the person changes it'
- [x] A ticket row is one line at 1440 and 390 px with a 300 character title, and still marks a follow-up (which member counts it, no x, no drag), logbook, archive, left unfinished, rejected and file behind ref; assignee, dates and the reject reason are readable from the row
  proof: e2e 'the Epics page' row height <=46px at 1440 and 390; entities/ticket/ui/TicketCard.svelte marks; screenshots
- [x] The drag between epics works in Chromium and Firefox when it starts on the title, and a refused or failed write shows the ticket where it really is (e2e in both browsers)
  proof: e2e 'the Epics page': drags from the title, abort and 409, Chromium and Firefox
- [x] Every active filter is visible and removable while the Filters menu is closed, the not switch and the address (?q= ?lane= ?not-lane= ?all=1) still work
  proof: filter.test.ts 'conditions lists what narrows the page' and ?all=1 test; e2e 'the Filters menu narrows the Epics page'
- [x] jaira web --help and docs/COMMANDS.md describe the new Epics page: Create epic, the x, the Filters menu
  proof: internal/cli/web.go help text; docs/COMMANDS.md row jaira web

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Take in the base: git fetch, merge origin/feat/web-board. If S95K9J is not in it yet, copy shared/ui/Popover.svelte and the 'down' path of shared/ui/Icon.svelte byte for byte from origin/feat/s95k9j (same bytes merge cleanly) and set only the header button's three strings to Create epic. Build dist and binary, run npm test once as baseline
- [x] Test first, then write features/create-epic/model/name.ts: shortName(name) gives the kebab name or '' when a letter or digit outside a-z 0-9 is left. lower case, ä ö ü ß to ae oe ue ss, NFD without marks, every other character a dash, collapse, trim, cut at 48 without an end dash. Table in name.test.ts
- [x] Replace features/create-epic/ui/CreateEpicForm.svelte by CreateEpicDialog.svelte: dialog.modal titled Create epic, field Name with 'Short name: pay-later' under it (aria-describedby; an input Short name only when shortName is ''), field 'What it should achieve' (3 rows, hint 'your teamlead writes the tickets from this'), Cancel and Create epic; the button is off until both are filled (trimmed). 409 says 'The short name pay-later is taken. Choose another name.', other errors as the server says them. No closeBeside, as in the roadmap form. While busy: oncancel prevented and onclose opens it again
- [x] model/form.svelte.ts: epicForm {open} plus fresh {repo, names}. Host the dialog in app/App.svelte so it opens over any page, repo read once at opening; on success add the name to fresh, close, go to that repo's Epics view. Remove oncreate from EpicsPage and EpicList
- [x] shared/lib/keys.ts: move row n from board to global with text 'create epic', handle it in App's window keydown, drop 'new' from BoardPage's onaction. keys.test.ts: n answers on every page, never in a field or dialog
- [x] e2e first (red): rewrite 'a person creates an epic, not a ticket' for the dialog: n on the board and on Epics, header on the roadmap, no remote refusal, taken name keeps both texts, held write (one POST, Cancel off, Esc twice keeps it), new epic visible with ?q=nothing set. Set the bare remote up in one helper the Epics tests share
- [x] EpicsPage.svelte: reload when epicForm.fresh changes; shownEpics keeps this repo's fresh names although the filter hides them; clear them when the person changes the filter, not on a reload. Scroll the new epic into view
- [x] model/filter.ts: conditions(f) lists {id, text, without} for q, every chip (with not), and the date range; test in filter.test.ts next to narrows (no condition exactly when narrows is false)
- [x] features/filter-tickets/ui: FilterBar.svelte becomes FiltersMenu.svelte, a Filters button with a Popover holding today's search, ChipSelects, date range and Clear; a chip row under it from conditions() with x per chip and Clear all, in the .chip look. e2e: pick from each select, not, date, Key, Clear, address, back to a link
- [x] entities/ticket/ui/TicketCard.svelte (only these two lists use it) becomes one row in the .mini look: handle, title cut, small marks (via ABC123 as a button, in the logbook, left unfinished, rejected, file behind ref), short assignee, lane badge, x as btn ghost ico sm with today's removeLabel. Whole row opens on click like BoardCard, title button with pointer-events none so Firefox starts the drag; full title, assignee, dates and reason in the row's title and in text for screen readers. Hide the assignee below 760 px
- [x] entities/epic/ui/EpicProgress.svelte: 6 px meter, green for done and orange for signoff, text beside it as today ('2 done, 1 in signoff of 5' stays); same share at 0 of 0
- [x] widgets/epic-list/ui/EpicList.svelte in the .sheet look: head row with title, short name, Closed badge, Edit and Close or Reopen; then description, external keys, Text, meter, rows. Rows start open and can still be folded; a filter opens them all. Show closed (n) / Hide closed is a button with aria-pressed. Texts: total 0 and open 'No tickets yet. Your teamlead proposes them.', total 0 and closed 'No tickets.', all hidden by the filter 'No ticket of this epic matches the filter.'
- [x] widgets/unassigned-list/ui/UnassignedList.svelte: heading In no epic with count, rows, today's empty texts in the drophint look; DropTarget highlight as .drop.over. EpicsPage grid of two equal columns, one below 1180 px; Filters button and SyncStatus in the row above
- [x] e2e for the page with a real remote: open a row, drag loose to epic, epic to epic and back (start on the title), x, a follow-up without x or drag, meter numbers, close with unfinished tickets and its question, Show closed, Reopen, drop into a closed epic, Edit with external key, epic text, sync line, a failed write, empty epic text
- [x] Docs and note: spec 2026-12-19-web-board-design.md (header words, Epics view, key n), docs/COMMANDS.md row jaira web, help text in internal/cli/web.go, core/release/notes/6F39PB.md (Create epic dialog and derived short name; n works on every page; Filters menu; the x instead of Remove; empty epic text)
- [x] Look at it in a real browser, throwaway HOME and repo: 1440 and 390 px, light and dark, against Main 164-178, 284-286 and board.css 204-217: long titles, 0, 1 and 40 tickets, closed epic, open menu, dialog with refusal. Fix what differs
- [x] Rebuild dist, then the binary; npm test, e2e in Chromium and the epics and drag tests in Firefox, go test ./... (with the locks of common.md); commit with ticket file and push

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Epics: jaira cannot know whether an agent is writing tickets, so the page does not claim it. The short name is shown because the terminal needs it (jaira epic show <name>). Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 05:54 · Kinan** — teamlead 2026-12-23: blockers 44VTZY and PKKCQJ are met, both in feat/web-board. From the review of 44VTZY: the filter row on Epics is wider than a 390px phone (438px), and the grey column boxes now blend into the grey page; both belong to this ticket.
- **2026-12-23 05:54 · Kinan** — teamlead 2026-12-23: running beside this ticket: S95K9J (header with the board's Filters popover and the header's Create epic button), 6NACPE (ticket panel), JSB4P0 (logbook page). The epics Filters menu should look and work like the board's: once S95K9J is in origin/feat/web-board, merge that in and reuse its popover instead of keeping a second one. Do not wait for it; whoever comes second merges. Final e2e runs on Chromium and Firefox. No decision is left open, so no question went to a person.
- **2026-12-23 05:58 · Kinan** — Plan reasons (pre-process):
- S95K9J (header, Filters popover) is in testing and not merged. It brings shared/ui/Popover.svelte and renames the header button to Create epic. This ticket needs both: merge the umbrella first, else copy the same bytes. Its FiltersMenu/FilterChips work on the board's q= text, the Epics filter is an object with not, place, key and date, so only the Popover and the .chip look are shared.
- The dialog lives in App, not on the Epics page: the goal says "from any page". So n becomes a global key. ZQGNKV owns E, B and the look of the key list, not n.
- The server refuses & . : and ü in an epic name (core/tag Normalize) and does not repair them, so the page must derive a clean name. It sends the derived name as name and the typed text as title; no server change.
- Name in Cyrillic or CJK: today a person types a Latin name beside the title. To keep that, the dialog shows a Short name field only when nothing can be derived.
- Goal is required, as in the design (Main 824): the teamlead proposes tickets from it. Before, the description was optional.
- Drag: a button stretched over the row (design .mini .hit) starts no drag in Firefox; BoardCard.svelte already solves this, copy its way.
- The epic's ticket list was folded by default; the design shows it open. It starts open now and can still be folded.
- The confirm() questions for close and closed epics stay; short confirmations belong to ZQGNKV.
- Default blocker rule and hunts kept.
- **2026-12-23 06:12 · Kinan** — in-progress: the Roadmap already had its own n (new milestone at a [+]). It stays (DoD 13); n there opens Create epic only when no [+] takes it. RoadmapPage claims it with onkeydowncapture, because App's window listener is registered first.
- **2026-12-23 06:39 · Kinan** — in-progress: Playwright Firefox hangs on mouse.up when a drop handler calls confirm(); the drop-into-closed-epic e2e replaces window.confirm for that step. Firefox was run for the Epics, create and drag/drop tests (23/23), not the whole suite; Chromium whole suite 162/162 before the last CSS-only phone fix, the 5 Epics tests again after it.
- **2026-12-23 06:41 · Kinan** — critique round 1, five findings to change:
1. core/web/ui/src/features/create-epic/ui/CreateEpicDialog.svelte: pressing Create epic disables the focused button, the focus falls to the page, and page keys work under the open dialog. Seen in Chromium: S during the write goes to Settings, L after a refusal goes to the Roadmap. features/move-ticket/ui/MoveDialog.svelte:24-32 already solves this: an effect on busy gives the focus back to the dialog, which has tabindex="-1". Do the same, and press S during the held write in the e2e.
2. core/web/ui/src/shared/ui/Popover.svelte: it aligns right edges, but the Epics Filters button sits at the left. At 1440px the menu opens at x=8, over the sidebar, while its button is at x=260. Add an optional prop that aligns the left edges (left = b.left, kept inside the window) and set it in FiltersMenu.svelte. The default stays, so the board's menu from S95K9J does not change; at the merge keep the version with the prop.
3. core/web/ui/src/features/filter-tickets/ui/FiltersMenu.svelte: removing a chip by keyboard drops the focus to the page. FilterChips.svelte on origin/feat/s95k9j has remove(i): focus the chip that moved up, else Clear all. Do it that way; when the last chip goes, Clear all goes too, so focus the Filters button.
4. core/web/ui/src/features/create-epic/ui/CreateEpicDialog.svelte: `filed` is a second, untested copy of the server's name rule beside model/name.ts. Drop it: short = derived || shortName(typed) || typed.trim(), send short, use short in the "taken" text and in oncreated, and show "Short name: ..." for a typed name too, so what is shown is what is written. A name shortName cannot repair still reaches the server, which says why.
5. internal/cli/web.go: the new help text lost that a filed ticket (logbook, archive) opens but cannot be dragged. That still holds (UnassignedList.svelte); add the clause where the help lists the places.
- **2026-12-23 06:41 · Kinan** — critique round 1, let stand: Popover and Icon copied from S95K9J, n captured on the Roadmap, the dialog hosted in App, the marks a phone row hides (the ticket panel shows assignee and reject reason). For optimize, no send-back: TicketCard.svelte has two .mini base rules and one misindented line; .drophint/.head/.count are the same in EpicList and UnassignedList; EpicsPage loads up to three times after one create, partly because clearing fresh.scroll runs the load effect again.
- **2026-12-23 07:03 · Kinan** — in-progress round 2: all five critique findings fixed, plus the same focus loss on Clear all and on buttons inside the Filters menu that remove themselves. Kept the per-control focus fix, not a 'modal open' guard in App's key handler: the guard would change keys for every dialog. MilestoneForm has the same disabled-button pattern; it is not in a new-to-this-ticket dialog, left alone. Ran: npm test 323/323, e2e Chromium 162/162, Firefox Epics/create/drag 14/14, go test ./... exit 0.
