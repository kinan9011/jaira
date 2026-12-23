// What the ticket panel decides without a screen: its tabs, a checklist box's
// steps, and where Give back and Answer may send a ticket.
import { norm, type Slot } from './drafts.ts';

export const TABS = ['overview', 'review', 'notes', 'links'] as const;
export type Tab = (typeof TABS)[number];

export const firstTab = (waiting: 'answer' | 'sign-off' | ''): Tab => (waiting === 'sign-off' ? 'review' : 'overview');

// The tab whose box holds a draft; '' for text typed above the tabs or in a dialog.
export function tabOf(s: Slot): Tab | '' {
  if (s.kind === 'item') return 'overview';
  if (s.kind === 'field') return s.name === 'title' ? '' : 'overview';
  if (s.name === 'note') return 'notes';
  return s.name.startsWith('item/') ? 'overview' : '';
}

export const nextState = (state: string) => (state === 'doing' ? 'done' : state === 'done' || state === 'superseded' ? 'todo' : 'doing');

export interface Lane {
  id: string;
  name: string;
  kind: string;
  requires_question?: boolean;
  unknown?: boolean;
}

// lanes are the ticket's own board's, in board order.
export const giveBackLanes = <L extends Lane>(lanes: L[], status: string) =>
  lanes.slice(0, Math.max(0, lanes.findIndex((l) => l.id === status))).filter((l) => l.kind !== 'parking' && !l.unknown);

export const answerLanes = <L extends Lane>(lanes: L[]) =>
  lanes.filter((l) => l.kind !== 'terminal' && l.kind !== 'parking' && !l.requires_question && !l.unknown);

// Kinan 2026-12-23: in-progress is only preselected; boards name lanes differently.
export const startLane = (lanes: Lane[]) => (lanes.some((l) => l.id === 'in-progress') ? 'in-progress' : '');

// The question on one line: the server refuses a note whose later line reads
// like a heading or a checklist item.
export function answerNote(answer: string, question: string): string {
  const asked = question.replace(/\s+/g, ' ').trim();
  const said = norm(answer).split('\n').map((l) => l.trimEnd()).join('\n').trim();
  return asked ? `${said}\n\nQuestion was: ${asked}` : said;
}
