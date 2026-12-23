---
id: 01MAG4MRS5P1E7NVSF8WS95K9J
title: "Web board redesign: one filter menu, agents menu and clear page states in the header"
status: critique
ready: true
creator: Kinan
assignee: Kinan
goal: "A person sees what is filtered, who is working and what is wrong without opening a dialog."
context: |-
  Filtering takes three header buttons that open three modals (widgets/header, features/filter-board/ui/TickPicker.svelte). Agents take a whole strip above the board (widgets/sessions-strip).
  Loading, empty and offline are single text lines in app/App.svelte and pages/board.
  New: one Filters popover that applies at once, removable filter chips, an "N agents" popover, a bar for picked cards, and a designed screen per state.
  Read Main 83-122, 160, 830-837 and board.css 108-124, 234-243.
  The filter stays in the address as q=.
  Decided by Kinan (2026-12-23): the design's Retry says "everything is pushed", but there is no push endpoint. Retry reconnects and re-reads; the count of waiting changes is shown without promising a push.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "The Filters popover applies at once; u, t and M open it"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:25:59Z
updated-at: 2026-12-23T03:45:28.001Z
updated-by: Kinan
claimed-by: DZQ75T-1519834
claimed-at: 2026-12-23T02:48:35Z
outcome-what: "Web board header and page states redesigned: one Filters popover that applies at once (u/M/t), removable filter chips with a shown count, an agents popover replacing the strip, a picked-cards bar, header badges for warnings/to file/update, and screens for loading, empty, no match, unreadable and broken repository plus an offline notice with Retry now. live.ts has offline/retrying/reconnect; filterterm.ts has conditions()."
outcome-why: "Filtering took three buttons and three modals, agents took a strip above the board, and the page states were single text lines; a failed first board read showed Loading for ever."
outcome-resolves: "Every machine-checkable DoD item is ticked with its test. Four categories checked: concurrency (closed-stream events, double Retry, queued reads, quick ticks on a synchronous route), error paths (failed first read, failed reread, broken repo, offline), unusual input (quotes, commas, repeated keys, empty values, trailing colon, rowless values, 390px and 500px windows), permissions (filter and server text rendered as text only, nothing new is trusted or written). Known limit: a tick in a group that holds two separate terms (tag:a tag:b) merges them into either, as the old picker did. A person still has to look at each state and the header at 1440, 900 and 390px (DoD 9)."
---

# Web board redesign: one filter menu, agents menu and clear page states in the header

## Definition of Done

- [x] The Filters popover applies at once; u, t and M open it
  proof: e2e/move.e2e.ts 'a tick filters at once and again takes it out, u M t land in their group'; FiltersMenu.svelte
- [x] Each chip removes one filter; Clear all and the shown count are right
  proof: e2e 'each chip removes one filter, Clear all empties both, and the shown count counts the cards'
- [x] The agents popover lists sessions and opens their ticket; quiet ones are dimmed and not counted
  proof: e2e 'the agents menu counts the live sessions, dims a quiet one and opens a ticket'; session.test.ts
- [x] Picked cards show a bar with count, Move and Clear
  proof: e2e 'picked cards show a bar with the count, Move and Clear'
- [x] Loading, empty, no match, offline and broken repo match the design; Retry and Try again re-read the board
  proof: e2e 'loading, a failed first read, no match, an empty board and a broken repository each have their screen'; 'offline says how many changes wait'
- [x] The update notice and the warnings are still reachable
  proof: e2e 'the warnings, to file and update badges open what they opened before'
- [x] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: npm test 344 pass; e2e chromium 162 pass, new tests firefox 15 pass; go test ./... all ok; dist rebuilt; core/release/notes/S95K9J.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md: Header, Popovers, Chips, Picked bar, Page states, key map
- [ ] seen by a person: each state, and the header at 1440, 900 and 390px
- [x] Retry reconnects and re-reads the board; the notice shows how many changes wait and never says they were pushed (decision Kinan 2026-12-23)
  proof: live.test.ts 'reconnect during the backoff...'; e2e 'offline says how many changes wait and never that they were pushed; Retry now reads again'
- [x] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
  proof: e2e chromium: every earlier test passes with only selectors updated (162/162); search stays in the sidebar, warnings/to file/update are badges
- [x] chips hold for every filter the box can hold: several words, "two words", key:a,b, the same key twice (tag:a tag:b stays "both" when a third is removed), upper case, a name with a comma, a key without a value yet, an open quote; unit tests in filterterm.test.ts cover each
  proof: src/shared/lib/filterterm.test.ts 'conditions: ...' cases
- [x] ticking in the Filters popover keeps every other condition as typed, also a value the board has no row for, and text typed into the box less than 200 ms before is not lost
  proof: e2e 'a tick filters at once...': word typed just before the tick kept, rowless tag:ghost kept
- [x] every popover closes on Esc (one step per press, before the picked cards and the filter) and on a press beside it that presses nothing under it, gives the focus back, and stays inside the window at 390px and in a 500px high window
  proof: e2e 'popovers stay inside a narrow and a low window' (fit, Esc, focus back), 'picked cards show a bar' (Esc order), 'a tap beside a popup closes it and presses nothing under it'
- [x] Retry never leaves two event streams open, also when pressed twice or during the wait for the next automatic try; an event of a closed stream changes nothing; a page load that connects shows no offline notice
  proof: live.test.ts 'reconnect pressed twice...', 'a closed stream changes nothing any more', 'a page load that connects is never offline'
- [x] a board read that fails with no board on screen shows the error and Try again, not "Loading" for ever; the offline and could-not-read notice shows on every view, as the header error does today
  proof: e2e 'a read that fails beside a board on screen says so on every view', 'loading, a failed first read...'; App.svelte hollow/readError

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Global rules. Paths are under core/web/ui/src/. Use the tokens and .btn/.badge/.chip/.kbd of app/styles.css, no new dependency, plain words in UI text. Look: board.css and Main.dc.html in the main checkout, .ai/web-board-design/. Do not restyle cards, lanes, the panel, search or move dialogs. Each step: failing test first, then code, then npm test; commit code and ticket file together.
- [x] shared/lib/filterterm.ts: add conditions(filter: string): { key: string; value: string; without: string }[]. One entry per value of a key:value term (key lower-cased, value as typed without quotes), one per other term (key "", value the term without quotes). without = the filter with only that value or term taken out, other raw parts, quotes and order kept (key:a,b minus a is key:b; the last value takes the term out). Known keys are those of matchField in core/filter/filter.go; a known key with no value gives no entry; an unknown key (http:x) is a word. Equal entries (any case) appear once and without removes them all. Tests: the classes of the chips DoD item, exact without strings, e.g. "tag:a tag:b tag:c" minus c is "tag:a tag:b"; user:"Doe, John",sam minus sam is user:"Doe, John".
- [x] shared/lib/live.ts: replace connected by offline (starts false, true in onerror, false in onopen) and add retrying (false). Add reconnect(): nothing unless running; cancel the waiting retry, close the stream, attempt = 0, retrying = true, connect(), reloadAll(). onopen and onerror set retrying false. Every stream handler returns when its stream is no longer the current one. refresh() returns Promise.all of its two loads. Export reconnect from app/model/store.svelte.ts. Tests in live.test.ts: no offline before the first open; reconnect during backoff leaves one open stream and no live timer; pressed twice closes the first; a late event or error of a closed stream changes nothing; backoff starts at 1000 again; reconnect while paused reads only on resume.
- [x] New shared/ui/Popover.svelte: props label, anchor (HTMLElement), width = 300, onclose, onkeydown?, children. A <dialog class="pop"> with showModal and use:closeBeside, transparent backdrop, position fixed 6px under the anchor, right edges aligned, clamped 8px inside the window, max-height min(460px, 70vh, room below), placed again on window resize; below 760px left and right 12px. Look of .pop, .pop h3 and .item in board.css (44px rows below 760px), animation with the existing tokens. Add the icons filter and down to shared/ui/Icon.svelte.
- [x] New features/filter-board/ui/FiltersMenu.svelte in place of TickPicker.svelte (delete it, change index.ts). Props data, q, at = $bindable("" | "user" | "milestone" | "tag"), onquery(q). Draws the "Filters" button (aria-expanded, title "People, milestones, tags (u, M, t)") and, when at is set, a Popover labelled "Filters" with groups People, Milestones, Tags from rows(), each row a native checkbox with .box look, colour dot, name, count; an empty group says "Nothing to pick on this board." A tick calls onquery at once: on = setTerm(q, key, [...values, row value]); off = conditions(q) entry .without. Focus starts on the first row of the group named by at. Keys: j/k/arrows step through all rows, u/M/t go to that group and close when already in it, x clears the group in focus, q and Enter close. Keep the hint line, now "space ticks · x clears a group · esc closes", hidden below 760px.
- [x] New features/filter-board/ui/FilterChips.svelte: props q, needsMe, shown, onquery, onneeds, onclear. Row under the header (Main 112-115): chip "Needs me" first, then one .chip per conditions(q) with text "key: value" or the word, a remove button labelled "Remove filter <text>", then "Clear all" (q "" and me false) and "<n> shown" with role=status. After a removal the focus goes to the next chip, else to Clear all. Nothing drawn without a filter. BoardPage renders it; shown = the number of cards in cols, logbook cards included.
- [x] entities/ticket/model/session.ts: add ticket (the whole ticket_id) to a line; add live(lines) = number not quiet; tests. New widgets/agents-menu/ui/AgentsMenu.svelte in place of widgets/sessions-strip (delete it). Props sessions, staleAfterMs, lanes, tickets, onopen(id). Button: pulsing dot when live > 0, then "<live> agents" ("1 agent"). Popover labelled "Agents", heading "Working in this repository", live sessions first; row = focus (else ticket title, else handle), then handle, model, lane name when the ticket is on this board, reasoning, "quiet 25m". A row with a ticket is a button that closes the menu and opens it; one without is plain text. Quiet rows are dimmed, dot hollow, not counted. None: "No agent is working right now." Keep the 30 s clock.
- [x] widgets/header/ui/Header.svelte, order as Main 83-109: menu, repository name, "<n> open", badges (warnings, to file, update pill), space, agents, filter box with "/" hint, Filters, "Needs me" with orange count, bell, "Create epic" (disabled for a broken repository). Warnings and to-file open a Popover with today's content. Snippets agents, filters, bell, update come from App. Filter controls only on the Board view when repositories are loaded and this one opens; they stay while another board loads. The box sends pending text on blur. Remove the header search button and the error text. Restyle BellButton and UpdatePill with .btn/.badge. Narrow layout by a container query on a wrapper around the header only (980px: icon-only labels, 168px box); below 760px two rows as board.css, badges on their own line, bell and agents kept.
- [x] BoardPage.svelte: picked bar under the chips (Main 116-118): "<n> picked", Move with kbd m (calls the existing pick()), Clear, and "Drag one to move them all" (hidden below 760px). Keep the correction notice in the new .notice look and "No lanes are installed."; drop the stale line and "No ticket matches.".
- [x] New shared/ui/Hollow.svelte: title, children, action label, onact, busy, primary; look of .hollow. Board.svelte gets one optional snippet drawn first inside .board (order -1, flex 0 1 360px), nothing else there changes. BoardPage passes: filter or needs-me with no card drawn: "No ticket matches", "Nothing on this board fits every filter. Search looks through all repositories.", Clear the filter. No ticket and no logbook card at all: "No tickets on this board yet", "Describe what you want as an epic. An agent writes the tickets from it.", Create epic (this one wins when both hold).
- [x] App.svelte states. Loading (list, or board without data and without error): skeleton as Main 122, role=status, label "Loading the board". List failed / no repositories / repository cannot be opened (its error text, its path, "Run jaira init there" only when the error is the missing .jaira directory) / board could not be read: Hollow with "Try again", which awaits refresh() and shows busy meanwhile. Use the broken state on Epics too. New ui/Notice.svelte in app/ above <main> on every view: offline and data shown: "Live updates are offline." plus "<n> change waits / changes wait to be pushed." or "What you see may be behind.", button "Retry now" (busy while retrying) calls reconnect(); otherwise a list or board error beside shown data: "The board could not be read again: <error>. What you see may be behind.", button calls refresh(). Never say anything was pushed.
- [x] App.svelte wiring: act people/milestone/tags sets the menu group instead of a dialog; close the menu when repo, board or view changes; Clear all sets q and me; delete PICKERS, SessionsStrip and TickPicker leftovers; no dead code left (grep connected, sessions-strip, TickPicker, onpick, stale).
- [x] e2e/move.e2e.ts, selectors: People/Milestones/Tags become the dialog "Filters" reached by u, M, t and the button; search is opened from the sidebar; "New epic" button is "Create epic". Keep every check; the tick in the "beside" test now asserts tag:beside IS in the address.
- [x] e2e, new tests: a tick filters at once and un-ticks again, u/t/M land in their group; typing and at once ticking keeps the word; each chip removes one, Needs me too, Clear all empties both, "<n> shown" equals the cards counted on the page, with a logbook card; agents menu with a live, a quiet and a ticketless session (board answer routed): count, dimming, open ticket; picked bar Move and Clear; to-file, warnings and update badge open what they opened before (routed); loading (held answer), empty board, no match, broken repository repaired then Try again, failed first board read then Try again; popovers inside the window at 390px and 500px height; no horizontal scroll of the header at 1440, 900, 390px.
- [x] e2e, offline: an own server with a fixed port and an unsent count routed into its board answer; kill it: notice with the count on Board and on Epics; let the automatic wait grow to 8 s, start it again on the same port, press Retry now: notice gone within 3 s and a ticket made meanwhile is on the board; the text "pushed" appears only in "to be pushed".
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md: rewrite the Header bullet (popovers, chips, count, badges, agents, picked bar), add the page states and the Retry rule (reconnects and reads again, sends nothing), key rows M/u/t, Esc, x. docs/COMMANDS.md line 57 names the "New epic" button in the header: now "Create epic". core/release/notes/S95K9J.md: one line per change, as an instruction (Filters button applies at once; chips and Clear all; agents button replaces the strip; picked bar; Retry now and Try again; search is in the sidebar; New epic is Create epic).
- [x] Look at it in a real browser with a throwaway HOME: every state and popover, light and dark, at 1440, 900 and 390px, beside the design; reduced motion and keyboard only once. Fix what differs without reason.
- [x] Finish: npm test, npm run build (dist), then build the binary, npm run e2e in Chromium and the new tests in Firefox, go test ./... in docker, tick each definition-of-done item with its proof (not the "seen by a person" one), commit, push feat/s95k9j.

## Progress
- **2026-12-23 00:35 · Kinan** — Decisions by Kinan, 2026-12-23. Retry: no push endpoint is added; jaira sends waiting changes by itself. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 02:42 · Kinan** — teamlead 2026-12-23: blocker 44VTZY is met, merged into feat/web-board at 52f8e735; it sits in signoff for Kinan's look.
- **2026-12-23 02:47 · Kinan** — pre-process, why the plan looks like this. Popover = a native <dialog> opened with showModal and placed under its button, not the design's "away" button: Esc, focus return, "a press beside it closes it and presses nothing under it" and "no board key fires over it" already work for dialogs (shared/lib/beside.ts, EDITABLE in shared/lib/keys.ts) and stay tested by e2e. Rejected: the popover attribute with CSS anchors (Firefox support not verified) and an absolute div (would need all four behaviours again).
- **2026-12-23 02:47 · Kinan** — pre-process, chips. The whole filter lives in q=, so chips cover every condition in it, typed words and epic:/lane: too, not only people, milestones and tags as in the design. A chip must cut only its own value out of its own term: setTerm merges "tag:a tag:b tag:c" (all of them) into "tag:a,b" (either), so removing a chip with setTerm would widen the filter. That is why conditions() is a new function in filterterm.ts. "N shown" counts the cards drawn, logbook cards included; it can differ from the sum of the lane numbers, which leave the logbook out.
- **2026-12-23 02:47 · Kinan** — pre-process, small points settled. (1) The second search button in the header goes: the sidebar has the same button (44VTZY) and Ctrl/Cmd-K stays. (2) Filter controls and agents show on the Board view only, as in the design; on other views they changed nothing on screen. (3) The header title stays the repository name: Roadmap, Settings and Release notes already have headings of their own. (4) The bell and the agents stay on the phone although the design hides them there. (5) "Esc leaves the filter as it was" ends, because ticks now apply at once; x clears one group. (6) Update pill, warnings and "to file" become badges in the header.
- **2026-12-23 02:47 · Kinan** — pre-process, found in the code. When the board read fails with no board on screen, App.svelte falls through to "Loading…" for ever (last else of the board branch); it needs its own state with Try again. "live.connected" is false until the stream first opens, so an offline notice built on it would flash on every page load; the plan replaces it with "offline", set only by a stream error. board.unsent (internal/cli/web_board.go) lists tickets of the whole repository with a queued write, one entry per ticket.
- **2026-12-23 03:24 · Kinan** — in-progress, what the code does not say. (1) A removed .jaira is listed by the hub as 'the board is not readable: stat .../.jaira/tickets: ...', not as ErrNoStore; App.svelte noBoard matches both (the plan assumed only the second). (2) A tick in Filters uses setTerm, as the old picker did: two terms of the same group (tag:a tag:b, 'both') become one 'either' list on the next tick there. Chips never do that. (3) The box flushes pending text on blur, which is what keeps a word typed just before a tick. (4) coalesced() in live.ts now returns a promise that covers the queued run, so Try again can stay busy. (5) e2e tests after the multi-repo ones need home() first: the bare address opens whatever repo is listed first.
