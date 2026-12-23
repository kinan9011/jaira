<script lang="ts">
  import Icon from '@/shared/ui/Icon.svelte';
  import type { Permission } from '../model/notify.svelte';

  let { wanted, permission, ontoggle }: { wanted: boolean; permission: Permission; ontoggle: () => void } = $props();

  const on = $derived(wanted && permission === 'granted');
  const blocked = $derived(permission === 'denied' || permission === 'unsupported');
  const title = $derived(
    permission === 'unsupported'
      ? 'This browser has no notifications'
      : blocked
        ? 'Notifications are blocked for this site in the browser settings'
        : on
          ? 'Notifications on: a ticket that needs you raises one. Click to turn off'
          : 'Notify me when a ticket needs me. Click to turn on',
  );
</script>

<button class="btn ghost ico bell" class:on aria-pressed={on} disabled={blocked && !on} {title} aria-label="Notifications" onclick={ontoggle}>
  <Icon name="bell" size={16} />
</button>

<style>
  .bell.on { color: var(--waiting); }
</style>
