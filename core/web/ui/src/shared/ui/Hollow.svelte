<script lang="ts">
  import type { Snippet } from 'svelte';

  // A page state that has no cards to show: what is wrong and the one press.
  let { title, children, action, onact, busy = false, primary = false, alert = false }: {
    title: string;
    children: Snippet;
    action: string;
    onact: () => void;
    busy?: boolean;
    primary?: boolean;
    alert?: boolean;
  } = $props();
</script>

<div class="hollow" role={alert ? 'alert' : undefined}>
  <h2>{title}</h2>
  <p>{@render children()}</p>
  <button class="btn" class:primary disabled={busy} aria-busy={busy} onclick={onact}>{action}</button>
</div>

<style>
  .hollow {
    align-self: flex-start; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; flex: none;
    min-width: 200px; max-width: 30rem; padding: 12px 16px; animation: rise var(--med) var(--curve);
  }
  h2 { margin: 0; }
  p { margin: 0; color: var(--text2); text-wrap: pretty; overflow-wrap: anywhere; }
  .hollow :global(code) { font-family: var(--mono); }
  @keyframes rise { from { opacity: 0; transform: translateY(6px); } }
</style>
