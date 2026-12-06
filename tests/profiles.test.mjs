import test from 'node:test';
import assert from 'node:assert/strict';

import { createEmptyState } from '../js/core/schema.js';
import { addPattern, addWord } from '../js/core/dictionary.js';
import {
  DEFAULT_CHILD_NAME,
  activeChild,
  addChild,
  createChildRecord,
  createProfilesState,
  deleteChild,
  migrateProfiles,
  selectChild,
  setActiveDictionary,
  updateChild,
  validateProfiles,
} from '../js/core/profiles.js';

function dictionaryWith(...texts) {
  let state = createEmptyState();
  for (const text of texts) {
    state = addWord(state, { patternId: null, text }).state;
  }
  return state;
}

test('an old single dictionary becomes the first child without losing words', () => {
  let dictionary = createEmptyState();
  const ck = addPattern(dictionary, 'ck');
  dictionary = ck.state;
  dictionary = addWord(dictionary, { patternId: ck.pattern.id, text: 'duck' }).state;
  dictionary = addWord(dictionary, { patternId: null, text: 'Ezio', role: 'name' }).state;
  dictionary = {
    ...dictionary,
    settings: { lastBackupAt: '2026-01-02T03:04:05.000Z', updatedAt: '2026-01-02T03:04:05.000Z' },
  };

  const root = migrateProfiles(dictionary);

  assert.equal(root.schemaVersion, 2);
  assert.equal(root.children.length, 1);
  assert.equal(root.children[0].name, DEFAULT_CHILD_NAME);
  assert.equal(root.activeChildId, root.children[0].id);
  assert.equal(root.children[0].dictionary.words.length, 2);
  assert.equal(root.children[0].dictionary.patterns[0].name, 'ck');
  assert.equal(root.children[0].dictionary.settings.lastBackupAt, '2026-01-02T03:04:05.000Z');
});

test('adding a child gives it an empty dictionary and makes it active', () => {
  let root = createProfilesState();
  const first = addChild(root, { name: '  Aarav ', grade: ' 4th standard ' });
  root = first.state;

  const second = addChild(root, { name: 'Diya' });
  root = second.state;

  assert.equal(root.children.length, 2);
  assert.equal(root.children[0].name, 'Aarav');
  assert.equal(root.children[0].grade, '4th standard');
  assert.equal(root.activeChildId, second.child.id);
  assert.equal(activeChild(root).name, 'Diya');
  assert.equal(activeChild(root).dictionary.words.length, 0);
});

test('child names are unique ignoring case and spacing', () => {
  const { state } = addChild(createProfilesState(), { name: 'Aarav' });
  assert.throws(() => addChild(state, { name: '  AARAV ' }), /already exists/);

  const renamed = addChild(state, { name: 'Diya' });
  assert.throws(
    () => updateChild(renamed.state, renamed.child.id, { name: 'aarav' }),
    /already exists/,
  );
});

test('renaming a child keeps their dictionary', () => {
  let root = addChild(createProfilesState(), { name: 'Aarav' }).state;
  const child = activeChild(root);
  root = setActiveDictionary(root, dictionaryWith('cat', 'hat'));

  const updated = updateChild(root, child.id, { name: 'Aarav S', grade: '4' });

  assert.equal(updated.child.name, 'Aarav S');
  assert.equal(updated.child.grade, '4');
  assert.equal(updated.child.dictionary.words.length, 2);
});

test('each child keeps a separate dictionary', () => {
  let root = createProfilesState();
  const first = addChild(root, { name: 'Aarav' });
  root = first.state;
  root = setActiveDictionary(root, dictionaryWith('cat', 'hat'));

  const second = addChild(root, { name: 'Diya' });
  root = second.state;
  root = setActiveDictionary(root, dictionaryWith('dog'));

  const aarav = root.children.find((child) => child.name === 'Aarav');
  const diya = root.children.find((child) => child.name === 'Diya');
  assert.deepEqual(aarav.dictionary.words.map((word) => word.text), ['cat', 'hat']);
  assert.deepEqual(diya.dictionary.words.map((word) => word.text), ['dog']);
});

test('deleting the active child selects the next one', () => {
  let root = createProfilesState();
  const first = addChild(root, { name: 'Aarav' });
  root = first.state;
  const second = addChild(root, { name: 'Diya' });
  root = second.state;

  const result = deleteChild(root, second.child.id);

  assert.equal(result.state.children.length, 1);
  assert.equal(result.state.activeChildId, first.child.id);
  assert.equal(result.deleted.name, 'Diya');
});

test('deleting the last child leaves the picker empty', () => {
  const { state, child } = addChild(createProfilesState(), { name: 'Aarav' });
  const result = deleteChild(state, child.id);

  assert.equal(result.state.children.length, 0);
  assert.equal(result.state.activeChildId, null);
});

test('selecting a missing child is rejected', () => {
  const root = createProfilesState();
  assert.throws(() => selectChild(root, 'missing'), /no longer exists/);
});

test('profiles validation rejects duplicate child names', () => {
  const child = createChildRecord({ name: 'Aarav' });
  assert.throws(
    () => validateProfiles({ schemaVersion: 2, activeChildId: child.id, children: [child, { ...child, id: 'other' }] }),
    /More than one child/,
  );
});

test('a child needs a name', () => {
  assert.throws(() => createChildRecord({ name: '  ' }), /Enter a name/);
});

test('the same spelling can exist in two children without clashing', () => {
  let root = createProfilesState();
  const first = addChild(root, { name: 'Aarav' });
  root = first.state;
  root = setActiveDictionary(root, dictionaryWith('cat'));

  const second = addChild(root, { name: 'Diya' });
  root = second.state;
  root = setActiveDictionary(root, dictionaryWith('cat'));

  assert.deepEqual(root.children.map((child) => child.dictionary.words.map((word) => word.text)), [
    ['cat'],
    ['cat'],
  ]);
});
