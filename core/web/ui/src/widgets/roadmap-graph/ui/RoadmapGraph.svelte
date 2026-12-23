<script lang="ts">
  import { slots } from '@/entities/board';
  import type { Roadmap } from '@/entities/milestone';
  import {
    BH, BW, PAD_X, arrowPath, fillWidth, picture, same, shortName, targetKey, targets, type Target,
  } from '../model/geometry';

  // The milestone roadmap as SVG, left to right: a box per placed milestone
  // filled by done/total, an arrow from each predecessor (the parent solid, further ones
  // dashed) and the [+] targets. Names and counts are text nodes, never markup.
  // The picture scrolls inside its own frame, so a large roadmap never widens
  // the page.
  let { data, sel, onselect, onopen, onplus }: {
    data: Roadmap;
    sel: Target;
    onselect: (t: Target) => void;
    onopen: (id: string) => void;
    onplus: (t: Target) => void;
  } = $props();

  let frame: HTMLElement;

  // Focus is the selection: the page moves it with the arrows (and after a
  // dialog gives focus back), and a focus or click sets the selection, so Enter
  // and Space always act on what is highlighted. `keep` leaves focus alone when
  // it is outside the graph.
  export function focusTarget(t: Target, keep = false) {
    if (keep && !frame.contains(document.activeElement)) return;
    frame.querySelector<SVGElement>(`[data-target="${CSS.escape(targetKey(t))}"]`)?.focus();
  }
  const focused = (t: Target) => {
    if (!same(sel, t)) onselect(t);
  };

  const p = $derived(picture(data.grid));
  const byId = $derived(Object.fromEntries(data.milestones.map((m) => [m.id, m])));
  const list = $derived(targets(data.grid, p, sel));
  const plus = $derived(list.filter((t) => t.target.kind !== 'bubble'));
  const inner = BW - 6;
  const plusText: Record<string, string> = { below: 'Next', far: 'New swimlane' };

  const plusLabel = (t: Target) => {
    if (t.kind === 'far') return 'Add a milestone as a swimlane of its own';
    const label = byId[t.id]?.label ?? t.id;
    return t.kind === 'right' ? `Add a milestone beside ${label}` : `Add a milestone after ${label}`;
  };

  const bubbleKey = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onselect({ kind: 'bubble', id });
      onopen(id);
    }
  };
  const plusKey = (e: KeyboardEvent, t: Target) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onplus(t);
    }
  };
  // The ⚠ the terminal puts where the name's leading space is: two
  // milestones share this name, so the label carries the ID.
  const twin = (id: string) => !!byId[id] && byId[id].label !== byId[id].name;
</script>

<div class="frame" bind:this={frame}>
  <svg width={p.width} height={p.height} viewBox="0 0 {p.width} {p.height}" role="group" aria-label="Milestone roadmap">
    <defs>
      <marker id="roadmap-head" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M2 1L7 4.5L2 8" class="head" />
      </marker>
    </defs>

    {#each p.lines as y (y)}
      <line class="lane" x1={PAD_X} x2={p.width - PAD_X} y1={y} y2={y} />
    {/each}

    {#each data.grid.arrows as a (a.from + '>' + a.to)}
      <path class="arrow" class:extra={a.extra} d={arrowPath(p, a)} marker-end="url(#roadmap-head)" />
    {/each}

    {#each data.grid.bubbles as b (b.id)}
      {@const m = byId[b.id]}
      {@const box = p.boxes[b.id]}
      {@const c = slots([m?.colour])[0]}
      {@const selected = same(sel, { kind: 'bubble', id: b.id })}
      {#if m}
        <g
          class="bubble" class:selected role="button" tabindex="0" aria-pressed={selected}
          data-target={targetKey({ kind: 'bubble', id: b.id })} onfocus={() => focused({ kind: 'bubble', id: b.id })}
          aria-label="{m.label}, {m.done} of {m.total} tickets done"
          style:--d={c?.dark} style:--l={c?.light}
          onclick={() => { onselect({ kind: 'bubble', id: b.id }); onopen(b.id); }}
          onkeydown={(e) => bubbleKey(e, b.id)}
        >
          <title>{m.label}</title>
          <rect class="body" x={box.x} y={box.y} width={BW} height={BH} rx="10" />
          <rect class="fill" x={box.x + 3} y={box.y + 3} width={fillWidth(m.done, m.total, inner)} height={BH - 6} rx="7" />
          <text class="name" x={box.x + 12} y={box.y + 24}>{twin(b.id) ? '⚠ ' : ''}{shortName(m.label)}</text>
          <text class="count" x={box.x + BW - 12} y={box.y + 44} text-anchor="end">{m.done}/{m.total}</text>
        </g>
      {/if}
    {/each}

    {#each plus as t (targetKey(t.target))}
      {@const text = plusText[t.target.kind]}
      {@const x = t.box.x + (text ? 18 : t.box.w / 2)}
      {@const y = t.box.y + t.box.h / 2}
      <g
        class="plus" class:selected={same(sel, t.target)} role="button" tabindex="0" aria-label={plusLabel(t.target)}
        data-target={targetKey(t.target)} onfocus={() => focused(t.target)}
        onclick={() => { onselect(t.target); onplus(t.target); }}
        onkeydown={(e) => plusKey(e, t.target)}
      >
        <title>{plusLabel(t.target)}</title>
        <rect x={t.box.x} y={t.box.y} width={t.box.w} height={t.box.h} rx="7" />
        <path d="M{x - 6} {y}h12M{x} {y - 6}v12" />
        {#if text}<text x={x + 14} y={y + 4}>{text}</text>{/if}
      </g>
    {/each}
  </svg>
</div>

<style>
  .frame { overflow: auto; max-width: 100%; max-height: 100%; }
  svg { display: block; }
  .lane { stroke: var(--line); stroke-dasharray: 2 5; }
  .arrow { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
  .arrow.extra { stroke-dasharray: 6 4; }
  .head { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }

  .bubble { cursor: pointer; --c: var(--l, var(--muted)); }
  :global([data-theme='dark']) .bubble { --c: var(--d, var(--muted)); }
  .bubble .body { fill: var(--card); stroke: var(--c); stroke-width: 2; }
  .bubble .fill { fill: var(--c); opacity: 0.38; }
  .bubble.selected .body { stroke-width: 4; }
  .bubble .name { fill: var(--text); font-size: 13px; font-weight: 600; }
  .bubble .count { fill: var(--text); font-size: 12px; font-variant-numeric: tabular-nums; }
  .bubble:focus-visible { outline: none; }
  .bubble:focus-visible .body { stroke: var(--accent); stroke-width: 3.5; }

  .plus { cursor: pointer; }
  .plus rect { fill: var(--panel); stroke: var(--line); stroke-dasharray: 3 3; }
  .plus path { stroke: var(--muted); stroke-width: 1.6; fill: none; }
  .plus text { fill: var(--muted); font-size: 12px; }
  .plus:hover rect, .plus.selected rect { stroke: var(--accent); stroke-dasharray: none; }
  .plus:focus-visible { outline: none; }
  .plus:focus-visible rect { stroke: var(--accent); stroke-width: 2; stroke-dasharray: none; }
</style>
