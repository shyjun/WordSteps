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
 */
export function wordsForDictation(state, patternId = null) {
  if (patternId !== null) {
    return state.words.filter((word) => word.patternId === patternId);
  }

  const seen = new Set();
  return state.words.filter((word) => {
    const key = normalizeText(word.text);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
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
export function dictationSourceLabel(state, patternId) {
  if (patternId === null) return 'All words';
  return state.patterns.find((pattern) => pattern.id === patternId)?.name ?? 'Deleted pattern';
}
