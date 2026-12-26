import { emptyTicket } from './ticket.ts';
import type { Draft, NewTicket, TicketForm } from './types';

export const newDraft = (id: string): Draft => ({ id, ticket: emptyTicket() });

const isText = (v: unknown): v is string => typeof v === 'string';
const areTexts = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText);

// What the browser keeps of a draft, undefined where nothing was typed.
export function keptAs({ id, ticket: t }: Draft): string | undefined {
  const isEmpty = [t.title, t.goal, t.context, t.assignee, ...t.dod].every((x) => x.trim() === '') && t.tags.length === 0;
  return isEmpty ? undefined : JSON.stringify({ id, ticket: t });
}

// The draft kept, or a new one under id: an older page, or a person, may have
// left anything there.
export function draftFrom(kept: string | null, id: string): Draft {
  try {
    const d = JSON.parse(kept ?? '') as Draft;
    const { title, goal, context, dod, tags, assignee } = d.ticket;
    if ([d.id, title, goal, context, assignee].every(isText) && areTexts(dod) && dod.length > 0 && areTexts(tags)) {
      return { id: d.id, ticket: { title, goal, context, dod, tags, assignee } };
    }
  } catch { /* nothing kept, or nothing that can be read */ }
  return newDraft(id);
}

// The ticket without what the form does not offer (any more): the person would
// not see it, and send it all the same.
export function offeredOnly(t: NewTicket, form: TicketForm): NewTicket {
  return { ...t, tags: t.tags.filter((x) => form.tags.includes(x)), assignee: form.people.includes(t.assignee) ? t.assignee : '' };
}
