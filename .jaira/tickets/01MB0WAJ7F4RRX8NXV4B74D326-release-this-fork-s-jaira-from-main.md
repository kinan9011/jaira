---
id: 01MB0WAJ7F4RRX8NXV4B74D326
title: "Release this fork's jaira from main"
status: signoff
ready: true
creator: Kinan
assignee: Kinan
goal: "A release cut on main of kinan9011/jaira builds and publishes the web board jaira, and 'jaira self upgrade' and the install scripts fetch that release."
context: |-
  The release workflows only run on master, and the binary, the install scripts and the README name BeMuCa/jaira.
  Released like that, 'jaira self upgrade' would replace this fork's build with the main repository's and remove the web board.
  Branches: master stays equal to BeMuCa/jaira; feat/web-board holds the web board; main is both plus the changes of this ticket, and releases are cut there.
  Versions: 0.8.100, 0.8.101, then 0.9.100 after the main repository's 0.9.x.
  Left as they are on purpose: the Go module path (renaming it touches every import and makes each sync conflict), winget and SignPath.
  The fork holds none of the main repository's v* tags, and they are not pushed to it, because a pushed v* tag starts a release. The workflows that need them fetch them in the runner.
definition-of-done: "release-notes, release-tag and ci run on main, and the release pull request is opened in this repository against main"
tags:
  - release
  - ci
blocked-by: []
related: []
commits: []
created-at: 2026-12-29T12:27:41Z
updated-at: 2026-12-29T13:29:20.001Z
updated-by: Kinan
claimed-by: DZQ75T-1436154
claimed-at: 2026-12-29T12:28:02Z
outcome-what: "The release workflows run on main and open their pull request in this repository; scripts/upstream-tags.sh gives the jobs the main repository's release tags and keeps this fork's own on a clash; self upgrade, the lane market, the install scripts and the README point at kinan9011/jaira."
outcome-why: "Released as it was, self upgrade would have replaced this build with the main repository's, without the web board, and the lane market would have asked for a tag that does not exist there."
outcome-resolves: "A release cut on main is built, published and found by self upgrade and the install scripts of this fork."
review-summary: "The release button, the tagging workflow and CI run on main, and the release pull request is opened in kinan9011/jaira against main. scripts/upstream-tags.sh fetches BeMuCa/jaira's v* tags inside the runner, keeps this fork's own on a clash and drops those HEAD does not contain. self upgrade, the lane market, the install scripts and the README's install commands point at kinan9011/jaira."
review-gaps: |-
  note: edge: fixed after the review: CLAUDE.md said to release from master
  note: edge: notes of a main-repository release numbered below this fork's (0.8.9 merged after 0.8.100) are not shown by 'jaira update' to a board stamped 0.8.100, must-act lines included
  note: limit: a fork tag shadows a main-repository tag of the same name; X.Y.100 numbers avoid it
  note: limit: users of the main repository's jaira must run this fork's install command once
  note: limit: winget and SignPath stay the main repository's; without their secrets nothing is submitted or signed
  note: limit: until v0.8.100 is published the install scripts stop with 'no release found'
round: 3
back-from: testing
back-by: lane
back-count: 2
test-verdict: "pass: whole suite and vet on b9913db87, market packages on 190bc9c00; release rehearsed in a scratch clone up to six 0.8.100 archives; no workflow has run on GitHub yet"
hunt-verdict: "pass: five readings, two blockers found and corrected (tag clash, lane market address), last reading 0 findings in the change"
review-verdict: "accept: all four definition-of-done items hold and the rehearsed release path to v0.8.100 works; no blocker"
review-round: 3
review-check: |-
  1. After the merge to main: Actions, release-notes, Run workflow, branch main, version 0.8.100 - green, and a pull request 'release: v0.8.100' against main appears
  2. Merge it - release-tag tags v0.8.100 and a release run starts
  3. Releases page - v0.8.100 is Latest with six archives, checksums.txt and install.ps1
  4. Run the README's install command - 'installed jaira version 0.8.100'
  5. jaira self upgrade --check and jaira lanes market - already the latest; lanes are listed
review-verdict-gaps: |-
  note: edge: fixed after the review: CLAUDE.md said to release from master
  note: edge: notes of a main-repository release numbered below this fork's (0.8.9 merged after 0.8.100) are not shown by 'jaira update' to a board stamped 0.8.100, must-act lines included
  note: limit: a fork tag shadows a main-repository tag of the same name; X.Y.100 numbers avoid it
  note: limit: users of the main repository's jaira must run this fork's install command once
  note: limit: winget and SignPath stay the main repository's; without their secrets nothing is submitted or signed
  note: limit: until v0.8.100 is published the install scripts stop with 'no release found'
given-back: 0 before round 3
---

# Release this fork's jaira from main

## Definition of Done

- [x] release-notes, release-tag and ci run on main, and the release pull request is opened in this repository against main
  proof: .github/workflows/release-notes.yaml, release-tag.yaml, ci.yaml
- [x] The jobs that need release tags fetch the main repository's and keep only those merged into HEAD
  proof: scripts/upstream-tags.sh, used by release-notes, release and ci; in a clone of the branch it left 65 tags, newest v0.8.8
- [x] self upgrade, install.sh, install.ps1 and the README's install section use kinan9011/jaira on main
  proof: core/selfupdate/selfupdate.go:34, scripts/install.sh, scripts/install.ps1, README.md Install
- [x] go vet, go test, shipped-history --check and a goreleaser snapshot pass
  proof: whole suite and vet green on b9913db87, core/market and the market commands again on 190bc9c00; shipped-history --check passes with 65 tags; goreleaser built all six 0.8.100 archives

## Options

- [ ] brainstorm
- [ ] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

## Progress
- **2026-12-29 12:31 · Kinan** — Rehearsed in a scratch clone: upstream-tags.sh, 'cut 0.8.100', shipped-history --check and goreleaser with --skip=publish build all six archives; the binary says 0.8.100 and self upgrade --check asks this fork (no release yet: not found). The release button now runs go test with -timeout 40m, because Go's default of 10 minutes per package is short for internal/cli here. Still BeMuCa/jaira on purpose: module path, core/market, winget block of .goreleaser.yaml.
- **2026-12-29 12:32 · Kinan** — bughunt: change: blocker: scripts/upstream-tags.sh:11 - class: the fork's own release tags and the main repository's share one namespace (refs/tags/v*); example: the fork releases v0.8.9 (the next number on both sides), BeMuCa later tags its own v0.8.9 (or the fork picks a number BeMuCa already used): the fetch is rejected ('would clobber existing tag'), set -e stops the script, and shipped-manifest CI, the release-notes button and release.yaml all fail from then on. release-notes.yaml checks only origin for 'v$VERSION', core/release.Cut only its notes folders, so nothing refuses such a number up front. ran: scratch repos, both with annotated tag v0.8.9 on different commits, git fetch --no-tags <up> 'refs/tags/v*:refs/tags/v*' (exit 1)
- **2026-12-29 12:32 · Kinan** — hunt report: 1 finding (1 change, blocker), noted on 74D326 | read whole: the four workflows, install.sh, install.ps1, upstream-tags.sh, core/selfupdate selfupdate.go install.go, internal/cli/self.go, the release note; README only as the change's diff; concurrency, error paths, input, permissions checked | not checked: no workflow run on GitHub, install.ps1 not run, no real fetch from BeMuCa, fork repository settings for Actions; core/selfupdate address/cache/replace files were outside the list and not reviewed
- **2026-12-29 12:32 · Kinan** — bughunt: done at 7c8167059 - 1 findings (1 change, 0 pre-existing) in 4 modules, first hunt; concurrency, error paths, input, permissions checked; files: .github/workflows/ci.yaml .github/workflows/release-notes.yaml .github/workflows/release-tag.yaml .github/workflows/release.yaml README.md core/release/notes/74D326.md core/selfupdate/install.go core/selfupdate/install_test.go core/selfupdate/selfupdate.go internal/cli/self.go scripts/install.ps1 scripts/install.sh scripts/upstream-tags.sh
- **2026-12-29 12:33 · Kinan** — testing: the hunt's blocker is right: a tag both repositories have stopped upstream-tags.sh and with it every release. Fixed in b9913db87: this fork's own tag stays. Tried in a clone with a clashing v0.8.7: exit 0, own tag kept.
- **2026-12-29 12:34 · Kinan** — bughunt: change: scripts/upstream-tags.sh:13-16 - edge, not a blocker. class: a tag name already in refs/tags shadows the main repository's tag of that name, so the main repository's release drops out of 'shipped-history.sh --check' even when HEAD contains it; example: this fork's v0.8.9 sits on a commit HEAD lacks, the main repository's v0.8.9 is merged: the first run skips the main one (name taken), line 16 then deletes the fork one, so no v0.8.9 is left and the check passes without it (a second run brings it back). Same pattern: a fork tag that HEAD contains hides the main repository's same-named release for good; in a long-lived local clone a tag the main repository moved is never updated. ran: the script against a local stand-in repository in a scratch dir; after run 1 only v0.8.8 is left (exit 0), after run 2 v0.8.9 is back
- **2026-12-29 12:34 · Kinan** — hunt report: 1 finding, 1 change (edge), 0 pre-existing, note on 74D326 | read as a diff since 7c8167059: scripts/upstream-tags.sh; no other file of the list changed | not checked: no real GitHub Actions run; shipped-history.sh --check was read, not run against a manifest with a missing line
- **2026-12-29 12:34 · Kinan** — bughunt: done at b9913db87 - 1 findings (1 change, 0 pre-existing) in 1 modules, follow-up hunt; concurrency, error paths, input, permissions checked; files: .github/workflows/ci.yaml .github/workflows/release-notes.yaml .github/workflows/release-tag.yaml .github/workflows/release.yaml README.md core/release/notes/74D326.md core/selfupdate/install.go core/selfupdate/install_test.go core/selfupdate/selfupdate.go internal/cli/self.go scripts/install.ps1 scripts/install.sh scripts/upstream-tags.sh
- **2026-12-29 12:34 · Kinan** — decision (testing 2026-12-29): the hunt's edge at b9913db87 stands as it is. It needs one version name in both repositories; this fork's versions are X.Y.100 and up so that they never meet.
- **2026-12-29 12:34 · Kinan** — hunt report: 0 new findings, no notes added | read: nothing, HEAD b9913db87 is the commit the last closing line names, no diff outside .jaira and no new file | not checked: no code re-read in this round; the earlier bughunt findings are not re-verified
- **2026-12-29 12:34 · Kinan** — bughunt: done at b9913db87 - 0 findings (0 change, 0 pre-existing) in 0 modules, follow-up hunt with no diff and no new file, nothing to read; files: .github/workflows/ci.yaml .github/workflows/release-notes.yaml .github/workflows/release-tag.yaml .github/workflows/release.yaml README.md core/release/notes/74D326.md core/selfupdate/install.go core/selfupdate/install_test.go core/selfupdate/selfupdate.go internal/cli/self.go scripts/install.ps1 scripts/install.sh scripts/upstream-tags.sh
- **2026-12-29 12:36 · Kinan** — bughunt: change: blocker: core/market/market.go:29 - class: an address of the upstream repository left behind while releases moved to kinan9011/jaira; example: the catalogue is read from BeMuCa/jaira at ?ref=v<version of the binary>, so any fork release with a version upstream never tagged gets 404 and "jaira lanes market" (and adopt) fails with "listing the lane marketplace: not found"; same class: internal/cli/market.go:25 help text, .goreleaser.yaml:73-86 winget publisher/identifier/URLs, docs/WINDOWS.md:59-75 ("winget install BeMuCa.jaira" installs the upstream build); note: these lines are older than the ticket (blame 0782f6e35f), marked change because the move of the release host is what gives them version tags upstream does not have; ran: go run -ldflags "-X main.version=0.8.9" ./cmd/jaira lanes market (exit 1), same with 0.8.8 (exit 0); curl of the contents API at ?ref=v0.8.9 answers 404
- **2026-12-29 12:36 · Kinan** — hunt report: 1 finding (1 change, a blocker), note on 74D326 | read whole: all 13 listed files (closing reading), plus core/market/market.go and the address lines it led to | not checked: no workflow was run on GitHub, install.ps1 was not executed (no PowerShell), the fork has no release or tag yet so neither install script nor self upgrade could be run against it; of the Go tests only core/selfupdate
- **2026-12-29 12:36 · Kinan** — bughunt: done at b9913db87 - closing hunt, 1 findings (1 change, 1 of them blockers, 0 pre-existing); concurrency, error paths, input, permissions checked; files: .github/workflows/ci.yaml .github/workflows/release-notes.yaml .github/workflows/release-tag.yaml .github/workflows/release.yaml README.md core/release/notes/74D326.md core/selfupdate/install.go core/selfupdate/install_test.go core/selfupdate/selfupdate.go internal/cli/self.go scripts/install.ps1 scripts/install.sh scripts/upstream-tags.sh
- **2026-12-29 13:24 · Kinan** — decision (Kinan 2026-12-29): hunt: correct it, the lane market reads its catalogue from kinan9011/jaira. The ticket's context said to leave it; that was wrong, because the market asks for the tag of the running version and the main repository has no v0.8.100.
- **2026-12-29 13:26 · Kinan** — bughunt: pre-existing: core/market/market.go:231 - class: a remote body over maxBody (4 MiB) is cut silently and treated as complete (lane file; also the directory listing, which then fails as a JSON error); example: a 5 MiB lane file is adopted as 4194304 bytes, prompt tail gone, exit 0; blame: 0782f6e (before the ticket); ran: 'jaira lanes market adopt dup' against a loopback JAIRA_MARKET_API (exit 0, end marker missing). Far-fetched for real lane files.
- **2026-12-29 13:26 · Kinan** — bughunt: pre-existing: internal/cli/market.go:112 - class: two catalogue files with one id are both listed and adopt silently picks the last (sort.Slice at core/market/market.go:185 is not stable); example: a.md and b.md both 'id: dup' list twice and adopt installs b.md's prompt, no warning; blame: 0782f6e, 94cc5bb (before the ticket); ran: loopback JAIRA_MARKET_API with two such files (exit 0)
- **2026-12-29 13:26 · Kinan** — hunt report: 2 findings, both pre-existing, 0 change, as notes on 74D326; the 2-line fix 190bc9c00 is correct (fork contents API answers 200 for lanes?ref=main, market and cli market tests pass) | read whole: core/market/market.go, internal/cli/market.go (new to the list); read as diff: the other listed files had no change since b9913db87 | not checked: the pinned ?ref=v<version> fetch against the fork, which has no tags yet, so it can only be tried after the first release
- **2026-12-29 13:26 · Kinan** — bughunt: done at 190bc9c00 - 2 findings (0 change, 2 pre-existing) in 2 modules, follow-up hunt; concurrency, error paths, input, permissions checked; files: .github/workflows/ci.yaml .github/workflows/release-notes.yaml .github/workflows/release-tag.yaml .github/workflows/release.yaml README.md core/market/market.go core/release/notes/74D326.md core/selfupdate/install.go core/selfupdate/install_test.go core/selfupdate/selfupdate.go internal/cli/market.go internal/cli/self.go scripts/install.ps1 scripts/install.sh scripts/upstream-tags.sh
