// The writes that decide about a ticket: accept, answer, give back, reject,
// delete. Each names the lane the person was shown (from), and none goes while
// typed text would be left behind.
import type { FullTicket } from '@/entities/ticket';
import { send, server } from '../api/write';
import { keyOf, message, norm } from './drafts';
import { answerNote } from './panel';
import { act, drafts, unqueuedOf } from './store.svelte';

export const ANSWER = keyOf({ kind: 'new', name: 'answer' });
export const GIVE_BACK = keyOf({ kind: 'new', name: 'give-back' });
export const REJECT = keyOf({ kind: 'new', name: 'reject' });

// Accept, File away and Archive: repo and id are the ones at the click.
export const closing = (repo: string, id: string, name: string, path: string, body?: unknown) =>
  act(repo, id, name, () => {
    drafts.requireSaved(repo, id);
    return send(repo, id, 'POST', path, body);
  });

export const accept = (repo: string, t: FullTicket) =>
  closing(repo, t.id, 'accept', '/move', { to: t.panel.accept_to, from: t.status });

// The ticket as the server has it now, refused when it left the lane on screen:
// reject, delete and a note name no lane of their own.
async function stillIn(repo: string, id: string, lane: string) {
  const t = await server.read(repo, id);
  if (t.status !== lane) throw new Error(`it is in ${t.status} now, not ${lane}`);
  return t;
}

// Answered and saved, but the question could not be emptied, per repo/ticket.
export const stuck = $state<Record<string, string>>({});

// The answer is one write: the move carries the note. A lane the ticket stays
// in moves nothing, so there the note is posted by itself, and not twice when
// an answer was lost on its way back.
export function sendAnswer(repo: string, id: string, to: string, from: string, question: string) {
  delete stuck[`${repo}/${id}`];
  return drafts.submit(repo, id, ANSWER, async (text) => {
    drafts.requireSaved(repo, id, ANSWER);
    const note = answerNote(text, question);
    let t: FullTicket;
    if (to === from) {
      const cur = await stillIn(repo, id, from);
      const last = cur.panel.notes.at(-1)?.text;
      t = last && norm(last).trim() === note ? cur : await send(repo, id, 'POST', '/notes', { text: note });
    } else t = await send(repo, id, 'POST', '/move', { to, from, note });
    // Nothing empties the question on a move. A newer one stays. A write by
    // somebody else in between refuses the version: look again, once.
    for (let tries = 1; question && t.question === question; tries++) {
      try {
        t = await send(repo, id, 'PATCH', '', { question: '', version: t.version });
      } catch (e) {
        const cur = await server.read(repo, id).catch(() => null);
        if (cur) t = cur;
        if (cur && tries < 2) continue;
        if (!cur || cur.question === question) stuck[`${repo}/${id}`] = message(e);
        break;
      }
    }
    return t;
  });
}

export const giveBack = (repo: string, id: string, to: string, from: string) =>
  drafts.submit(repo, id, GIVE_BACK, (note) => {
    drafts.requireSaved(repo, id, GIVE_BACK);
    return send(repo, id, 'POST', '/move', { to, from, note });
  });

export const reject = (repo: string, id: string, from: string) =>
  drafts.submit(repo, id, REJECT, async (why) => {
    drafts.requireSaved(repo, id, REJECT);
    await stillIn(repo, id, from);
    return send(repo, id, 'POST', '/reject', { why });
  });

// gone: the ticket left the page with it. A delete that could not be queued
// leaves the ticket on its ref: the panel stays and says why.
export async function remove(repo: string, id: string, from: string, confirm: string) {
  const ok = await act(repo, id, 'delete', async () => {
    await stillIn(repo, id, from);
    return send(repo, id, 'DELETE', '', { confirm });
  });
  if (!ok) return { ok, gone: false };
  for (const d of drafts.list(repo, id)) drafts.discard(repo, id, d.key);
  return { ok, gone: !unqueuedOf(repo, id).some(([milestone]) => !milestone) };
}
