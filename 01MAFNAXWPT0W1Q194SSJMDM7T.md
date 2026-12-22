---
id: 01MAFNAXWPT0W1Q194SSJMDM7T
title: "Web board: write the service files and the first-paint theme script independently of Kanzo"
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: "The parts of the web board that read closest to Kanzo's source are jaira's own text, so jaira stays plain MIT."
context: |-
  Three small parts of feat/web-board read close to Kanzo (AGPL-3.0), while jaira is MIT.
  Where: core/service/service.go (the macOS plist and the Windows task XML), core/web/ui/index.html (the script that sets the theme before the first paint), core/web/ui/public/sw.js (two event listeners).
  What triggered it: a text comparison of both repositories on 2026-12-22, asked for by Kinan. Longest shared run: 76 tokens, in the plist.
  Already known: most of the overlap is the file format Apple and Microsoft prescribe. No shared icons, images or palette, and no other longer match in core/web/ui.
  Limit: those formats fix the element names, so some equal lines always remain. Whoever does this ticket has seen both sources, so this is a rewrite, not a clean-room build.
definition-of-done: "The plist and the task XML are built from Go data, not from an XML text template, and every existing test in core/service passes"
tags:
  - web
blocked-by: []
related: []
commits: []
created-at: 2026-12-22T19:58:28Z
updated-at: 2026-12-22T20:08:01.001Z
updated-by: Kinan
claimed-by: DZQ75T-3435294
claimed-at: 2026-12-22T19:59:01Z
outcome-what: "core/service builds the launchd plist and the Windows task XML from Go data through encoding/xml; index.html states the theme rule of theme.ts in its own words, with a test that holds the two together; sw.js has no listeners; dist rebuilt"
outcome-why: These parts read close to Kanzo (AGPL-3.0) and jaira is MIT
outcome-resolves: "What still matches Kanzo there is only what Apple, Microsoft, systemd and HTML prescribe; the installed service files mean the same as before"
review-summary: none
review-gaps: "none: the command arguments now live once in Spec.args (were written three times); writeFileAtomic, sdQuote and the Runner calls left alone"
---

# Web board: write the service files and the first-paint theme script independently of Kanzo

## Definition of Done

- [x] The plist and the task XML are built from Go data, not from an XML text template, and every existing test in core/service passes
  proof: core/service/service.go putPlist, Plist, taskDef, TaskXML; go test ./core/service passes with service_test.go unchanged
- [x] The installed service behaves as before: same command, port, environment, restart rule and log path on each system
  proof: old and new plist, task XML and unit parsed and compared for one spec with special characters, with and without environment and user: equal; not installed on a real macOS or Windows machine
- [x] index.html picks the first-paint theme by the same rule as shared/lib/theme.ts, for a saved, an unknown, a missing and an unreadable choice
  proof: src/shared/lib/theme.test.ts 'the first-paint script of index.html picks the theme theme.ts picks'
- [x] sw.js carries no listener the board does not need
  proof: core/web/ui/public/sw.js holds a comment only; core/web/web_test.go TestServesInstallFiles and e2e pass
- [x] core/web/ui/dist is what the sources build, and go test ./... and npm test pass
  proof: npm run build leaves dist as committed; go test ./... 42 packages ok; npm test 496 pass; e2e 144 pass in Chromium and in Firefox

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress

