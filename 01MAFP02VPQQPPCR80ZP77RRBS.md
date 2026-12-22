---
id: 01MAFP02VPQQPPCR80ZP77RRBS
title: "jaira web service: a $ or a quote in the path of the jaira binary writes a systemd unit that cannot start"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "'jaira web --install-service' on Linux either writes a unit that starts or refuses the path before it writes anything."
context: |-
  On Linux, 'jaira web --install-service' writes a unit that cannot start when the path of the jaira binary holds a $, a " or a '.
  Cause: core/service/service.go, sdQuote with execLine true, doubles $ to $$; systemd does not undo that in the program path, only in arguments. For a quote systemd says 'Executable path contains special characters'. Spec.Validate does not refuse either.
  Example: /opt/a$b/jaira is looked for as /opt/a$$b/jaira.
  TestUnitQuotesExecutableAndEnvironment in core/service/service_test.go pins the wrong output as right and has to change too.
  Found by the bug hunt on JMDM7T (2026-12-22) with 'systemd-analyze --user verify', systemd 257; older than that ticket (f3cc304e).
definition-of-done: A path with $ gives a unit that systemd-analyze --user verify accepts
tags:
  - web
blocked-by: []
related: []
follows: 01MAFNAXWPT0W1Q194SSJMDM7T
commits: []
created-at: 2026-12-22T20:10:01Z
updated-at: 2026-12-22T20:10:01.001Z
updated-by: Kinan
---

# jaira web service: a $ or a quote in the path of the jaira binary writes a systemd unit that cannot start

## Definition of Done

- [ ] A path with $ gives a unit that systemd-analyze --user verify accepts
- [ ] A path systemd cannot carry (a double or single quote) is refused with a clear error before a file is written
- [ ] The tests state what systemd accepts

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

