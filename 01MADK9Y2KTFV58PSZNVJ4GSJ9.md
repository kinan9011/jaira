---
id: 01MADK9Y2KTFV58PSZNVJ4GSJ9
title: "A ticket write in the same second as a teammate's change can still overwrite it"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A write whose file never contained the ref's current state is merged or refused, also when both carry the same updated-at second"
context: |-
  A teammate's field can vanish from the remote without a word, but only when three things meet.
  1. Your ticket file is sent (nothing queued) and differs from the ref in bytes the ref never carried: edited by hand, or an old copy from another worktree.
  2. A teammate changed the ticket after that, and their updated-at is exactly the same second as your file's. That needs a clock running behind by just that much.
  3. Their change was fetched here before your next 'jaira set'.
  Then CheckFresh in core/refsync/refsync.go takes the file as current, the write leases the ref as it is now, and the push replaces their text.
  One second earlier or later is safe: an older ref makes the push merge or hold, a newer ref refuses the write.
  Found in the second critique of WTHAEG, with throwaway tests (hand edit and second worktree, stamp equal).
  Ruled out: treating every unknown file with an equal stamp as 'base unknown'. A plain hand edit followed by 'jaira set' looks the same and would be held every time.
definition-of-done: "Two-clone test: hand-edited sent file, teammate's change with the same updated-at fetched, then a set: the teammate's field stays on the remote"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADEW6A7KMXTPCCFFFWTHAEG
commits: []
created-at: 2026-12-22T00:44:29Z
updated-at: 2026-12-22T03:10:12Z
updated-by: Kinan
---

# A ticket write in the same second as a teammate's change can still overwrite it

## Definition of Done

- [ ] Two-clone test: hand-edited sent file, teammate's change with the same updated-at fetched, then a set: the teammate's field stays on the remote
- [ ] Same test with the old file in a second worktree of the clone
- [ ] A plain hand edit followed by 'jaira set' with no teammate change is still sent without being held

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

