import type { IconName } from '@/shared/ui/Icon.svelte';

const KIND: Record<string, IconName> = { work: 'work', human: 'user', terminal: 'check', parking: 'pause' };

// The icon of a lane of this kind.
export const laneIcon = (kind: string): IconName => KIND[kind] ?? 'work';
