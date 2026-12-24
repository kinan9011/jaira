---
id: 01MAG4N9Y82TBFEEDZS9815N4H
title: "Web board redesign: settings and release notes in the new look"
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: "Every setting is visible and changed in one click, and the redesign is complete."
context: |-
  Settings are dropdowns, the ring and the empty-lane width exist only as keys c and z, and release notes show one version at a time.
  New: segmented controls and switches, compact or detailed cards, lane rows with up, down and on/off, and all release notes on one page.
  Code: pages/settings, widgets/lane-editor, features/release-notes/ui, entities/board/model/view.svelte.ts.
  Read Main 203-223, 852-854 and board.css 228-232.
  Long choice lists stay a dropdown. Logbook days keep a Save button, so a half-typed number is not saved.
  This ticket comes last because it removes the old CSS variable aliases the first redesign ticket kept.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "Segmented controls, plus switches for ring, empty lanes and notifications"
tags:
  - web
blocked-by: []
related: []
commits:
  - 07276fe7e8b753a8e0f4dc6b4a81b2677c20ea17
created-at: 2026-12-23T00:26:16Z
updated-at: 2026-12-24T00:12:59Z
updated-by: Kinan
claimed-by: DZQ75T-3875516
claimed-at: 2026-12-23T23:58:49Z
outcome-what: "Settings has segmented controls and switches, compact cards and lane rows with up, down and on/off; release notes are all on one page; fixed the roadmap arrow keys, long epic short names and ticket rows at phone width. After critique: setting rows share one snippet, dead style rules removed, a failed lane Edit answers at its row. Round 2 (07276fe7): old CSS variable names replaced and their block deleted, with a unit test for undefined var() names; the panel's agent line follows the card's rule (agentLane in edit-ticket/model/panel.ts); an added text that leaves the store in any way forgets its picked lane. Round 3 (critique): the draft store alone forgets a picked lane (spent() removed, gone() takes repo, id, name)."
outcome-why: "Settings were dropdowns, ring and empty-lane width existed only as keys, release notes showed one version at a time, three phone-width faults came from earlier reviews, the redesign's alias block was still there, and the review of 6NACPE found the panel naming agents on rejected tickets and missing them in lanes with no file."
outcome-resolves: "DoD 1-6, 8, 10-19, 21, 22 met with tests. Round 2 checks on 07276fe7: npm test 405/405, the two touched e2e tests in Chromium (both failed on the old build), go test ./core/web/... ./core/release/... ok, before/after screenshots of every page show no CSS difference. Checked: error paths (refused send then emptied), unusual input (lane with no file, filed, rejected, only-on-ref, Windows path), concurrency (text retyped or emptied while a send is out keeps or drops as before), permissions (nothing new trusted). Open: 7 (no full e2e, Firefox or full go test under the teamlead's load limits), 9 and 20 (person). Round 3: both critique findings done; npm test 405/405, seven answer, Give back and toast e2e tests in Chromium ok; no Go code touched, no release note as nothing visible changes. Checked concurrency (answer box readonly and Give back box disabled while a send is out), error paths (a refused send keeps text and lane), unusual input (emptied text); permissions not touched."
review-summary: none
round: 4
back-from: critique
back-by: lane
back-count: 1
review-gaps: "Second pass (07276fe7, adf484e8). Removed: discard() in edit-ticket/model/store.svelte.ts, which only forwarded to drafts.discard once the draft store forgets the picked lane itself (Unsaved.svelte calls drafts.discard, as NewText and SavedText do); in app/tokens.test.ts a style:--name pattern and a backslash replacement that changed nothing. Left: agentLane in edit-ticket/model/panel.ts, as nothing else builds the unknown lane on the page (the board gets it from the server); the .muted and .error rules each page has, as everywhere in this UI. First pass (b517a90e). Removed: the page padding and section layout that Settings, Release notes and Logbook each repeated (now once in app/styles.css); a condition in notifyState that could never matter; stranded comments. Left: EpicsPage keeps its own padding, its phone value differs."
---

# Web board redesign: settings and release notes in the new look

## Definition of Done

- [x] Segmented controls, plus switches for ring, empty lanes and notifications
  proof: e2e 'up to four values are a segmented control...' and 'the ring and empty-lane switches...'; SettingsPage.svelte, shared/ui/Choice.svelte
- [x] Compact or detailed cards, remembered by the browser
  proof: e2e 'the ring and empty-lane switches are c and z, and compact cards...'; view.svelte.ts setCompact, BoardCard.svelte
- [x] Lane rows have up, down and on/off; switching off a lane that holds tickets is refused
  proof: e2e 'switching a lane off asks once...'; LaneEditor.svelte; core/lane/order.go Remove
- [x] The Default board section and lane edit, new, publish, refresh and adopt are still there
  proof: e2e lane editor and default board tests; SettingsPage.svelte Default board, LaneEditor.svelte Edit/New/Publish/Refresh/Adopt
- [x] All release notes are on one page, unread ones marked
  proof: e2e 'the release notes are all on one page, unread ones marked...'; NotesPage.svelte
- [x] The old CSS variable aliases are gone from app/styles.css and unused
  proof: app/tokens.test.ts; 'Old names' block gone from app/styles.css
- [ ] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: head 8347cea7: npm test 375/375, e2e 194/194 Chromium, go test ./... exit 0, dist equals a fresh build, core/release/notes/815N4H.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md: Settings and Release notes entries, lane-editor row, Card spec, Epics view, D3
- [ ] seen by a person: settings and release notes in light, dark and at phone width
- [x] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
  proof: full e2e 194/194 (Chromium), npm test 375/375; no existing assertion dropped
- [x] On the roadmap at 390px the arrow keys scroll the selected box fully into view (RoadmapGraph.svelte focusTarget; e2e); it worked before AE8R5G
  proof: e2e 'at phone width the arrow keys scroll the selected roadmap box fully into view'; RoadmapGraph.svelte focusTarget
- [x] A long epic short name can be read in full on the epic's sheet (EpicList.svelte), also without a mouse
  proof: e2e 'a long epic short name can be read in full at 390px/1440px'; EpicList.svelte .name
- [x] At 390px an epic's ticket row that counts through another ticket and says its file is behind the ref stays inside its frame (TicketCard.svelte; checked in a browser)
  proof: e2e 'at phone width no combination of marks takes an epic ticket row out of its frame' (Chromium); TicketCard.svelte media block
- [x] a choice of up to four values is a segmented control, a longer one (also when the file holds a hand-written value) a dropdown; the value the file holds is always shown, and a refused pick goes back to it with the server's words under its row; unit test and e2e
  proof: settings.test.ts 'a known choice reads as words...'; e2e 'up to four values are a segmented control...' and 'a refused ... goes back to the saved value'
- [x] switching a lane off asks once before its file is deleted from the board, switching on is one click; a refusal (tickets in it, also when another session just moved one in) leaves the switch on and is shown at that row; e2e
  proof: e2e 'switching a lane off asks once, switching on is one click, and a lane with tickets stays on...'
- [x] the Notify me switch is the header's bell: blocked or unsupported it is off, disabled and says why, and a dismissed browser question leaves it off; e2e
  proof: e2e 'the Notify me switch is the header's bell...'; notify.svelte.ts notifyState
- [x] the release notes keep the important mark, code in backticks, the loading, empty and error texts, and the arrow keys (left goes to the older version, right to the newer); e2e
  proof: e2e 'the release notes are all on one page...' and 'the release notes say loading, a failed load and no notes'
- [x] at 390px no combination of marks on an epic's ticket row (via, unfinished, rejected, only on ref, file behind ref, take-out button) leaves its frame; e2e over the combinations
  proof: same e2e, 28 combinations; TicketCard.svelte
- [x] acceptance rule: a second click is better than losing an edited lane file, and a ticket row on two lines is better than one that is cut
  proof: switch-off question in LaneEditor.svelte; TicketCard.svelte wraps at phone width; e2e for both
- [ ] seen by a person: the Notify me switch in Settings in a real browser asks for permission once, and stays off with its reason after Block
- [x] In the ticket panel the agent line shows only for a ticket on the board that is not rejected, and a ticket in a lane its board has no file for names its agent as the card does (TicketPanel.svelte; from the review of 6NACPE)
  proof: features/edit-ticket/model/panel.test.ts 'the lane an agent line is judged by'; e2e 'the panel names an agent at work by the card'
- [x] A text emptied by hand forgets its picked lane, like Discard does (edit-ticket store; test)
  proof: drafts.test.ts 'every way an added text leaves the store is told'; e2e 'the lane picked for an answer or a Give back stays with the text'

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Merge origin/feat/web-board if it moved. Build dist and a binary as baseline, then reproduce the three edges at 390px in Chromium: roadmap arrow keys, long epic short name, via + file behind ref. Write what causes the roadmap one as a note
- [x] Roadmap: failing e2e at 390px (arrow right, down and left over a branched roadmap; after each press the focused box lies fully inside the visible frame, both ways). Then in RoadmapGraph.svelte focusTarget: focus({preventScroll:true}), then scrollIntoView({block:'nearest',inline:'nearest'}), as BoardPage.svelte key() does. Keep the 'keep' rule and the preventScroll-free path of a dialog giving focus back working
- [x] Epics: failing e2e with a 60-letter short name at 390 and 1440px (scrollWidth <= clientWidth, whole text visible). Then EpicList.svelte .name wraps (overflow-wrap: anywhere) instead of nowrap and ellipsis
- [x] TicketCard.svelte: failing e2e at 390px over the mark combinations (route the epics answer), no child's right edge outside the li. Then in the 759px media block flex-wrap: wrap and .title flex-basis 3rem, so a row breaks only when it does not fit. The desktop row stays one line
- [x] Move .narrow, .sheet, .set and .sub of LogbookPage.svelte into app/styles.css (design board.css 34, 208, 228-231, 288) and use them there, so settings and notes do not copy them; compare a screenshot of the logbook before and after. The class names sub and set are scoped elsewhere (BoardCard, AgentsMenu): check those too
- [x] shared/ui/Choice.svelte: label id, options {value,text}, value, onpick. Up to 4 options: .seg in role=group with aria-labelledby, buttons with aria-pressed and data-value; more: select.field. A press on the value shown sends nothing. Labels in edit-settings/model/settings.ts choiceLabel (None, One per lane, One worker, Sonnet, Haiku, Opus; anything else as it is), unit test first
- [x] SettingsPage.svelte, This browser: Theme as Choice (setMode as today), Cards as Choice, switches (.sw, role=switch, aria-checked) for the ring (toggleBand), empty lanes (toggleWiden) and Notify me (notify, toggle from features/notify). Move the bell's title texts from BellButton.svelte into features/notify/model as one function both use; under the switch it is the hint
- [x] Compact cards: boardView.compact in entities/board/model/view.svelte.ts, key jaira-board-cards, detailed unless 'compact' is stored, setter beside toggleBand. BoardCard.svelte reads boardView itself and leaves the goal line out, so BoardPage.svelte and Board.svelte are not touched. e2e: goal gone, still gone after reload, back with Detailed
- [x] SettingsPage.svelte, Board and agents: dispatch, chat model and notes language as Choice on the existing pick/picks/errors code, unchanged; days keep .field, Save, #set-days and #err-days. Keep all hint facts (file names, chatModelNote) and p.saved. Default board: the two fieldsets in a .sheet, warnings, Save default board
- [x] Server: LaneRow in core/web/config.go gets kind and agentic, filled in row() of internal/cli/web_config.go; Go test in web_config_test.go first; type in entities/lane/model/editor.ts
- [x] LaneEditor.svelte rows as the design: one .sheet, 48px rows with icon in the lane's colour, name, id, source, tier, drifted, description, then Edit, Publish, Refresh, up, down, switch; at 390px the controls go under the name. Lanes that are off follow under their own heading with Edit and a switch that is off. laneColour(id, lanes = board.lanes) takes the editor's lanes, so another board's colours stay. Take entities/lane/model/icon.ts and its index line byte for byte from origin/feat/zqgnkv, and the 'up' icon line from origin/feat/6nacpe, so the merges are clean
- [x] LaneEditor.svelte behaviour: switch off opens the question that Remove opens today (Switch off / Keep), switch on is addLane; the answer of a write is shown under the row it is about, else on top; after a write the focus returns to the control pressed (busy disables it) or, when the row changed lists, to its switch. New lane, file form, shared, adopt, warnings, refusals in the new look with .btn, .badge, .field
- [x] NotesPage.svelte: all versions under each other, one section per version in a .sheet, h2 with a blue New badge for the first release.unread; 'Unreleased' reads Next release with the badge On this branch; keep 'since x, n unread', important, code, the three texts. Arrow keys scroll the next older or newer heading to the top; the pager goes. Marking as read stays as it is
- [x] e2e: helpers that read and pick a row's value whether it is a segment or a select, and use them for #set-dispatch, #set-model, #set-lang (about lines 1700-2110); Move left/right becomes up/down, Remove becomes the switch (2116-2340). No assertion is dropped. New tests for each definition-of-done item above
- [x] Spec: Settings and Release notes entries in the UI list (there are none today), compact cards in Card spec, D3 wording, z and c also in Settings, the kind and agentic fields in the lane-editor row, epic name and ticket row at phone width. Note core/release/notes/815N4H.md, one line per change, including that Remove is now the switch
- [x] Targeted checks: npm test, the touched e2e tests, go test ./core/web/... ./internal/cli/...; rebuild dist, then the binary. Screenshots of settings, release notes, epics and roadmap, light and dark, 1440 and 390px, against board.css. Commit and push
- [x] Second round, only after 6NACPE and ZQGNKV are in feat/web-board: merge it, replace every old name by the one it stands for (block 'Old names' in app/styles.css; also entities/lane/model/colour.svelte.ts and App.svelte), delete the block. Unit test: every var(--name) without a fallback used under src is defined there, so an old name left by any branch fails. Rebuild dist, compare screenshots of every page

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Default board, lane edit, new, publish, refresh and adopt stay, although the design leaves them out. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 14:05 · Kinan** — teamlead 2026-12-23: started before 6NACPE and ZQGNKV are merged, to save time. Settings, lane rows, release notes and the three added edges (from the reviews of AE8R5G and 6F39PB) can be built now. Definition-of-done item 6 (old CSS variable aliases) comes last, after both are in feat/web-board, because their branches may still use the aliases. blocked-by was cleared for that reason only.
- **2026-12-23 14:06 · Kinan** — dispatcher: order of work. Now: everything except definition-of-done item 6 (old CSS variable aliases). Leave the aliases in app/styles.css and item 6 unticked until 6NACPE and ZQGNKV are merged into feat/web-board; then a second in-progress round removes them. An open item 6 is therefore no finding in the first critique and optimize round. Full suites run in testing; before that, targeted tests.
- **2026-12-23 14:06 · Kinan** — dispatcher: files two open tickets change, so stay out of them where possible: app/App.svelte, pages/board/ui/BoardPage.svelte, widgets/ticket-panel, widgets/panel-slot, widgets/key-map, features/edit-ticket, features/move-ticket, features/global-search, shared/lib/keys.ts. See git diff origin/feat/web-board...origin/feat/6nacpe --stat, same for feat/zqgnkv. Where a line in one of them is unavoidable, keep it to that line. ZQGNKV brings a shared toast (shared/ui/Toast.svelte): do not build a second one. Reuse Popover.svelte (align), Icon.svelte, ticketState in columns.ts, atWork() in session.ts. Before planning compact or detailed cards read BoardCard.svelte (XE0N4S). Temporary files go into /home/rukawa/ai-tmp/claude-1000/s/461741281763/scratchpad/815n4h/ and nowhere else in the scratchpad.
- **2026-12-23 14:09 · Kinan** — pre-process: why the plan looks like this.
- Switching a lane off deletes its file in .jaira/lanes. Edits made only there are gone, and drift does not report a changed built-in lane. So it keeps the question Remove asks today. Options were: 1. always ask (taken: no feature lost, no server logic); 2. ask only where the file differs from the shipped one (one click more often, needs a new server check); 3. never ask (loses edits). The design's one-click switch is only sample data.
- A lane that is off has no place in the order: the server puts it back where its 'after:' says. So off lanes stand in a list of their own, not between the others as in the design.
- The refusal for a lane with tickets exists already: core/lane/order.go Remove, answered as 409. The page only has to show it at the row.
- The design has 3 chat models and 3 languages; the board has 4 of each, None included, plus whatever a file holds by hand. Hence: up to 4 segments, else a dropdown.
- Not seen in a browser yet: why the roadmap arrow keys fail at 390px. The plan's scrollIntoView is a guess from the code (focus() alone moves the frames today); reproduce first.
- An epic's long title is cut too, but Edit shows it whole. The short name is nowhere else, so only that one changes.
- App.svelte and BoardPage.svelte need no line in the first round. Board.svelte is left alone as well: ZQGNKV changes the import line next to the one compact cards would need.
- Aliases: 6NACPE and ZQGNKV both still use them (checked 2026-12-23), so item 6 stays for the second round.
- **2026-12-23 14:09 · Kinan** — pre-process: input classes. Empty: no lanes, no notes in the build, no epic name beside the title. Large: about 45 releases on one page, a 200-letter lane or epic name, a hand-written model name (dropdown). Special characters: Cyrillic in the languages; notes, lane and epic texts stay text, never markup. Two at once: another session moves a ticket into the lane being switched off (server refuses), quick double picks (the newest answer speaks for its row, tests exist), a repo switch while a write is out (tests exist). Halfway failure: a lost answer keeps what was typed (tests exist). Permissions: browser notifications blocked, unsupported or dismissed; storage switched off, where compact cards only last for the visit. CRLF, Windows and paths: not touched. Blocker rule: default.
- **2026-12-23 14:11 · Kinan** — in-progress: the roadmap arrow failure reproduced as guessed: focus() alone leaves the box partly outside the .frame at 390px; preventScroll + scrollIntoView(nearest) fixes it. All three edges reproduced by failing e2e before the fix.
- **2026-12-23 14:42 · Kinan** — teamlead 2026-12-23, through the dispatcher: definition-of-done items 21 and 22 (from the review of 6NACPE) are done in the second round, together with item 6, after ZQGNKV is merged into feat/web-board, because ZQGNKV changes TicketPanel.svelte too. Open items 6, 21 and 22 are no finding in the first critique and optimize round. 6NACPE is in feat/web-board (7d0f28a4): it is merged into this branch once the first round's in-progress work is committed. Stop before testing until ZQGNKV is in. The final report names the head sha and, for that head, e2e Chromium, e2e Firefox, npm test, go test, hunt and review verdict. The items 'seen by a person' stay open; the teamlead carries out the acceptance.
- **2026-12-23 14:44 · Kinan** — in-progress round 1 done (head 8347cea7); open: item 6 and plan step 17 (aliases, second round), items 9, 20 (person), 21, 22 (wait for ZQGNKV). Findings: (1) shared sheet/row styles are scoped '.page > .narrow' because PanelSlot has its own .narrow class; a page overriding them needs higher specificity (LogbookPage). (2) Icon.svelte gets only the 'up' line; 6NACPE adds up/down/copy/more at the same anchor and the base already has a 'down' further below, so check for a duplicate 'down' key when merging. (3) No screenshot comparison of epics/roadmap: their changes are checked by geometry e2e only.
- **2026-12-23 14:49 · Kinan** — critique round 1, read at 8df7b870 (the four commits and the merge, dist left out). To change:
1. pages/settings/ui/SettingsPage.svelte: five rows (theme, cards, agents per ticket, chat model, notes language) repeat the same block of label, Choice, hint and refusal, while the switches beside them share the snippet toggleRow. Write one snippet choiceRow(id, name, options, value, onpick, hint, error = '') and render the five rows with it; ids and texts stay.
2. Style rules that do nothing or stand twice. Delete justify-self in shared/ui/Choice.svelte (then the class choice too) and for .days and .sw in SettingsPage.svelte, the phone ones included: the auto column is as wide as the control, and at phone width app/styles.css '.set > :nth-child(2):not(.sub)' already says start. Move '.sw:disabled' out of SettingsPage.svelte and LaneEditor.svelte to the .sw rules in app/styles.css. Delete '.sub' in LaneEditor.svelte: '.page > .narrow .sub' in app/styles.css covers it.
3. widgets/lane-editor/ui/LaneEditor.svelte openEdit: a failed Edit sets msg without lane, so it shows above the whole list while every other row button answers at its row. Set lane: l.id there.
4. core/web/ui/e2e/move.e2e.ts: epicsAnswer, settings and notesAnswer each copy the lookup of the start repository that home() already has. Use one helper that opens a view of it (view, on = page) in all four. In the release notes test drop h.replace('New release', ''): no heading reads that.
Checked for 2: in Chromium the four kinds of control have the same place and width with and without justify-self: end (desktop grid, rebuilt from the CSS).
Let stand, do not raise again: BoardCard reads boardView.compact itself although band is a prop (note 14:09, keeps Board.svelte free for ZQGNKV); the question before a lane goes off and the separate list of off lanes (note 14:09); '.page > .narrow' and the nth-child rule (note 14:44 and the design's own board.css); laneIcon taken from ZQGNKV; items 6, 21, 22 (note 14:42). The release note lines saying what Remove and left/right used to be follow the pattern of 6F39PB and AE8R5G.
Before rebuilding core/web/ui/dist: wait until the running full e2e (jaira-merge) has ended.
- **2026-12-23 15:03 · Kinan** — critique round 1, items 1-4 done: choiceRow snippet, dead style rules gone and .sw:disabled in app/styles.css, failed Edit answers at its row (new e2e, seen failing first), openStart() helper in move.e2e.ts. After the change: npm test 386/386, e2e Chromium 219/219, go test ./core/web/... ok. No release note line: no behaviour users had before changes. Firefox and full go test are left to testing.
- **2026-12-23 15:04 · Kinan** — critique round 2, read at 3d2b9ef4 (only the four findings of round 1 and the commit that answered them): all four are addressed, nothing new. choiceRow renders the five rows with the same ids and texts; the start repository lookup exists once in move.e2e.ts; .sw:disabled stands only in app/styles.css and in the rebuilt dist; openEdit answers at its row. No tests were run in this pass. Items 6, 21 and 22 stay for the second round (note 14:42).
- **2026-12-23 15:35 · Kinan** — optimize: no behaviour changed. Screenshots of settings and release notes before and after are byte-identical (light, dark, 1440 and 390px); the logbook was only looked at, at 390px light, as its ticket ids are random. npm test 386/386, e2e Chromium 219/219, go test ./core/web/... ok. After merging ZQGNKV check that Board.svelte has no KIND map of its own any more. Testing was not started: it waits for ZQGNKV (note 14:42).
- **2026-12-23 15:35 · Kinan** — dispatcher: first round done at b517a90e (critique 2 rounds, optimize 1). The ticket stands in testing, but testing has NOT started: it waits until ZQGNKV is in feat/web-board. Then, in this order: move back to in-progress, merge feat/web-board, items 6, 21, 22 and plan step 17, critique, optimize, testing with the hunt (e2e Chromium and Firefox, npm test, go test), fresh review, signoff.
- **2026-12-23 23:57 · Kinan** — teamlead 2026-12-24, through the dispatcher: do not wait for the merge of ZQGNKV; its head 812bc071 (signoff, review accept) is merged into this branch directly. Second round now: items 6, 21, 22, plan step 17, and Board.svelte must have no KIND map of its own. Then critique, optimize, targeted tests, and stop in testing: no whole browser run and no full round until the teamlead says so, because 29XD4Y and K5M5X2 land first and are taken in before it. Two full rounds run on this machine: Go with --cpus=2, single browser tests only, none under the e2e lock.
- **2026-12-24 00:05 · Kinan** — in-progress round 2: aliases replaced 1:1; before/after shots of board, panel, epics, roadmap, logbook, settings, notes (light/dark, 1440/390) differ only in the 'Last sync' clock and render jitter on the disabled Notify switch. Board.svelte already uses laneIcon, no KIND map of its own. Not run, by the teamlead's load limits: full npm run e2e (only 'panel names an agent' and 'lane picked for an answer', Chromium), Firefox, full go test (only core/web, core/release). So DoD 7 is unticked; tick it after the full round.
- **2026-12-24 00:07 · Kinan** — critique round 3, read at 07276fe7 (b517a90e and 07276fe7; the merge 7a264655 only for its conflicts). To change:
- core/web/ui/src/features/edit-ticket/model/actions.svelte.ts: spent() does a second time what 07276fe7 moved into the store (drafts.drop tells gone, which calls forgetLane). The answer box is readonly and the Give back box disabled while the send is out, so the text that lands is the text that was sent and drop always runs. Delete spent() and its comment, call drafts.submit directly in sendAnswer and giveBack, and make forgetLane private to store.svelte.ts.
- core/web/ui/src/features/edit-ticket/model/drafts.ts and store.svelte.ts: "is it an added text" is asked twice, in drop and again in the callback. Let gone take (repo, id, name), like failed beside it, and pass forgetLane itself as the callback; update the one test in drafts.test.ts.
Let stand: agentLane in edit-ticket/model/panel.ts (places.ts whereOf does not fit, it splits off behind-ref, which the board still draws as a card); tokens.test.ts; the aliases replaced one for one; the page layout rules in app/styles.css. No tests were run in this pass. DoD 7 stays open by the load limits (note 2026-12-24 00:05).
- **2026-12-24 00:07 · Kinan** — critique round 3, for the second finding: forgetLane and lanes are consts declared below drafts in store.svelte.ts, so handing forgetLane over directly throws when the module loads. Move both above drafts, or keep an arrow: (repo, id, name) => forgetLane(repo, id, name).
- **2026-12-24 00:08 · Kinan** — in-progress round 3: both critique findings done (spent() gone; gone() takes repo,id,name and is forgetLane itself, lanes block moved above drafts). npm test 405/405, 7 answer/Give back/toast e2e by name in Chromium ok. No Go code touched, no go test. No release note: nothing a user can see changes. DoD 7 stays unticked until the full round.
- **2026-12-24 00:09 · Kinan** — critique round 4, read at adf484e8 (only the two findings of round 3 and the commit that answered them; d784d89a is the same commit before an amend that changed the ticket file alone): both addressed, nothing new. spent() is gone, sendAnswer and giveBack call drafts.submit directly, forgetLane is private to store.svelte.ts and stands above drafts, gone takes (repo, id, name). Both boxes are locked while a send is out (Decide.svelte readonly, Ask.svelte disabled), so drop always runs for a sent text. No tests were run in this pass.
- **2026-12-24 00:11 · Kinan** — optimize round 2: no behaviour changed. npm test 405/405, go test ./core/web ok, two e2e by name in Chromium ok (the lane picked for an answer; Reject and Delete with Discard). tokens.test.ts still fails on a planted old name. Not run, by the teamlead's load limits: full e2e, Firefox, full go test. Definition-of-done item 7 stays unticked. Testing was not started.
- **2026-12-24 00:12 · Kinan** — dispatcher: second round done at 1f95abf5 (ZQGNKV 812bc071 merged, items 6, 21, 22, critique silent, optimize done). The ticket stands in testing, but testing has NOT started. On the teamlead's word: take in feat/web-board with 29XD4Y and K5M5X2, then testing with the hunt (e2e Chromium and Firefox, npm test, go test ./...), fresh review, signoff.
- **2026-12-24 00:12 · Kinan** — teamlead 2026-12-24 (second message), through the dispatcher: do not wait for the merges. feat/k5m5x2 at cffaba9b (contains 29XD4Y 2a36ac43 and ZQGNKV 812bc071) is merged into this branch. On that head now: the whole hunt, npm test, build equals dist, go test -race ./... with --cpus=2. A blocker from the hunt is fixed, other findings stay notes. No whole browser run and no review yet; the ticket stays in testing until the teamlead says so. A fix for a flaky browser test ('a refusal on the page outlives another write', timeout on '#set-days') may still come into this head.
