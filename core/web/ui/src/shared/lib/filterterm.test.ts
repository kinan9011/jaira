import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { conditions, setTerm, splitTerm } from './filterterm.ts';

// The table Go's core/filter runs too, so page and server cannot drift.
const table = JSON.parse(readFileSync(new URL('../../../../../filter/testdata/terms.json', import.meta.url), 'utf8'));

for (const c of table.split)
  test(`split: ${c.name}`, () => assert.deepEqual(splitTerm(c.filter, c.key), { rest: c.rest, values: c.values }));
for (const c of table.set)
  test(`set: ${c.name}`, () => assert.equal(setTerm(c.filter, c.key, c.values), c.out));

// One chip per entry: [key, value, the filter once that chip is removed].
const chips: [string, string, [string, string, string][]][] = [
  ['nothing', '  ', []],
  ['several words', 'export  csv', [['', 'export', 'csv'], ['', 'csv', 'export']]],
  ['a quoted phrase', '"two words" tag:ui', [['', 'two words', 'tag:ui'], ['tag', 'ui', '"two words"']]],
  ['alternatives', 'user:a,b', [['user', 'a', 'user:b'], ['user', 'b', 'user:a']]],
  ['the last value takes the term out', 'fix tag:a,', [['', 'fix', 'tag:a,'], ['tag', 'a', 'fix']]],
  ['the same key three times stays "all"', 'tag:a tag:b tag:c', [['tag', 'a', 'tag:b tag:c'], ['tag', 'b', 'tag:a tag:c'], ['tag', 'c', 'tag:a tag:b']]],
  ['upper case stays as typed', 'Tag:UI Fix', [['tag', 'UI', 'Fix'], ['', 'Fix', 'Tag:UI']]],
  ['a name with a comma', 'user:"Doe, John",sam', [['user', 'Doe, John', 'user:sam'], ['user', 'sam', 'user:"Doe, John"']]],
  ['a key without a value', 'fix tag:', [['', 'fix', 'tag:']]],
  ['a key with its value after a space', 'tag: ui fix', [['tag', 'ui', 'fix'], ['', 'fix', 'tag: ui']]],
  ['an open quote', 'tag:ui user:"Doe John', [['tag', 'ui', 'user:"Doe John'], ['user', 'Doe John', 'tag:ui']]],
  ['epic and lane are keys', 'epic:"Magic Login" lane:todo', [['epic', 'Magic Login', 'lane:todo'], ['lane', 'todo', 'epic:"Magic Login"']]],
  ['an unknown key is a word', 'http:x tag:a', [['', 'http:x', 'tag:a'], ['tag', 'a', 'http:x']]],
  ['a word ending in a colon', 'fix: crash', [['', 'fix: crash', '']]],
  ['equal entries are one and go together', 'tag:a Tag:A,b a A', [['tag', 'a', 'Tag:b a A'], ['tag', 'b', 'tag:a Tag:A a A'], ['', 'a', 'tag:a Tag:A,b']]],
  ['what is left may not swallow the next word', 'title:x:,y fix', [['title', 'x:', 'title:y fix'], ['title', 'y', 'title:"x:" fix'], ['', 'fix', 'title:x:,y']]],
];
for (const [name, filter, want] of chips)
  test(`conditions: ${name}`, () => assert.deepEqual(conditions(filter).map((c) => [c.key, c.value, c.without]), want));
