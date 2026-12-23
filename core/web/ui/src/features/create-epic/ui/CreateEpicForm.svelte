<script lang="ts">
  import { onDestroy } from 'svelte';
  import { epicForm } from '../model/form.svelte';

  let { oncreate }: {
    // Resolves when the epic is written; throws with the server's message.
    oncreate: (name: string, title: string, description: string) => Promise<void>;
  } = $props();

  let name = $state('');
  let title = $state('');
  let description = $state('');
  let error = $state('');
  let busy = $state(false);

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    busy = true;
    try {
      await oncreate(name.trim(), title.trim(), description.trim());
      name = title = description = error = '';
      // The flag is shared: a form already left must not close its successor.
      if (!gone) epicForm.open = false;
    } catch (err) {
      error = (err as Error).message;
    } finally {
      busy = false;
    }
  }

  // A later visit to the page does not find it open.
  let gone = false;
  onDestroy(() => {
    gone = true;
    epicForm.open = false;
  });
  const focus = (node: HTMLInputElement) => node.focus();
</script>

{#if !epicForm.open}
  <button class="btn primary new" onclick={() => (epicForm.open = true)}>+ New epic</button>
{:else}
  <form onsubmit={submit}>
    <label>Name <input class="field" bind:value={name} required placeholder="pay-later" use:focus /></label>
    <label>Title <input class="field" bind:value={title} placeholder="what a person reads" /></label>
    <label>Description <textarea class="field" bind:value={description} rows="2" placeholder="what the feature is for"></textarea></label>
    {#if error}<p class="error" role="alert">{error}</p>{/if}
    <div class="actions">
      <button class="btn primary" type="submit" disabled={busy}>Create</button>
      <button class="btn" type="button" disabled={busy} onclick={() => (epicForm.open = false)}>Cancel</button>
    </div>
  </form>
{/if}

<style>
  form { display: grid; gap: 0.5rem; padding: 0.8rem 0.9rem; border-radius: 12px; background: var(--card); }
  label { display: grid; gap: 0.2rem; font-size: 0.85rem; color: var(--muted); }
  .actions { display: flex; gap: 0.5rem; }
  .new { justify-self: start; }
  .error { margin: 0; color: var(--error); }
</style>
