import test from 'node:test';
import assert from 'node:assert/strict';
import { draftFrom, keptAs, newDraft, offeredOnly } from './draft.ts';

const ticket = { title: 'T', goal: 'g', context: 'two\nlines', dod: ['a', ''], tags: ['web'], assignee: 'ada' };

test('what was typed comes back after a reload, under the same number', () => {
  assert.deepEqual(draftFrom(keptAs({ id: '1', ticket })!, '2'), { id: '1', ticket });
  for (const part of [{ title: 'x' }, { goal: 'x' }, { context: 'x' }, { dod: ['', 'x'] }, { tags: ['x'] }, { assignee: 'x' }]) {
    const d = { id: '1', ticket: { ...newDraft('1').ticket, ...part } };
    assert.deepEqual(draftFrom(keptAs(d)!, '2'), d);
  }
});

test('an empty form is not kept', () => {
  assert.equal(keptAs(newDraft('1')), undefined);
  assert.equal(keptAs({ id: '1', ticket: { ...newDraft('1').ticket, title: ' ', dod: ['', ' '] } }), undefined);
});

test('what cannot be read is a new draft', () => {
  const whole = { id: '1', ticket };
  const broken = [null, '', 'x', 'null', '[]', '{}', { ticket }, { ...whole, ticket: null }, ...['title', 'goal', 'context', 'dod', 'tags', 'assignee'].map((f) => ({ ...whole, ticket: { ...ticket, [f]: 1 } })), { ...whole, ticket: { ...ticket, dod: [] } }];
  for (const kept of broken) assert.deepEqual(draftFrom(typeof kept === 'object' && kept !== null ? JSON.stringify(kept) : kept, '2'), newDraft('2'));
});

test('a tag or a person the board lost since is not sent unseen', () => {
  const form = { tags: ['web'], people: ['ada'], lane: 'backlog' };
  assert.deepEqual(offeredOnly(ticket, form), ticket);
  assert.deepEqual(offeredOnly({ ...ticket, tags: ['web', 'gone'], assignee: 'bob' }, form), { ...ticket, assignee: '' });
});
