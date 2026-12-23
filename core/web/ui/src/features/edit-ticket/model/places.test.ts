import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readOnly, takes, whereOf, type Action } from './places.ts';

const on = { 'on-ref-only': false, filed_away: '', 'behind-ref': false, handle: 'ABC123', status: 'todo', panel: { unknown_lane: false } };
const places = {
  board: on,
  ref: { ...on, 'on-ref-only': true },
  behind: { ...on, 'behind-ref': true },
  logbook: { ...on, filed_away: '/r/.jaira/logbook/a-1/x.md' },
  archive: { ...on, filed_away: '/r/.jaira/archive/x.md' },
  'unknown-lane': { ...on, status: 'elsewhere', panel: { unknown_lane: true } },
};

test('each place says so and offers only what the API takes there', () => {
  const yes: Record<string, Action[]> = {
    board: ['fields', 'items', 'add-item', 'note', 'tags', 'claim', 'reject', 'delete', 'move'],
    ref: ['reject', 'follow-up', 'milestones'],
    behind: ['delete', 'epics'],
    logbook: ['restore'],
    archive: ['restore'],
    'unknown-lane': ['note', 'claim', 'reject', 'archive', 'delete'],
  };
  const all: Action[] = ['fields', 'items', 'add-item', 'tags', 'restore', 'move'];
  for (const [name, t] of Object.entries(places)) {
    assert.equal(whereOf(t), name);
    for (const a of yes[name]) assert.equal(takes(t, a), true, `${a} on ${name}`);
    for (const a of all.filter((a) => !yes[name].includes(a))) assert.equal(takes(t, a), false, `${a} on ${name}`);
    assert.equal(readOnly(t) === '', name === 'board', name);
  }
  assert.match(readOnly(places.ref), /jaira pull ABC123/);
  assert.match(readOnly(places.behind), /jaira pull ABC123/);
});

test('Accept, Give back and the answer field stand only where a move is taken', async () => {
  const { asks, signsOff } = await import('./places.ts');
  const table = (await import('./places.json', { with: { type: 'json' } })).default as Record<string, string[]>;
  const places: Record<string, object> = {
    board: {}, ref: { 'on-ref-only': true }, behind: { 'behind-ref': true }, logbook: { filed_away: '/x/logbook/a/b.md' },
    archive: { filed_away: '/x/archive/b.md' }, 'unknown-lane': { panel: { unknown_lane: true } },
  };
  assert.deepEqual(Object.keys(places), Object.keys(table));
  for (const [where, over] of Object.entries(places)) {
    const panel = { unknown_lane: false, accept_to: 'done', ...(over as { panel?: object }).panel };
    const signoff = { ...on, question: 'q', ...over, panel: { ...panel, waiting: 'sign-off' } };
    const asked = { ...on, question: 'q', ...over, panel: { ...panel, waiting: 'answer' } };
    assert.equal(signsOff(signoff), table[where].includes('move'), `${where}: sign-off`);
    assert.equal(asks(asked), table[where].includes('move'), `${where}: answer`);
    assert.equal(asks(signoff), false, `${where}: a sign-off asks no answer`);
    assert.equal(asks({ ...asked, question: ' ' }), false, `${where}: no question`);
  }
});
