/**
 * Sentence generation.
 *
 * Templates are fixed, grammatical frames. Words only ever fill a slot when
 * their grammar tag (and, for nouns, their kind) matches the slot, so the app
 * cannot produce "The Mom is on the school." Words without tags are ignored
 * rather than guessed at, and when no frame can be filled the caller is told
 * exactly which vocabulary is missing.
 *
 * Grammar words ("the", "is", "on", "can", "has", "I see") live in the
 * templates, not the dictionary. Verbs are only used after "can", so the
 * dictionary can store base forms (run, jump) without conjugation problems.
 * Nouns are assumed to be singular.
 */

import { capitalize } from './util.js';

const SLOTS = {
  animal: {
    label: 'an animal (noun · animal)',
    match: (word) => word.role === 'noun' && word.nounType === 'animal',
  },
  thing: {
    label: 'a thing (noun · thing)',
    match: (word) => word.role === 'noun' && word.nounType === 'thing',
  },
  place: {
    label: 'a place (noun · place)',
    match: (word) => word.role === 'noun' && word.nounType === 'place',
  },
  person: {
    label: 'a name, or a noun · person',
    match: (word) =>
      word.role === 'name' || (word.role === 'noun' && word.nounType === 'person'),
  },
  verb: {
    label: 'a verb',
    match: (word) => word.role === 'verb',
  },
  adjective: {
    label: 'an adjective',
    match: (word) => word.role === 'adjective',
  },
};

export const SENTENCE_TEMPLATES = [
  {
    id: 'animal-on-thing',
    example: 'The cat is on the mat.',
    slots: ['animal', 'thing'],
    build: (w) => `The ${w.animal.text} is on the ${w.thing.text}.`,
  },
  {
    id: 'animal-in-place',
    example: 'The cat is in the park.',
    slots: ['animal', 'place'],
    build: (w) => `The ${w.animal.text} is in the ${w.place.text}.`,
  },
  {
    id: 'animal-can-verb',
    example: 'The duck can swim.',
    slots: ['animal', 'verb'],
    build: (w) => `The ${w.animal.text} can ${w.verb.text}.`,
  },
  {
    id: 'animal-is-adjective',
    example: 'The cat is big.',
    slots: ['animal', 'adjective'],
    build: (w) => `The ${w.animal.text} is ${w.adjective.text}.`,
  },
  {
    id: 'animal-has-thing',
    example: 'The dog has a ball.',
    slots: ['animal', 'thing'],
    build: (w) => `The ${w.animal.text} has ${articleFor(w.thing.text)} ${w.thing.text}.`,
  },
  {
    id: 'see-thing',
    example: 'I see a bag.',
    slots: ['thing'],
    build: (w) => `I see ${articleFor(w.thing.text)} ${w.thing.text}.`,
  },
  {
    id: 'see-animal',
    example: 'I see a cat.',
    slots: ['animal'],
    build: (w) => `I see ${articleFor(w.animal.text)} ${w.animal.text}.`,
  },
  {
    id: 'person-has-thing',
    example: 'Mom has a bag.',
    slots: ['person', 'thing'],
    build: (w) => `${w.person.text} has ${articleFor(w.thing.text)} ${w.thing.text}.`,
  },
  {
    id: 'person-has-adjective-thing',
    example: 'Dad has a red bag.',
    slots: ['person', 'adjective', 'thing'],
    build: (w) =>
      `${w.person.text} has ${articleFor(w.adjective.text)} ${w.adjective.text} ${w.thing.text}.`,
  },
  {
    id: 'person-can-verb',
    example: 'Mom can run.',
    slots: ['person', 'verb'],
    build: (w) => `${w.person.text} can ${w.verb.text}.`,
  },
  {
    id: 'thing-is-adjective',
    example: 'The bag is red.',
    slots: ['thing', 'adjective'],
    build: (w) => `The ${w.thing.text} is ${w.adjective.text}.`,
  },
  {
    id: 'thing-in-place',
    example: 'The ball is in the park.',
    slots: ['thing', 'place'],
    build: (w) => `The ${w.thing.text} is in the ${w.place.text}.`,
  },
];

/**
 * "a" or "an", by sound where a simple rule is not enough.
 * The dictionary is a child's vocabulary: common exceptions are enough here.
 */
export function articleFor(text) {
  const first = String(text ?? '').trim().toLowerCase().split(/\s+/)[0] ?? '';
  if (!first) return 'a';

  const consonantSound = [
    'unicorn',
    'university',
    'uniform',
    'union',
    'unit',
    'user',
    'usual',
    'useful',
    'european',
    'one',
    'ewe',
  ];
  const vowelSound = ['hour', 'honest', 'honour', 'honor', 'heir'];

  if (consonantSound.some((word) => first.startsWith(word))) return 'a';
  if (vowelSound.some((word) => first.startsWith(word))) return 'an';
  return /^[aeiou]/.test(first) ? 'an' : 'a';
}

function candidatesFor(state, slotKey) {
  const slot = SLOTS[slotKey];
  return state.words.filter((word) => slot.match(word));
}

function pick(list, rng) {
  return list[Math.floor(rng() * list.length)];
}

function buildFrom(template, state, rng) {
  const words = {};
  for (const slotKey of template.slots) {
    words[slotKey] = pick(candidatesFor(state, slotKey), rng);
  }
  return { text: capitalize(template.build(words)), templateId: template.id };
}

/**
 * Which frames can be used right now, and what is missing for the others.
 * `viable` is ready to generate; `blocked` is sorted by how few words it needs.
 */
export function sentenceReadiness(state) {
  const checked = SENTENCE_TEMPLATES.map((template) => {
    const missing = template.slots
      .filter((slotKey) => candidatesFor(state, slotKey).length === 0)
      .map((slotKey) => SLOTS[slotKey].label);
    return { template, missing, ready: missing.length === 0 };
  });

  return {
    viable: checked.filter((entry) => entry.ready),
    blocked: checked
      .filter((entry) => !entry.ready)
      .sort((a, b) => a.missing.length - b.missing.length),
  };
}

/** Upper bound on distinct sentences the current vocabulary can produce. */
function uniqueCapacity(state, templates) {
  let total = 0;
  for (const template of templates) {
    let product = 1;
    for (const slotKey of template.slots) {
      product *= candidatesFor(state, slotKey).length;
      if (product > 5000) break;
    }
    total += product;
    if (total > 5000) return 5000;
  }
  return total;
}

/** Total number of distinct sentences the vocabulary can currently produce. */
export function sentenceCapacity(state) {
  const { viable } = sentenceReadiness(state);
  return uniqueCapacity(state, viable.map((entry) => entry.template));
}

/**
 * Build an exercise of up to `count` distinct sentences.
 * Returns { sentences, readiness }; sentences is empty when vocabulary is not
 * sufficient, and readiness explains why.
 */
export function planSentences(state, count, rng = Math.random) {
  const readiness = sentenceReadiness(state);
  if (readiness.viable.length === 0) return { sentences: [], readiness };

  const requested = Math.max(0, Math.floor(Number(count) || 0));
  const capacity = uniqueCapacity(state, readiness.viable.map((entry) => entry.template));
  const target = Math.min(requested, capacity, 200);

  const sentences = [];
  const used = new Set();
  const guardLimit = Math.max(300, target * 80);
  let guard = 0;

  while (sentences.length < target && guard < guardLimit) {
    guard += 1;
    const template = pick(readiness.viable, rng).template;
    const sentence = buildFrom(template, state, rng);
    if (used.has(sentence.text)) continue;
    used.add(sentence.text);
    sentences.push(sentence);
  }

  // Near-capacity vocabularies can defeat random sampling. Returning fewer is
  // honest; repeating a sentence would break the "one of each" promise.
  return { sentences, readiness };
}

/**
 * One fresh sentence that is not in `avoid`, or null if the vocabulary cannot
 * produce anything new.
 */
export function generateSentence(state, { avoid = new Set(), rng = Math.random } = {}) {
  const readiness = sentenceReadiness(state);
  if (readiness.viable.length === 0) return null;

  for (let attempt = 0; attempt < 120; attempt += 1) {
    const template = pick(readiness.viable, rng).template;
    const sentence = buildFrom(template, state, rng);
    if (!avoid.has(sentence.text)) return sentence;
  }

  return null;
}
