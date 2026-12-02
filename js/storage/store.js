/**
 * The single write path for dictionary data.
 *
 * UI code never touches IndexedDB. It calls `transact()` with a pure function
 * from js/core/, and this module persists the result before publishing it to
 * subscribers. If the write fails, in-memory state is left untouched, so the
 * screen can report an error instead of pretending the change was saved.
 */

import { readState, writeState } from './db.js';
import { createEmptyState, migrate } from '../core/schema.js';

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

export function getState() {
  if (!state) throw new Error('Storage is not ready yet.');
  return state;
}

export function isReady() {
  return state !== null;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Load the saved document, creating it on first run. */
export async function init() {
  const saved = await readState();
  if (saved) {
    state = migrate(saved);
  } else {
    state = createEmptyState();
    await writeState(state);
  }
  emit();
  return state;
}

/**
 * Apply a mutation and persist it.
 *
 * The mutator receives the current state and returns either a new state or an
 * object containing `{ state, ... }` (as the core functions do). The mutator's
 * return value is passed back to the caller.
 *
 * Mutations are queued so two fast clicks cannot interleave read/write pairs.
 */
export function transact(mutator) {
  const run = pending.then(async () => {
    const outcome = mutator(getState());
    const nextState = outcome && typeof outcome === 'object' && 'state' in outcome
      ? outcome.state
      : outcome;

    if (!nextState || typeof nextState !== 'object') {
      throw new Error('A dictionary change must produce a new state.');
    }

    await writeState(nextState);
    state = nextState;
    emit();
    return outcome;
  });

  pending = run.catch(() => {});
  return run;
}

/** Replace state wholesale (used by backup restore after merge). */
export function replace(nextState) {
  return transact(() => nextState);
}
