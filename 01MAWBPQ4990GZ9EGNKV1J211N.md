---
id: 01MAWBPQ4990GZ9EGNKV1J211N
title: "Phone decisions: a commit naming the ticket id in lower case is not seen as new work"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "A decision signed on a phone is refused when newer work names the ticket, whatever case the id is written in."
context: |-
  A commit such as 'fix(a3k9qp): ...' does not count as new work on ticket A3K9QP, so a phone decision made on the older state is still carried out.
  Where: workCommit in internal/cli/web_phone.go greps the id case-sensitively (git log -F --grep). core/gitrepo/derive.go and git.go use --regexp-ignore-case.
  Only on a branch no worktree holds: a worktree's HEAD is read as well.
  Found by the bug hunt of BA08NR (not caused by it). Seen: the value of workCommit is the same before and after such a commit.
definition-of-done: A Go test adds a lower-case commit naming the ticket on a branch without a worktree and workCommit changes
tags:
  - web
blocked-by: []
related: []
follows: 01MAW7GDJZP2G34DHNDZBA08NR
commits: []
created-at: 2026-12-27T18:20:16Z
updated-at: 2026-12-27T18:20:16.001Z
updated-by: Kinan
---

# Phone decisions: a commit naming the ticket id in lower case is not seen as new work

## Definition of Done

- [ ] A Go test adds a lower-case commit naming the ticket on a branch without a worktree and workCommit changes

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

