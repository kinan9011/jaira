<script lang="ts">
  import { CHOICES, choicesOf, planOf, SEEN_HEADING, type Marked } from '../model/decide';
  import { NOTE_MARK, type Card } from '../model/waiting';

  let { card, marks = $bindable(), typed = $bindable(), blocked, onexecute }: {
    card: Card; marks: Marked; typed: string; blocked: boolean; onexecute: () => Promise<void>;
  } = $props();

  let refusal = $state('');
  let busy = $state(false);
  const plan = $derived(planOf(card, marks, typed));
  const choices = $derived(choicesOf(card, marks));

  async function execute() {
    refusal = plan.refusal ?? '';
    if (refusal !== '') return;
    busy = true;
    try {
      await onexecute();
    } catch (e) {
      refusal = (e as Error).message;
    }
    busy = false;
  }
</script>

{#if card.seen.length > 0}
  <p><b>{SEEN_HEADING}</b></p>
  {#each card.seen as item (item.n)}
    <label class="seen"><input type="checkbox" value={item.n} bind:group={marks.seen} /> <span>{item.n}. {item.text}</span></label>
  {/each}
{/if}
{#if card.notes.length > 0}
  <ul>
    {#each card.notes as note, i (i)}
      <li>
        <p id="note-{card.key}-{i}">{NOTE_MARK[note.cls]} {note.text}</p>
        <div role="group" aria-labelledby="note-{card.key}-{i}">
          {#each CHOICES as [choice, label] (choice)}
            <button class="btn {choice}" aria-pressed={choices[i] === choice} onclick={() => (marks.choices[i] = choice)}>{label}</button>
          {/each}
        </div>
      </li>
    {/each}
  </ul>
{/if}
<label class="lbl" for="typed-{card.key}">{plan.field.label}</label>
<textarea id="typed-{card.key}" class="field" rows="3" bind:value={typed} placeholder={plan.field.placeholder}></textarea>
<p class="summary">{plan.summary}</p>
{#if marks.isChanged}
  <div class="changed" role="alert">
    <p>This ticket changed while you had it open. Your marks are kept; look at it again before you press Execute.</p>
    <button class="btn" onclick={() => { marks.isChanged = false; refusal = ''; }}>I have looked</button>
  </div>
{/if}
{#if refusal}<p class="error" role="alert">{refusal}</p>{/if}
<button class="btn primary execute" disabled={busy || blocked || marks.isChanged} onclick={execute}>{busy ? 'sending…' : 'Execute'}</button>

<style>
  p { margin: 0 0 0.5rem; }
  ul { list-style: none; margin: 0 0 0.6rem; padding: 0; }
  li { padding: 0.55rem 0; border-top: 1px solid var(--line); }
  li div { display: flex; gap: 0.5rem; }
  button { flex: 1 1 0; min-height: 44px; }
  button[aria-pressed='true'] { font-weight: 600; box-shadow: inset 0 0 0 2px var(--mark); }
  .accept { --mark: var(--ok); }
  .now { --mark: var(--err); }
  .later { --mark: var(--info); }
  .seen { display: flex; align-items: center; gap: 0.6rem; min-height: 44px; }
  .seen input { flex: none; width: 22px; height: 22px; }
  .lbl { display: block; margin-bottom: 0.3rem; }
  textarea { width: 100%; }
  .summary { margin: 0.6rem 0; font-weight: 600; }
  .error { color: var(--err-t); white-space: pre-line; }
  .changed { margin-bottom: 0.6rem; padding: 0.6rem 0.7rem; border: 1px solid var(--orange); border-radius: var(--r-el); }
  .changed button { width: 100%; }
  .execute { width: 100%; font-weight: 600; }
</style>
