/**
 * The single write path for app data.
 *
 * The saved document now holds several child profiles. UI code still sees the
 * active child's dictionary through `getState()`, so dictionary, dictation and
 * sentence modules do not need to know which child is selected.
 *
 * If the write fails, in-memory state is left untouched, so a screen can report
 * an error instead of pretending the change was saved.
 */

import { readState, writeState } from './db.js';
import { createEmptyState } from '../core/schema.js';
import { createStarterDictionary } from '../core/starter-words.js';
import {
  activeChild,
  addChild as addChildToProfiles,
  createProfilesState,
  deleteChild as deleteChildFromProfiles,
  migrateProfiles,
  selectChild,
  setActiveDictionary,
  updateChild as updateChildInProfiles,
  validateProfiles,
} from '../core/profiles.js';
import { nowIso } from '../core/util.js';

let root = null;
let state = null;
let pending = Promise.resolve();
const listeners = new Set();

function emit() {
  for (const listener of listeners) {
    try {
      listener(state);
    } catch (error) {
      console.error('State listener failed', error);
    }
  }
}

function activeDictionary(rootState) {
  return activeChild(rootState)?.dictionary ?? createEmptyState();
}

function enqueue(run) {
  const result = pending.then(run);
  pending = result.catch(() => {});
  return result;
}

function publish(nextRoot) {
  root = nextRoot;
  state = activeDictionary(root);
  return state;
}

export function getState() {
  if (!state) throw new Error('Storage is not ready yet.');
  return state;
}

/** The full profiles document: children plus the active child id. */
export function getProfiles() {
  if (!root) throw new Error('Storage is not ready yet.');
  return root;
}

export function getChildren() {
  return getProfiles().children;
}

export function getActiveChild() {
  return activeChild(getProfiles());
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Load the saved document, migrating an old single dictionary if needed. */
export async function init() {
  const saved = await readState();
  if (saved) {
    root = migrateProfiles(saved);
    // Persist the one-time upgrade so the generated child id is stable.
    if (!Array.isArray(saved.children) || saved.schemaVersion !== root.schemaVersion) {
      await writeState(root);
    }
  } else {
    root = createProfilesState();
    await writeState(root);
  }

  state = activeDictionary(root);
  emit();
  return state;
}

/**
 * Apply a dictionary mutation and persist it.
 *
 * The mutator receives the active child's dictionary and returns either a new
 * dictionary or an object containing `{ state, ... }` (as core functions do).
 */
export function transact(mutator) {
  return enqueue(async () => {
    const outcome = mutator(getState());
    const nextState = outcome && typeof outcome === 'object' && 'state' in outcome
      ? outcome.state
      : outcome;

    if (!nextState || typeof nextState !== 'object') {
      throw new Error('A dictionary change must produce a new state.');
    }

    const nextRoot = setActiveDictionary(root, nextState);
    await writeState(nextRoot);
    publish(nextRoot);
    emit();
    return outcome;
  });
}

/** Switch to another child and make that dictionary active. */
export function switchChild(childId) {
  return enqueue(async () => {
    const { state: nextRoot, child } = selectChild(root, childId);
    await writeState(nextRoot);
    publish(nextRoot);
    emit();
    return child;
  });
}

/** Create a child and make it active. `starterWords` seeds the basic list. */
export function createChild({ name, grade = null, starterWords = false }) {
  return enqueue(async () => {
    const { state: nextRoot, child } = addChildToProfiles(root, { name, grade, starterWords });
    await writeState(nextRoot);
    publish(nextRoot);
    emit();
    return child;
  });
}

/**
 * Fill an empty active dictionary with the starter words.
 *
 * Only used from the empty state, so it refuses to overwrite real words. The
 * existing backup timestamp is kept: the list change is not a new backup.
 */
export function addStarterWords() {
  return enqueue(async () => {
    if (!getActiveChild()) throw new Error('Add a child first.');

    const current = getState();
    if (current.words.length > 0 || current.patterns.length > 0) {
      throw new Error('This dictionary already has words.');
    }

    const starter = createStarterDictionary();
    const dictionary = {
      ...starter,
      settings: {
        ...starter.settings,
        lastBackupAt: current.settings?.lastBackupAt ?? null,
      },
    };

    const nextRoot = setActiveDictionary(root, dictionary);
    await writeState(nextRoot);
    publish(nextRoot);
    emit();
    return dictionary;
  });
}

/** Rename a child or change their optional grade. */
export function updateChild(childId, patch) {
  return enqueue(async () => {
    const { state: nextRoot, child } = updateChildInProfiles(root, childId, patch);
    await writeState(nextRoot);
    publish(nextRoot);
    emit();
    return child;
  });
}

/** Delete a child and all of their words. */
export function removeChild(childId) {
  return enqueue(async () => {
    const { state: nextRoot, deleted } = deleteChildFromProfiles(root, childId);
    await writeState(nextRoot);
    publish(nextRoot);
    emit();
    return deleted;
  });
}

/** Replace the whole profiles document (used by all-child backup restore). */
export function replaceProfiles(nextRoot) {
  return enqueue(async () => {
    const validated = validateProfiles(nextRoot);
    await writeState(validated);
    publish(validated);
    emit();
    return validated;
  });
}

/** Record a successful all-child backup on every child's settings. */
export function markBackupCompleted(timestamp = nowIso()) {
  return enqueue(async () => {
    const nextRoot = structuredClone(root);
    for (const child of nextRoot.children) {
      child.dictionary.settings = {
        ...child.dictionary.settings,
        lastBackupAt: timestamp,
        updatedAt: timestamp,
      };
    }
    await writeState(nextRoot);
    publish(nextRoot);
    emit();
    return timestamp;
  });
}
