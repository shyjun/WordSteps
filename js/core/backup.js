/**
 * Backup format, validation and merge rules.
 *
 * The exported JSON is the public contract, independent of how data is stored
 * internally. See README.md ("Backup format") for the documented shape.
 *
 * Merge policy: existing data always wins. Incoming entries that clash are
 * skipped and reported, never silently overwritten or duplicated.
 */

import { SCHEMA_VERSION } from './schema.js';
import { newId, normalizeText, tidyText } from './util.js';

export const BACKUP_APP = 'wordsteps';
export const BACKUP_FORMAT = 'dictionary';
export const BACKUP_FILENAME = 'wordsteps-backup.json';

function fail(code, message) {
  const error = new Error(message);
  error.code = code;
  throw error;
}

/** Build a portable snapshot of the dictionary (device-local settings excluded). */
export function createBackup(state) {
  return {
    app: BACKUP_APP,
    format: BACKUP_FORMAT,
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    patterns: state.patterns.map((pattern) => ({
      id: pattern.id,
      name: pattern.name,
      createdAt: pattern.createdAt ?? null,
      updatedAt: pattern.updatedAt ?? null,
    })),
    words: state.words.map((word) => ({
      id: word.id,
      patternId: word.patternId,
      text: word.text,
      role: word.role ?? null,
      nounType: word.nounType ?? null,
      createdAt: word.createdAt ?? null,
      updatedAt: word.updatedAt ?? null,
    })),
  };
}

export function serializeBackup(state) {
  return `${JSON.stringify(createBackup(state), null, 2)}\n`;
}

/**
 * Parse and validate backup text.
 * Returns a normalised payload: entries always have ids, roles are optional.
 */
export function parseBackup(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    fail('invalid-json', 'That file is not valid JSON.');
  }

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    fail('invalid-backup', 'That file does not look like a WordSteps backup.');
  }
  if (raw.app !== BACKUP_APP || raw.format !== BACKUP_FORMAT) {
    fail('invalid-backup', 'That JSON file is not a WordSteps dictionary backup.');
  }
  if (!Number.isInteger(raw.schemaVersion) || raw.schemaVersion < 1) {
    fail('invalid-backup', 'The backup is missing a valid schemaVersion.');
  }
  if (raw.schemaVersion > SCHEMA_VERSION) {
    fail('newer-backup', 'This backup was created by a newer version of WordSteps.');
  }
  if (!Array.isArray(raw.patterns) || !Array.isArray(raw.words)) {
    fail('invalid-backup', 'The backup is missing its patterns or words list.');
  }

  const patternIds = new Set();
  const patterns = raw.patterns.map((pattern) => {
    if (!pattern || typeof pattern !== 'object') fail('invalid-backup', 'Invalid pattern entry.');
    const name = tidyText(pattern.name);
    if (!name) fail('invalid-backup', 'A pattern in the backup has no name.');
    const id = typeof pattern.id === 'string' && pattern.id ? pattern.id : newId();
    if (patternIds.has(id)) fail('invalid-backup', 'The backup contains duplicate pattern ids.');
    patternIds.add(id);
    return {
      id,
      name,
      createdAt: pattern.createdAt ?? null,
      updatedAt: pattern.updatedAt ?? null,
    };
  });

  const wordIds = new Set();
  const words = raw.words.map((word) => {
    if (!word || typeof word !== 'object') fail('invalid-backup', 'Invalid word entry.');
    const text = tidyText(word.text);
    if (!text) fail('invalid-backup', 'A word in the backup has no text.');
    const id = typeof word.id === 'string' && word.id ? word.id : newId();
    if (wordIds.has(id)) fail('invalid-backup', 'The backup contains duplicate word ids.');
    wordIds.add(id);
    if (word.patternId !== null && !patternIds.has(word.patternId)) {
      fail('invalid-backup', `"${text}" refers to a pattern that is not in the backup.`);
    }
    return {
      id,
      patternId: word.patternId ?? null,
      text,
      role: word.role ?? null,
      nounType: word.nounType ?? null,
      createdAt: word.createdAt ?? null,
      updatedAt: word.updatedAt ?? null,
    };
  });

  return {
    schemaVersion: raw.schemaVersion,
    exportedAt: typeof raw.exportedAt === 'string' ? raw.exportedAt : null,
    patterns,
    words,
  };
}

/**
 * Merge a parsed backup into the current state.
 * Returns { state, summary } where summary is meant to be shown to the parent.
 */
export function mergeBackup(state, payload) {
  const next = structuredClone(state);
  const summary = {
    patternsAdded: 0,
    patternsSkipped: 0,
    wordsAdded: 0,
    wordsSkipped: 0,
    skipped: [],
  };

  const patternsById = new Map(next.patterns.map((pattern) => [pattern.id, pattern]));
  const patternsByName = new Map(next.patterns.map((pattern) => [normalizeText(pattern.name), pattern]));

  // Maps ids from the file onto ids in this device's dictionary.
  const idRemap = new Map();
  const usedIds = new Set(patternsById.keys());

  for (const incoming of payload.patterns) {
    const byId = patternsById.get(incoming.id);
    const byName = patternsByName.get(normalizeText(incoming.name));

    if (byId) {
      idRemap.set(incoming.id, byId.id);
      summary.patternsSkipped += 1;
      continue;
    }

    if (byName) {
      idRemap.set(incoming.id, byName.id);
      summary.patternsSkipped += 1;
      summary.skipped.push({
        kind: 'pattern',
        text: incoming.name,
        reason: 'same-name',
        message: `Pattern "${incoming.name}" already exists; merged into it.`,
      });
      continue;
    }

    const id = usedIds.has(incoming.id) ? newId() : incoming.id;
    usedIds.add(id);
    const pattern = {
      id,
      name: incoming.name,
      createdAt: incoming.createdAt ?? new Date().toISOString(),
      updatedAt: incoming.updatedAt ?? new Date().toISOString(),
    };
    next.patterns.push(pattern);
    patternsById.set(id, pattern);
    patternsByName.set(normalizeText(pattern.name), pattern);
    idRemap.set(incoming.id, id);
    summary.patternsAdded += 1;
  }

  next.patterns.sort((a, b) => a.name.localeCompare(b.name));

  const usedWordIds = new Set(next.words.map((word) => word.id));

  for (const incoming of payload.words) {
    const patternId = incoming.patternId === null ? null : idRemap.get(incoming.patternId);

    if (incoming.patternId !== null && !patternId) {
      summary.wordsSkipped += 1;
      summary.skipped.push({
        kind: 'word',
        text: incoming.text,
        reason: 'unknown-pattern',
        message: `"${incoming.text}" was skipped: its pattern is missing from this device and the file.`,
      });
      continue;
    }

    const clash = next.words.find(
      (word) =>
        word.patternId === patternId && normalizeText(word.text) === normalizeText(incoming.text),
    );
    if (clash) {
      summary.wordsSkipped += 1;
      continue;
    }

    const id = usedWordIds.has(incoming.id) ? newId() : incoming.id;
    usedWordIds.add(id);
    next.words.push({
      id,
      patternId,
      text: incoming.text,
      role: incoming.role ?? null,
      nounType: incoming.nounType ?? null,
      createdAt: incoming.createdAt ?? new Date().toISOString(),
      updatedAt: incoming.updatedAt ?? new Date().toISOString(),
    });
    summary.wordsAdded += 1;
  }

  next.settings = { ...next.settings, updatedAt: new Date().toISOString() };
  return { state: next, summary };
}
