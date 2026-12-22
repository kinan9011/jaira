---
id: 01MAFH5011MKA548H0H24535VT
title: "Web board: the roadmap page does not show milestones that are not placed on it"
status: critique
ready: true
creator: Kinan
assignee: Kinan
goal: "The roadmap page lists the milestones that are not placed on the roadmap, so an empty graph never looks like a board without milestones."
context: |-
  In 'jaira web', open Roadmap from the side menu on a board whose milestones have no 'after:' line. The page says only 'Nothing is on the roadmap yet', while the Milestones button at the top lists them.
  Cause: the graph draws placed milestones only, by design; a milestone is placed once its file has an 'after:' line. The server already sends the rest: 'milestones' in GET /api/repos/<repo>/roadmap, each with placed true or false.
  Where: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte. Its side drawer already copes with an unplaced milestone.
  Ruled out: placing milestones by itself, which would write to the shared board.
  Asked for by Kinan on 2026-12-22 while testing feat/web-board (PR 290).
definition-of-done: "The roadmap page lists every milestone that is not placed, with its done and total count, under the graph"
tags:
  - web
blocked-by: []
related: []
follows: 01MAFGC5KVVZA9HBJJRKH9VFBE
commits: []
created-at: 2026-12-22T18:45:19Z
updated-at: 2026-12-22T19:09:18.001Z
updated-by: Kinan
claimed-by: DZQ75T-2871505
claimed-at: 2026-12-22T18:45:48Z
outcome-what: "RoadmapPage.svelte lists unplaced milestones with done/total under the graph; a click opens the drawer; c, e, x act on what has the focus; a new or connected milestone gets the focus; dist rebuilt; four browser tests; release note"
outcome-why: "The graph draws placed milestones only, so a board whose milestones have no after: line looked empty"
outcome-resolves: "Every milestone the server sends is on the page, in the graph or in the list, and the keys act on the one picked"
review-summary: none
review-gaps: "none"
test-verdict: "pass: at 24f201e3, 147 e2e tests in Chromium and in Firefox, 495 unit tests, go test core/web and core/release; the new test fails on the build before the change; page seen in a screenshot"
hunt-verdict: "fail: after a + used with a drawer open, c, e and x hit the open milestone, not the new highlighted one"
round: 4
back-from: testing
back-by: lane
back-count: 3
---

# Web board: the roadmap page does not show milestones that are not placed on it

## Definition of Done

- [x] The roadmap page lists every milestone that is not placed, with its done and total count, under the graph
  proof: e2e/move.e2e.ts "the roadmap lists the milestones not placed on it, and opens one", Chromium and Firefox
- [x] A click on a listed milestone opens its drawer; one that gets placed leaves the list
  proof: e2e/move.e2e.ts "the roadmap lists the milestones not placed on it, and opens one", Chromium and Firefox
- [x] With every milestone placed, no list is shown
  proof: e2e/move.e2e.ts "the roadmap lists the milestones not placed on it, and opens one", Chromium and Firefox
- [x] With an unplaced milestone focused or open, the keys e, c and x act on it and never on the one selected in the graph
  proof: e2e "c, e and x act on the unplaced milestone picked in the list, not on the one selected in the graph", with rows tabbed past and a milestone placed elsewhere; Chromium and Firefox

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-22 18:51 · Kinan** — bughunt: change: blocker: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte:288 (keys at :246-248) - class: a row of the new list opens the drawer (detail) but leaves the graph selection (sel) alone, so the page keys that act on the selection (e, c, x) hit another milestone than the one focused and shown in the drawer; b does act on the open one. Example: placed-one on the roadmap, loose-one not; click loose-one, press c: placed-one's colour is written at once with no dialog (135 to 63), loose-one stays 197. e opens the edit form filled with placed-one, x asks to remove placed-one. The same c with only keyboard focus on the row while its drawer is open. Change because a bubble click sets sel and detail together, the new row sets detail only. ran: Chromium against a built jaira web on a throwaway repo, colours read back with jaira milestone ls --json. No test covers e, c or x from the list.
- **2026-12-22 18:51 · Kinan** — hunt report: 1 finding, 1 change (blocker), note on 4535VT | read whole: RoadmapPage.svelte, RoadmapGraph.svelte, keys.ts, shown.ts; geometry.ts up to the arrow paths; move.e2e.ts only the setup, the roadmaps helper and the new test; dist not read | layout tried in Chromium at 1200x800, 640x360 and 360x640 with 41 unplaced and 9 placed milestones: no page overflow, list and drawer reachable; a graph taller than the page puts the list below the fold. Not checked: Firefox, screen readers, the rest of the browser suite. The hunter saw the ticket's text before starting, so this was not a blind read
- **2026-12-22 18:51 · Kinan** — bughunt: done at 24f201e3 - 1 finding (1 change, 0 pre-existing) in 2 modules, first hunt; concurrency, error paths, input, permissions checked; files: core/release/notes/4535VT.md core/web/ui/dist/assets/index-3hZVPmga.js core/web/ui/dist/assets/index-CoyAVHh7.css core/web/ui/dist/index.html core/web/ui/e2e/move.e2e.ts core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte
- **2026-12-22 18:57 · Kinan** — The row picked in the list is kept in 'listed', apart from sel: settle() snaps sel back to a bubble on every refresh, so an unplaced id cannot live there. RoadmapGraph reports every focus, also of the bubble that is sel already, so going back to it drops the row.
- **2026-12-22 19:02 · Kinan** — bughunt: change: blocker: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte:293 (onfocus sets listed; selected at :68) - class: tabbing over the list moves the keys to the last row passed, and focus arriving in the drawer does not move them back, so e and c hit another milestone than the drawer that has the focus. Example: rows loose-one and loose-zed; Enter on loose-one, Tab on into its drawer, c: loose-zed is recoloured at once. Same from the graph: Enter on bubble placed-two, Tab into its drawer, c: loose-zed is recoloured. By keyboard every later row lies between a row or bubble and the drawer, so this is the normal way in. The marked row does show the target. Change because the row's onfocus is new. ran: Chromium, throwaway repo, colours read back with jaira milestone ls --json
- **2026-12-22 19:02 · Kinan** — bughunt: change: blocker: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte:68 - class: listed is not cleared when its milestone leaves the list by a write from elsewhere (CLI, teammate); byId still knows it, so it keeps the keys although no row is marked and the graph highlights something else. Example: click loose-zed, place it with jaira milestone set loose-zed --after "", Escape, c: loose-zed is recoloured while the graph highlights the far [+]; x asks to remove loose-zed. A milestone deleted elsewhere is fine, the keys fall back to the highlighted bubble. ran: Chromium, throwaway repo, colours read back with jaira milestone ls --json
- **2026-12-22 19:02 · Kinan** — hunt report: 2 findings, both change and blocker, notes on 4535VT; the round 1 case is fixed for click and row focus | read as a diff: RoadmapPage.svelte, RoadmapGraph.svelte, move.e2e.ts; dist and the feat/h9vfbe merge left out as told | tried and right: arrows, focus back in the graph, live refresh, Escape on the drawer, Edit and Save of an unplaced one; both roadmap list tests pass in Chromium and Firefox. Repo switch only read, not run
- **2026-12-22 19:02 · Kinan** — bughunt: done at c2b18298 - 2 findings (2 change, 0 pre-existing) in 3 modules, follow-up hunt; concurrency, error paths, input, permissions checked; files: core/release/notes/4535VT.md core/web/ui/dist/index.html core/web/ui/e2e/move.e2e.ts core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte core/web/ui/src/widgets/roadmap-graph/ui/RoadmapGraph.svelte
- **2026-12-22 19:04 · Kinan** — No separate 'picked row' state (tried, went stale twice): e, c and x read the target from the focus at the key press, in acted().
- **2026-12-22 19:07 · Kinan** — bughunt: change: blocker: core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte:231 (open ?? selected in acted) - class: with the focus on no element and a drawer open, e, c and x take the open milestone although the graph highlights another; at 311b9b4f they took the highlighted one. Example: open placed-two with Enter, ArrowDown to the + below it, n, create fresh. The + is gone, so the focus is nowhere; fresh is highlighted and the drawer still shows placed-two. c recolours placed-two at once, e opens the form of placed-two, x asks to remove placed-two. At the base all three act on fresh. Same cause: Enter on placed-one, ArrowDown to placed-two, click the page heading, c: placed-one now, placed-two at the base; that one may be meant, as the comment above acted says so. ran: the same Chromium script against the base build and this one, colours read back with jaira milestone ls --json. No test covers a + used with a drawer open
- **2026-12-22 19:07 · Kinan** — hunt report: 1 finding, change and blocker, note on 4535VT; both round 2 cases are fixed | read as a diff: RoadmapPage.svelte, RoadmapGraph.svelte (back to its base text), the roadmap tests in move.e2e.ts; dist and feat/h9vfbe left out as told | tried and right: row by click and by Tab, bubble then Tab into the drawer, another row focused, placed elsewhere open and closed, Edit and Save of an unplaced one, repo switch; both roadmap list tests pass in Chromium and Firefox. Connect through a + with the drawer open was read, not run: it sets the selection the same way as create
- **2026-12-22 19:07 · Kinan** — bughunt: done at cd78f524 - 1 finding (1 change, 0 pre-existing) in 3 modules, follow-up hunt; concurrency, error paths, input, permissions checked; files: core/release/notes/4535VT.md core/web/ui/dist/index.html core/web/ui/e2e/move.e2e.ts core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte core/web/ui/src/widgets/roadmap-graph/ui/RoadmapGraph.svelte
- **2026-12-22 19:09 · Kinan** — After create or connect the focus goes to the new bubble: the [+] that had it can be gone. With the focus nowhere the graph's highlight decides, except for an open unplaced milestone, which the graph cannot highlight.
