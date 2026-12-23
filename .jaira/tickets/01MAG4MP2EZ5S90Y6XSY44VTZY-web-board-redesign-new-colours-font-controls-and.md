---
id: 01MAG4MP2EZ5S90Y6XSY44VTZY
title: "Web board redesign: new colours, font, controls and sidebar"
status: testing
ready: true
creator: Kinan
assignee: Kinan
goal: "Every page uses the design's colours, type and controls, and the sidebar looks like the design."
context: |-
  The web board does not look like the design Kinan made for it. This ticket is the base the other eight build on.
  Colours sit in app/styles.css, which has only .btn and .field; most components style their own buttons.
  New: near-black/white accent, grey page with white surfaces, hairline shadows, radii 6/10/12, Figtree, 32px buttons, badge, chip, kbd, switch, segmented control.
  Sidebar order becomes logo, search, views, then repos with their boards nested.
  Read board.css 1-106 and Main 54-79.
  Keep the old CSS variable names as aliases so pages not redone yet still work; the settings ticket removes them.
  The tokens come from Astryx theme-neutral 0.7.33 (MIT), so they need a licence notice.
  Decided by Kinan (2026-12-23): the design loads Figtree from Google Fonts; ship the font file inside the binary instead, because the page is local-only.
  Design: https://claude.ai/code/artifact/22132825-aab4-4e8e-b871-19eaf19d8f62 (private to Kinan). Local copy in the main checkout, not in git: .ai/web-board-design/. Main.dc.html is the working page (the Main line numbers in this text are its lines), board.css the styles; the other .dc.html files only open Main in one state.
  Match how it looks, built from the existing Svelte components. Do not copy the design's own runtime or its sample data. UI paths are under core/web/ui/src/.
  Rule for all nine redesign tickets, decided by Kinan (2026-12-23): a feature that exists today and is missing from the design stays, in the new look.
  Branch off feat/web-board and merge back there. Every ticket rebuilds core/web/ui/dist, so merge one at a time and rebuild.
  The e2e suite finds elements by today's labels and classes. Update the selectors, never drop what a test checks.
definition-of-done: "The design's tokens and shared control classes are in app/styles.css, for light and dark, with motion off under reduced motion"
tags:
  - web
blocked-by:
  - 01MAFZQTMD13789QP1Z3PKKCQJ
related: []
commits: []
created-at: 2026-12-23T00:25:56Z
updated-at: 2026-12-23T02:03:08.001Z
updated-by: Kinan
claimed-by: DZQ75T-507652
claimed-at: 2026-12-23T01:57:50Z
outcome-what: "New design tokens, embedded Figtree and shared controls in app/styles.css; sidebar rebuilt (logo, Ctrl K search, views with needs-me count, repos with nested boards, version, rail, drawer below 760px); pictures from an address in markdown are links, data: pictures still show; licence notices for Astryx and Figtree. After critique: drawer closes in one place. After testing: the picture is swapped on the parsed page, so address and alt text keep entities and escapes; the sidebar tile takes a whole character"
outcome-why: Base of the web board redesign the other eight tickets build on; the page must contact no outside server
outcome-resolves: "Every page takes the design's colours, type and controls, and the sidebar matches the design while keeping Install app, boards in the rail, the broken-repo dot and inline data: pictures. Checked: concurrency (no new writes), error paths (broken repo and loading give no count), unusual input (entities, escapes, emphasis, data:, javascript:, picture in a link, emoji name, long names), permissions (only 127.0.0.1 asked; no data: or javascript: link)"
review-summary: none
round: 3
back-from: testing
back-by: lane
back-count: 1
review-gaps: "Second pass (after testing's send-back, commit 9f14cf66): in shared/lib/markdown.ts folded the doubled lookup of the surrounding link and the early continue into one if/else, and undid a reformatting of the renderer line; same behaviour. No second copy of the picture swap or of the first-character rule in the UI sources; the two picture tests check different things (nothing fetched; address and alt text) and stay. First pass: removed Sidebar's once-used 'waiting' value and the defaults of 'needs' and 'version', two doubled page reloads in e2e; rewrapped a comment in third-party-notices.mjs. Left alone: features/notify/model/arrivals.ts has a similar needs-a-person test, but per event; size={16} on icons in Header and BellButton, now the default (S95K9J owns the header); .btn.on repeats .btn.primary's colours, merging would change which rule wins; .side.rail in the sidebar's phone rule never matches, was there before; ten colour tokens, --ok, --ok-t and --slow have no user yet, the definition of done asks for the design's tokens."
test-verdict: "fail: definition of done 10 - inline data:image pictures, shown before, are now neither shown nor clickable. Rest green at d3ee4b47: go vet + go test -race RC=0, npm test 319/319, e2e 151/151 Chromium and Firefox, dist rebuilt identical, notices --check RC=0; scratch board: image neighbours in note, body and epic text give 0 img and only 127.0.0.1, broken repo has no count (e2e), change writes nothing so no two-writer pass"
hunt-verdict: "fail: bughunt done at d3ee4b47, 3 change (blocker: entities in a picture address are escaped twice, the link goes elsewhere; edges: data: pictures, emoji initial), 0 pre-existing"
---

# Web board redesign: new colours, font, controls and sidebar

## Definition of Done

- [x] The design's tokens and shared control classes are in app/styles.css, for light and dark, with motion off under reduced motion
  proof: core/web/ui/src/app/styles.css: tokens in :root, controls .btn .badge .chip .kbd .field .seg .sw, prefers-reduced-motion block
- [x] The page makes no request outside 127.0.0.1 (e2e)
  proof: e2e 'nothing was asked of any other host' (core/web/ui/e2e/move.e2e.ts)
- [x] THIRD_PARTY_NOTICES names Astryx and Figtree
  proof: THIRD_PARTY_NOTICES entries 'Astryx theme-neutral 0.7.33' and 'Figtree 5.3.1 (font)'; third-party-notices.mjs --check exit 0
- [x] Sidebar has logo, search button with Ctrl K, views with the needs-me count, repos with nested boards, version on release notes, the rail and the phone drawer
  proof: core/web/ui/src/widgets/sidebar/ui/Sidebar.svelte; e2e 'the search button opens the search...', 'boards nest under the open repository...', 'at 759px the sidebar is a drawer...'
- [x] Install app and the broken-repo dot still work
  proof: e2e 'Install app shows when the browser offers it, and asks', 'a broken repository keeps its dot in the rail...'
- [x] npm test, npm run e2e and go test ./... pass; core/web/ui/dist is rebuilt; core/release/notes/<this ticket's id>.md tells the user what changed
  proof: npm test 319/319, npm run e2e 153/153 (Chromium), go test ./... exit 0; dist rebuilt; core/release/notes/44VTZY.md
- [x] docs/superpowers/specs/2026-12-19-web-board-design.md describes the new behaviour wherever this ticket changes it
  proof: docs/superpowers/specs/2026-12-19-web-board-design.md: Sidebar bullet and section 'Look'
- [ ] seen by a person: all pages in light and dark; the sidebar wide, as rail and on a phone
- [x] Figtree is embedded in the binary; the page loads no font from outside (decision Kinan 2026-12-23)
  proof: core/web/ui/src/app/styles.css @font-face, core/web/ui/src/app/fonts/*.woff2; e2e 'a picture in markdown is a link...; the font is our own'
- [x] Every feature of the pages this ticket touches that works today still works, in the new look, also where the design leaves it out (decision Kinan 2026-12-23)
  proof: e2e/move.e2e.ts 'a data: picture stays a picture'; full Chromium e2e 153/153
- [x] Edge, ticket text: a remote image in markdown (note, body, epic text) is shown as a link and never fetched; one e2e test with a note holding ![x](https://example.invalid/x.png)
  proof: core/web/ui/src/shared/lib/markdown.ts unfetch(); e2e 'a picture in markdown is a link, never fetched'
- [x] Edge, old pages: no component of another page inherits a new global class by accident (.chip, .badge, .seg, .kbd, .sw), and old variable names keep their old meaning (--muted is a text colour, --ease a duration plus curve, --track a fill)
  proof: local classes renamed (note, picked-value, pill, closed-mark, stripe); core/web/ui/src/app/styles.css alias block keeps --muted text, --ease duration+curve, --track fill
- [x] Edge, needs-me count: it counts the shown board with the same rule as the h key, does not change with the text filter, and is absent at 0, while loading and for a broken repo; unit-tested
  proof: core/web/ui/src/entities/board/model/columns.ts needsMe; columns.test.ts 'needs-me counts what the h key would show'
- [x] Edge, sidebar content: a very long repo, board or version text is cut and does not widen the sidebar; many repos scroll while search and footer stay; in the rail the boards, the broken-repo dot and every button name are still there
  proof: Sidebar.svelte .nav .label and .version ellipsis, .scroll overflow; e2e 'long names do not widen the sidebar' (wide 240px, rail 56px)
- [x] Edge, width: at 759px the phone drawer and its menu button show, at 760px neither does; a closed drawer cannot be reached with Tab; picking a repo, board, view or search closes it (e2e)
  proof: e2e 'at 759px the sidebar is a drawer, at 760px it is not'
- [x] Edge, Windows checkout: *.woff2 is marked binary in .gitattributes, so line-ending conversion cannot damage the font
  proof: .gitattributes: core/web/ui/**/*.woff2 binary (git check-attr: text unset)

## Options

- [ ] brainstorm
- [x] planning

## Plan

<Steps, in order — filled in by the pre-process step, or by you.>

- [x] Baseline: build the binary from this worktree, run npm test and the full e2e once, take screenshots of all pages (light, dark, 1440, 390) in a throwaway HOME for the later comparison
- [x] .gitattributes FIRST: add "core/web/ui/**/*.woff2 binary" beside the png line, before any font file is staged
- [x] Font files: npm pack @fontsource-variable/figtree@5.3.1 into a temp dir; copy files/figtree-latin-wght-normal.woff2 and figtree-latin-ext-wght-normal.woff2 to core/web/ui/src/app/fonts/. No package.json entry. Italic stays synthetic
- [x] Licences: core/web/ui/licences/figtree.txt (LICENSE of that package) and core/web/ui/licences/astryx-theme-neutral.txt (LICENSE of github.com/meta/astryx, MIT, Copyright (c) 2026 Meta Platforms, Inc.; the npm package has none). scripts/third-party-notices.mjs gets vendoredEntries() with the two names "Astryx theme-neutral 0.7.33" and "Figtree 5.3.1 (font)" through the existing entry(); run --write, then --check
- [x] e2e, failing first: collect every page request and assert at the end of the suite, beside "no page error", that each http(s) host is 127.0.0.1; walk board, epics, roadmap, logbook, notes, settings; assert a loaded document.fonts face with family Figtree; a note with a remote image shows a link and sends nothing
- [x] shared/lib/markdown.ts: renderer.image returns an escaped <a href> with the alt text (or the address when alt is empty); DOMPurify still strips a javascript: address
- [x] app/styles.css tokens: board.css lines 3-25 on :root as light-dark() values, @font-face for the two files (weight 300 900, unicode-range from the package index.css). color-scheme stays set by [data-theme] on <html>. Three design names clash with old ones and are renamed: --muted is dropped (same value as --body), --ease becomes --curve, --track becomes --switch-off
- [x] app/styles.css aliases in one marked block for ticket 815N4H to remove: --bg body, --sidebar --panel --card surface, --well body, --muted text2, --track neutral, --waiting --gap-edge --flag-signoff t-orange, --error --gap-blocker --flag-answer err-t, --gap-limit text2, --gap-elsewhere info-t, --shadow sh-low, --radius-sm r-in, --ease "var(--fast) var(--curve)". --lane-l and --lane-c stay as they are
- [x] app/styles.css controls from board.css 57-94: .btn with .primary .ghost .bad .on .ico .sm (.primary keeps its name, five callers use it), .badge with colours, .chip, .kbd, .field, .seg, .sw. .field gets no width:100% (filter bar and epic keys put it in rows). No global button reset: pages not redone rely on their own borders. .btn sets border:0 itself. Focus ring, h1-h3 sizes, dialog.modal and .drag-image use the tokens; 44px .btn below 760px; reduced motion turns every CSS animation and transition off, and the still ring of BoardCard must stay visible
- [x] Rename local classes that would inherit the new globals, markup and scoped CSS only: .chip in Header, shared/ui/Picker and ChipSelect, .badge in EpicList, .seg in BoardCard. Then grep src for the five names again
- [x] shared/ui/Icon.svelte: default 16px, stroke 2; redraw board, epics, roadmap, logbook, notes, settings, search, sidebar, close, sun, moon from the symbols in Main.dc.html 20-34 as path data and add system. Existing icon names stay
- [x] entities/board/model/columns.ts: unit tests first, then export waitsForPerson(lane, ticket) used by columns() and needsMe(data): number over data.tickets. Cases: person lane, question in a work lane, card.hidden still counted, logbook not counted, empty board 0
- [x] widgets/sidebar/ui/Sidebar.svelte rebuilt to Main 54-79 and board.css 97-122: logo svg, find button (text Search, kbd Ctrl K or ⌘K on Mac/iPad, aria-keyshortcuts), views, repos with initial tile, open count or red dot, boards nested under the open repo when it has more than one, footer Install app, Release notes with version, Settings, Theme. New props: needs, version, onsearch. aria-current on view, repo, board. The empty and failed repo texts stay
- [x] Sidebar rail: icons and tiles only, board tiles stay (the design drops them), red dot on the tile, needs-me count goes into the Board button name and title. Theme button name still starts with "Theme"; the search button must not be named "Search all repositories", the header icon has that name
- [x] App.svelte passes needsMe(live.data), release.info?.current and onsearch; repo, board and search also close the drawer. Clicking a repo keeps the current view as today
- [x] Narrow width 700 to 760 in one go: NARROW in layout.svelte.ts and the seven max-width:699px rules (Header, Sidebar, SessionsStrip, Board, LaneEditor, EpicsPage, RoadmapPage) become 759px. Drawer above PanelSlot (z 40/41), visibility:hidden when closed. e2e at 759 and 760
- [x] e2e for the sidebar: search button opens the dialog, count follows a ticket into signoff, nested boards switch the board wide and in the rail, a synthetic beforeinstallprompt shows Install app and calls prompt(), a repo that cannot be opened shows the dot wide and in the rail. Update the selector { name: "Board", exact } near line 1282 to allow the count
- [x] index.html theme-color and manifest.json colours from #0f0f0f to #1b1b1b
- [x] npm run build, rebuild the binary, look at all pages in light and dark at 1440 and 390 plus the rail, compare with board.css and the baseline; check text contrast of --waiting, --error and button.ref on pages not redone
- [x] Spec: Sidebar paragraph and a short paragraph on tokens, font and "no outside request" in docs/superpowers/specs/2026-12-19-web-board-design.md. core/release/notes/44VTZY.md: new look, search in the sidebar, remote images are now links
- [x] npm test, third-party-notices --check, full e2e and go test ./... under their locks; commit code, dist and ticket file by path; push

## Progress
- **2026-12-23 00:36 · Kinan** — Decisions by Kinan, 2026-12-23. Font: Figtree in the binary, because the board is a local page that contacts no outside server and must still look like the design. Features the design leaves out stay, in the new look: nothing that works today is lost.
- **2026-12-23 00:46 · Kinan** — Why the plan looks like this.
- Remote images: ticket markdown can load https images today (marked + DOMPurify allow <img>). That breaks 'no request outside 127.0.0.1', so they become links. The picture is no longer shown inline; Kinan's rule that the page contacts no outside server decides it.
- light-dark(): Vite 8 rewrites it for older browsers into variables set where color-scheme is declared. Tried with the bundled lightningcss on our :root / [data-theme=dark] pair: works, custom properties included.
- .gitattributes pins core/web/ui/** to text eol=lf. A .woff2 falls under it and would be damaged, so the binary line comes first.
- Vite's licence list knows only JS modules, so font and tokens need entries of their own in the notices script.
- Rejected: @fontsource as a dependency (no new dependency; two files, 30 KB, are enough).
- Rejected: the design's automatic rail between 760 and 1180px. It would override the width the person chose; the rail stays as they left it.
- The design hides boards in the rail. Today they are there, so they stay.
- Header keeps its own search icon; S95K9J owns the header.
- **2026-12-23 01:12 · Kinan** — Settled while building. Astryx licence text is from github.com/meta/astryx (the npm package has none). third-party-notices.mjs needs node and go together: the golang image with the host node mounted at /usr/local/bin/node works. Image inside a link becomes its alt text (a link cannot hold a link). Added forced-colours outlines, since .btn lost its border. Looked at all views light/dark 1440 and 390 plus rail and drawer, old build beside new: on Epics the grey column boxes now blend into the grey page (that page belongs to 6F39PB); header wrap of the New epic button at 390px is the same as before. Not run: Firefox. 'Many repos scroll' is checked by CSS only, no test.
- **2026-12-23 01:26 · Kinan** — critique round 1, whole diff read. To change:
core/web/ui/src/app/App.svelte:109-189 closes the drawer in four places (pick, onrepo, onboard, onsearch); every sidebar step except search already goes through to() - put "layout.drawer = false" into to(), drop it from pick, and onrepo/onboard are one-liners again as before
core/web/ui/src/entities/board/model/columns.ts:33 needsMe has a flag parameter "broken" whose only effect is to return 0, which null data already does - drop it, call needsMe(repoInfo?.error ? null : live.data) in App.svelte:71, and drop the flag case from columns.test.ts (the e2e broken-repo test can assert no .cnt when that repo is open)
core/web/ui/src/shared/ui/Icon.svelte:17 icon "dot" has no user left since the theme button uses "system" - delete it
core/web/ui/src/app/styles.css:51 the old name --sidebar has no user left (Sidebar.svelte was the only one) - delete it from the old-names block
core/web/ui/e2e/move.e2e.ts:2748 accepts b=two, board=two or /two; the last one also matches the second repository, which is called two as well, so a switch to the wrong thing passes. route.ts format() writes board=two and nothing else - assert that alone. Line 2729 guesses between two roles; use the existing filterBox() from line 1173, and wait for the card to go (filtered(), line 1174) instead of a fixed 500 ms
core/release/notes/44VTZY.md lines 1, 2 and 4 record what changed; CLAUDE.md asks for an instruction to the reader - e.g. "Look for search and the views at the top of the web board sidebar, and for boards under their repository; the number beside Board is how many tickets wait for a person."
Let stand: image-to-link in markdown.ts (note 00:46), the vendored font and hand-written notices entries (00:46), forced-colours outlines (01:12), boards in the rail (00:46), class renames in old components (definition of done 12), tokens and control classes without a user yet (definition of done 1, the other redesign tickets take them).
- **2026-12-23 01:26 · Kinan** — teamlead: the testing lane runs the full e2e suite on Firefox as well as Chromium (JAIRA_E2E_BROWSER=firefox); Firefox has not run on this ticket yet
- **2026-12-23 01:31 · Kinan** — Critique round 1: all six points fixed. Drawer now closes in to(), so every navigation closes it; onsearch keeps its own close. Re-checked after the fix: npm test 319/319, Chromium e2e 151/151, go test ./... exit 0. No new orphan icon or old CSS name (grep). Firefox e2e still for testing; umbrella not merged in yet.
- **2026-12-23 01:32 · Kinan** — critique round 2, read only the six findings of round 1 and commit 3fe636c8 that answers them: all six are addressed, no new finding. Checked: every caller of to() in App.svelte may close the drawer; no user left of the dot icon, --sidebar or the needsMe flag; a fresh vite build is identical to the committed dist; npm test 319/319. e2e and go test were not rerun here. What round 1 let stand stays closed.
- **2026-12-23 01:41 · Kinan** — bughunt: change: blocker: core/web/ui/src/shared/lib/markdown.ts:25 (same pattern in unimage, line 10) - class: the image renderer puts marked's raw href and alt through escapeHTML, which escapes an & that already starts an entity, and it uses the raw alt source instead of its rendered text; so every character entity in an image address is escaped twice and the link points at another address, and entities, backslash escapes and emphasis in an alt show as source. The default renderer, and the link renderer beside it, do not do this. example: ![a &amp; b](http://h.invalid/?a=1&amp;b=2) gives href "http://h.invalid/?a=1&amp;b=2" with a literal "amp;b" parameter, while [l](http://h.invalid/?a=1&amp;b=2) gives "?a=1&b=2"; ![c \* d](x) shows "c \* d", ![**b**](x) shows "**b**". Blocker because the link leads to the wrong address and the picture is no longer loaded, so there is no other way to it; addresses with a plain & are fine. blame: b4befd4a (this ticket). ran: built dist in Chromium, read the href attributes of a note
- **2026-12-23 01:41 · Kinan** — bughunt: change: core/web/ui/src/shared/lib/markdown.ts:25 (and line 10) - class: a picture whose address DOMPurify allows on an img but not on an a, that is data: images; the href is stripped, so what is left is an a without href: not clickable, and the picture that used to show inline is gone. With an empty alt the fallback text is the address itself, so the whole base64 text is printed into the note. example: ![e](data:image/png;base64,AAAA) renders as <a>e</a>. Edge: nothing is lost on disk, and the release note's "click it to see the picture" does not hold for these. blame: b4befd4a (this ticket). ran: built dist in Chromium, note HTML read back (the empty-alt case with a javascript: address, which takes the same path and printed the address)
- **2026-12-23 01:41 · Kinan** — bughunt: change: core/web/ui/src/widgets/sidebar/ui/Sidebar.svelte:43 - class: a repository name that starts with a character outside the BMP (emoji, some CJK); name.trim()[0] takes half a surrogate pair and the tile shows a replacement glyph. example: a repository folder named with a leading rocket emoji shows a broken character in its tile. Edge, cosmetic. The line is older (b4f9e80b) and the rail already showed it; marked change because this ticket is what draws the tile in the wide sidebar and the drawer too, where the name was plain text before. ran: built dist in Chromium, .init textContent is "\ud83d"
- **2026-12-23 01:41 · Kinan** — hunt report: 3 findings, all change (1 blocker, 2 edges), as notes on 44VTZY | read whole: the UI sources of the list (app shell, layout, styles, sidebar, header, board, card, columns, epics, roadmap, lane editor, picker, chips, icon, markdown, sessions strip), the live store beside them and scripts/third-party-notices.mjs; read only as this ticket's diff although this is a first hunt: e2e/move.e2e.ts and the design doc; built and generated files were compared, not read: a fresh vite build equals dist, both hand-copied licences are in THIRD_PARTY_NOTICES word for word | ran: 319 unit tests pass; the built page in Chromium at 390, 759, 760 and 1300 px in both themes, against the API of the installed jaira, not one built from this branch. Not checked: no go on this machine, so go test, third-party-notices.mjs --check and the e2e suite against this branch's own binary did not run; svelte-check refused to run (its TypeScript 7 mode needs a content mapper); Firefox and Safari not tried
- **2026-12-23 01:41 · Kinan** — bughunt: done at d3ee4b47 - 3 findings (3 change, 0 pre-existing) in 20 modules, first hunt; concurrency, error paths, input, permissions checked; files: .gitattributes THIRD_PARTY_NOTICES core/release/notes/44VTZY.md core/web/ui/dist/assets/figtree-latin-ext-wght-normal-DCwSJGxG.woff2 core/web/ui/dist/assets/figtree-latin-wght-normal-D_ZTVpCC.woff2 core/web/ui/dist/assets/index-B1ZpLj4f.css core/web/ui/dist/assets/index-BJGkymMn.css core/web/ui/dist/assets/index-BZiG2f9I.js core/web/ui/dist/assets/index-BwApPKWv.js core/web/ui/dist/assets/index-CQehY74w.js core/web/ui/dist/assets/index-Crx3Tva2.css core/web/ui/dist/assets/index-vvOjb1wT.js core/web/ui/dist/index.html core/web/ui/dist/manifest.json core/web/ui/e2e/move.e2e.ts core/web/ui/index.html core/web/ui/licences/astryx-theme-neutral.txt core/web/ui/licences/figtree.txt core/web/ui/public/manifest.json core/web/ui/src/app/App.svelte core/web/ui/src/app/fonts/figtree-latin-ext-wght-normal.woff2 core/web/ui/src/app/fonts/figtree-latin-wght-normal.woff2 core/web/ui/src/app/model/layout.svelte.ts core/web/ui/src/app/styles.css core/web/ui/src/entities/board/index.ts core/web/ui/src/entities/board/model/columns.test.ts core/web/ui/src/entities/board/model/columns.ts core/web/ui/src/entities/ticket/ui/BoardCard.svelte core/web/ui/src/features/filter-tickets/ui/ChipSelect.svelte core/web/ui/src/pages/epics/ui/EpicsPage.svelte core/web/ui/src/pages/roadmap/ui/RoadmapPage.svelte core/web/ui/src/shared/lib/markdown.ts core/web/ui/src/shared/ui/Icon.svelte core/web/ui/src/shared/ui/Picker.svelte core/web/ui/src/widgets/board/ui/Board.svelte core/web/ui/src/widgets/epic-list/ui/EpicList.svelte core/web/ui/src/widgets/header/ui/Header.svelte core/web/ui/src/widgets/lane-editor/ui/LaneEditor.svelte core/web/ui/src/widgets/sessions-strip/ui/SessionsStrip.svelte core/web/ui/src/widgets/sidebar/ui/Sidebar.svelte docs/superpowers/specs/2026-12-19-web-board-design.md scripts/third-party-notices.mjs
- **2026-12-23 01:48 · Kinan** — testing: class: the image renderer in core/web/ui/src/shared/lib/markdown.ts does not treat address and alt the way marked's own renderers do, and turns every image into a link. Examples: ![a &amp; b](http://h.invalid/?a=1&amp;b=2) links to a literal "amp;b" parameter (hunter blocker, confirmed with marked in node); alt "c \* d" and "**b**" show as source; an inline data:image picture, shown before this ticket, is now an <a> without href (empty alt prints the whole base64), which breaks definition of done 10. Fix at the cause: build address and alt the way marked's link renderer does (no second escaping of entities, rendered alt text); keep data:image/ pictures as <img> (they ask no host; definition of done 11 is about remote images), every other address a link; same in unimage() for a picture inside a link. Test over the class: entities, backslash escapes, emphasis, plain &, data:, javascript:, picture inside a link.
- **2026-12-23 01:48 · Kinan** — testing: note: edge: sidebar tile initial takes half a surrogate pair (repo or board name starting with an emoji shows a broken glyph); Sidebar.svelte initial(); fix: [...name.trim()][0]. Rides along with this round (hunter note 01:41).
- **2026-12-23 01:57 · Kinan** — Testing send-back fixed. Dead end avoided: patching marked's image renderer means copying its escaping; instead marked renders <img> and shared/lib/markdown.ts swaps it in DOMPurify's inert DOM (RETURN_DOM, nothing loads). data:image/ stays <img>; other data: and javascript: addresses become the alt text only (never a link: isValidAttribute). Sibling check for the split surrogate: only Sidebar initial(); card.ts cut() already counts whole characters. Checked: unusual input (entities, escapes, emphasis, data:, javascript:, image in link, emoji name) by e2e; permissions (e2e still sees only 127.0.0.1); no writes, so no concurrency or new error path. Not run: Firefox (testing does). Umbrella not merged here.
- **2026-12-23 01:58 · Kinan** — critique round 3, read only testing's send-back and commit 9f14cf66 that answers it: image renderer class and sidebar tile are both addressed, no new finding. Swapping the <img> after sanitising is the right place: marked keeps doing its own escaping and unimage() is gone. Checked in DOMPurify 3.4.16: RETURN_DOM returns the body of its DOMParser document and does not import it into the page, so no picture loads before the swap; isValidAttribute applies the same address rule as a normal link; renderMarkdown is the only caller of DOMPurify, so dropping the hook leaves nobody without target/rel. Read only: no test, build or e2e was run in this lane. Let stand: a picture with neither alt text nor a usable address shows nothing.
- **2026-12-23 02:03 · Kinan** — optimize round 2: one cleanup in shared/lib/markdown.ts, dist rebuilt. npm test 319/319, full Chromium e2e and go test ./... exit 0. Not run: Firefox. Umbrella not merged here; testing does both.
