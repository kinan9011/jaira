import { request } from '@/shared/api';
import type { SyncState } from '@/entities/sync';
import type { Answer } from '../model/waiting';

export const fetchWaiting = () => request<Answer>('/api/waiting');
// Of the same repository: the one 'jaira web' was started in.
// Its board; the root shows the first of the project list, which may be another.
export const fetchBoardLink = async () => {
  const start = (await request<{ key: string; start?: boolean; hidden?: boolean }[]>('/api/repos')).find((r) => r.start && !r.hidden);
  return start ? `/?repo=${encodeURIComponent(start.key)}` : '/';
};
export const fetchSync = () => request<SyncState>('/api/sync');
