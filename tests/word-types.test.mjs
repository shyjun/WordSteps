import test from 'node:test';
import assert from 'node:assert/strict';

import {
  classifyWord,
  effectiveTags,
  isActionVerb,
  isPluralNoun,
  verbBaseForm,
} from '../js/core/word-types.js';

test('classifies everyday nouns by type', () => {
  assert.deepEqual(classifyWord('cat'), { role: 'noun', nounType: 'animal' });
  assert.deepEqual(classifyWord('egg'), { role: 'noun', nounType: 'food' });
  assert.deepEqual(classifyWord('water'), { role: 'noun', nounType: 'drink' });
  assert.deepEqual(classifyWord('grandpa'), { role: 'noun', nounType: 'person' });
  assert.deepEqual(classifyWord('school'), { role: 'noun', nounType: 'place' });
  assert.deepEqual(classifyWord('mug'), { role: 'noun', nounType: 'object' });
});

test('classifies verbs, adjectives, pronouns, and names', () => {
  assert.deepEqual(classifyWord('play'), { role: 'verb', nounType: null });
  assert.deepEqual(classifyWord('hot'), { role: 'adjective', nounType: null });
  assert.deepEqual(classifyWord('she'), { role: 'pronoun', nounType: 'subject' });
  assert.deepEqual(classifyWord('him'), { role: 'pronoun', nounType: 'object' });
  assert.deepEqual(classifyWord('Nancy'), { role: 'name', nounType: null });
});

test('function words and unknown spellings are not sentence words', () => {
  assert.equal(classifyWord('the'), null);
  assert.equal(classifyWord('and'), null);
  assert.equal(classifyWord('can'), null);
  assert.equal(classifyWord('one'), null);
  assert.equal(classifyWord('cpud'), null);
  assert.equal(classifyWord('choo'), null);
});

test('understands simple inflections', () => {
  assert.deepEqual(classifyWord('grapes'), { role: 'noun', nounType: 'food' });
  assert.deepEqual(classifyWord('boxes'), { role: 'noun', nounType: 'object' });
  assert.deepEqual(classifyWord('children'), { role: 'noun', nounType: 'person' });
  assert.deepEqual(classifyWord('played'), { role: 'verb', nounType: null });
  assert.deepEqual(classifyWord('liked'), { role: 'verb', nounType: null });
  assert.deepEqual(classifyWord('making'), { role: 'verb', nounType: null });
  assert.deepEqual(classifyWord('running'), { role: 'verb', nounType: null });
});

test('manual tags take priority over automatic typing', () => {
  const word = { text: 'cat', role: 'verb', nounType: null };
  assert.deepEqual(effectiveTags(word), { role: 'verb', nounType: null, source: 'manual' });
});

test('verbBaseForm handles irregular and regular forms', () => {
  assert.equal(verbBaseForm('ran'), 'run');
  assert.equal(verbBaseForm('saw'), 'see');
  assert.equal(verbBaseForm('has'), 'have');
  assert.equal(verbBaseForm('made'), 'make');
  assert.equal(verbBaseForm('plays'), 'play');
  assert.equal(verbBaseForm('liked'), 'like');
  assert.equal(verbBaseForm('stopped'), 'stop');
});

test('isPluralNoun distinguishes plurals from words ending in s', () => {
  assert.equal(isPluralNoun('grapes'), true);
  assert.equal(isPluralNoun('boxes'), true);
  assert.equal(isPluralNoun('children'), true);
  assert.equal(isPluralNoun('dress'), false);
  assert.equal(isPluralNoun('bus'), false);
  assert.equal(isPluralNoun('glass'), false);
});

test('isActionVerb stays conservative for inferred words', () => {
  assert.equal(isActionVerb({ text: 'play', role: null, nounType: null }), true);
  assert.equal(isActionVerb({ text: 'know', role: null, nounType: null }), false);
  assert.equal(isActionVerb({ text: 'show', role: null, nounType: null }), false);
  // A parent's explicit tag is trusted.
  assert.equal(isActionVerb({ text: 'know', role: 'verb', nounType: null }), true);
});
