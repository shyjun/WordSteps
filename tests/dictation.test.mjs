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
