---
id: 01MAF4DZ2RDMAGGN21E50Q8VWN
title: "jaira pull after 'older than its ref' silently throws away a hand edit"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "Following the 'older than its ref' message never loses text a person typed into the ticket file"
context: |-
  A person's edit in a ticket file is gone after they do what jaira tells them.
  Steps: change goal in the ticket file by hand. A teammate changes context and sends. 'jaira fetch' brings it here. 'jaira set <id> external=x' exits 3: 'the ticket file here is older than its ref ... run jaira pull <id>'. Run that.
  Result: the file is the teammate's version. The typed goal is gone, no copy is kept, and pull does not say so.
  Reproduced with the CLI at 49807f82 and at bd43c45c. Older than feat/j4gsj9. There a teammate's change in the same second runs into it too; before, that case overwrote the teammate instead.
  Cause: Syncer.refresh in core/refsync/refsync.go overwrites the file, on the assumption that an older file holds nothing the ref lacks. That is not true for a hand edit.
  Syncer.restore in the same file already does better: it keeps the replaced file under the state directory (replaced/) and pull names the path.
  Idea, not tried: do the same in refresh when the file's bytes are no state the ref ever carried.
definition-of-done: "A test: hand-edited file, a teammate's later change fetched, a write refused as older than its ref, then 'jaira pull': the typed text is merged into the file or kept in a copy whose path pull prints; a file that is a plain old state of the ref is still brought up without a copy"
tags:
  - concurrency
blocked-by: []
related: []
follows: 01MADK9Y2KTFV58PSZNVJ4GSJ9
commits: []
created-at: 2026-12-22T15:03:01Z
updated-at: 2026-12-24T00:46:53Z
updated-by: Kinan
---

# jaira pull after 'older than its ref' silently throws away a hand edit

## Definition of Done

- [ ] A test: hand-edited file, a teammate's later change fetched, a write refused as older than its ref, then 'jaira pull': the typed text is merged into the file or kept in a copy whose path pull prints; a file that is a plain old state of the ref is still brought up without a copy

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-24 00:46 · Kinan** — Second way into the same fault, found while working K5M5X2 (2026-12-23): the text was saved by jaira itself but could not be queued (outbox not writable). The outbox works again, any flush sends the older waiting write, a teammate changes the ticket: the next write is refused as older than its ref and names 'jaira pull', and pull replaces the saved text with the teammate's file, no copy kept. Same place, Syncer.refresh in core/refsync/refsync.go. Reproduced at 7d0f28a4 and at 0bc1e13f.
