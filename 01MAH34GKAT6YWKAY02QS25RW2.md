---
id: 01MAH34GKAT6YWKAY02QS25RW2
title: "An epic's description loses its line breaks without a word"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: What a person writes as the goal of an epic is what everybody reads back.
context: |-
  Creating an epic with a description of several lines stores one line. Nothing tells the person.
  Example: 'first line', an empty line, '- second' is stored and shown as 'first line - second'.
  Cause: New() in core/epic/epic.go calls oneLine(description), because the description is one line of frontmatter.
  It shows most in jaira web: the Create epic dialog has a three-line text field, so it invites line breaks.
  Found by the bug hunt of 6F39PB in Chromium and Firefox. Older than that ticket (commit 9cb410a7, F914QH).
definition-of-done: "A description with line breaks and an empty line is read back unchanged by jaira epic show and by jaira web, or the write is refused with a reason"
tags:
  - web
  - cli
blocked-by: []
related: []
follows: 01MAG4N30P7M4FPR952G6F39PB
commits: []
created-at: 2026-12-23T09:18:52Z
updated-at: 2026-12-23T09:18:52.001Z
updated-by: Kinan
---

# An epic's description loses its line breaks without a word

## Definition of Done

- [ ] A description with line breaks and an empty line is read back unchanged by jaira epic show and by jaira web, or the write is refused with a reason
- [ ] jaira epic create and the web dialog behave the same (test for each)
- [ ] Epic files written before the change still read the same

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

