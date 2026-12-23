<script lang="ts">
  import { countdown } from '@/shared/lib/toast';
  import { toasts, type ToastAction } from '@/shared/lib/toast.svelte';

  let box = $state<HTMLElement>();
  // What the live region says: empty first, so the same text is read twice,
  // and filled only while no modal dialog makes the page inert.
  let said = $state('');

  $effect(() => {
    const t = toasts.now;
    said = '';
    if (!t) return;
    const beat = setInterval(() => {
      const blocked = !!document.querySelector('dialog:modal');
      if (!blocked) said = t.text;
      // Asked of the page each time: a flag stays set when its button goes.
      t.left = countdown(t.left, 250, { held: box?.matches(':hover, :focus-within'), blocked });
      if (!t.left) toasts.now = null;
    }, 250);
    return () => clearInterval(beat);
  });

  function press(a: ToastAction) {
    toasts.now = null;
    a.run();
  }
</script>

<div class="said" role="status" aria-live="polite">{said}</div>
{#if toasts.now}
  <div class="toast" bind:this={box}>
    <span class="text">{toasts.now.text}</span>
    {#each toasts.now.actions as a}
      <button class="btn sm" onclick={() => press(a)}>{a.label}</button>
    {/each}
  </div>
{/if}

<style>
  /* Both stay shown over the board a wide panel hides. */
  .said { position: absolute; visibility: visible; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .toast {
    position: absolute; visibility: visible; left: 50%; bottom: 20px; z-index: 50; translate: -50%;
    display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 12px;
    width: max-content; max-width: min(40rem, calc(100% - 32px)); max-height: 40vh; overflow: auto; padding: 8px 8px 8px 16px;
    border-radius: var(--r-box); background: light-dark(#1b1b1b, #fff); color: light-dark(#fff, #111); box-shadow: var(--sh-high);
    animation: up var(--med) var(--curve);
  }
  .text { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
  .btn { color: inherit; background-color: light-dark(#ffffff26, #00000014); }
  /* At phone width the panel covers the page and its buttons sit low: the top is free. */
  @media (max-width: 759px) { .toast { top: 64px; bottom: auto; } }
  @keyframes up { from { opacity: 0; transform: translateY(16px); } }
  @media (forced-colors: active) { .toast { outline: 1px solid transparent; } }
</style>
