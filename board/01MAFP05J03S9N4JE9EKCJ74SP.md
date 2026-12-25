---
id: 01MAFP05J03S9N4JE9EKCJ74SP
title: "jaira web service: uninstall reports success although the running service could not be stopped"
status: backlog
ready: true
creator: Kinan
assignee: Kinan
goal: "'jaira web --uninstall-service' never says the service is gone while it still runs."
context: |-
  'jaira web --uninstall-service' can print 'service stopped and removed' while the board keeps running.
  Cause: Manager.Uninstall in core/service/service.go drops the error of 'systemctl --user disable --now' (Linux) and 'launchctl bootout' (macOS), then deletes the service file.
  Example: a shell without XDG_RUNTIME_DIR (su, cron) cannot reach the user's systemd. The file is deleted, the enable symlink stays, and a second --uninstall-service says 'no service is installed', so running it again cannot repair it.
  Care: stopping a service that is not running must stay no error; TestUninstall pins that.
  Found by the bug hunt on JMDM7T (2026-12-22) with a Runner that always fails; older than that ticket (f3cc304e).
definition-of-done: "When the service manager cannot be reached, uninstall exits with an error and leaves the service file, so it can be run again"
tags:
  - web
blocked-by: []
related: []
follows: 01MAFNAXWPT0W1Q194SSJMDM7T
commits: []
created-at: 2026-12-22T20:10:04Z
updated-at: 2026-12-22T20:10:04.001Z
updated-by: Kinan
---

# jaira web service: uninstall reports success although the running service could not be stopped

## Definition of Done

- [ ] When the service manager cannot be reached, uninstall exits with an error and leaves the service file, so it can be run again
- [ ] A service that is installed but not running still uninstalls without an error
- [ ] Tests cover both cases on Linux and macOS

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

