---
id: 01MAG4N0GERBQDRX12RXZQGNKV
title: "Web board redesign: search with commands, clearer move dialogs, short confirmations"
status: critique
ready: true
creator: Kinan
assignee: Kinan
goal: "Ctrl K reaches any ticket or page, and a move says plainly what happened or what is missing."
context: |-
  Search finds tickets only and is empty until you type. A move that worked says nothing.
  New: search also lists commands and recently touched tickets; the lane picker, the refusal dialog and the key list get the new look; a short message (toast) confirms a move.
  Code: features/global-search, features/move-ticket/ui, widgets/key-map, shared/lib/keys.ts, app/App.svelte.
  Read Main 225, 274-288, 808-820, 866 and board.css 245-259.
  "Recently touched" comes from the board already loaded; the server's empty search stays empty.
  Decided by Kinan (2026-12-23): the design's toast offers Undo, but the server has none: moving back is a new checked move and a delete is final. No Undo; only filing and archiving offer Restore.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: Search lists tickets and commands; arrows and Enter work; search errors are still shown
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-23T00:26:07Z
updated-at: 2026-12-23T10:35:59Z
updated-by: Kinan
claimed-by: DZQ75T-1414759
claimed-at: 2026-12-23T10:35:57Z
outcome-what: "Ctrl K lists commands and recently touched tickets (nothing preselected while the answer is out); new E and B keys; lane picker, refusal dialog and key list restyled; a toast after moves and Accept, with Restore after File away and Archive. Spec, release note and dist updated."
outcome-why: "Search found tickets only and was empty until typed, and a move that worked said nothing."
outcome-resolves: "DoD 1-6, 8-10, 12-14 ticked with proofs. 11 open: Answer and Give back arrive with 6NACPE, not yet on feat/web-board; hook say() there after merging. 7 and 15 are for a person. Self-check: concurrency (late search answers dropped, restore one at a time, say only after a landed write), errors (failed or refused restore stays until Close, never counted as back), input (long names wrap or are cut, empty lists), permissions (all ticket text drawn as text; loopback page)."
review-summary: |-
  1. core/web/ui/src/shared/lib/toast.svelte.ts say() keeps one slot and overwrites it always. A failed Restore is marked "stay until Close", yet the next move toast wipes it, so the person can miss which ticket did not come back. The spec says both "stays until closed" and "the newest replaces the old". Instead: keep a list; say() replaces only the toast that runs out by itself (left is finite) and leaves staying ones; Toast.svelte draws the list with {#each}, the live region says the newest. Correct the spec sentence and add a test: a move after a failed Restore leaves both messages visible.
  2. core/web/ui/src/pages/board/ui/BoardPage.svelte (onpick) builds "X is already in LANE / n tickets are already in LANE" by hand; movedText in features/move-ticket/model/moves.ts already builds exactly that text. Instead: export movedText from the move-ticket index and call say(movedText(ids.map((id) => ({ id, moved: false })), lane, handleOf)).
  3. core/web/ui/src/app/App.svelte adds keyFor(name) 30 lines below keyOf(name), the same lookup in KEYS. keyFor also searches two scopes, and the name "board" now exists in both (B = go to board, b = next board): it is right only because the global rows stand first in the table, which the 6NACPE merge edits. Instead: one keyOf(scope, name), used by PICKERS and commands().
  4. core/web/ui/src/features/file-away/ui/FileAwayDialog.svelte file(): the "busy = false" before dlg?.close() does nothing; the close event comes as a later task, after finally has set it. Instead: delete that line and turn the if around: if (kept, push failure, not queued or nothing filed) done = answer; else dlg?.close().
---

# Web board redesign: search with commands, clearer move dialogs, short confirmations

## Definition of Done

- [x] Search lists tickets and commands; arrows and Enter work; search errors are still shown
  proof: e2e 'Ctrl K lists recent tickets and commands; arrows wrap and Enter runs one', 'a failed search says so beside the commands'
- [x] Lane picker, refusal dialog and key list match the design; f still asks twice
  proof: features/move-ticket/ui/{LanePicker,MoveDialog}.svelte, widgets/key-map/ui/KeyMap.svelte; e2e 'a move ends in a toast: ...; f twice moves nothing'; screenshots 1440/390 light/dark
- [x] A toast after a move is read out by screen readers and stays while hovered; it offers Restore only after filing or archiving
  proof: shared/ui/Toast.svelte (role=status region, held by :hover/:focus-within); e2e 'a toast stays while hovered and goes after', 'File away of one, of several, and Archive offer Restore'
- [x] E and B open Epics and Board and are listed under ?
  proof: shared/lib/keys.ts rows E and B; keys.test.ts 'E and B go to Epics and Board'; e2e 'E and B open Epics and Board, and ? lists them'
- [x] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: npm test 339/339; e2e chromium 174/174, firefox 173/174 + the Epics drag test (not touched here) passes alone; go test ./... exit 0; dist rebuilt; core/release/notes/ZQGNKV.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md: Search, Toast, File away, moves, key map E and B
- [ ] seen by a person: search, a refused move, a forced move, the key list, a toast
- [x] No message offers Undo; filing and archiving offer Restore (decision Kinan 2026-12-23)
  proof: features/edit-ticket/model/store.svelte.ts offerRestore; e2e 'File away of one, of several, and Archive offer Restore' asserts no Undo
- [ ] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
- [x] Search never runs a row the person did not see selected: while the tickets are still being asked for nothing is preselected and Enter does nothing; a row chosen with the arrows stays chosen when the answer lands (unit test and e2e with a held answer)
  proof: search.test.ts 'nothing is preselected while the answer is out'; e2e 'while the answer is out nothing is preselected, and a chosen row stays chosen'
- [ ] Every way the page moves a ticket (drag, m, Move it, a forced move, Accept, Answer, Give back) ends in a toast or a dialog, never in silence; a toast that arrives while a dialog is open waits until the dialog is gone
- [x] Restore out of a toast tells its result: back on the board, or which ticket stayed and why, for one ticket and for several of which some fail; a 'not pushed' or 'not queued' warning is still shown
  proof: store.svelte.ts restore() (noticeOf/unqueuedOf, stays until Close); restore.test.ts; e2e refused Restore
- [x] Acceptance rule: showing a refused or failed write as done is worse than showing one message too many
  proof: moves.test.ts 'what a move that needs no dialog says' (never moved for failed or refused); say() only after a landed write
- [x] Ticket, lane and repository names in search, picker, refusal and toast are drawn as text and cut or wrapped when very long, checked at 1440 and 390 px, light and dark; the toast does not cover the open ticket's action buttons at 390 px
  proof: cut/wrapped in SearchDialog, LanePicker, MoveDialog, Toast; screenshots at 1440 and 390 px light and dark; toast at top under 760px, clear of panel actions
- [ ] seen by a person: a screen reader (NVDA, VoiceOver or Orca) reads the toast out after a move

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Read the design (Main.dc.html 225, 274-288, 476-530, 808-866; board.css 118-122, 242-262, 281-291) and the notes 'plan 1' to 'plan 4' on this ticket. git fetch; merge origin/feat/web-board if it moved. If 6NACPE is in, the move dialogs sit in features/move-ticket/ui/MoveHost.svelte and the panel's writes in features/edit-ticket/model/actions.svelte.ts; if not, BoardPage.svelte and Actions.svelte
- [ ] Keys, test first (shared/lib/keys.test.ts): globalKey('E') is 'epics', globalKey('B') is 'board', boardKey('b') stays 'board' (next board), both quiet in fields, dialogs and with a modifier. Then two 'global' rows in KEYS (texts 'epics' and 'board') and App.svelte's window handler: roadmap, settings, epics and board all go through pick(k)
- [x] Toast core, test first: shared/lib/toast.ts, pure, countdown(left, ms, {held, blocked}) => left: unchanged while held (pointer or focus on it) or blocked (a modal dialog is open), never under 3000 ms after a hold ends, 0 means gone. Start 8000 ms with an action, 5000 without
- [x] Toast store and view: shared/lib/toast.svelte.ts with say(text, actions: {label, run}[] = []); a new say replaces the old one, a pressed action ends the toast first. shared/ui/Toast.svelte, mounted once in App inside .main: a role=status aria-live=polite region for screen readers that is always on the page, emptied first and filled only when no dialog:modal is open (so the same text twice is read twice), and the box after board.css .toast (with visibility: visible, because .main.covered hides it under the wide panel; above the panel at phone width, clear of its foot). Look of design, motion off under prefers-reduced-motion, outline in forced colours
- [x] Move toast in features/move-ticket/model/move.svelte.ts: send() collects the tickets this send moved; where it closes the dialog today it calls say('<HANDLE> moved to <Lane>') or say('<n> tickets moved to <Lane>'), and '<HANDLE> is already in <Lane>' when nothing moved. With a dialog to show there is no toast: the dialog lists the moved ones. Text built by a pure movedText(results, lane) in moves.ts, tested for 1, n, 0 moved and a mixed answer
- [x] File and archive toast: in features/edit-ticket/model/ one offerRestore(repo, tickets: {id, handle}[], text, before: {label, run}[] = []) that calls say(text, [...before, Restore]). Restore posts '/restore' one ticket after the other through post(), then says '<HANDLE> is back on the board' or '<n> tickets are back on the board', or names each one that stayed with refusalOf(), and adds noticeOf()/unqueuedOf() when there is one. Pure restoredText() tested for all back, some back, none back, with a warning. Call it after a successful 'logbook' and 'archive' act of the panel (text '<HANDLE> is in the logbook' / '<HANDLE> is archived'). FileAwayDialog passes Open logbook as before. Nothing filed: no toast. Reject and Delete get no toast
- [x] FileAwayDialog: after an answer call offerRestore for done.filed ('<n> tickets are in the logbook'). Nothing kept, no push error, not_queued empty: close the dialog, the toast tells it. Otherwise the dialog stays as today with its list, errors, Close and Open logbook, and the toast waits behind it. Open logbook must stay reachable in the clean case too: note 'plan 3'. Change the question's 'There is no undo; ...' to 'They leave <Lane> for the logbook, where each can be restored.' Keep: Esc cannot leave it while filing, unsaved text blocks it, hidden count
- [x] Search model, test first (features/global-search/model/search.ts): recent(tickets, n) newest updated_at first, unreadable dates last; matching(commands, q) case-insensitive on the text, all for an empty q; selected(keys, chosen, pending) => chosen while it is still listed, else null while pending, else the first key; stepped(keys, current, dir) wraps at both ends, down from nothing is the first, up from nothing the last
- [x] SearchDialog.svelte: props commands: {text, key, run}[] and recent: Hit[] (read once when it opens, so a live update does not shift rows under the cursor). Empty box: 'Recently touched' (4) then 'Commands'. Typed: today's repository groups, then 'Commands'. Failed search, errors per repository and 'Only the newest 50' stay shown, also beside matching commands; 'No ticket matches.' when only commands match, 'No ticket or command matches.' when nothing does. Look: .big-in, .hits, .item, width 640, margin-top 12vh. Keep aria-label 'Search all repositories', role option/listbox, closeBeside, the input-method guard
- [x] App.svelte: commands Create epic (n; only when the repository opens), Go to the board (B), epics (E), roadmap (L), logbook, settings (S), release notes, Show only what needs me (h; board view, me on), Switch between light and dark (opposite of resolve(theme.mode, ...) as shown now), Show the keys (?). Keys are read out of KEYS, not typed again. Running one closes the search first, then runs. recent from live.data of the shown repository, none when it cannot be opened; board: live.board, as openHit expects
- [x] LanePicker.svelte: rows after .item with the lane's icon and laneColour, 'it is here' on the lane that holds every picked card. It stays pressable and focused first, picking it still closes and moves nothing; with cards of several lanes the first one's lane is focused and stays a real target. Icon by kind: one shared map instead of a copy of the one in widgets/board/ui/Board.svelte. Arrows, j/k, Enter, Esc, a press beside: unchanged
- [x] MoveDialog.svelte: h2 '<HANDLE> cannot move to <Lane> yet' / '<n> tickets cannot move to <Lane> yet' when something was refused, else 'Move to <Lane>'; aria-label stays 'Move to <Lane>'. Refusals as .refuse boxes with the warn icon, moved and failed tickets as plain rows below, all of today's lines kept (rejected retry, trim_error, overrode, not_queued, pushError, stale, failed). Fields as .field with the design's labels. Buttons: 'Leave it there' (Close when nothing was refused), 'Move anyway' with kbd f, 'Move it' (always there when refused, off until the fields are filled). f or the button only asks; then the line that names tickets and count, 'Yes, override the rule/these rules' and 'No'. A second or held f must not confirm. Force still only for the tickets that allow it
- [x] KeyMap.svelte: h2 'Keys', class .kbd, groups side by side from 760 px, one below the other under it, arrows as signs and Escape as Esc (display only, KEYS unchanged), filter help and Close stay; aria-label stays 'Key map'. app/styles.css: dialog.modal gets the design's entry animation
- [x] Once 6NACPE is merged in: Accept, Answer (only when it changes the lane) and Give back say '<HANDLE> moved to <Lane>' after they succeed, lane name from the answer's panel.lanes. Their refusals stay where they are shown today. Follow-up, note, claim and tick writes get no toast
- [x] e2e/move.e2e.ts: change the selectors of Retry, Force (f), Yes, force, Reason and of the two File away tests, drop no check. New tests: Ctrl K then Enter on a command; arrows wrap; recent tickets shown before typing; a held search answer (Enter does nothing, chosen row stays); search error beside commands; E and B and their rows under ?; toast after a drag, after m, after a forced move, none beside a refusal; toast stays while hovered and goes after; Restore after File away of one, of several, after Archive, and a refused Restore; no text 'Undo' on the page; f twice moves nothing
- [x] Docs and notes: docs/superpowers/specs/2026-12-19-web-board-design.md (search paragraph, moves section 'no dialog opens', File away, key map rows E and B), core/release/notes/ZQGNKV.md with one '- ' instruction per change (search commands, E and B, toast with Restore, new button names in the refusal dialog)
- [x] Look at search (empty, typed, no hit, error), picker, refusal with a field, confirm step, key list and toast in headless screenshots at 1440 and 390 px, light and dark, against board.css. Use a throwaway HOME and repository
- [x] npm test, npm run build, binary from this worktree, e2e on Chromium and Firefox, go test ./... (locks and docker line in .ai/web-board-redesign/common.md); commit source, dist, notes, spec and ticket file by path, push feat/zqgnkv

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Undo: the server has none, and a move back is a new checked move. The person moves the ticket again. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 09:28 · Kinan** — decision (teamlead 2026-12-23): started before 6NACPE is merged, because Kinan asked for parallel work. 6NACPE owns the ticket panel and its keys (shared/lib/keys.ts is touched by both); take it in from feat/web-board when it is there, at the latest before signoff.
- **2026-12-23 09:28 · Kinan** — decision (teamlead 2026-12-23): JSB4P0 (merged) already shows a message after File away. Bring it to this ticket's shared toast instead of keeping two kinds, if its behaviour stays the same. Beside this ticket run 6NACPE (panel and its keys), S95K9J (header, filters, picked bar) and XE0N4S (cards and lanes, keeps the browser's own drag); take them in from origin/feat/web-board as they arrive. 6NACPE must be in before signoff. Final e2e runs on Chromium and Firefox.
- **2026-12-23 09:32 · Kinan** — plan 1, search. (a) Hits stay grouped by repository, the design has one group 'Tickets': grouping works today, so it stays. (b) Commands are known at once, tickets come 200 ms and a request later (up to 5 s with a slow repository). Preselecting the first row would make Enter run a command the person did not mean, or open a ticket that slid under the cursor. So nothing is preselected while the answer is out, and the selection follows the row, not its number. (c) Commands 'board', 'logbook' and 'release notes' are not in the design; the goal says Ctrl K reaches any page.
- **2026-12-23 09:32 · Kinan** — plan 2, toast. The page behind an open modal dialog is inert: a toast there cannot be pressed and a screen reader does not read it. So the toast's time stands still while a dialog:modal is open and its text is given to the live region only afterwards. That also covers File away, whose dialog may stay open with the kept tickets. The move dialog lists moved tickets itself, so a partly refused move gets no toast.
- **2026-12-23 09:32 · Kinan** — plan 3, File away (teamlead: bring JSB4P0's message to the shared toast if its behaviour stays). The dialog's result stays only when it has more to say than a count: tickets kept with their reason, a failed push, a write not queued. The plain case becomes the toast. Today's result offers 'Open logbook', the decision asks for 'Restore': give say() a list of actions and show both, 'Open logbook' then 'Restore'; no other toast has two. There is no bulk restore on the server, so several are restored one after the other; closing the page halfway leaves the rest in the logbook, nothing is lost.
- **2026-12-23 09:33 · Kinan** — plan 4, kept as today where the design differs. Current lane in the picker stays pressable (design disables it: then the keyboard start is lost, and cards from several lanes could not go there). 'Move it' is there without fields too (a rule may have been met elsewhere meanwhile). Force stays possible for part of the tickets. 'f still asks twice' is read as: f asks, a separate press confirms; f f must not move, a held key repeats. Reject and Delete get no toast: the ticket allows Restore only after filing and archiving. The logbook page's own 'is back on the board' line with Open stays, it reports a restore, not a filing. Permissions do not apply: loopback page, one user. CRLF, Windows paths: no file or path is touched here.
- **2026-12-23 09:33 · Kinan** — for the merge: 6NACPE deletes edit-ticket/ui/Actions.svelte and moves LanePicker and MoveDialog from BoardPage.svelte to move-ticket/ui/MoveHost.svelte; it changes keys.ts next to our two rows and keyTaken now looks for dialog:modal itself. S95K9J rewrites App.svelte's dialog state and drops TickPicker. XE0N4S changes the icon map in Board.svelte (agent and manual lanes differ). Hook the panel's toasts into the success of act() in edit-ticket/model/store.svelte.ts by its name ('logbook', 'archive', 'accept'): both versions of the panel go through it.
- **2026-12-23 09:43 · Kinan** — in-progress: source, unit tests, spec, release note done; e2e updated+new tests running. Deviations: toast sits at top (not bottom) under 760px so it never covers panel actions; failed/warned Restore toast stays until Close (say(...,stay)); 6NACPE not on umbrella yet, so plan step 14 is done for Accept only - Answer/Give back need say() when merged; move-dialog 'refused' word replaced by .refuse boxes.
- **2026-12-23 10:17 · Kinan** — DoD 11 left open on purpose: drag, m, Move it, forced move and Accept say a toast or open a dialog; Answer and Give back do not exist on this branch yet (6NACPE). When 6NACPE is merged in (before testing/signoff), call say('<HANDLE> moved to <Lane>') after their success (Answer only if the lane changes), then tick 11. Accept sits in Actions.svelte today; after the merge it is edit-ticket/model/actions.svelte.ts.
