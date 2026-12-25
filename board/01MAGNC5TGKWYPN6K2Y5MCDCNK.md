---
id: 01MAGNC5TGKWYPN6K2Y5MCDCNK
title: show --notes-last counts bullet lines inside a note as notes
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "jaira show --notes-last N and --brief count and print whole notes, also when a note holds '- ' lines"
context: |-
  Today 'jaira show <id> --notes-last 1' cuts a multi-line note apart.
  trimNotes (internal/cli/tickets.go:859) takes every line starting '- ' as a new note.
  ticket.Notes splits at the dated heading '- **date · who** —' and counts correctly (show --brief is right).
  Seen: a newest note with two bullets prints only '- bullet two', drops its head and says '3 earlier note(s) hidden' where there is 1.
  Older than JSB4P0 (blame 8c195a57); found by its bug hunt.
definition-of-done: show --notes-last 1 prints a note with bullet lines whole and names the right hidden count (Go test)
tags:
  - cli
blocked-by: []
related: []
follows: 01MAG4N7SSGPXX973DVXJSB4P0
commits: []
created-at: 2026-12-23T05:18:23Z
updated-at: 2026-12-23T05:18:23.001Z
updated-by: Kinan
---

# show --notes-last counts bullet lines inside a note as notes

## Definition of Done

- [ ] show --notes-last 1 prints a note with bullet lines whole and names the right hidden count (Go test)

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

