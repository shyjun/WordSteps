/**
 * Pure dictionary rules.
 *
 * Every function takes the current state and returns a new state. No storage,
 * no DOM, no side effects - which makes the rules straightforward to test.
 * Errors thrown here are meant for the UI: they carry a stable `code` and a
 * human-readable `message`.
 */

import { SCHEMA_VERSION, ROLES, NOUN_TYPES, PRONOUN_TYPES } from './schema.js';
import { newId, normalizeText, tidyText, nowIso } from './util.js';

function fail(code, message) {
  const error = new Error(message);
  error.code = code;
  throw error;
}

/** Word roles: null (untagged) or one of ROLES. */
export function normalizeRole(role) {
  if (role === null || role === undefined || role === '') return null;
  if (!ROLES.includes(role)) fail('invalid-role', 'Unknown word role.');
  return role;
}

/**
 * Subtype for roles that have one. Stored in the `nounType` field for
 * compatibility: noun kinds for nouns, subject/object for pronouns.
 */
export function normalizeNounType(role, nounType) {
  if (role !== 'noun' && role !== 'pronoun') return null;
  if (nounType === null || nounType === undefined || nounType === '') return null;
  const allowed = role === 'noun' ? NOUN_TYPES : PRONOUN_TYPES;
  if (!allowed.includes(nounType)) fail('invalid-noun-type', 'Unknown word subtype.');
  return nounType;
}

function requireName(name) {
  const tidy = tidyText(name);
  if (!tidy) fail('missing-name', 'Enter a name.');
  return tidy;
}

function requirePattern(state, patternId) {
  const pattern = state.patterns.find((entry) => entry.id === patternId);
  if (!pattern) fail('pattern-not-found', 'That pattern no longer exists.');
  return pattern;
}

function wordsInPattern(state, patternId) {
  return state.words.filter((word) => word.patternId === patternId);
}

function assertUniqueWord(state, { patternId, text, excludeId = null }) {
  const wanted = normalizeText(text);
  const clash = state.words.find(
    (word) =>
      word.id !== excludeId &&
      word.patternId === patternId &&
      normalizeText(word.text) === wanted,
  );
  if (clash) fail('duplicate-word', `"${tidyText(text)}" is already in this list.`);
}

function assertUniquePatternName(state, name, excludeId = null) {
  const wanted = normalizeText(name);
  const clash = state.patterns.find(
    (pattern) => pattern.id !== excludeId && normalizeText(pattern.name) === wanted,
  );
  if (clash) fail('duplicate-pattern', `A pattern called "${clash.name}" already exists.`);
}

/* -------------------------------------------------------------------------- */
/* Input parsing                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Split a pasted list into words. One per line or comma-separated, so
 * "cat, bat\nrat" and "cat bat" (inside one line) behave differently by design:
 * only newlines and commas separate entries, which keeps "ice cream" intact.
 */
export function splitWordList(text) {
  return String(text ?? '')
    .split(/[\n,]+/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

/**
 * Parse a plain-text word file. Every non-empty line (or comma-separated
 * entry) is a word; blank lines are ignored and repeated spellings are skipped
 * case-insensitively. The first spelling wins, so the parent's casing is kept.
 */
export function parseWordList(text) {
  const entries = splitWordList(String(text ?? '').replace(/^\uFEFF/, ''));
  const words = [];
  const duplicates = [];
  const seen = new Set();

  for (const entry of entries) {
    const value = tidyText(entry);
    const key = normalizeText(value);
    if (!key) continue;
    if (seen.has(key)) {
      duplicates.push(value);
      continue;
    }
    seen.add(key);
    words.push(value);
  }

  return { words, duplicates, total: entries.length };
}

/* -------------------------------------------------------------------------- */
/* Patterns                                                                    */
/* -------------------------------------------------------------------------- */

export function addPattern(state, name) {
  const tidy = requireName(name);
  assertUniquePatternName(state, tidy);

  const next = structuredClone(state);
  const timestamp = nowIso();
  const pattern = { id: newId(), name: tidy, createdAt: timestamp, updatedAt: timestamp };
  next.patterns.push(pattern);
  next.patterns.sort((a, b) => a.name.localeCompare(b.name));
  return { state: touch(next, timestamp), pattern };
}

export function renamePattern(state, patternId, name) {
  const tidy = requireName(name);
  requirePattern(state, patternId);
  assertUniquePatternName(state, tidy, patternId);

  const next = structuredClone(state);
  const pattern = next.patterns.find((entry) => entry.id === patternId);
  pattern.name = tidy;
  pattern.updatedAt = nowIso();
  next.patterns.sort((a, b) => a.name.localeCompare(b.name));
  return { state: touch(next, pattern.updatedAt) };
}

/** Deleting a pattern deletes the words inside it, and only those. */
export function deletePattern(state, patternId) {
  requirePattern(state, patternId);
  const next = structuredClone(state);
  next.patterns = next.patterns.filter((pattern) => pattern.id !== patternId);
  next.words = next.words.filter((word) => word.patternId !== patternId);
  return { state: touch(next, nowIso()) };
}

/* -------------------------------------------------------------------------- */
/* Words                                                                       */
/* -------------------------------------------------------------------------- */

export function addWord(state, { patternId = null, text, role = null, nounType = null }) {
  const value = tidyText(text);
  if (!value) fail('missing-text', 'Enter a word.');

  if (patternId !== null) requirePattern(state, patternId);
  const normalizedRole = normalizeRole(role);
  const normalizedNounType = normalizeNounType(normalizedRole, nounType);
  assertUniqueWord(state, { patternId, text: value });

  const next = structuredClone(state);
  const timestamp = nowIso();
  const word = {
    id: newId(),
    patternId,
    text: value,
    role: normalizedRole,
    nounType: normalizedNounType,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  next.words.push(word);
  return { state: touch(next, timestamp), word };
}

/**
 * Add several words at once (the parent pastes a list).
 * Duplicates and blank lines are skipped and reported, never thrown.
 */
export function addWords(state, { patternId = null, texts, role = null, nounType = null }) {
  if (patternId !== null) requirePattern(state, patternId);
  const normalizedRole = normalizeRole(role);
  const normalizedNounType = normalizeNounType(normalizedRole, nounType);

  let next = structuredClone(state);
  const added = [];
  const skipped = [];
  const timestamp = nowIso();

  for (const raw of texts) {
    const value = tidyText(raw);
    if (!value) continue;
    const wanted = normalizeText(value);
    const clash = next.words.some(
      (word) => word.patternId === patternId && normalizeText(word.text) === wanted,
    );
    if (clash) {
      skipped.push({ text: value, reason: 'duplicate' });
      continue;
    }
    const word = {
      id: newId(),
      patternId,
      text: value,
      role: normalizedRole,
      nounType: normalizedNounType,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    next.words.push(word);
    added.push(word);
  }

  if (added.length > 0) next = touch(next, timestamp);
  return { state: next, added, skipped };
}

/**
 * Import a whole plain-text word list into one list.
 *
 * A non-empty `patternName` creates that pattern if it does not exist yet, or
 * reuses a matching pattern ignoring case. An empty name imports into the
 * no-pattern "Generic words" list. The input state is never mutated.
 */
export function importWords(state, { texts, patternName = '' }) {
  const parsed = parseWordList(texts);
  if (parsed.words.length === 0) fail('no-words', 'No words found in that text.');

  const name = tidyText(patternName);
  let next = state;
  let pattern = null;
  let patternCreated = false;

  if (name) {
    pattern = next.patterns.find(
      (entry) => normalizeText(entry.name) === normalizeText(name),
    ) ?? null;

    if (!pattern) {
      const created = addPattern(next, name);
      next = created.state;
      pattern = created.pattern;
      patternCreated = true;
    }
  }

  const result = addWords(next, {
    patternId: pattern?.id ?? null,
    texts: parsed.words,
  });

  return {
    state: result.state,
    pattern,
    patternCreated,
    total: parsed.total,
    unique: parsed.words.length,
    duplicatesInFile: parsed.duplicates.length,
    added: result.added.length,
    alreadyPresent: result.skipped.length,
  };
}

export function updateWord(state, wordId, patch) {
  const existing = state.words.find((word) => word.id === wordId);
  if (!existing) fail('word-not-found', 'That word no longer exists.');

  const text = patch.text === undefined ? existing.text : tidyText(patch.text);
  if (!text) fail('missing-text', 'Enter a word.');

  const patternId = patch.patternId === undefined ? existing.patternId : (patch.patternId ?? null);
  if (patternId !== null) requirePattern(state, patternId);

  const role = patch.role === undefined ? existing.role : normalizeRole(patch.role);
  const nounType =
    patch.nounType === undefined && patch.role === undefined
      ? existing.nounType
      : normalizeNounType(role, patch.nounType === undefined ? existing.nounType : patch.nounType);

  assertUniqueWord(state, { patternId, text, excludeId: wordId });

  const next = structuredClone(state);
  const word = next.words.find((entry) => entry.id === wordId);
  word.text = text;
  word.patternId = patternId;
  word.role = role;
  word.nounType = normalizeNounType(role, nounType);
  word.updatedAt = nowIso();
  return { state: touch(next, word.updatedAt), word };
}

export function deleteWord(state, wordId) {
  if (!state.words.some((word) => word.id === wordId)) {
    fail('word-not-found', 'That word no longer exists.');
  }
  const next = structuredClone(state);
  next.words = next.words.filter((word) => word.id !== wordId);
  return { state: touch(next, nowIso()) };
}

/* -------------------------------------------------------------------------- */
/* Queries                                                                     */
/* -------------------------------------------------------------------------- */

/** All words in a pattern, or the no-pattern list when patternId is null. */
export function wordsIn(state, patternId) {
  return wordsInPattern(state, patternId);
}

const WORD_COLLATOR = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true });

/**
 * Display order for a word list. `added` keeps the teaching order; the
 * alphabetical option returns a sorted copy and never mutates the input or the
 * stored dictionary order.
 */
export function sortWords(words, order = 'added') {
  if (order !== 'alphabetical') return words;
  return [...words].sort((a, b) => WORD_COLLATOR.compare(a.text, b.text));
}

export function findWordById(state, wordId) {
  return state.words.find((word) => word.id === wordId) ?? null;
}

export function patternSummary(state) {
  const counts = new Map();
  for (const word of state.words) {
    counts.set(word.patternId, (counts.get(word.patternId) ?? 0) + 1);
  }
  return state.patterns.map((pattern) => ({
    ...pattern,
    wordCount: counts.get(pattern.id) ?? 0,
  }));
}

export function counts(state) {
  const names = state.words.filter((word) => word.patternId === null && word.role === 'name').length;
  const otherWords = state.words.filter((word) => word.patternId === null && word.role !== 'name').length;
  return {
    patterns: state.patterns.length,
    words: state.words.filter((word) => word.patternId !== null).length,
    names,
    otherWords,
    specialWords: names + otherWords,
  };
}

/** Sentence generation needs tagged vocabulary; show the parent what is missing. */
export function taggedCounts(state) {
  const result = { noun: 0, verb: 0, adjective: 0, name: 0, pronoun: 0, untagged: 0 };
  for (const word of state.words) {
    if (word.role && word.role in result) result[word.role] += 1;
    else result.untagged += 1;
  }
  return result;
}

/* -------------------------------------------------------------------------- */

function touch(state, timestamp) {
  state.schemaVersion = SCHEMA_VERSION;
  state.settings = { ...state.settings, updatedAt: timestamp };
  return state;
}
