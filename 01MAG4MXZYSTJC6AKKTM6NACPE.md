---
id: 01MAG4MXZYSTJC6AKKTM6NACPE
title: "Web board redesign: ticket panel with tabs, and sign-off or answer on top"
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: A person can decide on a waiting ticket without scrolling.
context: |-
  Accept sits far down one long scroll (widgets/ticket-panel, features/edit-ticket/ui/Actions.svelte), and an agent's question has no answer field.
  New: tabs Overview, Review, Notes and Links; a box on top with either Accept and Give back or the question and an answer field; Move and a "..." menu at the bottom.
  Read Main 229-270, 782-805, board.css 181-204, and Ticket.dc.html and PhoneTicket.dc.html for the states.
  Fields the design leaves out: body, after-done, tier, mode, creator and waiting-on go in Overview; lane fields and executed-by in Review; follow-up, Restore, Reject, Archive, File away and Delete in "...".
  Decided by Kinan (2026-12-23): "Answer and resume" in the design always moves to in-progress. Save the answer as a note, preselect in-progress if the board has that lane, otherwise ask for the lane.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: Four tabs with counts and arrow keys; the panel opens on Review for a ticket in signoff
tags:
  - web
blocked-by: []
related: []
commits:
  - 0d41e07b47ce1a84d19e6f8fe08b23ae24ec7721
  - 713963ce188614e2a069ffe6425f7d890a419be3
  - f61fe10e52dd6584a65505516ed13251b8f71dc7
  - 1405c0634bff19da1dd338897e32522e0bc6ba27
created-at: 2026-12-23T00:26:04Z
updated-at: 2026-12-23T05:14:18Z
updated-by: Kinan
claimed-by: DZQ75T-890126
claimed-at: 2026-12-23T05:04:30Z
outcome-what: "The web board's ticket panel has a bar, a box under the title (Accept/Give back, or question with answer field and lane), tabs Overview/Review/Notes/Links, a foot with Move and a '...' menu, checklist boxes, dialogs for Give back/Reject/Delete and keys a/R/X. The server adds panel.lanes, takes 'from' on notes, reject and delete, and 'answers' on notes and move, which empties the answered question in the same write. The lane picker and move dialog are drawn by App on every page. Last round: a dialog asked for right after closing another now opens (fresh Ask per ask, old close listener removed)."
outcome-why: "Accept sat far down one long scroll and an agent's question had no answer field."
outcome-resolves: "DoD 1-8 and 10-17 proven by e2e (Chromium 166/166, Firefox 166/166), npm test 328/328, go test ./... exit 0. Checked for the last fix: concurrency (late close event against a new dialog, also same kind twice), error paths (refusal still shows in the dialog), unusual input and permissions unchanged by it. DoD 9 (seen by a person) is left open."
review-summary: none
round: 3
back-from: optimize
back-by: lane
back-count: 1
review-gaps: |-
  Second pass (after 713963ce): nothing to remove. The lost dialog is fixed; its listener wrapper in Ask.svelte and the key block in TicketPanel.svelte both do work and stay.
  First pass, folded: the lane-list loop in internal/cli/web_panel.go and web_source.go into webLanes; the 'archive' badge rule in App.svelte into the existing badgeLane, its nested tint conditions into a table; the two dialog-draft checks in TicketPanel.svelte. Removed: locals that only copied props and a key conditional in Ask.svelte, the exports GIVE_BACK and REJECT, a once-used value in Overview.svelte, CSS repeated by .scroll > * or by the base rule, dynamic imports and a second place table in places.test.ts, two stale comments. Fixed a race in the e2e test 'a board without in-progress'.
  Left: the 30-second clock in both TicketPanel.svelte and SessionsStrip.svelte (five lines; sharing needs a new module); --flag-answer and --flag-signoff in styles.css, unused now, because 815N4H removes that whole block; giveBack and reject in actions.svelte.ts, alike but with different bodies; 'l.depth * 1' in Links.svelte, older code that only moved file.
---

# Web board redesign: ticket panel with tabs, and sign-off or answer on top

## Definition of Done

- [x] Four tabs with counts and arrow keys; the panel opens on Review for a ticket in signoff
  proof: e2e 'tabs: a sign-off opens on Review, arrows, Home and End choose'; TicketPanel.svelte tablist
- [x] Accept, Give back (asks for a note) and Answer work, and show a refusal in place
  proof: e2e 'an answer is saved as a note', 'Give back keeps its text on Escape, shows a refusal in the dialog', 'Accept after another session sent the ticket back is refused'
- [x] Checklist boxes step todo, doing, done; superseded and proof can still be set
  proof: e2e 'a checklist box steps todo, doing, done'; panel.test.ts nextState; proof field in Checklist.svelte
- [x] Every field editable today is still editable
  proof: Overview.svelte keeps title, goal, context, assignee, tier, mode, question, waiting on, body, checklists, pickers; npm run e2e 164/164
- [x] Reject, Delete and Give back are dialogs; a, R and X still work
  proof: e2e 'a accepts, R and X open their dialogs', 'a delete that could not be queued'; Ask.svelte
- [x] Drafts and the not-saved and not-queued warnings survive a tab change (e2e)
  proof: e2e 'a typed note and a refused save survive a tab change', 'typing in the panel ... text' (conflict across tabs), 'a milestone write that was not queued stays' (Notes tab)
- [x] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: npm test 328/328; e2e Chromium 164/164 and Firefox 164/164; go test ./... exit 0; dist rebuilt; core/release/notes/6NACPE.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md Detail drawer, panel.lanes, key map
- [ ] seen by a person: a signoff, a question, a blocked and a normal ticket, in light and dark and at phone width
- [x] Answering saves the answer as a note, preselects in-progress and lets the person change the lane; a board without in-progress asks for one (decision Kinan 2026-12-23)
  proof: e2e 'an answer is saved as a note', 'a board without in-progress asks for a lane'; panel.test.ts startLane
- [x] Changed-by, commits, epic, last model and plan count are in the panel, because the new card drops them (decision Kinan 2026-12-23)
  proof: Overview.svelte changed by, Pickers epics; Review.svelte commits and Last model; Checklist.svelte plan n/m
- [x] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
  proof: npm run e2e 164/164 with every old assertion kept; fields placed per the in-progress note
- [x] Accept, Give back and the answer field with its button are in view without scrolling at 1440x900 and 390x844, also with a 300-character title and a 60-line question or verdict (e2e)
  proof: e2e 'the decision is in view without scrolling, on a screen and a phone'
- [x] An answer is written once: a double press sends one, a refused or lost request keeps the text and the lane choice, a ticket another session moved meanwhile is refused and not moved; after it landed the question field is empty, unless somebody asked a new question meanwhile (e2e)
  proof: e2e 'an answer is saved as a note' (double press), 'a lost answer keeps the text and the lane', 'a question asked while the answer was on its way stays'
- [x] The box, Move, the menu and a, R, X offer only what the place takes (board, ref, behind, logbook, archive, unknown lane), and a ticket of another board gets its own board's lanes (unit test over places.json, Go test for panel.lanes)
  proof: places.test.ts 'Accept, Give back and the answer field stand only where a move is taken'; web_panel_test.go TestWebPanelListsTheLanesOfTheTicketsBoard; Foot.svelte takes()
- [x] Text typed for Give back, Reject or an answer stays when its dialog or tab is closed: it is listed as unsaved text at the top and can be discarded there; a tab with unsaved or refused text says so on the tab (e2e)
  proof: e2e 'Give back keeps its text on Escape', 'Reject and Delete of a ticket moved ... discarded', 'a typed note and a refused save ... the tab says so'
- [x] acceptance rule: a ticket left where it is with the typed text kept is the lesser mistake than a move, a rejection or a delete the person did not mean
  proof: e2e 'a lost answer ...', 'Reject and Delete of a ticket moved while the dialog was open do nothing'; actions.svelte.ts stillIn

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Server: internal/cli/web_panel.go adds panel.lanes, the lanes of the ticket's own board as web.Lane in board order, through the helper in web_source.go. Failing test first in web_panel_test.go: a ticket on a second board gets that board's lanes, one in an unknown lane still answers. Type it in entities/ticket/model/full.ts, with updated_by
- [x] Pure rules with unit tests first, new features/edit-ticket/model/panel.ts: firstTab(waiting), tabOf(slot), nextState(todo>doing>done>todo, superseded>todo), giveBackLanes (before the ticket's lane, no parking), answerLanes (no terminal, no parking, not a lane that itself waits for an answer), startLane (in-progress or ''), answerNote(answer, question on one line). Cases: board without in-progress, renamed lanes, empty question, CRLF, a question holding a heading
- [x] keys.ts: panel rows a accept, R reject, X delete, with tests in keys.test.ts: quiet while typing, with Ctrl/Alt/Meta, on key repeat and with a dialog or the menu open; r still reloads
- [x] MoveHost.svelte in features/move-ticket/ui: move the scope and settled effects, LanePicker and MoveDialog out of BoardPage, drawn by App while a board is loaded. The m key and the endDrag effect stay in BoardPage. Run the existing move e2e tests unchanged before going on
- [x] PanelSlot.svelte: bar as in Main 230 (copy id, lane badge, previous, next, wide, close), body as a scrolling part plus a fixed foot; keep the resize grip, the width, Esc and the full-width phone form. Add the missing icons (up, down, copy, more) to Icon.svelte
- [x] Split TicketPanel.svelte into Overview, Review, Notes and Links beside it, all four mounted and hidden when not chosen, with role tablist, arrow keys, Home and End; the choice is made once per opened ticket, so a live update never switches the tab. l opens Links. Widen ui/keys.test.ts to the new files, so no each block there is keyed either
- [x] Place every field, checked against today's panel: Overview has goal, plan, done when, context, body, after done, waiting on, question, assignee, claim, milestones, epics, tags, tier, mode, creator, changed by, dates, full id; Review has outcome, review, gaps, lane fields, last model (executed-by), commits; Links has blocked by with pull request and unknown entries, follows and all groups. Read-only, rejected, missing and not-pushed lines stay above the tabs. Write the list with its new places as a note
- [x] Decide.svelte, the box under the title: sign-off with verdict, Accept and Give back, or the question with answer field, lane choice and button; long text scrolls inside the box. Below it the reason of a blocked ticket and the agent at work (data.sessions). e2e first: accept, give back, answer, each refusal shown in the box
- [x] Answer write as the note 'how Answer works' says: drafts.submit with one move, or a note where the lane stays, then the question emptied with version. If emptying fails say so in the box and do not send the answer again. e2e: double press, lost request, moved by another session, new question meanwhile, a board without in-progress
- [x] Dialogs for Give back, Reject and Delete on the dialog.modal frame, from the box, the menu and the keys; each names the lane shown when it opened (from), keeps its text as a draft on Esc and Cancel, and shows the refusal inside. The panel's list of homeless text shows that draft while the dialog is closed
- [x] Foot: Move (off with a reason where the ticket is not on the board on screen) and the ... menu with Raise follow-up, Restore, File away, Archive, Reject, Delete; Esc closes the menu and not the panel, focus goes back to its button, refusals stand above the foot. The follow-up form stays inline, above the tabs
- [x] Checklist: a box button that steps the state (role checkbox, mixed for doing) and a small Superseded button per item, both through the existing state draft so conflict and not-saved messages stay; SavedText takes the control in place of its select. Test two fast steps: the item ends on done, not on doing
- [x] Styles from board.css 72-87, 117-122 and 181-204 on the existing tokens; phone targets of 44px, reduced motion, forced colours. Screenshots at 1440 and 390, light and dark, of a signoff, a question, a blocked, a normal and a filed ticket, compared with Ticket.dc.html and PhoneTicket.dc.html
- [x] e2e/move.e2e.ts: move the helpers actions(), act() and onAccept() to the box, menu and dialogs, and the panel tests to the tab their field is on; keep every assertion. New: drafts, conflict, not-saved and not-queued survive a tab change; Accept in view at both sizes
- [x] Spec 2026-12-19: Detail drawer, the panel row (lanes), Card facts now in the panel, key map (a, R, X), Answer and Give back. core/release/notes/6NACPE.md in the code commit, one instruction per line
- [x] npm test, npm run build, then the binary, npm run e2e on Chromium and Firefox, go test ./... under the locks named in common.md; commit code, dist, notes and the ticket file by path, push feat/6nacpe

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Answer: boards can name lanes differently, so the design's fixed move to in-progress is only the preselected lane. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 02:42 · Kinan** — teamlead 2026-12-23: blocker 44VTZY is met, merged into feat/web-board at 52f8e735; it sits in signoff for Kinan's look.
- **2026-12-23 02:43 · Kinan** — dispatcher: subagents transport, one agent per lane. Open decisions: none left. The answer lane and the fields the design drops are decided by Kinan above.
- **2026-12-23 02:46 · Kinan** — Claim: this lane did not take the claim. 'jaira claim' said DZQ75T-1389486 held it for moments; that shell is gone and it wrote nothing after the claim, so it is most likely the dispatcher's own. Not stolen.
- **2026-12-23 02:46 · Kinan** — pre-process, how Answer works. One POST /tickets/{id}/move carries {to, from, note}: the server writes the note and the lane in the same write (core/move/move.go), so a failure halfway cannot lose or double the answer.
A move to the lane the ticket is already in writes nothing, its note included (web_move.go, Unchanged). There the answer goes to POST /notes instead.
Nothing in jaira clears 'question' on a move, and the page counts every ticket with a question under Needs me. So after the answer landed the page empties the field, as the dispatcher skill does with 'jaira set <id> question='. It sends the version the move answered and only when the question still reads as it did at the click: a newer question stays.
The note ends with 'Question was: <question on one line>', so nothing is lost. On one line, because CleanNote refuses a later line that looks like a heading or a checklist item, and the question would then block every answer.
- **2026-12-23 02:46 · Kinan** — pre-process, small points settled.
Keys: a, R and X do not work on the page today. The spec's key map lists them, shared/lib/keys.ts never got them. This ticket adds them to the 'panel' rows; the look of the key list stays with ZQGNKV.
Counts: Notes and Links carry a number, Overview and Review none, as in the design (Main 856).
Lanes: Give back and Answer need the lanes of the ticket's OWN board, which may not be the board on screen. The server adds panel.lanes; accept_to is worked out the same way.
Preselected lane: in-progress, for Give back too, by the rule Kinan set for Answer. No such lane: nothing is chosen and the button stays off until one is.
Question outside the human lane (testing sets one at its round limit): the box shows it there too. In signoff the question is text above Accept and Give back.
Move button: the lane picker and the refusal dialog are drawn by BoardPage only, so Move would do nothing on Epics or Roadmap. They go into one small MoveHost that App draws on every page. XE0N4S edits BoardPage and ZQGNKV the dialogs: keep that change small.
Tabs stay mounted and are hidden, not removed: a half-typed field, an open picker and a warning survive without extra code.
- **2026-12-23 03:07 · Kinan** — in-progress: panel built. Field places: above tabs = title, read-only/rejected/missing/not-pushed lines, decision box, blocked reason, agent at work, unsaved text, follow-up form; Overview = goal, plan, done when, context, body, after done, waiting on, question, assignee, claim/milestones/epics/tags, tier, mode, creator, changed by, when, id; Review = outcome, review, gaps, lane fields, last model, commits; Links = blocked by (PR/unknown too), follows, groups. Refused Accept shows below the box, not inside, so it stays once the ticket left signoff. a/R/X are quiet while the ... menu ([data-menu]) is open. e2e fixtures: move to human from todo, not in-progress (outcomes owed).
- **2026-12-23 03:29 · Kinan** — critique round 1, seven findings, all to fix:
1. features/edit-ticket/model/actions.svelte.ts stillIn(): the lane check before reject, delete and a same-lane answer is a read in the browser followed by a write that names no lane, so a ticket moved in between is still rejected or deleted. The server already has this check for a move (MoveInput.From, move.CheckFrom). Let POST /reject, DELETE and POST /notes take an optional "from" in core/web/write.go, call move.CheckFrom in internal/cli/web_write.go under w.begin() (Go test each), send it from the page, delete stillIn.
2. features/edit-ticket/model/actions.svelte.ts sendAnswer(): the answer lands in one write and the question is emptied in a second, which costs a retry loop, the 'stuck' store and its message in Decide.svelte, and leaves the ticket in the new lane with its answered question still set. The 'stuck' line also stays after the person emptied the question. Empty it in the write that carries the note: give the move and the notes request an "answers": "<question shown>" field, and beside req.Note in core/move/move.go (not in Stage, which a refused move keeps) empty question only while it still reads so. Then drop the loop, 'stuck' and its message. Keep the check that a lost same-lane answer is not noted twice.
3. features/edit-ticket/model/panel.ts giveBackLanes(): offers lanes that wait for a question (human), which the gate refuses without one, and the dialog has no question field. Use answerLanes(lanes.slice(0, at)), which already leaves them out; change panel.test.ts and the spec line on Give back.
4. widgets/ticket-panel/ui/TicketPanel.svelte: the old panel said 'waiting on your answer' / 'waiting on your sign-off' for every ticket in such a lane. Now nothing says it where the box is absent: a human lane with an empty question, or a ticket on its ref, behind it. DoD 12 keeps it: show the line above the tabs when panel.waiting is set and neither signsOff nor asks holds, with an e2e check.
5. shared/lib/keys.ts panelKey(): the '[role="menu"]' test matches nothing in the page; the menu has data-menu, which nothing reads either, and TicketPanel.svelte already keeps a, R, X quiet through its 'menu' state. Drop the selector, its test case and data-menu; keep the state.
6. features/edit-ticket/model/panel.ts Lane and the inline lanes type in entities/ticket/model/full.ts copy BoardLane of entities/board. Use BoardLane in both. Drop '!l.unknown' in panel.ts and its test row: panel.lanes comes from set.Lanes, which never holds an unknown lane (only lane.Columns adds them).
7. widgets/ticket-panel/ui/Val.svelte imports PanelData from '@/entities/ticket/model/full', the only component reaching past an entity's index. Export the type from entities/ticket/index.ts and import it there. features/move-ticket/index.ts: drop the exports scope and settled, only MoveHost uses them now.
- **2026-12-23 03:29 · Kinan** — critique round 1, let stand: the split into four mounted tabs, one dialog component for Give back, Reject and Delete, MoveHost in App, and m staying in BoardPage (pre-process note 'small points settled'), so the m on the Move button does nothing on Epics and Roadmap; the keys belong to ZQGNKV.
For testing: the text of an answer or a give back is kept when the dialog closes or another ticket is opened, the chosen lane is not. It goes back to in-progress. After an answer landed the choice stays for the next question of the same open ticket. Check this against the acceptance rule (DoD 17).
- **2026-12-23 04:10 · Kinan** — in-progress round 2: all seven critique findings fixed. New: POST /notes, /reject and DELETE take 'from'; /notes and /move take 'answers' (the question, emptied in the same write). Notes and Delete check 'from' inside the ticket lock. Reject checks it before Store.Reject, not inside: a CLI command in that window still wins (shortcut comment in web_write.go). A dedupe of a lost same-lane answer now also needs the question to read differently, so the same answer to the same question asked again is still written.
- **2026-12-23 04:11 · Kinan** — critique round 2: none. Read only the seven findings of round 1 and commit 1405c063, which answers all seven. Let stand: Reject checks 'from' just before its write and not inside it (round 1 asked for no more; the shortcut comment in internal/cli/web_write.go names the gap).
- **2026-12-23 04:35 · Kinan** — optimize: sent back for one defect, not a cleanup because the fix changes behaviour. After Escape or Cancel on Reject, Give back or Delete, a second dialog opened at once (R, Escape, X) does not appear and the key press is lost.
Cause: the browser sends a dialog's 'close' event a moment after it closed. If X sets 'asked' in TicketPanel.svelte in between, the late event of the first dialog runs onclose and sets asked to null. Ask.svelte is also reused for the new kind, and its showModal effect does not run again.
Proof: X sent before the 'close' event gives 0 Delete dialogs, X sent 100 ms after it gives 1. The e2e test 'a accepts, R and X open their dialogs' fails from it: 2 of 8 runs on 1405c063, so it was there before this lane; 1 of 8 after it.
Fix to consider: a new Ask per opening ({#key asked}), whose onclose clears 'asked' only while it is still its own. Add an e2e check that presses the key before the 'close' event.
Checked with the cleanup: npm test 328/328, go test ./... exit 0, full e2e in Chromium 164/165; the one failure was the test race fixed here, which passed in 3 reruns. Full e2e not rerun after that test edit, Firefox not run.
Claim not taken: DZQ75T-3643617 held it, the critique lane's shell, which is gone.
- **2026-12-23 05:03 · Kinan** — optimize round: fixed the lost dialog (close event arrives late). Each ask now gets a fresh Ask that drops its close listener when replaced; e2e closes and presses the next key in one task, since two keypresses do not hit the gap reliably. Same pattern (onclose resets shared state) is older code in App.svelte search/help and RoadmapPage, other tickets' pages, not touched.
- **2026-12-23 05:04 · Kinan** — critique round 3: none. Read only optimize's one finding (the lost dialog) and commit 713963ce, which answers it: a fresh Ask per opening, and a replaced one drops its close listener. Checked that the dropped listener leaves no stale 'asked': App.svelte unmounts TicketPanel when the panel closes. Let stand: the same close pattern in App.svelte and RoadmapPage, other tickets' pages (optimize round note). No test was run in this lane.
- **2026-12-23 05:07 · Kinan** — optimize round 2: no code changed, so no commit. Checked on 713963ce: npm test 328/328; a fresh build equals the committed dist; go vet clean on the touched packages; the dialog tests, 'Give back keeps its text' and 'a board without in-progress' passed in 8 of 8 Chromium runs (before the fix 1 to 2 of 8 failed). Full e2e, Firefox and the full Go suite were not run in this lane.
- **2026-12-23 05:14 · Kinan** — bughunt: change: blocker: core/web/ui/src/features/edit-ticket/model/places.ts:31 - class: a leftover question is read as an open one in every lane, the terminal one included; asks() only looks at 'question is not empty', but only this page empties it: 'jaira note' plus 'jaira move' and the terminal board leave the text on the ticket. Example: question asked in human, answered with a note, ticket moved on by the CLI to done: the panel shows 'The agent asks' with in-progress preselected, and 'Answer and resume' pulled the finished ticket from done back to in-progress. answerLanes leaves out terminal and parking lanes, so in done and blocked there is no '(stays)' choice either. 6 filed tickets of this repository carry such a question. The needs-me filter (entities/board/model/columns.ts:29, older) reads any question the same way, so lanes between are at least consistent with it; the terminal lane is the clear wrong case. ran: scratch Playwright script against a binary of 713963ce, chromium (box count 1 in done, status afterwards in-progress)
- **2026-12-23 05:14 · Kinan** — bughunt: change: core/web/ui/src/features/edit-ticket/ui/Ask.svelte:52-55 - class: after an await the page acts on the panel without checking which ticket it shows now; example: delete A while the answer takes 3 s, press Cancel, open B: when A's answer arrives, B's panel closes. The replaced Actions.svelte guarded this with stillOn(), FollowUp.svelte:36,66 still does; the delete lost it. Typed drafts survive. ran: scratch Playwright script with a delayed DELETE, chromium and firefox (panel count 0 after opening B)
- **2026-12-23 05:14 · Kinan** — bughunt: change: core/web/ui/src/features/edit-ticket/ui/Ask.svelte:92 - class: Cancel (and Escape or a press beside the dialog) stays usable while the write is under way and stops nothing, for all three dialogs: delete, give back, reject; example: 'Delete for good', then Cancel while the answer is pending: the dialog closes as if cancelled and the ticket is deleted for good; give back then Cancel: the ticket still moved to in-progress. A push takes seconds, so the window is real. ran: scratch Playwright script with a delayed DELETE and a delayed move (delete and give back); reject: read, same code path
- **2026-12-23 05:14 · Kinan** — bughunt: change: core/web/ui/src/widgets/ticket-panel/ui/Foot.svelte:57-58 - class: a key is shown that nothing handles on this page; m is only handled in BoardPage, which is not mounted elsewhere; example: a ticket open on Epics or Roadmap shows an enabled Move button with 'm' and the title 'Move (m)', pressing m does nothing, clicking the button works. ran: scratch Playwright script (dialogs after m: 0, after click: 1, on both pages)
- **2026-12-23 05:14 · Kinan** — bughunt: change: core/web/ui/src/features/edit-ticket/ui/Checklist.svelte:39 - class: the superseded button toggles from the last loaded state (it.state) and not from the state shown by the draft, unlike the box beside it, which uses the shown one; example: two fast presses on Superseded, the second meant to undo the first, end on superseded instead of todo; aria-pressed (line 73) reads the same old state, so a pending or failed save shows the box as superseded and the button as not pressed. ran: scratch Playwright script (state after two presses: superseded); failed save: read
- **2026-12-23 05:14 · Kinan** — hunt report: 5 findings, all change (1 blocker, 4 edges), no pre-existing, notes on 6NACPE | read whole: core/edit checklist.go and file.go, core/move/move.go, core/web/write.go, internal/cli web_panel, web_write, web_move, web_source and delete, the UI's edit-ticket feature without Pickers and Unqueued, ticket-panel, panel-slot, MoveHost, App, BoardPage, keys.ts, Icon, full.ts; dist rebuilt from source and identical; read as a diff only, not whole: internal/tui/model.go (one changed line, a nil argument), the tests and move.e2e.ts; not read: release note, spec | not checked: phone width and screen readers, a real slow remote (delays were simulated), the Go and e2e suites were not run. The hunter's first command printed the start of 'jaira show' unfiltered; the output was cut before the ticket and was not opened
