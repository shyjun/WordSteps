/**
 * Automatic word typing for sentence dictation.
 *
 * Parents add plain words; this module works out whether a word is an animal,
 * food, drink, person, place, thing, action, or describing word. Manual
 * `role`/`nounType` values on a word still win, so old tags keep working.
 *
 * The vocabulary comes from js/core/lexicon.js (generated from WordNet plus
 * curated early-learner words). Unknown or ambiguous words return null and are
 * simply left out of sentence dictation; they remain available for word
 * dictation.
 */

import { LEXICON } from './lexicon.js';
import { normalizeText } from './util.js';

/* -------------------------------------------------------------------------- */
/* Curated rules                                                               */
/* -------------------------------------------------------------------------- */

// Function words and other words that must never fill a sentence slot.
const CLOSED = new Set(
  `
  a an the and or but if so because as than then that this these those there here
  of in on at to for by with from into onto over under up down out off about after before
  is are am was were be been being do does did done
  can could will would shall should may might must
  not no yes too yet very just only
  my your his its our their
  what who whom whose which when where why how
  one two three four five six seven eight nine ten
  `
    .trim()
    .split(/\s+/),
);

const PRONOUNS = new Map([
  ['i', 'subject'],
  ['you', 'subject'],
  ['he', 'subject'],
  ['she', 'subject'],
  ['it', 'subject'],
  ['we', 'subject'],
  ['they', 'subject'],
  ['me', 'object'],
  ['him', 'object'],
  ['her', 'object'],
  ['us', 'object'],
  ['them', 'object'],
]);

// Common first names. Kept small and deliberately avoids words that are also
// ordinary vocabulary (Mark, Bill, Grace, Will...).
const NAMES = new Set(
  `
  nancy george dan ned pam emma olivia noah liam ava sophia mia jackson lucas
  mason logan ethan aiden harper evelyn abigail ella chloe
  `
    .trim()
    .split(/\s+/),
);

// A deliberately conservative set of action words that read naturally in
// frames such as "The cat can ___" and "Come here and ___".
const SAFE_ACTIONS = new Set(
  `
  play run jump sit stand sleep swim walk hop skip dance sing read write draw
  paint colour color cook eat drink see look listen smile laugh cry talk speak
  come go climb ride drive fly
  `
    .trim()
    .split(/\s+/),
);

// Base forms for common irregular verbs, used by "can ___" frames and by
// classification of past-tense spellings.
const IRREGULAR_VERBS = new Map(
  Object.entries({
    ran: 'run',
    got: 'get',
    had: 'have',
    has: 'have',
    met: 'meet',
    froze: 'freeze',
    saw: 'see',
    ate: 'eat',
    drank: 'drink',
    made: 'make',
    went: 'go',
    came: 'come',
    sat: 'sit',
    stood: 'stand',
    slept: 'sleep',
    spoke: 'speak',
    spun: 'spin',
    spat: 'spit',
    won: 'win',
    fed: 'feed',
    fell: 'fall',
    flew: 'fly',
    threw: 'throw',
    caught: 'catch',
    bought: 'buy',
    thought: 'think',
    brought: 'bring',
    found: 'find',
    told: 'tell',
    said: 'say',
    kept: 'keep',
    left: 'leave',
    felt: 'feel',
    knew: 'know',
    grew: 'grow',
    drew: 'draw',
    swam: 'swim',
    swung: 'swing',
    hid: 'hide',
    rode: 'ride',
    drove: 'drive',
    woke: 'wake',
    broke: 'break',
    chose: 'choose',
    dug: 'dig',
    hung: 'hang',
    lit: 'light',
    rang: 'ring',
    sang: 'sing',
    sank: 'sink',
  }),
);

const IRREGULAR_PLURALS = new Map(
  Object.entries({
    children: 'child',
    men: 'man',
    women: 'woman',
    people: 'person',
    mice: 'mouse',
    feet: 'foot',
    teeth: 'tooth',
    geese: 'goose',
    sheep: 'sheep',
    fish: 'fish',
    deer: 'deer',
    oxen: 'ox',
    leaves: 'leaf',
    knives: 'knife',
    wolves: 'wolf',
    shelves: 'shelf',
    loaves: 'loaf',
    halves: 'half',
    wives: 'wife',
    lives: 'life',
  }),
);

/* -------------------------------------------------------------------------- */
/* Lexicon index                                                               */
/* -------------------------------------------------------------------------- */

const WORDS = new Map();

function addGroup(text, role, nounType = null) {
  for (const raw of text.trim().split(/\s+/)) {
    if (!raw) continue;
    const word = raw.replace(/_/g, ' ');
    if (!WORDS.has(word)) WORDS.set(word, { role, nounType });
  }
}

addGroup(LEXICON.animal, 'noun', 'animal');
addGroup(LEXICON.food, 'noun', 'food');
addGroup(LEXICON.drink, 'noun', 'drink');
addGroup(LEXICON.person, 'noun', 'person');
addGroup(LEXICON.place, 'noun', 'place');
addGroup(LEXICON.object, 'noun', 'object');
addGroup(LEXICON.verb, 'verb');
addGroup(LEXICON.adjective, 'adjective');

/* -------------------------------------------------------------------------- */
/* Classification                                                              */
/* -------------------------------------------------------------------------- */

const cache = new Map();

function lookup(word) {
  return WORDS.get(word) ?? null;
}

function isNounWord(word) {
  return lookup(word)?.role === 'noun';
}

function candidatesFor(word) {
  const out = [];
  const add = (value) => {
    if (value && value !== word && value.length > 0 && !out.includes(value)) out.push(value);
  };

  if (word.endsWith('ies') && word.length > 3) add(`${word.slice(0, -3)}y`);
  if (word.endsWith('ves') && word.length > 3) {
    add(`${word.slice(0, -3)}f`);
    add(`${word.slice(0, -3)}fe`);
  }
  if (word.endsWith('es') && word.length > 2) add(word.slice(0, -2));
  if (
    word.endsWith('s') &&
    !word.endsWith('ss') &&
    !word.endsWith('us') &&
    !word.endsWith('is') &&
    word.length > 2
  ) {
    add(word.slice(0, -1));
  }

  if (word.endsWith('ied') && word.length > 4) add(`${word.slice(0, -3)}y`);
  if (word.endsWith('ed') && word.length > 3) {
    add(word.slice(0, -2));
    add(word.slice(0, -1));
    const stem = word.slice(0, -2);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) add(stem.slice(0, -1));
  }
  if (word.endsWith('ing') && word.length > 4) {
    add(word.slice(0, -3));
    add(`${word.slice(0, -3)}e`);
    const stem = word.slice(0, -3);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) add(stem.slice(0, -1));
  }

  if (word.endsWith('ier') && word.length > 4) add(`${word.slice(0, -3)}y`);
  if (word.endsWith('iest') && word.length > 5) add(`${word.slice(0, -4)}y`);
  if (word.endsWith('er') && word.length > 3) {
    add(word.slice(0, -2));
    const stem = word.slice(0, -2);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) add(stem.slice(0, -1));
  }
  if (word.endsWith('est') && word.length > 4) {
    add(word.slice(0, -3));
    const stem = word.slice(0, -3);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) add(stem.slice(0, -1));
  }

  return out;
}

function classify(key) {
  if (NAMES.has(key)) return { role: 'name', nounType: null };
  if (PRONOUNS.has(key)) return { role: 'pronoun', nounType: PRONOUNS.get(key) };
  if (CLOSED.has(key)) return null;

  const irregular = IRREGULAR_VERBS.get(key);
  if (irregular) {
    const base = lookup(irregular);
    if (base?.role === 'verb') return base;
  }

  const plural = IRREGULAR_PLURALS.get(key);
  if (plural) {
    const base = lookup(plural);
    if (base?.role === 'noun') return base;
  }

  const direct = lookup(key);
  if (direct) return direct;

  // A multi-word phrase borrows the type of its final word, so "ice cream"
  // becomes food and "police officer" becomes a person.
  if (key.includes(' ')) {
    const last = key.split(' ').at(-1);
    const guess = classify(last);
    if (guess?.role === 'noun' || guess?.role === 'adjective') return guess;
    return null;
  }

  for (const candidate of candidatesFor(key)) {
    const guess = lookup(candidate);
    if (guess) return guess;
  }

  return null;
}

/**
 * Classify a plain word. Returns `{ role, nounType }` or null when the word is
 * unknown or is a function word that should not fill a sentence slot.
 */
export function classifyWord(text) {
  const key = normalizeText(text);
  if (!key) return null;
  if (cache.has(key)) return cache.get(key);
  const result = classify(key);
  cache.set(key, result);
  return result;
}

/** Manual tags win; otherwise use the automatic classifier. */
export function effectiveTags(word) {
  if (word.role) {
    return { role: word.role, nounType: word.nounType ?? null, source: 'manual' };
  }
  const guess = classifyWord(word.text);
  if (!guess) return { role: null, nounType: null, source: 'unknown' };
  return { ...guess, source: 'auto' };
}

/** True for common action verbs that read safely in "can ___" frames. */
export function isActionVerb(word) {
  const tags = effectiveTags(word);
  if (tags.role !== 'verb') return false;
  if (word.role) return true; // a parent explicitly tagged this word
  const base = verbBaseForm(word.text);
  return SAFE_ACTIONS.has(normalizeText(base)) || SAFE_ACTIONS.has(normalizeText(word.text));
}

/** Base form used after "can": ran -> run, made -> make, plays -> play. */
export function verbBaseForm(text) {
  const key = normalizeText(text);
  if (!key) return '';

  const irregular = IRREGULAR_VERBS.get(key);
  if (irregular) return irregular;

  for (const candidate of candidatesFor(key)) {
    if (lookup(candidate)?.role === 'verb') return candidate;
  }

  if (key.endsWith('ies') && key.length > 3) return `${key.slice(0, -3)}y`;
  if (key.endsWith('es') && key.length > 2) return key.slice(0, -2);
  if (key.endsWith('s') && key.length > 2) return key.slice(0, -1);
  return key;
}

/** True when a noun looks plural, so "grapes" is not written as "a grapes". */
export function isPluralNoun(text) {
  const key = normalizeText(text);
  if (!key) return false;
  if (IRREGULAR_PLURALS.has(key)) return true;

  const word = key.split(' ').at(-1);
  if (!word.endsWith('s') || word.endsWith('ss') || word.endsWith('us') || word.endsWith('is')) {
    return false;
  }

  for (const candidate of candidatesFor(word)) {
    if (isNounWord(candidate)) return true;
  }
  return false;
}
