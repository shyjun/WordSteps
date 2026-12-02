import test from 'node:test';
import assert from 'node:assert/strict';

import { createEmptyState, migrate, validateState } from '../js/core/schema.js';
import { addPattern, addWord, splitWordList } from '../js/core/dictionary.js';
import {
  createBackup,
  mergeBackup,
  parseBackup,
  serializeBackup,
} from '../js/core/backup.js';

function sampleDictionary() {
  let state = createEmptyState();
  const ck = addPattern(state, 'ck');
  state = ck.state;
  const at = addPattern(state, 'at');
  state = at.state;
  state = addWord(state, { patternId: ck.pattern.id, text: 'duck', role: 'noun', nounType: 'animal' }).state;
  state = addWord(state, { patternId: at.pattern.id, text: 'cat', role: 'noun', nounType: 'animal' }).state;
  state = addWord(state, { patternId: null, text: 'Ezio', role: 'name' }).state;
  return { state, ck: ck.pattern, at: at.pattern };
}

test('backup round-trips through JSON without losing data', () => {
  const { state } = sampleDictionary();
  const restored = parseBackup(serializeBackup(state));

  assert.equal(restored.patterns.length, 2);
  assert.equal(restored.words.length, 3);
  const duck = restored.words.find((word) => word.text === 'duck');
  assert.equal(duck.role, 'noun');
  assert.equal(duck.nounType, 'animal');
  assert.equal(restored.words.find((word) => word.text === 'Ezio').patternId, null);
});

test('the exported document carries app, format and schemaVersion', () => {
  const { state } = sampleDictionary();
  const backup = createBackup(state);

  assert.equal(backup.app, 'wordsteps');
  assert.equal(backup.format, 'dictionary');
  assert.equal(backup.schemaVersion, 1);
  assert.ok(backup.exportedAt);
  assert.equal(backup.settings, undefined, 'device settings are not exported');
});

test('merging into an empty dictionary adds everything', () => {
  const { state } = sampleDictionary();
  const payload = parseBackup(serializeBackup(state));
  const merged = mergeBackup(createEmptyState(), payload);

  assert.equal(merged.summary.patternsAdded, 2);
  assert.equal(merged.summary.wordsAdded, 3);
  assert.equal(merged.state.words.length, 3);
});

test('merging the same backup twice changes nothing', () => {
  const { state } = sampleDictionary();
  const payload = parseBackup(serializeBackup(state));
  const once = mergeBackup(state, payload);
  const twice = mergeBackup(once.state, payload);

  assert.equal(twice.summary.patternsAdded, 0);
  assert.equal(twice.summary.wordsAdded, 0);
  assert.equal(twice.summary.patternsSkipped, 2);
  assert.equal(twice.summary.wordsSkipped, 3);
  assert.deepEqual(
    twice.state.words.map((word) => word.text).sort(),
    once.state.words.map((word) => word.text).sort(),
  );
});

test('a pattern with a different id but the same name is merged, not duplicated', () => {
  const { state: target, ck } = sampleDictionary();
  // What another device with its own ids would export.
  const payload = {
    schemaVersion: 1,
    patterns: [{ id: 'other-device-id', name: 'CK' }],
    words: [{ id: 'other-word', patternId: 'other-device-id', text: 'clock' }],
  };

  const merged = mergeBackup(target, payload);
  assert.equal(merged.state.patterns.filter((pattern) => pattern.name.toLowerCase() === 'ck').length, 1);
  assert.equal(merged.summary.patternsSkipped, 1);
  assert.ok(merged.summary.skipped.some((entry) => entry.reason === 'same-name'));

  const clock = merged.state.words.find((word) => word.text === 'clock');
  assert.equal(clock.patternId, ck.id, 'the word landed in the existing pattern');
});

test('words already present in a pattern are skipped with a count', () => {
  const { state, ck } = sampleDictionary();
  const payload = parseBackup(serializeBackup(state));
  const incomingDuck = payload.words.find((word) => word.text === 'duck');
  incomingDuck.id = 'incoming-duck';
  incomingDuck.text = 'DUCK';

  const merged = mergeBackup(state, payload);
  assert.equal(merged.summary.wordsAdded, 0);
  assert.equal(merged.state.words.filter((word) => word.text.toLowerCase() === 'duck').length, 1);
  assert.equal(merged.state.words.filter((word) => word.patternId === ck.id).length, 1);
});

test('an incoming word with a missing pattern is reported, not guessed', () => {
  const payload = {
    schemaVersion: 1,
    patterns: [],
    words: [
      {
        id: 'orphan',
        patternId: 'unknown',
        text: 'ghost',
        role: null,
        nounType: null,
      },
    ],
  };

  const merged = mergeBackup(createEmptyState(), payload);
  assert.equal(merged.summary.wordsAdded, 0);
  assert.equal(merged.summary.skipped[0].reason, 'unknown-pattern');
});

test('invalid files are rejected with useful codes', () => {
  assert.throws(() => parseBackup('not json'), (error) => error.code === 'invalid-json');
  assert.throws(() => parseBackup('{"app":"other"}'), (error) => error.code === 'invalid-backup');
  assert.throws(
    () => parseBackup(JSON.stringify({ app: 'wordsteps', format: 'dictionary', schemaVersion: 99, patterns: [], words: [] })),
    (error) => error.code === 'newer-backup',
  );
  assert.throws(
    () =>
      parseBackup(
        JSON.stringify({
          app: 'wordsteps',
          format: 'dictionary',
          schemaVersion: 1,
          patterns: [],
          words: [{ id: 'a', patternId: 'missing', text: 'x' }],
        }),
      ),
    /pattern that is not in the backup/,
  );
});

test('validateState rejects structurally broken documents', () => {
  assert.throws(() => validateState(null), /object/);
  assert.throws(() => validateState({ schemaVersion: 1, patterns: [] }), /words/);
  assert.throws(
    () => validateState({ schemaVersion: 1, patterns: [], words: [{ id: 'w1', patternId: 'nope', text: 'x' }] }),
    /pattern that is not in the file/,
  );
});

test('migrate returns a copy and fills missing settings', () => {
  const original = createEmptyState();
  delete original.settings;
  const migrated = migrate(original);

  assert.notStrictEqual(migrated, original);
  assert.deepEqual(migrated.settings, { lastBackupAt: null, updatedAt: null });
  assert.equal(original.settings, undefined);
});

test('migrate fills tag fields that older documents may not have', () => {
  const original = createEmptyState();
  original.words = [
    { id: 'w1', patternId: null, text: 'Ezio', createdAt: null, updatedAt: null },
  ];

  const migrated = migrate(original);
  assert.equal(migrated.words[0].role, null);
  assert.equal(migrated.words[0].nounType, null);
});

test('splitWordList handles newlines, commas, blanks and multi-word entries', () => {
  assert.deepEqual(splitWordList('cat\nbat\n\nrat'), ['cat', 'bat', 'rat']);
  assert.deepEqual(splitWordList('cat, bat,rat'), ['cat', 'bat', 'rat']);
  assert.deepEqual(splitWordList('  ice cream ,  mama '), ['ice cream', 'mama']);
  assert.deepEqual(splitWordList(''), []);
  assert.deepEqual(splitWordList(null), []);
});
