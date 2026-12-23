<script lang="ts">
  // The lane picker and the refusal dialog of a move. App draws this beside
  // every page, so the panel's Move works on Epics and Roadmap too.
  import { untrack } from 'svelte';
  import type { BoardData } from '@/entities/board';
  import { handleOf } from '@/entities/ticket';
  import { say } from '@/shared/lib/toast.svelte';
  import { move, moveTo, scope } from '../model/move.svelte';
  import { movedText, overlay, settled } from '../model/moves';
  import LanePicker from './LanePicker.svelte';
  import MoveDialog from './MoveDialog.svelte';

  let { data, repo, hold, refresh }: {
    data: BoardData;
    repo: string;
    hold: (on: boolean) => void;
    refresh: () => void;
  } = $props();

  // The cards as the page shows them: moved ones already in their new lane.
  const shown = $derived(overlay(data, move.pending));

  $effect.pre(() => {
    const next = { repo, board: data.board, hold, refresh };
    untrack(() => scope(next));
  });
  // Each new board answer settles the overlay.
  $effect(() => {
    const d = data;
    untrack(() => (move.pending = settled(move.pending, d)));
  });

  // What the picker would move, so a press never moves a card out of sight.
  const movingName = (ids: string[]) => {
    if (ids.length > 1) return `${ids.length} cards`;
    const t = Object.values(shown.tickets).flat().find((t) => t.id === ids[0]);
    return t ? `${t.handle} ${t.title}` : '';
  };
</script>

{#if move.picking}
  <LanePicker
    what={movingName(Object.keys(move.picking))}
    lanes={data.lanes}
    current={Object.values(move.picking)[0]}
    here={new Set(Object.values(move.picking)).size === 1 ? Object.values(move.picking)[0] : ''}
    onpick={(to) => {
      const from = move.picking ?? {};
      move.picking = null;
      // Picking the lane the cards are in moves nothing, and says so.
      const ids = Object.keys(from);
      if (ids.length && Object.values(from).every((l) => l === to)) {
        const lane = data.lanes.find((l) => l.id === to)?.name ?? to;
        say(movedText(ids.map((id) => ({ id, moved: false })), lane, handleOf));
      } else void moveTo(shown, from, to);
    }}
    onclose={() => (move.picking = null)}
  />
{/if}
{#if move.dialogs[0]}
  {#key move.dialogs[0]}<MoveDialog d={move.dialogs[0]} />{/key}
{/if}
