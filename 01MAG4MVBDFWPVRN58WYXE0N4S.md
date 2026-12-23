---
id: 01MAG4MVBDFWPVRN58WYXE0N4S
title: "Web board redesign: new cards, lanes and a pipeline overview"
status: optimize
ready: true
creator: Kinan
assignee: Kinan
goal: "One look at the board shows where every ticket is, which ones agents work on and which ones wait for you."
context: |-
  A card shows up to 13 text flags between two colour bars (entities/ticket/ui/BoardCard.svelte, entities/ticket/model/card.ts), and there is no overview once lanes scroll off screen.
  New card: id, milestone, avatar, two-line title, goal, one badge, round, progress ticks, two tags, and what the agent is doing.
  New above the lanes: a flow map with one mark per ticket, at most 5 per lane (3 with more than 10 lanes) and then +n; a click jumps to the lane and it takes drops.
  Lanes become 288px, frameless, with sticky headers and one shared scroller.
  Read Main 123-161, 422-437, 719-747 and board.css 126-179.
  Agent text comes from `sessions` by ticket id; the round is already in the ticket JSON.
  The board answer sends kind "work" for agent and manual lanes alike (core/web/web.go, the Lane kinds), so different icons need a new `agentic` flag.
  Keep the browser's own drag; the e2e tests rely on it.
  Decided by Kinan (2026-12-23): the spec's "Card spec" asks for the same facts as the terminal card. Follow the design instead: changed-by, commits, epic, last model and plan count move to the ticket panel; pull, filed and read-only stay on the card.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "The card matches the design; badge, ticks and round are unit-tested"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:01Z
updated-at: 2026-12-23T10:10:03.001Z
updated-by: Kinan
claimed-by: DZQ75T-3963449
claimed-at: 2026-12-23T09:42:54Z
outcome-what: "New web board cards, lanes and flow map. Round 3: origin/feat/web-board (6F39PB) merged; card and flow map take 'a person is waited for' from the lane alone; the card's agent line has its own class doing-line, so the doing tick keeps its size."
outcome-why: "A card must show at a glance where a ticket stands. No move clears the question field, so answered tickets showed 'Asks you' in every later lane; one class name styled both the doing tick and the agent line."
outcome-resolves: "Both send-back classes fixed at the cause (columns.ts ticketState, BoardCard.svelte class), covered by columns.test.ts, card.test.ts and two e2e tests in move.e2e.ts; spec and release note updated. npm test 333/333, e2e 173/173 in Chromium, go test ./... pass, dist rebuilt. Checked: unusual input (question left in work, parking, terminal, filed, person lane); the change adds no writes, concurrency, error paths or permissions. Siblings: no other class is used for two things in BoardCard, Board or Flow. Firefox not run this round. Items 9 and 18 are for a person."
review-summary: none
round: 3
back-from: testing
back-by: lane
back-count: 1
review-gaps: "Removed: cut() from card.ts, folded into shortAssignee in assignee.ts, its only caller left, with its own test gone (assignee.test.ts covers it); updated_by, executed_by, commits and epics from the page's BoardTicket type, which nothing reads since the card dropped those facts; two comment lines in Sidebar.svelte about the moved initial() helper; animation: none on the card ring, already set for everything in styles.css. Put back: the check that a blank goal gives no line, lost in the card.test.ts rewrite. Left: slots() returns up to three colours but every caller now asks for one - five callers, some in files other tickets own; updated_by_me, plan and DoD counts in CardInfo, because it mirrors the server's answer, which keeps them (pre-process note); workOf beside sessionLines in session.ts, because they differ on purpose for a session without a readable time; the second 30 s clock in Board.svelte, since S95K9J removes the strip that has the other one."
hunt-verdict: "fail: bughunt done at 0a155f51, 1 change (blocker: an answered question keeps the card at Asks you, ring and orange mark, in every later lane up to Done, and hides Being worked on), 0 pre-existing"
test-verdict: "fail: DoD 1 unmet (in-progress tick is a 24x15 blue block, shares class .doing with the agent line) and DoD 13 unmet (hunter: an answered question still reads Asks you); gates green at 0a155f51 (go vet, Windows vet, go test -race, npm test 331/331, dist fresh, e2e Chromium and Firefox 167/167); left for the person: DoD 9 and 18"
---

# Web board redesign: new cards, lanes and a pipeline overview

## Definition of Done

- [x] The card matches the design; badge, ticks and round are unit-tested
  proof: core/web/ui/src/entities/ticket/ui/BoardCard.svelte; card.test.ts 'one badge...', 'one tick per item...', 'the round shows from 2 on...'
- [x] Pull, filed and read-only cards still say so on the card
  proof: card.ts placeBadges; core/web/ui/e2e/move.e2e.ts 'a card says pull, read-only and unsent...' and 'a filed card cannot be dragged or picked'
- [x] Flow map shows one mark per ticket, capped as in the design with +n for the rest, jumps on click, takes drops and shows the visible range
  proof: core/web/ui/src/widgets/board/ui/Flow.svelte; flow.test.ts; core/web/ui/e2e/move.e2e.ts 'the flow map has a mark per ticket and +n...'
- [x] Agent and manual lanes have different icons, from `agentic` in the board answer (Go test)
  proof: internal/cli/web_test.go TestWebListsLanesInBoardOrderWithKind; bot/inbox icons in Board.svelte
- [x] Empty lanes still take drops; z, c and dragging several cards still work
  proof: core/web/ui/e2e/move.e2e.ts 'a thin empty strip takes a drop', 'z and c are quiet...', 'Ctrl-clicked cards move together with a count...'
- [x] The Card spec section is rewritten to the new card
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md 'Card spec'
- [x] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: npm test 330/330; e2e Firefox 166/166, Chromium 165/166 with 'a note asked first...' passing alone; go test ./... exit 0; dist rebuilt; core/release/notes/XE0N4S.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: spec: Card spec, Flow map, Board bullet, API table (agentic), drag and key sections
- [ ] seen by a person: a full board in light and dark, a drag of one and of three cards, phone width
- [x] Changed-by, commits, epic, last model and plan count are not on the card; pull, filed and read-only are (decision Kinan 2026-12-23)
  proof: core/web/ui/e2e/move.e2e.ts 'a card says pull... and leaves the panel its other facts'
- [x] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
  proof: existing e2e tests unchanged and passing; ring, filter highlight, File away, logbook cards kept in BoardCard.svelte/Board.svelte
- [x] File away stays reachable on the last lane when a filter or Needs me hides all its cards, and an empty lane drawn thin still offers it if it holds finished tickets (from the review of JSB4P0)
  proof: core/web/ui/e2e/move.e2e.ts 'File away stays on the thin last lane when Needs me hides all its cards'
- [x] Every ticket state reads right on card and flow map, by one shared rule: waiting for a person (person's lane or open question) before anything else, then finished, then an agent at work, then stopped; a session that still names a ticket after it reached signoff or done never hides that (unit test over the combinations)
  proof: entities/board/model/columns.ts ticketState; card.test.ts 'one state by one rule...'
- [x] Odd content does not break a card or the map: no title, goal, assignee, tags, milestone or checklist; a 300-character word; a name that starts with an emoji; 0, 12 and 60 checklist items, superseded ones counted as settled; markup shown as text; 0 and 200 tickets in a lane; 14 lanes with the ticket panel open, +n never cut off
  proof: card.test.ts 'two tags and one milestone...', 'odd text...', 'one tick per item...'; browser check: 14 lanes with panel open clipped [] for +197, 200 cards, ticket with no title/goal, 300-char word, emoji name, 60 ticks, markup as text
- [x] A drop lands wherever the pointer is in a lane's column, also low on a short or empty lane while the board is scrolled down, and on the flow map; an unknown lane takes none on either (e2e)
  proof: core/web/ui/e2e/move.e2e.ts 'a drop low on a short or thin lane...', flow map drop, 'text, a file ... unknown lane is no target'
- [x] Without a mouse, with reduced motion and in forced colours: flow map buttons have a name with the ticket count, the current card is never under the sticky header, ring and marks stand still and stay visible
  proof: Flow.svelte aria-label with count; core/web/ui/e2e/move.e2e.ts 'a drop low ... no card hides under its header'; forced-colors + reduced-motion screenshot: marks and ticks visible, ring animation none
- [x] Acceptance rule: naming no blocker is better than naming a wrong one, and showing no agent is better than showing one that has stopped
  proof: session.test.ts 'work by ticket...' (quiet/undated session names no agent); card.ts stateBadge 'Blocked' when several blockers
- [ ] seen by a person: the tilted drag picture of one and of three cards follows the pointer in Firefox and Chrome, and dragging to the edge scrolls the board

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Merge origin/feat/web-board first and look whether S95K9J and 6NACPE are in it: both edit Board.svelte/BoardPage.svelte, session.ts, web_source.go and the spec. S95K9J's 'lead' snippet (page states) must stay, drawn inside the board scroller before the lanes
- [x] Go, test first: add Agentic (json agentic,omitempty) to web.Lane in core/web/web.go, fill it from l.Agentic in webLane (internal/cli/web_source.go). Extend TestWebListsLanesInBoardOrderWithKind (web_test.go) and one check on GET board: in-progress agentic, backlog/todo/human/done/blocked not
- [x] entities/board: agentic on BoardLane and on lane/model/types.ts Lane; dod_items, round, question typed on BoardTicket; export waitsForPerson from columns.ts and use that one rule everywhere. laneColour: a work lane that is not agentic is var(--icon2), the agent lanes keep the hues by position
- [x] entities/ticket/model/card.ts, tests first (card.test.ts): replace cardFlags by stateBadge(t, lane, working) = one or none, placeBadges(t, unsent) = Pull, Read-only, Filed <day>, Unsent, ticks(t), roundOf(t, lane), and tags (2) / milestone (1) each with the number left over. Order and wording: see the note 'card rules'
- [x] entities/ticket/model/session.ts, tests first: workOf(sessions, staleAfterMs, now) = ticket id to {doing, model}, quiet sessions left out, the newest wins when two name one ticket. A 30 s clock in Board.svelte lets a silent agent go quiet, as SessionsStrip does
- [x] entities/board/model/flow.ts, tests first (flow.test.ts): marks(column, working, lanes) = kinds plus the rest as +n (cap 5, 3 with more than 10 lanes), and visibleRange(laneRects, stageRects, left, right) = start and width of the bar
- [x] Rewrite BoardCard.svelte to board.css 157-179: id, milestone dot and name, avatar / two-line title / goal / badge, Unsent, round, ticks with n/m, tags / doing line. Keep button.title, .handle, .card.selected, filter highlights and the ring; drop both colour bars. New icons bot, inbox in Icon.svelte
- [x] Rewrite the layout in Board.svelte to board.css 145-155: one scroller for both axes with an inner .lanes wrapper (see the note 'why a wrapper'), 288px lanes, sticky headers, 44px thin lanes, 'Nothing here' in a widened empty lane, no alternating shade, .cur ring, faded cards while they are dragged. Agent / manual icon with a title that says which
- [x] File away on the thin last lane: an icon button named 'File away' above the sideways name, whenever toFile.ids is not empty. The wide header keeps its text button
- [x] New widgets/board/ui/Flow.svelte above the scroller: one button per lane (board.css 126-143), jump scrolls the lane to the middle and the board to its top, takes the drop with the same handlers as the lanes and lights up with them, bar follows scroll, resize and lane changes (ResizeObserver)
- [x] features/move-ticket/model/drag.ts: the drag image is a tilted copy of the card with the count badge (cloneNode, no innerHTML, content-visibility off on the copy, removed in the next task). setDragImage and the browser's own drag stay
- [x] BoardPage.svelte: j/k and arrows scroll the whole card (li) into view, with a scroll margin so the sticky header never covers it
- [x] Phone (759px), reduced motion, forced colours: lanes min(300px, 82vw) with scroll snap, flow map scrolls sideways and has no bar, ring stands still, marks/ticks/dots keep their colour in forced colours
- [x] e2e/move.e2e.ts: adapt selectors without dropping a check; new tests: flow map (mark per ticket, +n, jump at a narrow window, drop on a stage, bar moves), a drop low on a short and on a thin lane while the board is scrolled down, File away on the filtered and thin last lane, badges Pull / Read-only / Filed, dropped facts absent, 3 cards dragged
- [x] Spec 2026-12-19-web-board-design.md: rewrite 'Card spec', the Board bullet, the lanes row of the API table (agentic), the drag section (flow map takes drops, picked and current look) and the c key; core/release/notes/XE0N4S.md, with a '- !' line for the facts that moved to the ticket panel
- [x] Look at it in Chromium and Firefox, light and dark, 1440 with the panel open and closed, 390, against board.css; a board of 14 lanes and one lane of 200 cards. Rebuild dist, then the binary, then npm test, e2e in both browsers, go test ./...

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Cards: the design wins over the spec rule that web and terminal cards show the same facts. The dropped facts are shown in the ticket panel (6NACPE). Features the design leaves out stay, in the new look: nothing that works today is lost. Teamlead: a ticket in several milestones shows the first one and +n, since the design draws only one.
- **2026-12-23 06:52 · Kinan** — decision (teamlead 2026-12-23): started before S95K9J is merged, because Kinan asked for parallel work. S95K9J owns header, chips and page states; when it lands in feat/web-board, take it in. JSB4P0 (File away on the last lane) is already in. From the review of 44VTZY: Board.svelte shades every second card almost like the lane's grey in light mode; the design has no alternating shade, so drop it.
- **2026-12-23 06:56 · Kinan** — Card rules (pre-process 2026-12-23).
State badge, one, first match wins: lane.requires_question or an open question in any lane = Asks you (orange); lane.requires_human_exit = Sign off (orange); lane kind parking = Waiting (red, tooltip blocked_reason); card.blocked = After <handle> or After PR #n (red); ready false = Needs spec (yellow); card.unworked and nobody at work = Unworked (purple). A filed card has no state badge.
After <handle> only when blocked_by has exactly one entry. With several the board answer does not say which one is still open, so the badge is Blocked and the tooltip lists them. No server field added for that.
The design's green Answered is left out: jaira has no such state, an empty question in the human lane can also mean the move was forced.
Place badges, beside the state: behind-ref = Pull, on-ref-only = Read-only (tooltip names 'jaira pull'), filed = Filed 2 Jan, unsent = Unsent.
Round n only from round 2 on and not in the terminal lane or on a filed card.
Ticks come from dod_items; superseded counts as settled, so n/m equals card.dod_done/dod_total. They must shrink: 60 ticks at 10px are wider than the card.
At work = card.band agent or review, or a session that is not quiet and names the ticket, and only in a lane of kind work with no open question. Without a session text the line says 'Being worked on' (a claim can also be a person's).
- **2026-12-23 06:56 · Kinan** — Why a wrapper, and other traps found by reading (pre-process 2026-12-23).
board.css gives each lane min-height:100% and height:max-content. Then a short or thin lane ends after one screen, and once the board is scrolled down there is nothing under the pointer to drop on. So: .board is the scroller, inside it one .lanes flex row with min-height:100% and automatic height, lanes stretched. All lanes are then as tall as the tallest, and sticky headers hold.
content-visibility:auto on the card clips what is drawn outside its box: put the ring at inset 0, not -1px, or it is cut. Box shadows are not clipped. contain-intrinsic-size must grow with the new card height.
A lane lit by a drag needs a solid header background (hover tint over var(--body)); the design makes it transparent and cards show through.
Flow map: at 14 lanes with the panel open a stage is under 50px and +n would be cut. Give stages a minimum width (about 96px with cap 5, 72px with cap 3), let the map scroll sideways in an inner row, and measure the bar against that row.
Playwright: lane(x).hover() aims at the middle of the section, which is now as tall as the longest lane. If hold() gets flaky, hover the header or the sideways name instead.
Tag and milestone dots: slots() already gives a dark and a light value; light-dark(l, d) works since color-scheme is set. slots() stays, five other places use it.
- **2026-12-23 06:56 · Kinan** — Kept although the design leaves it out (rule Kinan 2026-12-23), and left out on purpose (pre-process 2026-12-23).
Kept: the ring also for a fresh review and for a card that waits for a person, now in the lane's colour, c turns it off; the filter highlight in title, goal, id and, as a frame round the avatar, in the assignee's name (whole name in the tooltip and as accessible name); the read-only mark on a lane without a file; logbook cards under the last lane (no mark in the flow map, not counted, as today).
More than two tags or one milestone: +n with all names in the tooltip.
Left out: compact cards (815N4H), agents button (S95K9J, removes SessionsStrip), spring-back of a cancelled drag (the browser's own drag does not offer it).
updated_by_me and plan_done/plan_total stay in the board answer; only the page's use on the card goes. blocker-rule and stop-after-fix are left at their defaults.
- **2026-12-23 06:56 · Kinan** — pre-process worked while the ticket was claimed by DZQ75T-3846705 (06:53 UTC, that process is gone, no other process or changed file in this worktree). Taken to be the dispatcher that started this lane; the claim was not stolen.
- **2026-12-23 08:12 · Kinan** — in-progress (opus was not used: cheap lane, model claude-sonnet). Seen: one full Chromium run had a single timeout in 'a note asked first...' (passes alone), one earlier run a 'not stable' click in 'm with the panel open' (did not recur in 3 full runs) - if either returns, suspect card height estimate (content-visibility contain-intrinsic-size 8rem) in the one-scroller board. 'npx tsc --noEmit' errors in markdown.ts and vite.config.ts are older than this change. New e2e tests sit at the end of the file on purpose: they fill lanes the drag tests aim at by lane centre. Claim is held by the dispatcher session, not stolen. Items 9 and 18 are for a person.
- **2026-12-23 08:14 · Kinan** — critique: round 1, whole diff of 6860ce60 read (dist not). The shape is right: one ticketState for card and map, pure flow.ts, same drop handlers. Repair these seven, then rebuild dist:
core/web/ui/src/entities/ticket/ui/BoardCard.svelte:38 (ring): asks ticket.card.band a second time beside the shared state, so an open question in a work lane is "wait" on the badge and the map but has no ring, against the pre-process note (ring also for a card that waits for a person). Use state === "work" || state === "wait" and drop the band check; the spec sentence about the ring then says "an agent works or that waits for a person".
core/web/ui/src/entities/ticket/model/card.ts:45 (stateBadge): writes the PR test and the last-six rule again. Export isPR from ./full.ts and use it with handleOf from ./handle.ts, both in the same folder.
core/web/ui/src/entities/ticket/model/card.ts:92 (initial): the same Intl.Segmenter line is in widgets/sidebar/ui/Sidebar.svelte:44. Keep one, in shared/lib/initial.ts, and import it in both; the sidebar keeps its "?" for an empty name (initial(name) || "?").
core/web/ui/src/entities/ticket/model/card.ts:1-2, session.ts:1, card.test.ts:4-5: reach into another entity by ../../board/model/. Type imports are erased, so go back to import type from "@/entities/board" as every other model file does. Move the ticketState table test to entities/board/model/columns.test.ts, where the rule lives; the badge test in card.test.ts passes the state in as a literal.
core/web/ui/src/entities/ticket/index.ts:12: exports tagChips and milestoneChips, which only BoardCard.svelte uses, by a relative import. Delete the line.
core/web/ui/src/widgets/board/ui/Flow.svelte (min-width, "cols.length > 10 ? 80 : 96"): repeats the threshold of entities/board/model/flow.ts:6; if one changes, +n is cut off. Export the cap from flow.ts (markCap(lanes)) and pick the width from it.
core/web/ui/src/shared/ui/Icon.svelte:22: the "work" icon has no user since bot and inbox replaced it. Delete it.
Let stand: the 30 s clock in Board.svelte beside the one in SessionsStrip (S95K9J removes the strip); slots() for a single dot (pre-process note: slots stays); the first marks per lane without agents first (the design does the same); a live claim without a session shown as 'Being worked on' (pre-process card rules).
- **2026-12-23 09:05 · Kinan** — in-progress round 2: all seven critique points done. The ring now follows ticketState (work or wait), so an open question in a work lane rings; new e2e test covers it, release note and spec say so. Also fixed a race in this ticket's own e2e test 'a drop low ...': Escape went out before the refusal dialog opened.
- **2026-12-23 09:06 · Kinan** — critique: round 2, read only efb0c64d against the seven findings of round 1: all seven are answered, nothing left to say. npm test 332 of 332. Not a finding, for optimize: core/web/ui/src/widgets/sidebar/ui/Sidebar.svelte:43-44 keeps two comment lines about the initial() helper that moved to shared/lib/initial.ts; they now sit above MOD_K and describe nothing there. Delete them.
- **2026-12-23 09:13 · Kinan** — optimize: npm test 331 of 331, go test ./core/web/... and the Web tests of internal/cli pass, 24 board, drag, ring and sidebar e2e tests pass in Chromium. The full e2e run was NOT done here: three runs of other tickets were waiting for the shared lock. Testing has to run it. The four tsc errors in markdown.ts and vite.config.ts were there before.
- **2026-12-23 09:17 · Kinan** — bughunt: change: blocker: core/web/ui/src/entities/board/model/columns.ts:39 - class: a question that was already answered still counts as open, because waitsForPerson reads only that the question field is not empty, and no move clears that field (not `jaira move`, not a move from the page); since this change the card state is built on it, so every ticket that ever went through the human lane is shown wrong in each later lane; example: a ticket goes to human with --question "blue or red?", is moved on to in-progress, signoff and done, and in Done its card says "Asks you" (card.ts:31), carries the waiting ring (BoardCard.svelte:39) and has an orange diamond instead of the green mark on the flow map (Flow.svelte:63); in a work lane the same leftover hides "Being worked on" of a claimed ticket, since wait is tested before work. columns.test.ts pins it with the row "question on a finished ticket". Before this change the card asked only in a lane that requires a question; the needs-me count and the h key had the same rule before and are not new. ran: throwaway board, those moves, then the page in headless Chromium: section done shows "Asks you | 2/2", stage Done has pip wait; `jaira show --json` still has question "blue or red?" with status done
- **2026-12-23 09:17 · Kinan** — hunt report: 1 finding, 1 of them change (blocker), as a note on XE0N4S | read whole: entities/board, entities/lane model, entities/ticket card/session/full/handle/assignee and BoardCard, features/move-ticket model, pages/board, widgets/board (Board, Flow), widgets/sidebar, shared/lib/initial, Icon, app/styles.css, core/web/web.go, internal/cli web_source/web_card/web_board; read as a diff only: move.e2e.ts, web_test.go, the *.test.ts files, the design spec and the release note; ui/dist not read, it is built output | not checked: Firefox, forced colours, reduced motion and a real screen reader; the drag image was not looked at; the test suites were not run
- **2026-12-23 09:17 · Kinan** — bughunt: done at 0a155f51 - 1 finding (1 change, 0 pre-existing) in 13 modules, first hunt; concurrency, error paths, input, permissions checked; files: core/release/notes/XE0N4S.md core/web/ui/dist/assets/index-Ba3Hu9ML.css core/web/ui/dist/assets/index-BvD0QgmP.js core/web/ui/dist/assets/index-C-AHoKIl.css core/web/ui/dist/assets/index-C8-73wSi.css core/web/ui/dist/assets/index-DGENKlVs.js core/web/ui/dist/assets/index-DbKWQ5tu.js core/web/ui/dist/assets/index-lamZVnNN.js core/web/ui/dist/index.html core/web/ui/e2e/move.e2e.ts core/web/ui/src/app/styles.css core/web/ui/src/entities/board/index.ts core/web/ui/src/entities/board/model/columns.test.ts core/web/ui/src/entities/board/model/columns.ts core/web/ui/src/entities/board/model/flow.test.ts core/web/ui/src/entities/board/model/flow.ts core/web/ui/src/entities/board/model/types.ts core/web/ui/src/entities/lane/model/colour.svelte.ts core/web/ui/src/entities/lane/model/types.ts core/web/ui/src/entities/ticket/index.ts core/web/ui/src/entities/ticket/model/assignee.ts core/web/ui/src/entities/ticket/model/card.test.ts core/web/ui/src/entities/ticket/model/card.ts core/web/ui/src/entities/ticket/model/full.ts core/web/ui/src/entities/ticket/model/session.test.ts core/web/ui/src/entities/ticket/model/session.ts core/web/ui/src/entities/ticket/ui/BoardCard.svelte core/web/ui/src/entities/ticket/ui/boardcard.test.ts core/web/ui/src/features/move-ticket/model/drag.ts core/web/ui/src/pages/board/ui/BoardPage.svelte core/web/ui/src/shared/lib/initial.test.ts core/web/ui/src/shared/lib/initial.ts core/web/ui/src/shared/ui/Icon.svelte core/web/ui/src/widgets/board/ui/Board.svelte core/web/ui/src/widgets/board/ui/Flow.svelte core/web/ui/src/widgets/sidebar/ui/Sidebar.svelte core/web/web.go docs/superpowers/specs/2026-12-19-web-board-design.md internal/cli/web_source.go internal/cli/web_test.go
- **2026-12-23 09:18 · Kinan** — testing: class: one class name used for two different things inside one Svelte component, so the styles of one hit the other (BoardCard.svelte: the tick <i class="doing"> and the agent line <div class="doing">); example: card with a definition-of-done item in state doing, Chromium light and dark: that tick measures 24x15px with margin 2px -12px -12px, padding 7px 12px, display flex, border-top 1px, instead of 10x4px like the others - a blue block that overlaps the facts row (DoD 1, card matches the design); fix: give the agent line its own class as the design does (board.css .doing-line), update selectors that use .doing, and add an e2e check that every tick of a card with done, doing and open items has the same box size
- **2026-12-23 09:28 · Kinan** — decision (dispatcher 2026-12-23), answers the hunt finding on columns.ts:39 and replaces the "open question in any lane" part of the pre-process card rules and of critique point 1: card state (badge, ring, flow map mark, all from ticketState) says a person is waited for only by the LANE: a lane that requires a question = Asks you, a lane with a human exit = Sign off. The question field alone never makes a card wait, because no move clears it, so an answered one looks the same as an open one. That is what the card did before this ticket. needsMe, isShown and the h key keep their rule (lane or question): older than this ticket, and it still finds a question a worker left in a work lane, so nothing is lost. So waitsForPerson stays for those three and ticketState asks lane.kind human. Badge, ring and map stay on one shared state. Adjust columns.test.ts, card.test.ts, the ring e2e, spec and release note.
- **2026-12-23 09:38 · Kinan** — for the next in-progress round (dispatcher): origin/feat/web-board moved to 408e9453 (6F39PB in it). Merge it, and S95K9J if it is there by then, BEFORE fixing, so one test round covers both. Fix every occurrence of the two testing classes at once. The leftover question field itself is VEA1MT, do not fix it here.
- **2026-12-23 09:42 · Kinan** — testing: note: origin/feat/web-board moved during this round (6F39PB merged, 408e9453) and is not in this branch; merge it in with this fix, the testing round ran without it
- **2026-12-23 09:44 · Kinan** — in-progress round 3: origin/feat/web-board merged (6F39PB, S95K9J and 6NACPE not in it yet). Card state takes the lane only; the agent line class is doing-line. npm test 333/333, tsc only the 4 old errors. Full e2e and go test running, merge commit follows.
- **2026-12-23 10:09 · Kinan** — critique: round 3, read only the repair in merge cad093cd (its --remerge-diff, dist not read) against the two testing findings: both answered at the cause, nothing left to say. ticketState and stateBadge take the lane alone; waitsForPerson stays for h and the count (dispatcher decision 09:28; VEA1MT owns the leftover question field). The agent line is doing-line, the name board.css uses, and no global rule hits either name. The spec conflict kept both sides. npm test 333 of 333. Not findings: (1) for optimize: the comment above ticketState in core/web/ui/src/entities/board/model/columns.ts has one overlong line, rewrap it. (2) for the reader at signoff: item 13 of the definition of done still says "person's lane or open question"; the 09:28 decision narrowed that to the lane, so the text and the code differ on purpose.
