import test from 'node:test';
import assert from 'node:assert/strict';

import {
  STARTER_PATTERN_NAME,
  STARTER_WORDS,
  createStarterDictionary,
} from '../js/core/starter-words.js';
import { addChild, createProfilesState, activeChild } from '../js/core/profiles.js';
import { sentenceCapacity, sentenceReadiness } from '../js/core/sentences.js';

test('the starter dictionary is one deletable list of the documented words', () => {
  const state = createStarterDictionary();

  assert.equal(state.patterns.length, 1);
  assert.equal(state.patterns[0].name, STARTER_PATTERN_NAME);
  assert.equal(state.words.length, STARTER_WORDS.length);
  assert.equal(state.words.length, 30);
  assert.ok(state.words.every((word) => word.patternId === state.patterns[0].id));
  assert.deepEqual(
    state.words.map((word) => word.text),
    STARTER_WORDS.map((word) => word.text),
  );
});

test('starter words are dated long ago so they are never recently learned', () => {
  const state = createStarterDictionary();
  const year = new Date(state.words[0].createdAt).getUTCFullYear();

  assert.ok(year < new Date().getUTCFullYear() - 1);
  assert.ok(state.words.every((word) => word.createdAt === state.words[0].createdAt));
  assert.ok(state.words.every((word) => word.updatedAt === word.createdAt));
});

test('starter words unlock word and sentence practice immediately', () => {
  const state = createStarterDictionary();
  const readiness = sentenceReadiness(state);

  assert.equal(readiness.viable.length, 13);
  assert.equal(readiness.blocked.length, 4);
  assert.equal(sentenceCapacity(state), 125);
  // The four blocked templates all need a name, which the parent adds.
  assert.ok(readiness.blocked.every((entry) => entry.missing.includes('a name')));
});

test('a child can be created with or without starter words', () => {
  let root = createProfilesState();

  const seeded = addChild(root, { name: 'Aarav', starterWords: true });
  root = seeded.state;
  assert.equal(activeChild(root).dictionary.words.length, 30);
  assert.equal(activeChild(root).dictionary.patterns[0].name, STARTER_PATTERN_NAME);

  const empty = addChild(root, { name: 'Diya' });
  root = empty.state;
  assert.equal(activeChild(root).dictionary.words.length, 0);
});

test('each child gets an independent copy of the starter list', () => {
  let root = createProfilesState();
  root = addChild(root, { name: 'Aarav', starterWords: true }).state;
  root = addChild(root, { name: 'Diya', starterWords: true }).state;

  const [aarav, diya] = root.children;
  assert.notEqual(aarav.dictionary.patterns[0].id, diya.dictionary.patterns[0].id);
  assert.notEqual(aarav.dictionary.words[0].id, diya.dictionary.words[0].id);
});
