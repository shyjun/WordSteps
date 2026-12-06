import test from 'node:test';
import assert from 'node:assert/strict';

import { createEmptyState } from '../js/core/schema.js';
import {
  addPattern,
  addWord,
  addWords,
  deletePattern,
  deleteWord,
  counts,
  importWords,
  parseWordList,
  patternSummary,
  renamePattern,
  sortWords,
  taggedCounts,
  updateWord,
  wordsIn,
} from '../js/core/dictionary.js';

function withPattern(name = 'ck') {
  const { state, pattern } = addPattern(createEmptyState(), name);
  return { state, pattern };
}

test('addPattern trims names and keeps the list sorted', () => {
  let state = createEmptyState();
  state = addPattern(state, '  ck  ').state;
  state = addPattern(state, 'at').state;
  state = addPattern(state, 'sh').state;

  assert.deepEqual(state.patterns.map((p) => p.name), ['at', 'ck', 'sh']);
});

test('addPattern rejects duplicates regardless of case or spacing', () => {
  const { state } = withPattern('ck');
  assert.throws(() => addPattern(state, ' CK '), /already exists/);
});

test('renamePattern rejects clashes with other patterns', () => {
  let { state } = withPattern('ck');
  const second = addPattern(state, 'sh');
  state = second.state;

  assert.throws(() => renamePattern(state, second.pattern.id, 'ck'), /already exists/);
  const renamed = renamePattern(state, second.pattern.id, ' ch ');
  assert.equal(renamed.state.patterns.find((p) => p.id === second.pattern.id).name, 'ch');
});

test('addWord stores a word once per list but allows it in another pattern', () => {
  const first = withPattern('ck');
  const second = addPattern(first.state, 'at');
  const base = second.state;

  const a = addWord(base, { patternId: first.pattern.id, text: '  duck ' });
  assert.equal(a.word.text, 'duck');
  assert.equal(wordsIn(a.state, first.pattern.id).length, 1);

  assert.throws(
    () => addWord(a.state, { patternId: first.pattern.id, text: 'DUCK' }),
    /already in this list/,
  );

  const b = addWord(a.state, { patternId: second.pattern.id, text: 'duck' });
  const special = addWord(b.state, { patternId: null, text: 'duck' });
  assert.equal(wordsIn(special.state, null).length, 1);
});

test('addWords skips blanks and duplicates and reports them', () => {
  const { state, pattern } = withPattern('at');
  const result = addWords(state, {
    patternId: pattern.id,
    texts: ['cat', 'Cat', '  ', 'bat', 'cat'],
  });

  assert.deepEqual(result.added.map((w) => w.text), ['cat', 'bat']);
  assert.deepEqual(result.skipped.map((s) => s.text), ['Cat', 'cat']);
  assert.equal(result.skipped[0].reason, 'duplicate');
});

test('deleting a pattern removes its words and nothing else', () => {
  const { state, pattern } = withPattern('ck');
  const withWords = addWords(state, { patternId: pattern.id, texts: ['duck', 'luck'] });
  const special = addWord(withWords.state, { patternId: null, text: 'Ezio' });

  const deleted = deletePattern(special.state, pattern.id);
  assert.equal(deleted.state.patterns.length, 0);
  assert.deepEqual(deleted.state.words.map((w) => w.text), ['Ezio']);
});

test('updateWord validates duplicates but can change the word itself', () => {
  const { state, pattern } = withPattern('ck');
  const two = addWords(state, { patternId: pattern.id, texts: ['duck', 'luck'] });

  assert.throws(
    () => updateWord(two.state, two.added[0].id, { text: 'luck' }),
    /already in this list/,
  );

  const renamed = updateWord(two.state, two.added[0].id, { text: 'Duck', role: 'noun', nounType: 'animal' });
  assert.equal(renamed.word.text, 'Duck');
  assert.equal(renamed.word.role, 'noun');
  assert.equal(renamed.word.nounType, 'animal');

  const untagged = updateWord(renamed.state, renamed.word.id, { role: null });
  assert.equal(untagged.word.role, null);
  assert.equal(untagged.word.nounType, null, 'noun type is dropped with the noun role');
});

test('roles are validated and noun types only stick to nouns', () => {
  const { state, pattern } = withPattern('at');
  assert.throws(() => addWord(state, { patternId: pattern.id, text: 'cat', role: 'animal' }), /role/);

  const verb = addWord(state, { patternId: pattern.id, text: 'run', role: 'verb', nounType: 'thing' });
  assert.equal(verb.word.role, 'verb');
  assert.equal(verb.word.nounType, null);
});

test('deleteWord fails clearly for an unknown id', () => {
  assert.throws(() => deleteWord(createEmptyState(), 'nope'), /no longer exists/);
});

test('counts and patternSummary describe the dictionary', () => {
  const { state, pattern } = withPattern('ck');
  const withWords = addWords(state, { patternId: pattern.id, texts: ['duck', 'luck'] });
  const special = addWord(withWords.state, { patternId: null, text: 'Mom', role: 'name' });

  assert.deepEqual(counts(special.state), { patterns: 1, words: 2, names: 1, otherWords: 0, specialWords: 1 });
  assert.equal(patternSummary(special.state)[0].wordCount, 2);
  assert.deepEqual(taggedCounts(special.state), {
    noun: 0,
    verb: 0,
    adjective: 0,
    name: 1,
    pronoun: 0,
    untagged: 2,
  });
});

test('every mutation produces a fresh state and preserves schemaVersion', () => {
  const { state, pattern } = withPattern('at');
  const added = addWord(state, { patternId: pattern.id, text: 'cat' });

  assert.notStrictEqual(added.state, state);
  assert.equal(state.patterns.length, 1);
  assert.equal(state.words.length, 0, 'input state was not mutated');
  assert.equal(added.state.schemaVersion, 1);
  assert.ok(added.state.settings.updatedAt);
});

test('parseWordList ignores blanks and reports duplicates', () => {
  const parsed = parseWordList('\uFEFFcat\n\nbat, Cat\nice   cream\n');

  assert.deepEqual(parsed.words, ['cat', 'bat', 'ice cream']);
  assert.deepEqual(parsed.duplicates, ['Cat']);
  assert.equal(parsed.total, 4);
});

test('importWords creates a list and adds unique words', () => {
  const result = importWords(createEmptyState(), {
    patternName: 'School words',
    texts: 'cat\nbat\nCAT\n\nice cream',
  });

  assert.equal(result.patternCreated, true);
  assert.equal(result.pattern.name, 'School words');
  assert.deepEqual(result.state.words.map((word) => word.text), ['cat', 'bat', 'ice cream']);
  assert.ok(result.state.words.every((word) => word.patternId === result.pattern.id));
  assert.equal(result.total, 4);
  assert.equal(result.unique, 3);
  assert.equal(result.duplicatesInFile, 1);
  assert.equal(result.added, 3);
  assert.equal(result.alreadyPresent, 0);
});

test('importWords reuses an existing list and skips words already there', () => {
  const first = importWords(createEmptyState(), {
    patternName: 'School words',
    texts: 'cat\nbat\nCAT',
  });
  const second = importWords(first.state, {
    patternName: 'school WORDS',
    texts: 'cat\ndog\nDOG',
  });

  assert.equal(second.patternCreated, false);
  assert.equal(second.pattern.id, first.pattern.id);
  assert.equal(second.added, 1);
  assert.equal(second.alreadyPresent, 1);
  assert.equal(second.duplicatesInFile, 1);
  assert.deepEqual(second.state.words.map((word) => word.text), ['cat', 'bat', 'dog']);
});

test('importWords can add to Other words instead of a pattern', () => {
  const result = importWords(createEmptyState(), {
    texts: 'come\nhere\nCOME',
  });

  assert.equal(result.pattern, null);
  assert.equal(result.patternCreated, false);
  assert.equal(result.added, 2);
  assert.equal(result.duplicatesInFile, 1);
  assert.ok(result.state.words.every((word) => word.patternId === null));
  assert.ok(result.state.words.every((word) => word.role === null));
});

test('importWords rejects a file with no words', () => {
  assert.throws(
    () => importWords(createEmptyState(), { texts: '\n  \n' }),
    (error) => error.code === 'no-words',
  );
});

test('sortWords keeps added order and can sort alphabetically without mutation', () => {
  const words = [
    { text: 'zebra' },
    { text: 'Apple' },
    { text: 'ball' },
    { text: 'Cat' },
    { text: 'word 10' },
    { text: 'word 2' },
  ];

  assert.deepEqual(
    sortWords(words, 'added').map((word) => word.text),
    ['zebra', 'Apple', 'ball', 'Cat', 'word 10', 'word 2'],
  );
  assert.deepEqual(
    sortWords(words, 'alphabetical').map((word) => word.text),
    ['Apple', 'ball', 'Cat', 'word 2', 'word 10', 'zebra'],
  );
  assert.equal(words[0].text, 'zebra', 'the stored order is not changed');
  assert.deepEqual(sortWords(words).map((word) => word.text), words.map((word) => word.text));
});
