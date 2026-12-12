/**
 * Word dictation rules: which words are available, and how a set is picked.
 * Pure and RNG-injectable so the selection can be tested without flakiness.
 */

import { normalizeText } from './util.js';

/**
 * Words available for an exercise.
 * `patternId === null` means the whole dictionary: every pattern plus Special
 * Words, de-duplicated by spelling (the same word may legitimately exist in two
 * lists, but dictating it twice in one exercise is pointless).
 *
 * `addedWithinDays` narrows the pool to words whose `createdAt` falls inside
 * that many days before `now`. Words without a usable timestamp are left out,
 * because their age is unknown. `now` is injectable for deterministic tests.
 *
 * `recentCount` instead takes the last N words in stored added order. Dates are
 * ignored, so the latest batch still works weeks after it was entered. For the
 * whole dictionary this is applied after duplicate spellings are removed, so N
 * means N different words.
 */
export function wordsForDictation(
  state,
  patternId = null,
  { addedWithinDays = null, recentCount = null, now = Date.now() } = {},
) {
  let pool = patternId !== null
    ? state.words.filter((word) => word.patternId === patternId)
    : state.words;

  if (addedWithinDays !== null && addedWithinDays !== undefined) {
    const days = Number(addedWithinDays);
    if (!Number.isFinite(days) || days <= 0) return [];

    const cutoff = now - days * 24 * 60 * 60 * 1000;
    pool = pool.filter((word) => {
      const created = Date.parse(word.createdAt ?? '');
      return Number.isFinite(created) && created >= cutoff;
    });
  }

  if (patternId === null) {
    const seen = new Set();
    pool = pool.filter((word) => {
      const key = normalizeText(word.text);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  if (recentCount !== null && recentCount !== undefined) {
    const wanted = Number(recentCount);
    if (!Number.isInteger(wanted) || wanted <= 0) return [];
    pool = pool.slice(-wanted);
  }

  return pool;
}

/**
 * Pick `count` distinct words at random. Partial Fisher-Yates: no repeats, no
 * bias, and the input array is left untouched. If fewer words exist than were
 * asked for, every available word is returned.
 */
export function pickRandomWords(words, count, rng = Math.random) {
  const pool = [...words];
  const wanted = Number.isFinite(count) ? Math.floor(count) : 0;
  const take = Math.max(0, Math.min(wanted, pool.length));

  for (let i = 0; i < take; i += 1) {
    const j = i + Math.floor(rng() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, take);
}

/** Human label for where an exercise's words come from. */
export function dictationSourceLabel(
  state,
  patternId = null,
  addedWithinDays = null,
  recentCount = null,
) {
  if (recentCount !== null && recentCount !== undefined) {
    const count = Number(recentCount);
    if (!Number.isInteger(count) || count <= 0) return 'Latest words';
    return count === 1 ? 'The last word added' : `The last ${count} words added`;
  }
  if (addedWithinDays !== null && addedWithinDays !== undefined) {
    const days = Number(addedWithinDays);
    return `Words added in the last ${days === 1 ? 'day' : `${days} days`}`;
  }
  if (patternId === null) return 'All words';
  return state.patterns.find((pattern) => pattern.id === patternId)?.name ?? 'Deleted pattern';
}
