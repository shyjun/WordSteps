/**
 * Multiple children (learner profiles) above the single-dictionary model.
 *
 * The app document is one record:
 *   { schemaVersion: 2, activeChildId, children: [...] }
 *
 * Each child owns the existing dictionary document shape:
 *   { schemaVersion: 1, name?, patterns, words, settings }
 *
 * Keeping each dictionary untouched means the dictionary, dictation and
 * sentence logic continue to work on the active child's state. This module is
 * pure: it clones and returns new objects, never writes storage or the DOM.
 */

import { createEmptyState, migrate } from './schema.js';
import { createStarterDictionary } from './starter-words.js';
import { newId, normalizeText, nowIso, tidyText } from './util.js';

export const PROFILES_SCHEMA_VERSION = 2;
export const DEFAULT_CHILD_NAME = 'My child';

function fail(code, message) {
  const error = new Error(message);
  error.code = code;
  throw error;
}

function normalizeGrade(grade) {
  const value = tidyText(grade);
  return value || null;
}

function assertUniqueName(children, name, excludeId = null) {
  const wanted = normalizeText(name);
  const clash = children.find(
    (child) => child.id !== excludeId && normalizeText(child.name) === wanted,
  );
  if (clash) fail('duplicate-child', `A child called "${clash.name}" already exists.`);
}

export function createProfilesState() {
  return {
    schemaVersion: PROFILES_SCHEMA_VERSION,
    activeChildId: null,
    children: [],
  };
}

/** Build a child record from a name, grade and dictionary document. */
export function createChildRecord({
  name,
  grade = null,
  dictionary = createEmptyState(),
  id = newId(),
  createdAt = nowIso(),
  updatedAt = createdAt,
} = {}) {
  const tidyName = tidyText(name);
  if (!tidyName) fail('missing-child-name', 'Enter a name.');

  return {
    id,
    name: tidyName,
    grade: normalizeGrade(grade),
    createdAt,
    updatedAt,
    dictionary: migrate(dictionary),
  };
}

export function activeChild(root) {
  if (!root?.activeChildId) return null;
  return root.children.find((child) => child.id === root.activeChildId) ?? null;
}

export function childById(root, id) {
  return root?.children.find((child) => child.id === id) ?? null;
}

/**
 * Validate and normalise a profiles document. Child dictionaries are migrated
 * through the existing dictionary migration, so old words/settings are kept.
 */
export function validateProfiles(value) {
  const invalid = (message) => fail('invalid-profiles', message);

  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    invalid('WordSteps data must be an object.');
  }
  if (!Number.isInteger(value.schemaVersion)) invalid('Missing schemaVersion.');
  if (value.schemaVersion > PROFILES_SCHEMA_VERSION) {
    invalid('This data was created by a newer version of WordSteps.');
  }
  if (!Array.isArray(value.children)) invalid('children must be an array.');

  const ids = new Set();
  const names = new Set();
  const children = value.children.map((child) => {
    if (!child || typeof child !== 'object' || Array.isArray(child)) {
      invalid('Invalid child entry.');
    }

    const id = typeof child.id === 'string' && child.id ? child.id : newId();
    if (ids.has(id)) invalid('Duplicate child id.');
    ids.add(id);

    const name = tidyText(child.name);
    if (!name) invalid('A child is missing a name.');
    const nameKey = normalizeText(name);
    if (names.has(nameKey)) invalid(`More than one child is called "${name}".`);
    names.add(nameKey);

    let dictionary;
    try {
      dictionary = migrate(child.dictionary);
    } catch (error) {
      invalid(error?.message ?? `The dictionary for "${name}" is invalid.`);
    }

    return {
      id,
      name,
      grade: normalizeGrade(child.grade),
      createdAt: child.createdAt ?? null,
      updatedAt: child.updatedAt ?? null,
      dictionary,
    };
  });

  let activeChildId = value.activeChildId ?? null;
  if (activeChildId !== null && !ids.has(activeChildId)) activeChildId = null;
  if (activeChildId === null && children.length > 0) activeChildId = children[0].id;

  return {
    schemaVersion: PROFILES_SCHEMA_VERSION,
    activeChildId,
    children,
  };
}

/**
 * Bring old single-dictionary data (schemaVersion 1) up to profiles format.
 * Existing data becomes the first child, so no words are lost on upgrade.
 */
export function migrateProfiles(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    fail('invalid-profiles', 'WordSteps could not read the saved data.');
  }

  if (Array.isArray(raw.children)) return validateProfiles(raw);

  if (Array.isArray(raw.patterns) && Array.isArray(raw.words)) {
    const dictionary = migrate(raw);
    const child = createChildRecord({ name: DEFAULT_CHILD_NAME, dictionary });
    return {
      schemaVersion: PROFILES_SCHEMA_VERSION,
      activeChildId: child.id,
      children: [child],
    };
  }

  fail('invalid-profiles', 'WordSteps could not read the saved data.');
}

/**
 * Add a child and make it active.
 *
 * With `starterWords`, the new dictionary begins with the basic starter list
 * so word and sentence practice work immediately. Otherwise it starts empty.
 */
export function addChild(root, { name, grade = null, starterWords = false } = {}) {
  const tidyName = tidyText(name);
  if (!tidyName) fail('missing-child-name', 'Enter a name.');
  assertUniqueName(root.children, tidyName);

  const child = createChildRecord({
    name: tidyName,
    grade,
    dictionary: starterWords ? createStarterDictionary() : createEmptyState(),
  });
  const next = structuredClone(root);
  next.children.push(child);
  next.activeChildId = child.id;
  next.schemaVersion = PROFILES_SCHEMA_VERSION;
  return { state: next, child };
}

/** Rename a child or change their grade. Omitted fields stay as they are. */
export function updateChild(root, childId, patch = {}) {
  const existing = childById(root, childId);
  if (!existing) fail('child-not-found', 'That child no longer exists.');

  const name = patch.name === undefined ? existing.name : tidyText(patch.name);
  if (!name) fail('missing-child-name', 'Enter a name.');
  assertUniqueName(root.children, name, childId);

  const grade = patch.grade === undefined ? existing.grade : normalizeGrade(patch.grade);
  const next = structuredClone(root);
  const child = next.children.find((entry) => entry.id === childId);
  child.name = name;
  child.grade = grade;
  child.updatedAt = nowIso();
  return { state: next, child };
}

/**
 * Delete a child and their whole dictionary. If the active child was deleted,
 * the first remaining child becomes active (or none when the list is empty).
 */
export function deleteChild(root, childId) {
  const existing = childById(root, childId);
  if (!existing) fail('child-not-found', 'That child no longer exists.');

  const next = structuredClone(root);
  next.children = next.children.filter((child) => child.id !== childId);
  if (next.activeChildId === childId) {
    next.activeChildId = next.children[0]?.id ?? null;
  }
  return { state: next, deleted: existing };
}

/** Make an existing child active. */
export function selectChild(root, childId) {
  const child = childById(root, childId);
  if (!child) fail('child-not-found', 'That child no longer exists.');

  const next = structuredClone(root);
  next.activeChildId = childId;
  return { state: next, child };
}

/** Replace the active child's dictionary after a normal dictionary change. */
export function setActiveDictionary(root, dictionary) {
  const active = activeChild(root);
  if (!active) fail('no-active-child', 'Choose a child first.');

  const next = structuredClone(root);
  const child = next.children.find((entry) => entry.id === active.id);
  child.dictionary = migrate(dictionary);
  child.updatedAt = nowIso();
  return next;
}
