---
id: 01MAH3TCPRK70AQCVR9NVEA1MT
title: An answered question no longer counts as open once the ticket moves on
status: in-progress
ready: true
creator: Kinan
assignee: Kinan
goal: "The question field says one thing only: a question is open right now."
context: |-
  After a question is answered, the ticket still counts as waiting for a person, in every later lane up to done.
  Example: 'jaira move <id> --to human --question "blue or red?"', then move it on to in-progress, signoff, done. 'jaira show <id> --json' still has question "blue or red?" in done.
  Cause: no move clears the field, neither 'jaira move' (core/move/move.go) nor a move from the web board (internal/cli/web_move.go).
  What a user sees: the count beside Board and the needs-me filter (key h) in the web board list tickets nobody has to answer. The rule is waitsForPerson in core/web/ui/src/entities/board/model/columns.ts.
  Found by the bug hunt on XE0N4S (2026-12-23). The fault is older than XE0N4S. There the card was made to ask by its lane only, so the card is right without this ticket.
  Known: a worker may also set the question field in a work lane and stop there; that question is open and must stay until it is answered. So clear the field when the ticket leaves the lane that requires a question, and keep the text as a note so the record is not lost.
  ZWK0PF wants an open question to show in every lane; it needs this first.
definition-of-done: "A ticket that leaves a lane requiring a question has an empty question field afterwards, from the CLI and from the web board (Go tests)"
tags:
  - web
  - cli
blocked-by: []
related:
  - 01M263PXWYJ9F6TG6EQSZWK0PF
follows: 01MAG4MVBDFWPVRN58WYXE0N4S
commits: []
created-at: 2026-12-23T09:30:49Z
updated-at: 2026-12-24T04:52:28Z
updated-by: Kinan
claimed-by: DZQ75T-4116272
claimed-at: 2026-12-24T04:48:21Z
outcome-what: "A ticket in signoff with an open question now says Asks you instead of Sign off; a blank question stays Sign off. Test rows, e2e, spec badge line and dist updated."
outcome-why: "A lane change now empties answered questions, so a question still on a signoff ticket is open (DoD 4 and 9)."
outcome-resolves: "DoD 4 holds in every lane before the last one, signoff included. Checked: unit tests 406/406, Go core/web and core/release, affected e2e 22/22 in Chromium and Firefox. Pure display condition: no concurrency, error path or permission surface; blank question covered."
review-summary: |-
  1. core/web/ui/src/entities/ticket/model/card.ts stateBadge: a ticket in signoff with an open question still says "Sign off", so definition-of-done item 4 (every lane before the last one says Asks you) and item 9 do not hold there, and the release note and the spec's badge list say otherwise. XE0N4S had "&& !t.question" in this condition and dropped it (cad093cd) only because no move cleared the field; that reason is gone. Put it back as "lane.requires_human_exit && !lane.requires_question && !t.question?.trim()", turn the card.test.ts row that pins 'Sign off' with question '?' into 'Asks you' (a blank question stays 'Sign off'), and in e2e move.e2e.ts drop the unused signoff branch of asksIn and call asksIn('signoff') instead. The panel's sign-off box stays as it is.
  2. core/web/ui/src/features/edit-ticket/model/panel.ts startLane: the third parameter status is not needed. answerLanes(lanes, status) already leaves in only the parking lane the ticket is in, and giveBackLanes leaves in none. Use [picked, lanes.find((l) => l.kind === 'parking')?.id, 'in-progress'], and drop the argument in Decide.svelte and panel.test.ts.
  3. core/move/question_test.go TestMoveKeepsAQuestionSetMeanwhile: its comment says the text that was read is kept beside the newer question, but the test checks only the field, and definition-of-done item 8 names it as proof. Also check that exactly one note line 'Question was: old?' is there.
round: 3
back-from: critique
back-by: lane
back-count: 2
---

# An answered question no longer counts as open once the ticket moves on

## Definition of Done

- [x] A ticket that leaves a lane requiring a question has an empty question field afterwards, from the CLI and from the web board (Go tests)
  proof: core/move/question_test.go TestMoveEmptiesTheQuestionOnLeavingAQuestionLane; internal/cli/question_close_test.go TestMoveCommandClosesTheQuestion, TestWebMovesCloseTheQuestion
- [x] The question text is still readable on the ticket after that move
  proof: core/move/move.go closeQuestion: 'Question was:' line in the move's note; question_test.go checks it per case
- [x] A question set in a work lane stays until somebody clears it (Go test)
  proof: question_test.go cases 'work to work/parked/done'; TestMoveCommandClosesTheQuestion (question set in a work lane stays over a move)
- [x] An open question makes a ticket wait for a person in every lane before the last one again: the card says Asks you, with ring and flow map mark, in a work lane too; once the ticket has left a question lane it no longer does (e2e test; Kinan's decision of 2026-12-23, widens XE0N4S item 13 again)
  proof: core/web/ui/src/entities/ticket/model/card.ts stateBadge; card.test.ts 'one badge, the first that applies'; e2e move.e2e.ts 'an open question asks in a work lane too...' (todo, human, signoff; Chromium and Firefox)
- [x] npm test, e2e in Chromium and Firefox and go test -race ./... pass; core/web/ui/dist is rebuilt; core/release/notes/VEA1MT.md tells the user what changed; the web board spec and every doc, role or lane prompt that says how the question field behaves match the new behaviour
  proof: npm test 406/406; e2e chromium 257/257, firefox 256 pass 1 skipped 0 fail; go vet + go test -race ./... exit 0; dist rebuilt; core/release/notes/VEA1MT.md; spec, docs/COMMANDS.md, jaira and teamlead skills, run-lane.sh comment updated
- [x] Every way out of a question lane does it, because it happens once in core/move.Move: 'jaira move' with and without --force, the web board (drag, m, Move it, bulk, Answer, Give back, forced), the terminal board (move, forced move, send-back), parking in blocked too (going back into the question lane then asks for a question again). A move from one question lane to another keeps the question. A question that came after the answered one stays: one given with the move itself (--question), or one set by another session after the page or command read the ticket
  proof: core/move/move.go closeQuestion runs inside Move for every caller; internal/tui/sendback_test.go TestSendBackOutOfHumanClosesTheQuestion; question_close_test.go (move, web move, bulk, answer, give back); question_test.go (forced, parked, question lane to question lane, --question, newer question)
- [x] The text is kept in one note, 'Question was: <question on one line>', at the end of the move's own note when it has one; not written a second time when the note already holds it (the web answer). Tested with: no question, a blank one, several lines, a line that reads like a heading or a checklist item, two processes moving the same ticket at once (one note)
  proof: question_test.go cases none/blank/several lines/structure/note holds it, TestMoveKeepsOneNoteForTwoAtOnce
- [x] acceptance rule: losing the text of a question, or emptying one nobody has read, is worse than showing an answered one once too often
  proof: question_test.go 'a newer question than the one answered', TestMoveKeepsAQuestionSetMeanwhile, TestRefusedMoveKeepsTheQuestion
- [x] Tickets that already carry an old answered question: nothing rewrites them. In done and in the logbook they no longer count anywhere (count beside Board, h, card, flow map); in an open lane they say Asks you until answered or emptied, and the release note names the command, jaira set <id> question=
  proof: columns.test.ts 'a question left in the terminal lane' and 'filed tickets are history'; count.test.ts; core/release/notes/VEA1MT.md '- ! ' line names jaira set <id> question=
- [x] An open question on a parked ticket says Asks you too, and the panel then offers the answer box, with the parked lane preselected so that answering alone does not unpark it (unit tests)
  proof: places.test.ts 'a question left on a finished ticket is not open, on a parked one it is'; panel.test.ts 'a parked ticket offers its parking lane'; e2e 'a question left on a finished ticket is not asked; one on a parked ticket is'

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Go tests first, red, in core/move/question_test.go (reuse fixture, fullBoard, mk from move_test.go): table over from human to in-progress, signoff, blocked, done, back to todo, each plain and forced: field empty, exactly one 'Question was:' note; work lane to work lane, to blocked and to done keeps the question and writes no note; --question given with the move stays and the old text is noted; question lane to question lane keeps it; Answers older than the field keeps the newer one; note that already holds the text gets no second; multi-line and '## Definition of Done' text stays on one line and adds no checklist item; blank question; refused move changes nothing; two stores at once as in TestMoveCountsOneReturnForTwoAtOnce
- [x] core/move/move.go: remember the question before staging (req.Answers, else the loaded t.Question). Inside the final Mutate, before the status is written, when t.Status is a lane with RequiresQuestion: empty the field through Answered() unless req.Question is set or the target requires a question too; add 'Question was: ...' (strings.Fields joined by a space) to the move's note unless the field still reads as that question, was already empty, or the note holds the text. Any other lane: Answered(t, req.Answers) as today. No change in the callers. Update the comments on Request.Question, Answers and Note
- [x] Tests at the callers: internal/cli (jaira move out of human, then jaira show --json: question empty, text in a note; jaira set question= in in-progress stays over a move), web_from_test.go or web_move_test.go (move, bulk move, answer with one note only, give back), internal/tui (a send-back out of human)
- [x] core/web/ui/src/entities/board/model/columns.ts, columns.test.ts first: ticketState says done for a filed ticket or the terminal lane, then wait for a person's lane or a non-blank question, then work, then stop. waitsForPerson becomes ticketState(t, lane, false) === 'wait', so count, h, badge, ring and flow map share one rule. Rewrite the comments and test rows that say no move clears the field; correct the comment in card.test.ts
- [x] Panel: places.ts asks() drops only the terminal lane, places.test.ts with it; answerLanes in panel.ts also offers the parking lane the ticket is in, and Decide.svelte preselects it there; panel.test.ts
- [x] e2e in core/web/ui/e2e/move.e2e.ts: turn 'a question left on a card neither rings nor asks' into: a question in a work lane says Asks you, has the ring and the wait mark on the flow map, counts beside Board and under h; the same ticket after human and a move on has none of them. Extend 'a question left on a done or blocked ticket' with a question set while parked. Remove the question-stripping route in 'File away stays on the thin last lane', done tickets no longer count
- [x] Texts: docs/superpowers/specs/2026-12-19-web-board-design.md (the move row, sidebar count, decision box, Answer, badge list, One state, h key); docs/COMMANDS.md move row; core/role/jaira/SKILL.md human lane; jaira-teamlead SKILL.md step 2 of 'Three rounds' (the move out of human empties the field); comment above q0 in jaira-dispatcher/scripts/run-lane.sh, its code stays, since a question from a work lane or an older jaira can still be there. 30-human.md, announce.go and jaira-cockpit say nothing that becomes wrong: no change
- [x] core/release/notes/VEA1MT.md, one line each: the move out of a question lane empties the question and keeps it as a note; a question in any open lane says Asks you; '- ! ' line: empty an old answered question with jaira set <id> question=. Correct the line in core/release/notes/XE0N4S.md that says such a question shows only under h, it is still unreleased
- [x] npm test, npm run build, then the binary from this worktree; look at a question in todo, blocked and done, and one moved on from human, in light and dark at 1440 and 390px; full e2e in Chromium and Firefox, gofmt on changed files, go vet, go test -race ./...; commit and push

## Progress
- **2026-12-23 15:47 · Kinan** — decision (Kinan 2026-12-23, teamlead chat): start after ZQGNKV and 815N4H are merged, into feat/web-board. After the fix a card may show Asks you for an open question in every lane again, as Kinan first decided for XE0N4S (its definition-of-done item 13).
- **2026-12-24 04:01 · Kinan** — brief (dispatcher 2026-12-24), for pre-process. Settle these in the plan: (1) every way a ticket leaves a question lane: jaira move, web board (drag, m, Move it, Answer, Give back, forced move), terminal board, parking in blocked and back, a send-back; find all callers, fix once in the shared code. (2) A question a worker sets in a work lane and stops with stays until somebody clears it. (3) The text stays readable as a note, written once, also with two writers at the same time. (4) Tickets that already carry an old answered question: do they still count? Say what happens to them; the smallest honest answer is enough. (5) jaira-cockpit, roles, lane prompts and docs that read the question field. History: XE0N4S item 13, its notes of 2026-12-23 09:28 and 11:18, and columns.ts ticketState / waitsForPerson.
- **2026-12-24 04:04 · Kinan** — pre-process, why the plan looks like this. Class of fault: a field that says 'open now' is set by one step and closed by none. One place fixes it: every lane change goes through core/move.Move (callers: internal/cli/flow.go, internal/cli/web_move.go, internal/tui/model.go twice, internal/tui/signoff.go). The question must be remembered before Stage runs, because --question overwrites the field first, and judged inside the last Mutate, because a second mover then finds the ticket in another lane and writes no second note.
Decisions. (1) Parking counts as leaving: the definition of done says so, the text is in the note, and the gate asks again on the way back into human. (2) 'jaira set board=' can put a ticket into the first lane of another board (core/edit/set.go, landed). That is no move and nobody answered, so the question stays and shows there. (3) An explicit 'jaira set question=' writes no note, as today; jaira-cockpit and the dispatcher roles use it after they noted the decision. (4) 'Every lane before the last one' is read as every lane but the terminal one, so blocked counts although it stands after done. (5) Old answered questions cannot be told from open ones a worker left in a work lane, so nothing is cleaned up automatically; the release note says how to empty them.
Input classes: paths, Windows and platform do not apply, nothing touches files beyond Store.Mutate. Permissions: no new right, the same people may move as before. Two clones: each writes its own note and a merge keeps both; one clone emptying and the other setting a new question is a merge conflict on question, as for other prose. Nothing here needs an item seen by a person. The terminal board's card is ZWK0PF.
- **2026-12-24 04:13 · Kinan** — in-progress: 'jaira set board=' also writes a new status when the new board lacks the ticket's lane (core/edit/set.go:188). Left alone on purpose: a board change answers nothing, so an open question stays (DoD 8). Screenshots (light/dark, 1440/390) of todo, blocked, done and moved-from-human tickets checked: match the existing components. .claude/skills/jaira/SKILL.md got the same three lines as core/role/jaira/SKILL.md.
- **2026-12-24 04:21 · Kinan** — in-progress, one red test in the first 'go test -race ./...' (load ~5): TestHerdrHcTabListSaysWhichTerminalDidNotAnswer/ls_hangs, 'a hung hc ls: exit 137, stderr ""' (role_test.go:1085). Cause: race in herdr-hc.sh bounded() (parent's TERM to the watchdog beats its echo), older than this ticket, reproduced deterministically; filed THKZKY. core/role rerun with -race passed. The other red test there, TestEveryInstalledFileIsAShippedVersion, was mine: ran scripts/shipped-history.sh --write.
- **2026-12-24 04:42 · Kinan** — critique, round 1: 1. core/web/ui/src/entities/ticket/model/card.ts stateBadge: a ticket in signoff with an open question still says "Sign off", so definition-of-done item 4 (every lane before the last one says Asks you) and item 9 do not hold there, and the release note and the spec's badge list say otherwise. XE0N4S had "&& !t.question" in this condition and dropped it (cad093cd) only because no move cleared the field; that reason is gone. Put it back as "lane.requires_human_exit && !lane.requires_question && !t.question?.trim()", turn the card.test.ts row that pins 'Sign off' with question '?' into 'Asks you' (a blank question stays 'Sign off'), and in e2e move.e2e.ts drop the unused signoff branch of asksIn and call asksIn('signoff') instead. The panel's sign-off box stays as it is.
2. core/web/ui/src/features/edit-ticket/model/panel.ts startLane: the third parameter status is not needed. answerLanes(lanes, status) already leaves in only the parking lane the ticket is in, and giveBackLanes leaves in none. Use [picked, lanes.find((l) => l.kind === 'parking')?.id, 'in-progress'], and drop the argument in Decide.svelte and panel.test.ts.
3. core/move/question_test.go TestMoveKeepsAQuestionSetMeanwhile: its comment says the text that was read is kept beside the newer question, but the test checks only the field, and definition-of-done item 8 names it as proof. Also check that exactly one note line 'Question was: old?' is there.
Rebuild core/web/ui/dist after 1 and 2.
Let stand: closing the question once in core/move.Move, read before Stage and judged inside the last Mutate (pre-process note 04:04); an explicitly set question replaces the old text without a note, also when that move is then refused (same note, decision 3); 'jaira set board=' keeps the question (note 04:13); the page still writes its own 'Question was:' line and Move skips the second one (definition-of-done item 7).
- **2026-12-24 04:47 · Kinan** — in-progress round 2: fixed critique finding 1 (signoff with an open question now reads Asks you). A question set in signoff survives a move out (signoff is not a question lane), so the e2e goes back through human to clear it. Trap: the Go binary is ./cmd/jaira; a failed build leaves the old binary in the scratch folder and e2e goes red on the old dist.
- **2026-12-24 04:48 · Kinan** — dispatcher: round 2 (fedcec70) answered only point 1 of the critique note of 04:42. Checked in the tree: point 2 (panel.ts startLane still has the third parameter status; Decide.svelte and panel.test.ts pass it) and point 3 (question_test.go TestMoveKeepsAQuestionSetMeanwhile checks no 'Question was: old?' note) are open. Sent back by the dispatcher for these two before critique runs; critique itself has judged once so far, so this return is not a new finding of that lane.
- **2026-12-24 04:52 · Kinan** — in-progress round 3, critique note of 04:42 checked against the tree at a0632e5f. Point 1 (fedcec70): core/web/ui/src/entities/ticket/model/card.ts:32 has '&& !t.question?.trim()'; e2e core/web/ui/e2e/move.e2e.ts:4955 calls asksIn('signoff'). Point 2: core/web/ui/src/features/edit-ticket/model/panel.ts:41-42 startLane(lanes, picked), no status; caller ui/Decide.svelte:18; model/panel.test.ts:45-47; ui/Ask.svelte:38 already passed two. Point 3: core/move/question_test.go:174-175 in TestMoveKeepsAQuestionSetMeanwhile wants exactly one 'Question was: old?' note. Rerun this round: npm test 406/406, dist rebuilt, go vet and go test -race ./core/move/ ./core/web/... ok, e2e by name pattern question/parked/answer/give back/asks 52/52 in Chromium and in Firefox. Whole suites not rerun: testing lane.
