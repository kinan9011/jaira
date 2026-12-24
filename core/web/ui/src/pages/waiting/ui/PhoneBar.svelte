<script lang="ts">
  import { clock } from '@/shared/lib';
  import { checkCode, sendPhone } from '../api/phone';
  import { isCockpitGone, type PhoneInfo } from '../model/decide';
  import { register, registerChallenge } from '../model/passkey';

  // until is when the open session ends, undefined while the page is locked.
  // isReady: Face ID can be asked for at once.
  let { info, until, isReady, onunlock, onlock, onregistered }: {
    info: PhoneInfo; until?: number; isReady: boolean; onunlock: () => Promise<void>; onlock: () => Promise<void>; onregistered: () => void;
  } = $props();

  let code = $state('');
  let error = $state('');
  let busy = $state(false);

  async function press(work: () => Promise<void>) {
    busy = true;
    error = '';
    try {
      await work();
    } catch (e) {
      error = (e as Error).message;
    }
    busy = false;
  }

  // The code once the computer took it. Checked before the passkey is made, so
  // a wrong one leaves none behind, and by a tap of its own: Safari asks for
  // Face ID only when nothing was waited for since the tap.
  let checked = $state.raw<{ code: string; challenge: ArrayBuffer }>();
  // A code that is over leaves its button with it: the next one is typed anew.
  $effect(() => { if (!info.enrolling) checked = undefined; });
  const check = (e: SubmitEvent) => {
    e.preventDefault();
    void press(async () => {
      await checkCode(code);
      checked = { code, challenge: await registerChallenge(code) };
    });
  };
  const enrol = async () => {
    const made = await register(info.host, checked!.code, checked!.challenge);
    checked = undefined;
    await sendPhone(made);
    code = '';
    onregistered();
  };
</script>

{#if info.phones.length > 0}
  <section>
    {#if until === undefined}
      <button class="btn primary" disabled={busy || !isReady} onclick={() => press(onunlock)}>Unlock with Face ID to decide</button>
    {:else}
      <p>Open until {clock(new Date(until * 1000).toISOString())}</p>
      <button class="btn" disabled={busy} onclick={() => press(onlock)}>Lock</button>
    {/if}
  </section>
  {#if until !== undefined && isCockpitGone(info)}
    <p class="warn">No cockpit is running on the computer: what you decide waits until one is opened.</p>
  {/if}
{/if}
{#if info.enrolling && checked}
  <section>
    <button class="btn primary" disabled={busy} onclick={() => press(enrol)}>Register with Face ID</button>
  </section>
{:else if info.enrolling}
  <form onsubmit={check}>
    <label for="code">Register this phone: the code from the computer</label>
    <div>
      <input id="code" class="field" bind:value={code} required autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH" />
      <button class="btn primary" disabled={busy}>Check code</button>
    </div>
  </form>
{/if}
{#if error}<p class="error" role="alert">{error}</p>{/if}

<style>
  section, form div { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; }
  form { margin: 0.75rem 0; }
  label { display: block; margin-bottom: 0.3rem; }
  p { margin: 0.25rem 0; }
  .warn { color: var(--t-orange); }
  .error { color: var(--err-t); overflow-wrap: anywhere; }
  input { flex: 1 1 auto; min-width: 0; min-height: 44px; font-family: var(--mono); }
  button { min-height: 44px; }
  section .primary { flex: 1 1 auto; }
</style>
