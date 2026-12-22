---
id: 01MAD5QC7QA7YAADA2KMCF12T1
title: "web Settings page: stale save answers overwrite unsaved rows"
status: pre-process
ready: true
creator: Kinan
goal: "A save on the web Settings page never overwrites what the person has typed or ticked but not saved, and never shows another repo's settings."
context: |-
  What is wrong: core/web/ui/src/pages/settings/ui/SettingsPage.svelte write() (lines 52-62) puts the server's PATCH answer straight into the page state s.
  Case 1, wrong repo: save a row in repo A, switch to repo B before the answer arrives. write() does reading++, which drops B's in-flight load(), then sets s to A's settings. B now shows A's dispatch, chat model and language, and no reload follows.
  Case 2, out of order: two rows saved back to back; if the older answer arrives last, s holds the older state.
  Case 3, unsaved input lost: an unsaved logbook-days value resets when another row saves. Ticks made while 'Save default board' is in flight are overwritten by its answer.
  Nothing wrong is written to disk: only what the page shows is wrong, during one in-flight PATCH.
  Found by the bug hunt and testing on 095710 (web settings and lane editor); accepted at signoff 2026-12-21 as a follow-up, not a blocker.
  Fix the hunt suggested: capture the repo at call time plus a per-page write sequence number, and drop answers that are stale; keep the local value of rows other than the one saved.
definition-of-done: a PATCH answer for a repo other than the one shown is dropped; test in core/web/ui settings model
tags:
  - web
blocked-by: []
related: []
follows: 01MA7ACNACBM7N415J29095710
commits: []
created-at: 2026-12-21T20:47:10Z
updated-at: 2026-12-22T07:30:45Z
assignee: Kinan
updated-by: Kinan
claimed-by: DZQ75T-3771844
claimed-at: 2026-12-22T07:25:42Z
---

# web Settings page: stale save answers overwrite unsaved rows

## Definition of Done

- [ ] a PATCH answer for a repo other than the one shown is dropped; test in core/web/ui settings model
- [ ] an older PATCH answer arriving after a newer one is dropped; test
- [ ] saving one row keeps unsaved values of other rows (logbook days, default-board ticks); test
- [ ] npm test and go test ./... -race green; dist rebuilt from source; release note line in core/release/notes/<ID>.md
- [ ] switching repo empties the page at once: no row, typed value, tick, error or 'Saved' of the previous repo is shown while the new one loads; test
- [ ] a refused save resets nothing the person typed or ticked, in its own row or another; test

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [ ] Write core/web/ui/src/shared/lib/shown.test.ts first (red), promises answered by hand as in entities/ticket/model/loader.test.ts: another repo clears the data at once; a write answer, a refusal, and a refusal whose follow-up read crosses the switch all change nothing and return null once another repo is shown, and the new repo's own read still lands; an older write answer after a newer one is dropped; every write answer drops the reads already out and reads again; a failed read keeps the last good data; repo A, B, A again: A's answer is shown
- [ ] Write core/web/ui/src/shared/lib/shown.ts: createShown<T>(get, onState) with load(repo) and write(fn), the rules of entities/ticket/model/loader.ts without its ticket parts (sketch in the note). This is the one shared answer; 7JB5TH uses it unchanged. loader.ts stays as it is
- [ ] Tests in core/web/ui/src/features/edit-settings/model/settings.test.ts (red), through createShown with a fake patchSettings: DoD 1 answer for another repo dropped; DoD 2 older answer after a newer one dropped, for the same row and for two different rows, and after the read both rows show their saved value; DoD 3 ticks survive another row's save, ticks changed during 'Save default board' survive its answer, ticks sent unchanged are let go
- [ ] features/edit-settings/model/settings.ts: add withTicks(db, ticks) (server rows with the unsaved ticks laid over) and unsent(ticks, sent) (drops what was sent and not changed since); delete afterWrite and its test, export the new two in index.ts instead
- [ ] SettingsPage.svelte, state: s holds only what the server said, set by createShown; ticks (Record 'lanes:<id>' / 'options:<name>' -> boolean) and days (string or null, null shows s.logbook_days) hold what is not saved. toggle() writes ticks, never s; the boxes and selection() read withTicks(s.default_board, ticks); the days box and its Save button read days ?? s.logbook_days
- [ ] SettingsPage.svelte, write(): go through shown.write(() => patchSettings(repo, p)); null (another repo is shown) returns without saved, errors, days, ticks or onwrite. On success set saved, call onwrite, let days go only for the days row and only if the text is still the one sent, and ticks through unsent only for the board row. A refusal sets errors[row] and resets nothing typed or ticked
- [ ] SettingsPage.svelte, repo switch: the effect on repo empties days, ticks, errors and saved and calls shown.load(repo), which empties s and loadError. The board prop only feeds LaneEditor's hint, so a board switch drops nothing
- [ ] Browser test in core/web/ui/e2e/move.e2e.ts, before the last test ('no page error in any of it'): a helper repoTwo() makes a second repo under root and adds it with POST /api/repos {root}; stall PATCH **/settings in repo one, switch by the address, let it through: repo two's chat model stays and no 'Saved' shows; then typed days and a tick survive a save of the dispatch row, and a refused one
- [ ] Release note core/release/notes/CF12T1.md, one line: on the web Settings page a typed logbook window and unsaved default-board ticks stay while another row saves, and a late save answer no longer shows another repository's settings
- [ ] Rebuild dist from source: npm ci && npm run build in core/web/ui; run npm test, build the binary after the dist build, npm run e2e with JAIRA_BIN, go test ./... -race (docker golang:1.27, no Go on this machine); one commit fix(CF12T1) with sources, dist, note and ticket file, before 7JB5TH starts

## Progress
- **2026-12-22 07:25 · Kinan** — parent session: Orca terminal term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50 (orca orchestration send --to term_e8a5dee8-1982-4ab6-8927-6afdda1e8b50)
- **2026-12-22 07:30 · Kinan** — pre-process: why the plan looks like this.
Class: a page applies an async answer without asking whether it still belongs to what is shown. createLoader (entities/ticket/model/loader.ts, 7VBM68 commits 8d8be12c, d796a33c) already has the rules: clear on another repo, drop late answers, show a write's answer and then read again. It is typed to a ticket (id, updated_at, 404), and settings and roadmap have neither id nor stamp, so its rules are reused, not its code.
Sketch of shared/lib/shown.ts: state repo, reading, sent, landed. load(r): if r differs from repo, set repo and emit {data:null, error:''}; mine = ++reading; emit only while mine is the newest, a failure emits the error and keeps the data. write(fn): r = repo, n = ++sent; await fn; if r is no longer repo return null; if n > landed, landed = n and emit the answer; then void load(repo) and return the answer. On a refusal: if r is no longer repo return null; await load(repo); check r again; throw.
Older/newer: by the order sent, counted over the whole page, because each answer is the whole settings. Only an answered write counts as newer; a refused one does not, so an older success after a newer refusal is shown.
Different rows out of order: the older answer is dropped too. It can hold a row the newer one lacks, because the server may take them in another order than they were sent. That is why every write reads again: the last answer's read starts after all answered writes, so it has every row.
Ticks: today they live inside s.default_board, the server's own object (toggle() mutates it), so any answer replaces them. They move to a state of their own; then every answer and every read may replace s. That also covers ticks made while the board save is in flight.
