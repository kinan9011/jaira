<script lang="ts">
  import type { Snippet } from 'svelte';
  import { flip } from 'svelte/animate';
  import { crossfade } from 'svelte/transition';
  import { cursor, ticketState, type columns, type BoardData } from '@/entities/board';
  import { laneColour } from '@/entities/lane';
  import { BoardCard, workOf } from '@/entities/ticket';
  import { beginDrag, canDrag, carriesMove, dragged, endDrag, lanesOf, move, moveTo, range, startMoveDrag, toggle } from '@/features/move-ticket';
  import { counted } from '@/features/file-away';
  import Icon, { type IconName } from '@/shared/ui/Icon.svelte';
  import Flow from './Flow.svelte';

  let { data, repo, cols, band, selected = '', onopen, onfile, lead }: {
    data: BoardData;
    repo: string;
    cols: ReturnType<typeof columns>;
    band: boolean;
    selected?: string;
    onopen: (id: string) => void;
    onfile: () => void;
    lead?: Snippet; // a page state, drawn before the lanes
  } = $props();

  // File away stands on the last lane while it holds a ticket to file.
  const toFile = $derived(counted(data, false));
  const unsent = $derived(new Set(data.unsent ?? []));
  const KIND: Record<string, IconName> = { human: 'user', terminal: 'check', parking: 'pause' };

  // Looked at again now and then: a session that goes quiet changes nothing on
  // disk, and its card must stop naming an agent all the same.
  let now = $state(Date.now());
  $effect(() => {
    const t = setInterval(() => (now = Date.now()), 30_000);
    return () => clearInterval(t);
  });
  const work = $derived(workOf(data.sessions, data.stale_after_ms, now));
  // One state per card, for the card and its mark on the flow map.
  const states = $derived(new Map(cols.flatMap((c) => c.cards.map((x) => [x.key, ticketState(x.ticket, c.lane, work.has(x.ticket.id))] as const))));
  let board = $state<HTMLElement>();
  // The snap holds on to the lane it sat on, which puts a new page state off screen.
  $effect(() => {
    if (lead) board?.scrollTo({ left: 0 });
  });

  // A card that changes lane slides across, one that changes place in its lane
  // glides; with motion switched off in the system both are instant.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [send, receive] = crossfade({ duration: still ? 0 : 240 });
  const glide = still ? 0 : 200;

  // The lane the pointer is over, when a drop there would move something.
  let over = $state('');

  // Ctrl or Cmd picks a card, Shift a range of its lane; neither opens it.
  function pick(e: MouseEvent, id: string, lane: string[], can: boolean) {
    if (!(e.ctrlKey || e.metaKey || e.shiftKey)) return;
    e.preventDefault();
    e.stopPropagation();
    if (!can) return;
    move.picked = e.shiftKey ? range(move.picked, lane, move.anchor, id) : toggle(move.picked, id);
    move.anchor = id;
  }

  // A click on the card makes it the current one, as a press of its button does.
  function current(li: HTMLElement, key: string) {
    cursor.id = key;
    li.querySelector<HTMLElement>('button.title')?.focus({ preventScroll: true });
  }

  function start(e: DragEvent, id: string) {
    const from = lanesOf(data.tickets, dragged(id, move.picked));
    startMoveDrag(e, Object.keys(from));
    beginDrag(from);
  }

  // Only our own drag, onto a lane the board has, with a card from elsewhere.
  function dragover(e: DragEvent, lane: string, unknown: boolean | undefined) {
    if (unknown || !move.dragging || !carriesMove(e)) return;
    e.preventDefault();
    over = Object.values(move.dragging).every((l) => l === lane) ? '' : lane;
  }

  function dragleave(e: DragEvent) {
    if (!(e.currentTarget as Element).contains(e.relatedTarget as Node | null)) over = '';
  }

  function drop(e: DragEvent, lane: string) {
    over = '';
    const from = move.dragging;
    if (!from || !carriesMove(e)) return;
    e.preventDefault();
    endDrag();
    void moveTo(data, from, lane);
  }
</script>

<Flow {cols} {states} {board} {over} ondragover={dragover} ondragleave={dragleave} ondrop={drop} />
<!-- One scroller for both ways, and one row in it: every lane is as tall as the
     tallest, so headers stick and a short lane takes a drop wherever it is. -->
<div class="board" bind:this={board}>
  <div class="lanes">
  {#if lead}<div class="lead">{@render lead()}</div>{/if}
  {#each cols as c (c.lane.id)}
    {@const canFile = c.lane.id === toFile.lane && toFile.ids.length > 0}
    <section class="lane" class:thin={c.thin} data-lane={c.lane.id} class:over={over === c.lane.id} aria-label={c.thin ? `${c.title}, empty` : c.title} style:--lane={laneColour(c.lane.id)}
      ondragover={(e) => dragover(e, c.lane.id, c.lane.unknown)} ondragleave={dragleave} ondrop={(e) => drop(e, c.lane.id)}>
      {#if c.thin}
        {#if canFile}
          <button class="btn ghost sm ico" onclick={onfile} aria-label="File away" title="Move finished tickets to the logbook"><Icon name="logbook" size={15} /></button>
        {/if}
        <span class="vname">{c.title}</span>
      {:else}
        {@const agentic = c.lane.kind === 'work' && c.lane.agentic}
        <header>
          <span class="kind" title={c.lane.kind !== 'work' ? c.lane.kind : agentic ? 'agent lane' : 'manual lane'}><Icon name={KIND[c.lane.kind] ?? (agentic ? 'bot' : 'inbox')} size={15} /></span>
          <h2 title={c.title}>{c.title}</h2>
          <span class="n">{c.count}</span>
          {#if c.lane.unknown}<span class="ro" title="No lane file installed for this lane">read-only</span>{/if}
          {#if canFile}
            <button class="btn ghost sm file" onclick={onfile} title="Move finished tickets to the logbook">File away</button>
          {/if}
        </header>
        {#if !c.cards.length}<p class="drophint">Nothing here</p>{/if}
        <ul class="cards">
          {#each c.cards as card (card.key)}
            {@const id = card.ticket.id}
            {@const can = canDrag(card.ticket, card.filed, move.pending)}
            {@const picked = !card.filed && move.picked.includes(id)}
            <!-- The title button stays the control; the keyboard's drag is m. -->
            <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
            <li data-card={card.key} onfocusin={() => (cursor.id = card.key)} onclick={(e) => current(e.currentTarget, card.key)} animate:flip={{ duration: glide }} in:receive={{ key: card.key }} out:send={{ key: card.key }}
              draggable={can} class:picked class:lifted={!card.filed && !!move.dragging?.[id]} aria-label={picked ? `picked: ${card.ticket.title}` : undefined}
              onclickcapture={(e) => pick(e, id, c.cards.filter((x) => canDrag(x.ticket, x.filed, move.pending)).map((x) => x.ticket.id), can)}
              onmousedown={(e) => e.shiftKey && e.preventDefault()}
              ondragstart={(e) => can && start(e, id)}
              ondragend={() => { over = ''; endDrag(); }}>
              <BoardCard
                ticket={card.ticket} filed={card.filed} lane={c.lane} state={states.get(card.key) ?? ''}
                agent={work.get(id)} {unsent} tags={data.tags} milestones={data.milestones}
                {band} selected={selected === id} {onopen} marks={data.marks}
              />
            </li>
          {/each}
        </ul>
      {/if}
    </section>
  {/each}
  </div>
</div>

<style>
  .board { flex: 1; min-height: 0; overflow: auto; padding: 0 20px 20px; scroll-padding: 48px 20px 8px; scrollbar-width: thin; scrollbar-color: var(--track) transparent; }
  .lead { flex: 0 1 360px; min-width: 200px; align-self: flex-start; }
  .lanes { display: flex; gap: 12px; align-items: stretch; min-height: 100%; width: max-content; min-width: 100%; }
  .lane { flex: 0 0 288px; min-width: 0; display: flex; flex-direction: column; padding: 0 6px 12px; border-radius: var(--r-box); }
  .lane.thin { flex-basis: 44px; align-items: center; gap: 8px; padding: 8px 0; background: light-dark(#0000000a, #ffffff0a); }
  .vname { position: sticky; top: 8px; writing-mode: vertical-rl; color: var(--text2); font-weight: 500; white-space: nowrap; }
  header { position: sticky; top: 0; z-index: 4; display: flex; align-items: center; gap: 8px; height: 40px; flex: none; margin: 0 -6px; padding: 0 6px 0 10px; background: var(--body); border-radius: var(--r-box); }
  .kind { display: grid; color: var(--lane); }
  h2 { margin: 0; font-size: 14px; font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .n { color: var(--text2); font-variant-numeric: tabular-nums; font-size: 12px; }
  .file { margin-left: auto; }
  .ro { margin-left: auto; color: var(--waiting); font-size: 12px; }
  .drophint { display: grid; place-items: center; height: 56px; flex: none; margin: 0 0 8px; border: 1.5px dashed var(--line2); border-radius: var(--r-box); color: var(--text2); font-size: 12px; }
  /* 1px, or the sticky header covers the top of the first card's edge. */
  .cards { list-style: none; margin: 0; padding: 1px 0 0; flex: 1; display: flex; flex-direction: column; gap: 8px; }
  .cards > li { list-style: none; min-width: 0; }
  /* Picked is filled, the current card (focus) is ringed; a card can be both. */
  .cards > li.picked :global(.card.card) { box-shadow: 0 0 0 2px var(--info); background: color-mix(in srgb, var(--info) 8%, var(--surface)); }
  .cards > li.lifted { opacity: 0.35; }
  .lane.over { background: var(--hover); box-shadow: inset 0 0 0 2px var(--lane); }
  /* Solid, or the cards scrolled under it show through. */
  .lane.over header { background: linear-gradient(var(--hover), var(--hover)), var(--body); }

  @media (forced-colors: active) {
    .cards > li.picked :global(.card.card) { outline: 3px solid Highlight; }
    .lane.over { outline: 2px solid Highlight; }
  }
  @media (max-width: 759px) {
    .board { padding: 0 12px 12px; scroll-snap-type: x proximity; scroll-padding-inline: 12px; }
    .lead, .lane { scroll-snap-align: start; }
    .lane { flex-basis: min(300px, 82vw); }
    .lane.thin { flex-basis: 44px; }
  }
</style>
