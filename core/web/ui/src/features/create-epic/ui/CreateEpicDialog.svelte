<script lang="ts">
  import { HttpError } from '@/shared/api';
  import { createEpic } from '../api/create';
  import { shortName } from '../model/name';

  let { repo, oncreated, onclose }: {
    // The repository the dialog writes to, fixed while it is open.
    repo: string;
    oncreated: (name: string) => void;
    onclose: () => void;
  } = $props();

  let name = $state('');
  let typed = $state(''); // the Short name field, for a name nothing can be derived from
  let goal = $state('');
  let error = $state('');
  let busy = $state(false);

  const derived = $derived(shortName(name));
  const asks = $derived(!derived && name.trim() !== '');
  // A typed name is repaired the same way; one that cannot be goes as typed, and the server says why not.
  const short = $derived(derived || shortName(typed) || typed.trim());
  const ready = $derived(name.trim() !== '' && goal.trim() !== '' && short !== '');

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    if (busy || !ready) return;
    busy = true;
    error = '';
    const sent = short;
    try {
      await createEpic(repo, sent, name.trim(), goal.trim());
      oncreated(sent);
    } catch (err) {
      const e = err as Error;
      // No answer, or a success that broke off: the write may have happened.
      if (!(e instanceof HttpError) || e.status < 300) {
        const what = e instanceof HttpError ? e.message : `jaira web did not answer (${e.message})`;
        error = `${what}. The epic may already exist: look on the Epics page before you try again.`;
      }
      else if (e.status === 409) error = `The short name ${sent} is taken. Choose another name.`;
      else error = e.message;
    } finally {
      busy = false;
    }
  }

  let dlg = $state<HTMLDialogElement>();
  function open(el: HTMLDialogElement) {
    dlg = el;
    el.showModal();
  }
  // While the write runs the dialog stays: Chrome closes on a second Esc
  // whatever oncancel says, so it is opened again.
  const closed = () => (busy ? dlg!.showModal() : onclose());
  const focus = (node: HTMLInputElement) => node.focus();
  // A button that is disabled drops the focus to the page, where the page keys
  // would work again: the dialog takes it back.
  $effect(() => {
    void busy;
    const a = document.activeElement as HTMLButtonElement | null;
    if (dlg && (a?.disabled || !dlg.contains(a))) dlg.focus();
  });
</script>

<dialog class="modal" tabindex="-1" use:open onclose={closed} oncancel={(e) => busy && e.preventDefault()} aria-label="Create epic">
  <form onsubmit={submit}>
    <h2>Create epic</h2>
    <label>Name <input class="field" bind:value={name} autocomplete="off" aria-describedby="epic-short" use:focus /></label>
    <div id="epic-short">
      {#if short}<p class="hint">Short name: <code>{short}</code></p>{/if}
    </div>
    {#if asks}
      <label>Short name <input class="field" bind:value={typed} autocomplete="off" placeholder="pay-later" aria-describedby="epic-short-why" /></label>
      <p class="hint" id="epic-short-why">The terminal knows the epic by this. Letters a to z, digits and dashes.</p>
    {/if}
    <label><span>What it should achieve <span class="hint">your teamlead writes the tickets from this</span></span>
      <textarea class="field" rows="3" bind:value={goal}></textarea>
    </label>
    {#if error}<p class="error" role="alert">{error}</p>{/if}
    <div class="actions">
      <button class="btn ghost" type="button" disabled={busy} onclick={() => dlg!.close()}>Cancel</button>
      <button class="btn primary" type="submit" disabled={busy || !ready}>Create epic</button>
    </div>
  </form>
</dialog>

<style>
  dialog.modal { width: min(28rem, calc(100vw - 2rem)); }
  form { display: grid; gap: 10px; }
  h2 { margin: 0; }
  label { display: grid; gap: 4px; font-size: 12px; font-weight: 500; }
  .field { width: 100%; font-size: 14px; font-weight: 400; }
  textarea { resize: vertical; }
  .hint { margin: 0; font-size: 12px; font-weight: 400; color: var(--text2); overflow-wrap: anywhere; }
  code { font-family: var(--mono); }
  #epic-short:empty { display: none; }
  .error { margin: 0; color: var(--err-t); overflow-wrap: anywhere; }
  .actions { display: flex; gap: 8px; justify-content: flex-end; }
</style>
