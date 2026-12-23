<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { EpicsPage } from '@/pages/epics';
  import { BellButton, notify, toggle as toggleNotify, watch as watchNotify } from '@/features/notify';
  import { NotesPage, release, UpdatePill, watchRelease } from '@/features/release-notes';
  import { BoardPage } from '@/pages/board';
  import { LogbookPage } from '@/pages/logbook';
  import { askFileAway, fileAway, FileAwayDialog } from '@/features/file-away';
  import { RoadmapPage, withMilestone } from '@/pages/roadmap';
  import { SettingsPage } from '@/pages/settings';
  import { Sidebar } from '@/widgets/sidebar';
  import { Header } from '@/widgets/header';
  import { PanelSlot } from '@/widgets/panel-slot';
  import { TicketPanel } from '@/widgets/ticket-panel';
  import { SessionsStrip } from '@/widgets/sessions-strip';
  import { isOpen, loadPanel, panel, stateBadge, workOf } from '@/entities/ticket';
  import { columns, cursor, needsMe, ticketState } from '@/entities/board';
  import { addFresh, CreateEpicDialog } from '@/features/create-epic';
  import { rows, TickPicker } from '@/features/filter-board';
  import { recent, SearchDialog, type Command, type Hit } from '@/features/global-search';
  import { KeyMap } from '@/widgets/key-map';
  import { setTerm, splitTerm } from '@/shared/lib/filterterm';
  import { neighbour } from '@/shared/lib/neighbour';
  import { correction, correctionNotice, repoListState } from '@/shared/lib/live';
  import { globalKey, KEYS, searchKey, type Scope } from '@/shared/lib/keys';
  import { resolve } from '@/shared/lib/theme';
  import Toast from '@/shared/ui/Toast.svelte';
  import type { View } from '@/shared/lib/route';
  import { layout, setPanelW, toggleRail } from './model/layout.svelte';
  import { install, installApp } from './model/install.svelte';
  import { go, route } from './model/route.svelte';
  import { shell } from './model/shell.svelte';
  import { live, pause, refresh, resume, select, start } from './model/store.svelte';
  import { setMode, theme } from './model/theme.svelte';

  onMount(start);

  // The address is the source of truth: whatever it says is what the store is
  // asked for. The store answers with what actually exists...
  $effect(() => {
    select(route.repo, route.board, route.q);
  });
  // ...and when that differs (repo removed, board unknown) the address is
  // corrected in place, without a history entry.
  $effect(() => {
    const want = untrack(() => ({ repo: route.repo, board: route.board }));
    const fix = correction($state.snapshot(live), want);
    if (fix) {
      untrack(() => {
        shell.notice = correctionNotice(fix, want) || shell.notice;
        go(fix, true);
      });
    }
  });

  // A release nobody read yet opens the notes, once per page load.
  let notesOpened = false;
  $effect(() => {
    const repo = live.repo;
    if (!repo) return;
    return watchRelease(repo, () => {
      if (notesOpened) return;
      notesOpened = true;
      untrack(() => go({ view: 'notes' }));
    });
  });
  // A ticket that comes to need a person raises one browser notification.
  $effect(() => {
    const { repo, board, data } = live;
    untrack(() => watchNotify(repo, board, data, (r, b, id) => go({ repo: r, board: b, ticket: id })));
  });

  const repoInfo = $derived(live.repos.find((r) => r.key === live.repo));
  const listState = $derived(repoListState(live));
  const needs = $derived(needsMe(repoInfo?.error ? null : live.data));
  const lanes = $derived(live.data?.lanes ?? []);
  const same = (x: { id: string; handle: string }) => isOpen(x, route.ticket, panel);
  const ticket = $derived.by(() => {
    if (!route.ticket || !live.data) return null;
    for (const l of lanes) {
      const t = live.data.tickets[l.id]?.find(same);
      if (t) return t;
    }
    return live.data.logbook?.find(same) ?? null;
  });
  // The open ticket is fetched in full for the panel. A change event for this
  // repo replaces live.data, which refetches it; the loader drops an answer
  // that is no longer the one in the address.
  $effect(() => {
    void live.data;
    const repo = live.repo;
    const id = route.ticket;
    const broken = untrack(() => !!repoInfo?.error);
    untrack(() => void loadPanel(broken ? '' : repo, id));
  });
  const panelError = $derived(repoInfo?.error || panel.error);
  const parking = $derived(lanes.find((l) => l.id === panel.ticket?.status)?.kind === 'parking');
  // What the board shows besides the filter's answer: needs-me.
  const show = $derived({ needsMe: route.me });
  // j and k step over what the board shows, the open ticket included.
  const step = (dir: 1 | -1) => {
    const cols = live.data ? columns(live.data, false, { ...show, open: ticket?.id }) : [];
    const lists = Object.fromEntries(cols.map((c) => [c.lane.id, c.cards.filter((x) => !x.filed).map((x) => x.ticket)]));
    const open = ticket?.id ?? route.ticket;
    const next = live.data ? neighbour(lists, open, dir) : null;
    if (next && next !== open) go({ ticket: next });
  };
  const error = $derived(
    live.reposError || (live.reposLoaded && !live.connected ? 'Live updates offline, retrying' : live.boardError),
  );
  const rail = $derived(layout.rail && !layout.narrow);

  // The notice belongs to the address that raised it: any step away ends it.
  const to = (next: Parameters<typeof go>[0]) => {
    shell.notice = '';
    layout.drawer = false;
    go(next);
  };
  const pick = (v: View) => to({ view: v, ticket: '' });

  let dialog = $state<'' | 'people' | 'milestone' | 'tags' | 'search' | 'help'>('');
  // The key that opens a picker closes it: read from the table that opens it.
  const keyOf = (scope: Scope, name: string) => KEYS.find((k) => k.scope === scope && k.name === name)!.key;
  const PICKERS = {
    people: { key: 'user', own: keyOf('board', 'people'), title: 'People' },
    milestone: { key: 'milestone', own: keyOf('board', 'milestone'), title: 'Milestones' },
    tags: { key: 'tag', own: keyOf('board', 'tags'), title: 'Tags' },
  } as const;
  const picker = $derived(dialog === 'people' || dialog === 'milestone' || dialog === 'tags' ? PICKERS[dialog] : null);
  // A person creates epics, not tickets: the dialog opens over any page. The
  // repository it was opened in, '' when closed.
  let epicRepo = $state('');
  function newEpic() {
    if (!live.repo || repoInfo?.error) return;
    layout.drawer = false;
    epicRepo = live.repo;
  }
  function created(name: string) {
    const repo = epicRepo;
    addFresh(repo, name);
    epicRepo = '';
    to({ repo, view: 'epics', ticket: '', ...(repo === live.repo ? {} : { board: '' }) });
  }
  function askFile() {
    if (live.data) askFileAway(live.repo, live.data, route.me);
  }
  function act(name: 'filter' | 'people' | 'milestone' | 'tags' | 'needs-me' | 'clear') {
    if (name === 'filter') {
      const box = document.getElementById('board-filter') as HTMLInputElement | null;
      box?.focus();
      box?.select();
    } else if (name === 'needs-me') go({ me: !route.me });
    else if (name === 'clear') go({ q: '' });
    else dialog = name;
  }
  // What Ctrl K offers beside tickets; the keys shown are the table's.
  function commands(): Command[] {
    const page = (view: View, text: string, key?: string): Command => ({ text, key, run: () => pick(view) });
    const usable = !!live.repo && !repoInfo?.error;
    return [
      ...(usable ? [{ text: 'Create epic', key: keyOf('global', 'new'), run: newEpic }] : []),
      page('board', 'Go to the board', keyOf('global', 'board')),
      page('epics', 'Go to Epics', keyOf('global', 'epics')),
      page('roadmap', 'Go to the roadmap', keyOf('global', 'roadmap')),
      page('logbook', 'Go to the logbook'),
      page('settings', 'Go to Settings', keyOf('global', 'settings')),
      page('notes', 'Go to the release notes'),
      { text: 'Show only what needs me', key: keyOf('board', 'needs-me'), run: () => to({ view: 'board', ticket: '', me: true }) },
      {
        text: 'Switch between light and dark',
        run: () => setMode(resolve(theme.mode, matchMedia('(prefers-color-scheme: dark)').matches) === 'dark' ? 'light' : 'dark'),
      },
      { text: 'Show the keys', key: keyOf('global', 'help'), run: () => (dialog = 'help') },
    ];
  }
  const touched = (): Hit[] => {
    if (!repoInfo || repoInfo.error) return [];
    const data = live.data;
    const work = workOf(data?.sessions ?? [], data?.stale_after_ms ?? 0);
    return recent(Object.values(data?.tickets ?? {}).flat(), 4).map((t) => {
      // The card's own badge; a hit the server finds carries no card facts.
      const lane = data!.lanes.find((l) => l.id === t.status);
      const badge = lane && stateBadge(t, lane, ticketState(t, lane, work.has(t.id)));
      return { repo: repoInfo.key, repo_name: repoInfo.name, board: live.board, id: t.id, handle: t.handle, title: t.title, lane: t.status, place: 'board', badge };
    });
  };
  function openHit(h: Hit) {
    dialog = '';
    cursor.id = h.place === 'logbook' ? `log:${h.id}` : h.id;
    to({ repo: h.repo, board: h.board, view: 'board', ticket: h.id, q: '', me: false });
  }
</script>

<svelte:window
  onkeydown={(e) => {
    if (searchKey(e)) { e.preventDefault(); dialog = 'search'; return; }
    const k = globalKey(e);
    if (k === 'roadmap' || k === 'settings' || k === 'epics' || k === 'board') pick(k);
    else if (k === 'refresh') refresh();
    else if (k === 'help') dialog = 'help';
    else if (k === 'new') newEpic();
    else return;
    e.preventDefault();
  }}
/>

<div class="shell">
  <Sidebar
    repos={live.repos}
    failed={listState === 'error'}
    repo={live.repo}
    boards={live.data?.boards ?? []}
    board={live.board}
    view={route.view}
    {rail}
    drawer={layout.drawer}
    mode={theme.mode}
    {needs}
    version={release.info?.current}
    oninstall={install.prompt ? installApp : null}
    onrepo={(key) => to({ repo: key, board: '', ticket: '' })}
    onboard={(b) => to({ board: b, ticket: '', view: 'board' })}
    onsearch={() => {
      layout.drawer = false;
      dialog = 'search';
    }}
    onview={pick}
    onmode={setMode}
    onrail={toggleRail}
    onclose={() => (layout.drawer = false)}
  />

  <div class="main" class:covered={route.ticket && route.wide && !layout.narrow}>
    <Header
      title={repoInfo?.name ?? 'jaira'}
      open={repoInfo && !repoInfo.error ? repoInfo.open : null}
      q={route.q}
      scope={live.repo}
      needsMe={route.me}
      onquery={(q) => go({ q })}
      onneeds={() => go({ me: !route.me })}
      onnew={newEpic}
      onpick={(which) => (dialog = which)}
      onsearch={() => (dialog = 'search')}
      search={route.view !== 'epics'}
      {error}
      warnings={live.data?.warnings ?? []}
      toFile={live.data?.to_file ?? 0}
      onfile={askFile}
      onmenu={() => (layout.drawer = true)}
    >
      {#snippet extra()}
        {#if release.info?.latest}
          <UpdatePill latest={release.info.latest} current={release.info.current} onclick={() => go({ view: 'notes' })} />
        {/if}
        <BellButton wanted={notify.wanted} permission={notify.permission} ontoggle={toggleNotify} />
      {/snippet}
    </Header>
    {#if route.view === 'board'}<SessionsStrip sessions={live.data?.sessions ?? []} staleAfterMs={live.data?.stale_after_ms ?? 0} />{/if}
    <main class="view">
      {#if route.view === 'epics'}
        {#if live.repo && !repoInfo?.error}
          <!-- Keyed on the repo: switching it in the sidebar mounts a fresh page. -->
          {#key live.repo}
            <EpicsPage repo={live.repo} rev={live.data} onopen={(id) => go({ ticket: id })} />
          {/key}
        {:else}
          <div class="state"><p class="muted">{repoInfo?.error ?? 'Select a repository.'}</p></div>
        {/if}
      {:else if route.view === 'board'}
        <div class="state" class:full={!!live.data && !repoInfo?.error}>
          {#if listState === 'loading'}
            <p class="muted">Loading…</p>
          {:else if listState === 'error'}
            <p>The repositories could not be loaded.</p>
            <p class="muted">{live.reposError}</p>
          {:else if listState === 'empty'}
            <p>No repositories yet.</p>
            <p class="muted">Run <code>jaira init</code> in a repository, then reload.</p>
          {:else if repoInfo?.error}
            <p>This repository cannot be opened.</p>
            <p class="muted">{repoInfo.error}</p>
          {:else if live.data}
            <BoardPage
              data={live.data}
              repo={live.repo}
              hold={(on) => (on ? pause() : resume())}
              {refresh}
              {show}
              filter={route.q}
              onaction={act}
              stale={error}
              notice={shell.notice}
              ticket={ticket?.id ?? route.ticket}
              onopen={(id) => go({ ticket: id })}
              onfile={askFile}
              onboard={(b) => to({ board: b, ticket: '', view: 'board' })}
            />
          {:else}
            <p class="muted">Loading…</p>
          {/if}
        </div>
      {:else if route.view === 'roadmap'}
        {#if live.repo}
          <RoadmapPage
            repo={live.repo}
            refresh={live.data}
            onticket={(id) => go({ ticket: id })}
            onshow={(label) => {
              to({ view: 'board', ticket: '', q: withMilestone(route.q, label) });
            }}
          />
        {:else}
          <div class="state"><p class="muted">Loading…</p></div>
        {/if}
      {:else if route.view === 'logbook'}
        {#if live.repo && !repoInfo?.error}
          <!-- Keyed on the repo, as the Epics view. -->
          {#key live.repo}
            <LogbookPage repo={live.repo} refresh={live.data} onopen={(b, id) => to({ view: 'board', board: b, ticket: id, q: '', me: false })} />
          {/key}
        {:else}
          <div class="state"><p class="muted">{repoInfo?.error ?? 'Select a repository.'}</p></div>
        {/if}
      {:else if route.view === 'notes'}
        <NotesPage repo={live.repo} />
      {:else if route.view === 'settings'}
        {#if live.repo}
          <SettingsPage repo={live.repo} board={live.board} mode={theme.mode} onmode={setMode} onwrite={refresh} />
        {:else}
          <div class="state"><p class="muted">Loading…</p></div>
        {/if}
      {/if}
    </main>
    <Toast />
  </div>

  {#if route.ticket}
    <PanelSlot
      id={route.ticket}
      ticket={panel.ticket ?? ticket}
      width={layout.panelW}
      narrow={layout.narrow}
      wide={route.wide}
      onclose={() => go({ ticket: '', wide: false })}
      onresize={setPanelW}
      onwide={() => go({ wide: !route.wide })}
    >
      <TicketPanel
        ticket={panel.ticket}
        id={route.ticket}
        loading={!panelError && (panel.loading || panel.id === '')}
        notFound={panel.notFound}
        error={panelError}
        {parking}
        repo={live.repo}
        data={live.data}
        onclose={() => go({ ticket: '', wide: false })}
        onopen={(id) => go({ ticket: id })}
        onstep={step}
      />
    </PanelSlot>
  {/if}
</div>

{#if fileAway.ask}
  <FileAwayDialog onlogbook={(repo, board) => to({ repo, board: board === 'default' ? '' : board, view: 'logbook', ticket: '' })} ondone={refresh} />
{/if}

{#if picker && live.data}
  <TickPicker
    title={picker.title}
    own={picker.own}
    rows={rows(live.data, picker.key)}
    picked={splitTerm(route.q, picker.key).values}
    onapply={(values) => { go({ q: setTerm(route.q, picker.key, values) }); dialog = ''; }}
    onclose={() => (dialog = '')}
  />
{:else if dialog === 'search'}
  <SearchDialog
    commands={commands()}
    recent={touched()}
    onopen={openHit}
    onrun={(c) => { dialog = ''; c.run(); }}
    onclose={() => (dialog = '')}
  />
{:else if dialog === 'help'}
  <KeyMap onclose={() => (dialog = '')} />
{/if}
{#if epicRepo}
  <CreateEpicDialog repo={epicRepo} oncreated={created} onclose={() => (epicRepo = '')} />
{/if}

<style>
  .shell { display: flex; height: 100vh; height: 100dvh; overflow: hidden; }
  .main { position: relative; flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .main.covered { position: absolute; inset: 0; visibility: hidden; }
  .view { flex: 1; min-height: 0; overflow: auto; }
  .state { padding: 1.25rem; }
  .state.full { padding: 0; height: 100%; }
  .muted { color: var(--muted); }
  code { font-family: var(--mono); }
</style>
