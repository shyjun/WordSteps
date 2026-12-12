import test from 'node:test';
import assert from 'node:assert/strict';

import { createEmptyState } from '../js/core/schema.js';
import { addPattern, addWord, addWords } from '../js/core/dictionary.js';
import {
  dictationSourceLabel,
  pickRandomWords,
  wordsForDictation,
} from '../js/core/dictation.js';

function sampleState() {
  let state = createEmptyState();
  const ck = addPattern(state, 'ck');
  state = ck.state;
  const at = addPattern(state, 'at');
  state = at.state;

  state = addWords(state, {
    patternId: ck.pattern.id,
    texts: ['duck', 'luck', 'clock', 'kick'],
  }).state;
  state = addWords(state, { patternId: at.pattern.id, texts: ['cat', 'bat'] }).state;
  state = addWord(state, { patternId: null, text: 'Ezio' }).state;
  state = addWord(state, { patternId: null, text: 'duck' }).state;

  return { state, ck: ck.pattern, at: at.pattern.id };
}

/** Deterministic RNG for reproducible selections. */
function seeded(seed = 42) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

test('pattern mode returns only that pattern, in teaching order', () => {
  const { state, ck } = sampleState();
  assert.deepEqual(
    wordsForDictation(state, ck.id).map((word) => word.text),
    ['duck', 'luck', 'clock', 'kick'],
  );
});

test('all-words mode includes patterns and special words without duplicate spellings', () => {
  const { state } = sampleState();
  const texts = wordsForDictation(state, null).map((word) => word.text);

  assert.equal(texts.length, 7, 'seven entries, but "duck" appears in two lists');
  assert.equal(texts.filter((text) => text.toLowerCase() === 'duck').length, 1);
  assert.ok(texts.includes('Ezio'));
  assert.ok(texts.includes('bat'));
});

test('picking returns the requested number of distinct words', () => {
  const { state } = sampleState();
  const pool = wordsForDictation(state, null);
  const picked = pickRandomWords(pool, 4, seeded());

  assert.equal(picked.length, 4);
  assert.equal(new Set(picked.map((word) => word.id)).size, 4);
});

test('picking never returns more words than exist', () => {
  const { state, at } = sampleState();
  const pool = wordsForDictation(state, at);
  assert.equal(pickRandomWords(pool, 99, seeded()).length, 2);
});

test('picking clamps odd counts and leaves the pool untouched', () => {
  const pool = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const snapshot = [...pool];

  assert.equal(pickRandomWords(pool, 0).length, 0);
  assert.equal(pickRandomWords(pool, -3).length, 0);
  assert.equal(pickRandomWords(pool, 1.9).length, 1);
  assert.deepEqual(pool, snapshot, 'input array is not mutated');
});

test('selection is deterministic for a given rng and can differ from input order', () => {
  const { state } = sampleState();
  const pool = wordsForDictation(state, null);

  const first = pickRandomWords(pool, 5, seeded(7)).map((word) => word.id);
  const second = pickRandomWords(pool, 5, seeded(7)).map((word) => word.id);
  assert.deepEqual(first, second);

  const reordered = pickRandomWords(pool, pool.length, seeded(7)).map((word) => word.id);
  assert.notDeepEqual(reordered, pool.map((word) => word.id));
});

test('source labels name the pattern or say All words', () => {
  const { state, ck } = sampleState();
  assert.equal(dictationSourceLabel(state, ck.id), 'ck');
  assert.equal(dictationSourceLabel(state, null), 'All words');
  assert.equal(dictationSourceLabel(state, 'gone'), 'Deleted pattern');
});

const DAY_MS = 24 * 60 * 60 * 1000;
const FIXED_NOW = Date.parse('2026-12-09T12:00:00Z');

function datedState() {
  const ago = (days) => new Date(FIXED_NOW - days * DAY_MS).toISOString();
  const word = (id, text, days) => ({
    id,
    patternId: null,
    text,
    role: null,
    createdAt: days === null ? null : ago(days),
  });

  return {
    schemaVersion: 1,
    patterns: [],
    settings: {},
    words: [
      word('a', 'today', 0),
      word('b', 'twodays', 2),
      word('c', 'week', 6),
      word('d', 'edge', 7),
      word('e', 'old', 40),
      word('f', 'unknown', null),
      { ...word('g', 'broken', 1), createdAt: 'not-a-date' },
      { ...word('h', 'today', 1), createdAt: 'not-a-date' },
    ],
  };
}

test('recently-added mode keeps only words inside the day window', () => {
  const texts = wordsForDictation(datedState(), null, {
    addedWithinDays: 7,
    now: FIXED_NOW,
  }).map((word) => word.text);

  assert.deepEqual(texts, ['today', 'twodays', 'week', 'edge']);
});

test('the day window boundary is inclusive and scales with the number of days', () => {
  const pool = (days) => wordsForDictation(datedState(), null, {
    addedWithinDays: days,
    now: FIXED_NOW,
  }).map((word) => word.text);

  assert.deepEqual(pool(1), ['today']);
  assert.deepEqual(pool(3), ['today', 'twodays']);
  assert.deepEqual(pool(40), ['today', 'twodays', 'week', 'edge', 'old']);
});

test('words without a usable createdAt stay out of the recent pool', () => {
  const texts = wordsForDictation(datedState(), null, {
    addedWithinDays: 365,
    now: FIXED_NOW,
  }).map((word) => word.text);

  assert.ok(!texts.includes('unknown'));
  assert.ok(!texts.includes('broken'));
});

test('an invalid day count yields no words instead of everything', () => {
  const empty = { patterns: [], words: datedState().words };

  assert.deepEqual(wordsForDictation(empty, null, { addedWithinDays: 0, now: FIXED_NOW }), []);
  assert.deepEqual(wordsForDictation(empty, null, { addedWithinDays: -5, now: FIXED_NOW }), []);
  assert.deepEqual(wordsForDictation(empty, null, { addedWithinDays: Number.NaN, now: FIXED_NOW }), []);
});

test('the recent label reads naturally for one day and many days', () => {
  assert.equal(dictationSourceLabel({}, null, 7), 'Words added in the last 7 days');
  assert.equal(dictationSourceLabel({}, null, 1), 'Words added in the last day');
  assert.equal(dictationSourceLabel({ patterns: [] }, null, null), 'All words');
});

test('recent-count mode takes the last N words in stored added order', () => {
  const { state } = sampleState();
  const texts = wordsForDictation(state, null, { recentCount: 3 }).map((word) => word.text);

  assert.deepEqual(texts, ['cat', 'bat', 'Ezio']);
});

test('recent-count mode ignores dates, so an older batch still works', () => {
  const texts = wordsForDictation(datedState(), null, { recentCount: 3 }).map((word) => word.text);

  // "old" is 40 days old, "unknown" has no timestamp and "broken" is invalid:
  // all three are the last words entered, so all three belong in this mode.
  assert.deepEqual(texts, ['old', 'unknown', 'broken']);
});

test('recent-count is capped by the dictionary and counts spellings once', () => {
  const { state } = sampleState();
  const all = wordsForDictation(state, null);
  const texts = wordsForDictation(state, null, { recentCount: 99 }).map((word) => word.text);

  assert.equal(all.length, 7);
  assert.deepEqual(texts, all.map((word) => word.text));
  assert.equal(texts.filter((text) => text.toLowerCase() === 'duck').length, 1);
});

test('an invalid recent count yields no words', () => {
  const { state } = sampleState();

  assert.deepEqual(wordsForDictation(state, null, { recentCount: 0 }), []);
  assert.deepEqual(wordsForDictation(state, null, { recentCount: -5 }), []);
  assert.deepEqual(wordsForDictation(state, null, { recentCount: Number.NaN }), []);
  assert.deepEqual(wordsForDictation(state, null, { recentCount: 1.5 }), []);
});

test('the recent-count label reads naturally for one and many words', () => {
  assert.equal(dictationSourceLabel({}, null, null, 20), 'The last 20 words added');
  assert.equal(dictationSourceLabel({}, null, null, 1), 'The last word added');
  assert.equal(dictationSourceLabel({ patterns: [] }, null, null, null), 'All words');
});
