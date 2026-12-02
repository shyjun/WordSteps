/**
 * Application data model.
 *
 * The whole dictionary is one document:
 *   { schemaVersion, patterns[], words[], settings }
 *
 * Storing one document (instead of several object stores) keeps writes atomic,
 * makes export/import a straight mapping, and keeps schema migrations in plain
 * JavaScript where they can be tested. The data is small: a child's vocabulary
 * is at most a few thousand entries.
 *
 * Words reference a pattern with `patternId`. `patternId: null` means the word
 * is not in a spelling pattern (a name, or another generic word).
 *
 * `role` / `nounType` are optional grammatical tags. Sentence generation only
 * uses words that carry a role, so the app can never build "The mom is on the
 * school." Words without a role are still usable for word dictation.
 */

export const SCHEMA_VERSION = 1;

export const ROLES = ['noun', 'verb', 'adjective', 'name', 'pronoun'];
export const NOUN_TYPES = ['thing', 'animal', 'person', 'place', 'food', 'drink', 'object'];
export const PRONOUN_TYPES = ['subject', 'object'];

export function createEmptyState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    patterns: [],
    words: [],
    settings: {
      lastBackupAt: null,
      updatedAt: null,
    },
  };
}

/**
 * Validate a raw object as a WordSteps state document.
 * Throws an Error with `code = 'invalid-state'` when unusable.
 */
export function validateState(value) {
  const fail = (message) => {
    const error = new Error(message);
    error.code = 'invalid-state';
    throw error;
  };

  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('State must be an object.');
  if (!Number.isInteger(value.schemaVersion)) fail('Missing schemaVersion.');
  if (value.schemaVersion > SCHEMA_VERSION) fail('This data was created by a newer version of WordSteps.');
  if (value.schemaVersion < 1) fail('Unknown schemaVersion.');
  if (!Array.isArray(value.patterns)) fail('patterns must be an array.');
  if (!Array.isArray(value.words)) fail('words must be an array.');

  const patternIds = new Set();
  for (const pattern of value.patterns) {
    if (!pattern || typeof pattern !== 'object') fail('Invalid pattern entry.');
    if (typeof pattern.id !== 'string' || !pattern.id) fail('Pattern is missing an id.');
    if (typeof pattern.name !== 'string' || !pattern.name.trim()) fail('Pattern is missing a name.');
    if (patternIds.has(pattern.id)) fail('Duplicate pattern id.');
    patternIds.add(pattern.id);
  }

  const wordIds = new Set();
  for (const word of value.words) {
    if (!word || typeof word !== 'object') fail('Invalid word entry.');
    if (typeof word.id !== 'string' || !word.id) fail('Word is missing an id.');
    if (typeof word.text !== 'string' || !word.text.trim()) fail('Word is missing text.');
    if (wordIds.has(word.id)) fail('Duplicate word id.');
    wordIds.add(word.id);
    if (word.patternId !== null && !patternIds.has(word.patternId)) {
      fail('A word refers to a pattern that is not in the file.');
    }
  }

  return value;
}

/**
 * Bring an older document up to the current schema.
 * Returns a new object; never mutates the input.
 */
export function migrate(raw) {
  const state = validateState(structuredClone(raw));

  if (state.schemaVersion < SCHEMA_VERSION) {
    // No older versions exist yet. Future migrations chain here, e.g.:
    // if (state.schemaVersion === 1) { ...; state.schemaVersion = 2; }
    state.schemaVersion = SCHEMA_VERSION;
  }

  state.settings = {
    lastBackupAt: state.settings?.lastBackupAt ?? null,
    updatedAt: state.settings?.updatedAt ?? null,
  };

  // Defensive fill: older or hand-edited documents may lack tag fields.
  state.words = state.words.map((word) => ({
    ...word,
    role: word.role ?? null,
    nounType: word.nounType ?? null,
  }));

  return state;
}
