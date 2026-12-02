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
  SENTENCE_TEMPLATES,
} from '../js/core/sentences.js';

function seeded(seed = 7) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

/** A small, fully tagged dictionary. */
function richState() {
  let state = createEmptyState();
  const group = addPattern(state, 'practice');
  state = group.state;

  state = addWords(state, { patternId: group.pattern.id, texts: ['cat', 'dog'], role: 'noun', nounType: 'animal' }).state;
  state = addWords(state, { patternId: group.pattern.id, texts: ['mat', 'bag'], role: 'noun', nounType: 'thing' }).state;
  state = addWords(state, { patternId: group.pattern.id, texts: ['park'], role: 'noun', nounType: 'place' }).state;
  state = addWords(state, { patternId: group.pattern.id, texts: ['run', 'jump'], role: 'verb' }).state;
  state = addWords(state, { patternId: group.pattern.id, texts: ['red', 'big'], role: 'adjective' }).state;
  state = addWord(state, { patternId: null, text: 'Mom', role: 'name' }).state;

  return state;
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
  assert.equal(articleFor('university'), 'a');
  assert.equal(articleFor('user'), 'a');
  assert.equal(articleFor('one'), 'a');
  assert.equal(articleFor(''), 'a');
});

test('no sentence can be built without tagged words', () => {
  let state = createEmptyState();
  state = addWord(state, { patternId: null, text: 'zebra' }).state;

  const readiness = sentenceReadiness(state);
  assert.equal(readiness.viable.length, 0);
  assert.ok(readiness.blocked.length > 0);

  const plan = planSentences(state, 5);
  assert.deepEqual(plan.sentences, []);

  const missingCounts = readiness.blocked.map((entry) => entry.missing.length);
  assert.deepEqual(
    missingCounts,
    [...missingCounts].sort((a, b) => a - b),
    'closest templates are reported first',
  );
  assert.ok(
    readiness.blocked.some((entry) =>
      entry.missing.some((label) => label.includes('animal')),
    ),
    'the report mentions the animal slot the child still needs',
  );
});

test('readiness turns on templates as the right tags appear', () => {
  let state = createEmptyState();
  state = addWord(state, { patternId: null, text: 'cat', role: 'noun', nounType: 'animal' }).state;
  state = addWord(state, { patternId: null, text: 'mat', role: 'noun', nounType: 'thing' }).state;

  const ready = sentenceReadiness(state).viable.map((entry) => entry.template.id);
  assert.ok(ready.includes('animal-on-thing'));
  assert.ok(ready.includes('see-thing'));
  assert.ok(!ready.includes('animal-can-verb'), 'no verb yet');
});

test('untagged words and nouns without a kind are never used', () => {
  let state = richState();
  state = addWord(state, { patternId: null, text: 'zebra' }).state;
  state = addWord(state, { patternId: null, text: 'school', role: 'noun' }).state;

  const { sentences } = planSentences(state, 40, seeded());
  const all = sentences.map((sentence) => sentence.text.toLowerCase()).join(' ');

  assert.ok(!all.includes('zebra'));
  assert.ok(!all.includes('school'));
});

test('planned sentences are distinct, well formed and use only template words', () => {
  const state = richState();
  const { sentences } = planSentences(state, 12, seeded(3));

  assert.equal(sentences.length, 12);
  assert.equal(new Set(sentences.map((sentence) => sentence.text)).size, 12);

  for (const sentence of sentences) {
    assert.match(sentence.text, /^[A-Z].*\.$/, `well formed: ${sentence.text}`);
    assert.doesNotMatch(sentence.text, /\s{2,}/);
    assert.ok(!sentence.text.includes('undefined'));
    assert.ok(SENTENCE_TEMPLATES.some((template) => template.id === sentence.templateId));
  }
});

test('names fill person slots and are capitalised', () => {
  const state = richState();
  const { sentences } = planSentences(state, 60, seeded(11));

  const fromMom = sentences.filter((sentence) => sentence.text.startsWith('Mom '));
  assert.ok(fromMom.length > 0);
  for (const sentence of fromMom) {
    assert.match(sentence.text, /^Mom (has|can) /);
  }
});

test('article agreement is correct in generated sentences', () => {
  let state = createEmptyState();
  state = addWord(state, { patternId: null, text: 'apple', role: 'noun', nounType: 'thing' }).state;

  const { sentences } = planSentences(state, 3, seeded());
  assert.ok(sentences.length > 0);
  for (const sentence of sentences) {
    assert.match(sentence.text, /^I see an apple\.$/);
  }
});

test('generation is deterministic with the same rng and respects the avoid list', () => {
  const state = richState();
  const first = planSentences(state, 6, seeded(21)).sentences.map((s) => s.text);
  const second = planSentences(state, 6, seeded(21)).sentences.map((s) => s.text);
  assert.deepEqual(first, second);

  const avoid = new Set(first);
  for (let i = 0; i < 10; i += 1) {
    const generated = generateSentence(state, { avoid, rng: seeded(i + 1) });
    assert.ok(generated);
    assert.ok(!avoid.has(generated.text), 'new sentence is not already used');
  }
});

test('count is clamped to what the vocabulary can uniquely produce', () => {
  let state = createEmptyState();
  state = addWord(state, { patternId: null, text: 'cat', role: 'noun', nounType: 'animal' }).state;

  // Only "I see a cat." is possible with just one animal.
  const plan = planSentences(state, 50, seeded());
  assert.equal(plan.sentences.length, 1);
  assert.equal(plan.sentences[0].text, 'I see a cat.');
});

test('generateSentence returns null when there is nothing new', () => {
  let state = createEmptyState();
  state = addWord(state, { patternId: null, text: 'cat', role: 'noun', nounType: 'animal' }).state;

  assert.equal(
    generateSentence(state, { avoid: new Set(['I see a cat.']), rng: seeded() }),
    null,
  );
});

test('sentenceCapacity matches the number of sentences a plan can produce', () => {
  let state = createEmptyState();
  state = addWord(state, { patternId: null, text: 'cat', role: 'noun', nounType: 'animal' }).state;
  state = addWord(state, { patternId: null, text: 'mat', role: 'noun', nounType: 'thing' }).state;
  state = addWord(state, { patternId: null, text: 'big', role: 'adjective' }).state;

  const capacity = sentenceCapacity(state);
  assert.equal(capacity, 6);

  const plan = planSentences(state, 500, seeded(5));
  assert.equal(plan.sentences.length, capacity);
  assert.equal(new Set(plan.sentences.map((sentence) => sentence.text)).size, capacity);
});
