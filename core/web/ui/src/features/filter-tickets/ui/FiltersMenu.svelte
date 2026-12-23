<script lang="ts">
  import { byBoardOrder, laneColour } from '@/entities/lane';
  import Icon from '@/shared/ui/Icon.svelte';
  import Popover from '@/shared/ui/Popover.svelte';
  import { WHERES, conditions, emptyFilter, narrows, type Filter } from '../model/filter';
  import ChipSelect from './ChipSelect.svelte';

  let { filter = $bindable(), lanes, tags, people, keys }: {
    filter: Filter;
    lanes: string[];
    tags: string[];
    people: string[];
    // The keys of tasks in other systems the epics carry.
    keys: string[];
  } = $props();

  let button = $state<HTMLButtonElement>();
  let open = $state(false);
  const active = $derived(conditions(filter));
</script>

<div class="filters-row">
  <button bind:this={button} class="btn" aria-haspopup="dialog" aria-expanded={open} onclick={() => (open = true)}>
    <Icon name="filter" />Filters{#if active.length}<span class="cnt">{active.length}</span>{/if}<Icon name="down" size={12} />
  </button>
  {#each active as c (c.id)}
    <span class="chip">{c.text}<button type="button" aria-label="Remove {c.text}" onclick={() => (filter = c.without)}><Icon name="close" size={12} /></button></span>
  {/each}
  {#if active.length}<button class="btn ghost sm" onclick={() => (filter = emptyFilter())}>Clear all</button>{/if}
</div>

{#if open && button}
  <Popover label="Filters" anchor={button} width={360} onclose={() => (open = false)}>
    <form class="filters" role="search" onsubmit={(e) => e.preventDefault()}>
      <label class="q">Search <input class="field" type="search" bind:value={filter.q} placeholder="title, goal or id" /></label>
      <ChipSelect label="Lane" any="any" options={byBoardOrder(lanes)} bind:chips={filter.lane} colour={laneColour} />
      <ChipSelect label="Tag" any="any" options={tags} bind:chips={filter.tag} />
      {#if keys.length || filter.key.length}
        <ChipSelect label="Key" title="The key of a task in another system an epic carries: its tickets and their follow-ups" any="any" options={keys} bind:chips={filter.key} />
      {/if}
      <ChipSelect label="Where" title="Board, logbook, archive (put away unfinished or finished) or rejected" any="board" options={WHERES} bind:chips={filter.where} />
      <ChipSelect label="Person" title="Created it, is assigned it, or changed it last" any="anyone" options={people} bind:chips={filter.person} />
      <div class="range" role="group" aria-label="Date">
        <span>Date</span>
        <select class="field" bind:value={filter.date} aria-label="Which date">
          <option value="created">created</option>
          <option value="updated">last changed</option>
          <option value="filed">filed away</option>
        </select>
        <div class="row">
          <input class="field" type="date" bind:value={filter.from} aria-label="From" />
          <span aria-hidden="true">–</span>
          <input class="field" type="date" bind:value={filter.to} aria-label="To" />
        </div>
      </div>
      {#if narrows(filter)}
        <button class="btn" type="button" onclick={() => (filter = emptyFilter())}>Clear</button>
      {/if}
    </form>
  </Popover>
{/if}

<style>
  .filters-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
  .chip { max-width: 100%; min-width: 0; overflow-wrap: anywhere; height: auto; min-height: 24px; }
  .cnt {
    display: inline-grid; place-items: center; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 99px;
    background: var(--accent); color: var(--on-accent); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums;
  }
  .filters { display: grid; gap: 10px; padding: 4px; }
  label, .range { display: grid; gap: 4px; font-size: 12px; color: var(--text2); }
  .field { width: 100%; min-width: 0; font-size: 14px; }
  .filters :global(select) { width: 100%; }
  .row { display: flex; gap: 6px; align-items: center; }
</style>
