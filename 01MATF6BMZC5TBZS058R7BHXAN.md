---
id: 01MATF6BMZC5TBZS058R7BHXAN
title: "Web board: drag, move and claim a ticket that is only on its ref"
status: pre-process
ready: true
creator: Kinan
assignee: "Kinan"
goal: A card without a file in this checkout moves between lanes and is claimed on the web board like any other card.
context: |-
  On the web board a ticket whose file is not in the served checkout is read only: the panel tells the person to run 'jaira pull'. Kinan does not want to use a terminal and decided on 2026-12-27 that every action the panel offers for a normal ticket must work there too.
  6WAKAA does the decisions (Accept, Give back, answer) and builds the shared way to write such a ticket. This ticket uses that way for more actions; it does not invent a second one.
  Which place allows which action is in core/web/ui/src/features/edit-ticket/model/places.json; TestWebPlacesTableMatchesTheAPI holds it against the server.
definition-of-done: "A ref-only card can be dragged to another lane, moved from the panel and moved in a bulk move, with the same gates and refusals as a card with a file"
tags:
  - web
blocked-by:
  - 01MATF134C8BDF9YPMRZ6WAKAA
related: []
follows: 01MATF134C8BDF9YPMRZ6WAKAA
commits: []
created-at: 2026-12-27T00:42:45Z
updated-at: 2026-12-27T16:37:27Z
updated-by: Kinan
claimed-by: DZQ75T-607760
claimed-at: 2026-12-27T16:34:41Z
assigned-by: Kinan
---

# Web board: drag, move and claim a ticket that is only on its ref

## Definition of Done

- [ ] A ref-only card can be dragged to another lane, moved from the panel and moved in a bulk move, with the same gates and refusals as a card with a file
- [ ] Claim and release work on a ref-only ticket
- [ ] The same works for a ticket whose file here is older than its ref, and no unsent change in that file is lost
- [ ] No ticket file is left in the served checkout, and only an action that sets the assignee changes it
- [ ] Remote not reachable, or changed by somebody else meanwhile: the page says so and writes nothing; one such ticket in a bulk move does not stop the others
- [ ] Go tests, an e2e test, release note and design spec cover it
- [ ] Assignee on a ref, as on a file: a move that takes up a card of nobody (drag, picker, bulk) claims it for the person on the page, and assigned-by says so; a decision (a move out of a lane a question or a person holds, an answer, Accept) keeps the assignee, also nobody; a refused move sets none. One table test over ref and behind
- [ ] Each card in a bulk move names the version it was shown in: a card without a current file that changed since, or that names no version, is refused alone with 409 and nothing written; ids and version keys take any spelling, two different versions for one ticket are 400 for that ticket alone. After such a refusal in the dialog the typed text stays and the next press lands on what the board shows then
- [ ] Claim and release judge the ticket that is written, after the fetch: a claim another session took meanwhile is refused with 409, a rejected ticket too; the assignee stays; a claim made in the page does not let a decision pass over a change of somebody else that came in with it
- [ ] Half failures, over move, bulk, claim and release: offline, push denied, ref gone, lost race and a queued write write nothing on the ref or the file, and the page says why; in a bulk move an unreachable remote is asked once, not once per card
- [ ] Permissions: a card of a colleague on its ref is refused with not_owner outside the lanes of a person unless forced, as with a file; through --allow-host move, claim and release answer 403
- [ ] Pull, Release, Rewrite and Reject of core/refsync refuse a ref that carries another ticket, or none, in one shared function; one table test over the four
- [ ] acceptance rule: refusing a drop the person has to repeat is better than moving a ticket in a state they did not see

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-27 12:15 · Kinan** — From 6WAKAA, to settle in the plan: (1) a bulk move needs a version per ticket beside 'from' and 'shown'; until then 6WAKAA refuses tickets without a current file there. (2) Claim-on-pull is off for every move written on the ref, so dragging an unassigned card needs that split: a decision keeps the assignee, taking up work claims. (3) The commits and the bug hunt are read from every checkout of the ticket (inOwnTree in internal/cli/web_move.go); use it, do not write a second rule.
- **2026-12-27 16:34 · Kinan** — Kinan, 2026-12-27: goes into the web board pull request, together with 58SY0H and 2YEXWV.
