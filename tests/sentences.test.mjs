import test from 'node:test';
import assert from 'node:assert/strict';

import { createEmptyState } from '../js/core/schema.js';
import { addPattern, addWord, addWords } from '../js/core/dictionary.js';
import {
  articleFor,
  generateSentence,
  planSentences,
  sentenceCapacity,
  sentenceReadiness,
} from '../js/core/sentences.js';

function seeded(seed = 7) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function add(state, text, role = null, nounType = null, patternId = null) {
  return addWord(state, { patternId, text, role, nounType }).state;
}

test('articleFor follows sound in the common cases', () => {
  assert.equal(articleFor('apple'), 'an');
  assert.equal(articleFor('orange'), 'an');
  assert.equal(articleFor('umbrella'), 'an');
  assert.equal(articleFor('ice cream'), 'an');
  assert.equal(articleFor('bag'), 'a');
  assert.equal(articleFor('table'), 'a');
  assert.equal(articleFor('hour'), 'an');
  assert.equal(articleFor('unicorn'), 'a');
  assert.equal(articleFor('one'), 'a');
});

test('common untagged words are recognised automatically', () => {
  let state = createEmptyState();
  state = add(state, 'cat');
  state = add(state, 'run');
  state = add(state, 'hot');

  const readiness = sentenceReadiness(state);
  assert.ok(readiness.viable.length > 0);
  const { sentences } = planSentences(state, 10, seeded(2));
  assert.ok(sentences.length > 0);
  assert.ok(sentences.some((sentence) => /The cat can run\./i.test(sentence.text)));
  assert.ok(sentences.some((sentence) => /The cat is hot\./i.test(sentence.text)));
});

test('unknown words are not used in sentences', () => {
  let state = createEmptyState();
  state = add(state, 'I');
  state = add(state, 'eat');
  state = add(state, 'banana');
  state = add(state, 'water');
  state = add(state, 'mystery');

  const { sentences } = planSentences(state, 20, seeded(1));
  assert.ok(sentences.length > 0);
  const all = sentences.map((s) => s.text.toLowerCase()).join(' ');
  assert.ok(!all.includes('mystery'));
  assert.ok(all.includes('banana'));
});

test('unknown words do not block sentence practice', () => {
  let state = createEmptyState();
  for (const word of ['come', 'here', 'and', 'play', 'cat', 'run', 'hot', 'mystery', 'cpud']) {
    state = add(state, word);
  }

  const readiness = sentenceReadiness(state);
  assert.ok(readiness.viable.length >= 3);
  const { sentences } = planSentences(state, 10, seeded(4));
  assert.ok(sentences.length > 0);
  const all = sentences.map((s) => s.text.toLowerCase()).join(' ');
  assert.ok(!all.includes('mystery'));
  assert.ok(!all.includes('cpud'));
});

test('plural food words are written without an article', () => {
  let state = createEmptyState();
  for (const word of ['I', 'eat', 'grapes']) state = add(state, word);

  const { sentences } = planSentences(state, 10, seeded(8));
  const texts = sentences.map((s) => s.text);
  assert.ok(texts.some((text) => /I eat grapes\./i.test(text)), texts.join(' | '));
  assert.ok(!texts.some((text) => /a grapes/i.test(text)), texts.join(' | '));
});

test('user example 1: come/here/and/play/eat/chicken/salad/drink/water', () => {
  let state = createEmptyState();
  const g = addPattern(state, 'generic').state;
  const p = g.patterns[0].id;
  // Generic words in a pattern or no pattern - should all work.
  state = addWords(g, { patternId: p, texts: ['come'], role: 'verb' }).state;
  state = add(state, 'here', 'noun', 'place'); // common word, can be tagged loosely
  state = add(state, 'and'); // glue word - may be untagged, but literal check looks in dict by text
  state = add(state, 'play', 'verb');
  state = add(state, 'eat', 'verb');
  state = add(state, 'chicken', 'noun', 'food');
  state = add(state, 'salad', 'noun', 'food');
  state = add(state, 'drink', 'verb');
  state = add(state, 'water', 'noun', 'drink');

  const { sentences } = planSentences(state, 20, seeded(3));
  const texts = sentences.map((s) => s.text);

  assert.ok(texts.some((t) => /Come here and play\./i.test(t)), `got: ${texts.join(' | ')}`);
  assert.ok(texts.some((t) => /Come here and eat .*salad\./i.test(t)), `got: ${texts.join(' | ')}`);
  assert.ok(texts.some((t) => /Come here and drink .*water\./i.test(t)), `got: ${texts.join(' | ')}`);

  for (const t of texts) {
    assert.ok(!/drink .*salad/i.test(t), `nonsense: ${t}`);
    assert.ok(!/eat .*water/i.test(t), `nonsense: ${t}`);
  }
});

test('user example 2: I/saw/fan/car/pan/banana/eat/has/mug/cut/water', () => {
  let state = createEmptyState();
  state = add(state, 'I', 'pronoun', 'subject');
  state = add(state, 'saw', 'verb');
  state = add(state, 'fan', 'noun', 'object');
  state = add(state, 'car', 'noun', 'object');
  state = add(state, 'pan', 'noun', 'object');
  state = add(state, 'banana', 'noun', 'food');
  state = add(state, 'eat', 'verb');
  state = add(state, 'has', 'verb');
  state = add(state, 'mug', 'noun', 'object');
  state = add(state, 'cut', 'verb');
  state = add(state, 'water', 'noun', 'drink');

  const { sentences } = planSentences(state, 40, seeded(5));
  const texts = sentences.map((s) => s.text);
  const joined = texts.join(' | ');

  assert.ok(texts.some((t) => /I saw .*fan\./i.test(t)), joined);
  assert.ok(texts.some((t) => /I eat .*banana\./i.test(t)), joined);
  assert.ok(texts.some((t) => /I cut .*banana\./i.test(t)), joined);

  for (const t of texts) {
    assert.ok(!/I has /i.test(t), `agreement: ${t}`);
    assert.ok(!/eat .*water/i.test(t), `nonsense: ${t}`);
    assert.ok(!/cut .*water/i.test(t), `nonsense: ${t}`);
    assert.ok(!/drink .*banana/i.test(t), `nonsense: ${t}`);
  }
});

test('names can be used in vocative/subject frames', () => {
  let state = createEmptyState();
  state = add(state, 'Nancy', 'name');
  state = add(state, 'come', 'verb');
  state = add(state, 'here', 'noun', 'place');
  state = add(state, 'and');
  state = add(state, 'drink', 'verb');
  state = add(state, 'water', 'noun', 'drink');

  const { sentences } = planSentences(state, 20, seeded(2));
  const texts = sentences.map((s) => s.text);
  assert.ok(texts.some((t) => /Nancy, come here and drink .*water\./i.test(t)), texts.join(' | '));
});

test('planned sentences are distinct and well formed', () => {
  let state = createEmptyState();
  state = add(state, 'I', 'pronoun', 'subject');
  state = add(state, 'see', 'verb');
  state = add(state, 'cat', 'noun', 'animal');
  state = add(state, 'dog', 'noun', 'animal');
  state = add(state, 'banana', 'noun', 'food');
  state = add(state, 'eat', 'verb');

  const { sentences } = planSentences(state, 10, seeded(9));
  assert.ok(sentences.length > 0);
  assert.equal(new Set(sentences.map((s) => s.text)).size, sentences.length);
  for (const s of sentences) {
    assert.match(s.text, /^[A-Z].*[.!?]?$|^[A-Z].*\.$/);
    assert.ok(!s.text.includes('undefined'));
  }
});

test('generateSentence avoids used sentences', () => {
  let state = createEmptyState();
  state = add(state, 'I', 'pronoun', 'subject');
  state = add(state, 'see', 'verb');
  state = add(state, 'cat', 'noun', 'animal');

  const first = generateSentence(state, { rng: seeded(1) });
  assert.ok(first);
  const second = generateSentence(state, { avoid: new Set([first.text]), rng: seeded(2) });
  // may be null if only one possible, but should not equal first
  if (second) assert.notEqual(second.text, first.text);
});

test('sentenceCapacity is positive when templates can be filled', () => {
  let state = createEmptyState();
  state = add(state, 'I', 'pronoun', 'subject');
  state = add(state, 'eat', 'verb');
  state = add(state, 'banana', 'noun', 'food');
  assert.ok(sentenceCapacity(state) > 0);
});
