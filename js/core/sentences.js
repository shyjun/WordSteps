/**
 * Sentence generation v2 - composes meaningful sentences from the child's
 * known word bag using constrained templates.
 *
 * Rules:
 * - Only words present in the dictionary can fill slots (no invented vocab).
 * - Templates include small grammar glue (a/an/the/is/can/to/and/here/...)
 *   only as fixed frame text; the meaningful words come from the dictionary.
 * - A template is usable only when all required slots can be filled with
 *   compatible tagged words.
 * - Compatibility guards prevent obvious nonsense ("drink salad", "eat water").
 * - If nothing safe can be generated, readiness explains what is missing.
 */

import { capitalize, normalizeText } from './util.js';

const NAME_OR_PERSON = (w) =>
  w.role === 'name' || w.role === 'pronoun' || (w.role === 'noun' && w.nounType === 'person');

const NOUN_ANY = (w) => w.role === 'noun';
const NOUN_THING = (w) => w.role === 'noun' && ['thing', 'object'].includes(w.nounType);
const NOUN_FOOD = (w) => w.role === 'noun' && w.nounType === 'food';
const NOUN_DRINK = (w) => w.role === 'noun' && w.nounType === 'drink';
const NOUN_ANIMAL = (w) => w.role === 'noun' && w.nounType === 'animal';
const NOUN_PLACE = (w) => w.role === 'noun' && w.nounType === 'place';
const NOUN_VISIBLE = (w) => w.role === 'noun' && ['thing', 'object', 'animal', 'food', 'drink', 'place', 'person'].includes(w.nounType);
const VERB = (w) => w.role === 'verb';
const ADJ = (w) => w.role === 'adjective';

function hasWord(state, text) {
  const want = normalizeText(text);
  return state.words.some((w) => normalizeText(w.text) === want);
}

function hasAnyWord(state, texts) {
  return texts.some((t) => hasWord(state, t));
}

function wordByText(state, texts) {
  const wants = texts.map(normalizeText);
  return state.words.find((w) => wants.includes(normalizeText(w.text))) ?? null;
}

// Verb compatibility groups by normalized text. Unknown verbs are allowed only
// in generic safe frames (intransitive/can).
const VERB_GROUPS = {
  eat: 'eat', eats: 'eat', ate: 'eat',
  drink: 'drink', drinks: 'drink', drank: 'drink',
  cut: 'cut', cuts: 'cut',
  see: 'see', sees: 'see', saw: 'see', look: 'see', watch: 'see',
  play: 'play', plays: 'play',
  read: 'read', reads: 'read',
  make: 'make', makes: 'make',
  have: 'have', has: 'have', had: 'have',
  like: 'like', likes: 'like', love: 'like', loves: 'like', want: 'like', wants: 'like',
  come: 'come', go: 'go', run: 'run', jump: 'jump', sit: 'sit', stand: 'stand', sleep: 'sleep',
};

function verbGroup(word) {
  return VERB_GROUPS[normalizeText(word.text)] ?? 'generic';
}

function verbMatches(group) {
  return (w) => VERB(w) && verbGroup(w) === group;
}

function verbIsIntransitive(w) {
  if (!VERB(w)) return false;
  const g = verbGroup(w);
  const t = normalizeText(w.text);
  if (t === 'come') return false; // avoids "Come here and come"
  return ['play', 'come', 'go', 'run', 'jump', 'sit', 'stand', 'sleep', 'generic'].includes(g);
}

/** A slot that requires a word present in dictionary matching predicate. */
function slot(key, label, match) {
  return { key, label, match };
}

/** A literal token required to exist in the dictionary (child knows this word). */
function literal(text, label = text) {
  return { literal: normalizeText(text), label: `the word "${label}"` };
}

export const SENTENCE_TEMPLATES = [
  // --- Imperative / "come here..." patterns from user examples ---
  {
    id: 'come-here-and-verb',
    example: 'Come here and play.',
    needs: [literal('come'), literal('here'), literal('and'), slot('verb', 'an action verb (play/run/jump...)', verbIsIntransitive)],
    build: (p) => `Come here and ${p.verb.text}.`,
  },
  {
    id: 'come-here-and-eat-food',
    example: 'Come here and eat salad.',
    needs: [literal('come'), literal('here'), literal('and'), slot('verb', 'an eat verb (eat)', verbMatches('eat')), slot('food', 'a food word', NOUN_FOOD)],
    build: (p) => `Come here and ${p.verb.text} ${nounPhrase(p.food)}.`,
  },
  {
    id: 'come-here-and-drink-drink',
    example: 'Come here and drink water.',
    needs: [literal('come'), literal('here'), literal('and'), slot('verb', 'a drink verb (drink)', verbMatches('drink')), slot('drink', 'a drink word (water/milk...)', NOUN_DRINK)],
    build: (p) => `Come here and ${p.verb.text} ${nounPhrase(p.drink)}.`,
  },
  {
    id: 'name-come-here-and-verb',
    example: 'Nancy, come here and play.',
    needs: [slot('name', 'a name', (w) => w.role === 'name'), literal('come'), literal('here'), literal('and'), slot('verb', 'an action verb', verbIsIntransitive)],
    build: (p) => `${p.name.text}, come here and ${p.verb.text}.`,
  },
  {
    id: 'name-come-here-and-eat-food',
    example: 'Nancy, come here and eat salad.',
    needs: [slot('name', 'a name', (w) => w.role === 'name'), literal('come'), literal('here'), literal('and'), slot('verb', 'an eat verb (eat)', verbMatches('eat')), slot('food', 'a food word', NOUN_FOOD)],
    build: (p) => `${p.name.text}, come here and ${p.verb.text} ${nounPhrase(p.food)}.`,
  },
  {
    id: 'name-come-here-and-drink-drink',
    example: 'Nancy, come here and drink water.',
    needs: [slot('name', 'a name', (w) => w.role === 'name'), literal('come'), literal('here'), literal('and'), slot('verb', 'a drink verb (drink)', verbMatches('drink')), slot('drink', 'a drink word', NOUN_DRINK)],
    build: (p) => `${p.name.text}, come here and ${p.verb.text} ${nounPhrase(p.drink)}.`,
  },

  // --- Simple subject-verb-object ---
  {
    id: 'i-see-thing',
    example: 'I saw a fan.',
    needs: [slot('subj', 'the word "I" (pronoun)', (w) => normalizeText(w.text) === 'i' && ['pronoun', 'noun', null, 'name'].includes(w.role)), slot('verb', 'a see/look verb (see/saw)', verbMatches('see')), slot('obj', 'a thing/animal/object to see', NOUN_VISIBLE)],
    build: (p) => `${p.subj.text} ${p.verb.text} ${nounPhrase(p.obj)}.`,
  },
  {
    id: 'i-eat-food',
    example: 'I eat a banana.',
    needs: [slot('subj', 'the word "I" (pronoun)', (w) => normalizeText(w.text) === 'i' && ['pronoun', 'noun', null, 'name'].includes(w.role)), slot('verb', 'an eat verb (eat)', verbMatches('eat')), slot('food', 'a food word', NOUN_FOOD)],
    build: (p) => `${p.subj.text} ${p.verb.text} ${nounPhrase(p.food)}.`,
  },
  {
    id: 'i-drink-drink',
    example: 'I drink water.',
    needs: [slot('subj', 'the word "I" (pronoun)', (w) => normalizeText(w.text) === 'i' && ['pronoun', 'noun', null, 'name'].includes(w.role)), slot('verb', 'a drink verb (drink)', verbMatches('drink')), slot('drink', 'a drink word', NOUN_DRINK)],
    build: (p) => `${p.subj.text} ${p.verb.text} ${nounPhrase(p.drink)}.`,
  },
  {
    id: 'i-cut-food',
    example: 'I cut a banana.',
    needs: [slot('subj', 'the word "I" (pronoun)', (w) => normalizeText(w.text) === 'i' && ['pronoun', 'noun', null, 'name'].includes(w.role)), slot('verb', 'a cut verb (cut)', verbMatches('cut')), slot('food', 'a food word', NOUN_FOOD)],
    build: (p) => `${p.subj.text} ${p.verb.text} ${nounPhrase(p.food)}.`,
  },
  {
    id: 'i-have-thing',
    example: 'I have a mug.',
    needs: [slot('subj', 'the word "I" (pronoun)', (w) => normalizeText(w.text) === 'i' && ['pronoun', 'noun', null, 'name'].includes(w.role)), slot('verb', 'have (verb)', (w) => VERB(w) && normalizeText(w.text) === 'have'), slot('obj', 'a thing/object', (w) => NOUN_ANY(w) && w.nounType !== 'drink')],
    build: (p) => `${p.subj.text} ${p.verb.text} ${nounPhrase(p.obj)}.`,
  },
  {
    id: 'name-has-thing',
    example: 'Nancy has a mug.',
    needs: [slot('name', 'a name', (w) => w.role === 'name'), slot('verb', 'has (verb)', (w) => VERB(w) && normalizeText(w.text) === 'has'), slot('obj', 'a thing/object', (w) => NOUN_ANY(w) && w.nounType !== 'drink')],
    build: (p) => `${p.name.text} ${p.verb.text} ${nounPhrase(p.obj)}.`,
  },

  // --- Generic safe patterns ---
  {
    id: 'person-can-verb',
    example: 'Nancy can play.',
    needs: [slot('subj', 'a name or person', NAME_OR_PERSON), slot('verb', 'a verb', VERB)],
    build: (p) => `${p.subj.text} can ${baseVerb(p.verb.text)}.`,
  },
  {
    id: 'animal-can-verb',
    example: 'The duck can swim.',
    needs: [slot('animal', 'an animal (noun)', NOUN_ANIMAL), slot('verb', 'a verb', VERB)],
    build: (p) => `The ${p.animal.text} can ${baseVerb(p.verb.text)}.`,
  },
  {
    id: 'animal-is-adjective',
    example: 'The cat is big.',
    needs: [slot('animal', 'an animal (noun)', NOUN_ANIMAL), slot('adj', 'an adjective', ADJ)],
    build: (p) => `The ${p.animal.text} is ${p.adj.text}.`,
  },
  {
    id: 'i-like-food',
    example: 'I like chicken.',
    needs: [slot('subj', 'the word "I" (pronoun)', (w) => normalizeText(w.text) === 'i' && ['pronoun', 'noun', null, 'name'].includes(w.role)), slot('verb', 'like/love (verb)', (w) => VERB(w) && ['like', 'love'].includes(normalizeText(w.text))), slot('food', 'a food word', NOUN_FOOD)],
    build: (p) => `${p.subj.text} ${p.verb.text} ${nounPhrase(p.food)}.`,
  },
  {
    id: 'see-thing',
    example: 'I see a bag.',
    needs: [slot('subj', 'the word "I"', (w) => normalizeText(w.text) === 'i' && (w.role === 'pronoun' || w.role === null || w.role === 'noun')), slot('verb', 'see/look verb', verbMatches('see')), slot('obj', 'a thing to see', (w) => NOUN_ANY(w))],
    build: (p) => `${p.subj.text} ${baseVerb(p.verb.text)} ${nounPhrase(p.obj)}.`,
  },
];

function baseVerb(text) {
  const v = normalizeText(text);
  // Keep common irregular/simple forms as-is; most are already base.
  if (v === 'saw') return 'see';
  if (v === 'ate') return 'eat';
  if (v === 'drank') return 'drink';
  if (v === 'has' || v === 'had') return 'have';
  if (v.endsWith('ies') && v.length > 3) return `${v.slice(0, -3)}y`;
  if (v.endsWith('s') && !v.endsWith('ss') && v.length > 2) return v.slice(0, -1);
  return text;
}

function nounPhrase(word) {
  // Mass/uncountable-ish drinks/food can go without article in simple frames.
  const t = normalizeText(word.text);
  const mass = new Set(['water', 'milk', 'juice', 'rice', 'bread', 'soup', 'tea', 'coffee']);
  if (mass.has(t)) return word.text;
  if (word.nounType === 'drink' && t.length > 0) return word.text;
  return `${articleFor(word.text)} ${word.text}`;
}

export function articleFor(text) {
  const first = String(text ?? '').trim().toLowerCase().split(/\s+/)[0] ?? '';
  if (!first) return 'a';
  const consonantSound = ['unicorn', 'university', 'uniform', 'union', 'unit', 'user', 'usual', 'useful', 'european', 'one', 'ewe'];
  const vowelSound = ['hour', 'honest', 'honour', 'honor', 'heir'];
  if (consonantSound.some((word) => first.startsWith(word))) return 'a';
  if (vowelSound.some((word) => first.startsWith(word))) return 'an';
  return /^[aeiou]/.test(first) ? 'an' : 'a';
}

function slotNeeds(template) {
  return template.needs.filter((n) => !n.literal);
}

function literalNeeds(template) {
  return template.needs.filter((n) => n.literal);
}

function candidatesFor(state, need) {
  return state.words.filter((word) => need.match(word));
}

function missingFor(state, template) {
  const missing = [];
  for (const need of literalNeeds(template)) {
    if (!hasWord(state, need.literal)) missing.push(need.label);
  }
  for (const need of slotNeeds(template)) {
    if (candidatesFor(state, need).length === 0) missing.push(need.label);
  }
  return missing;
}

function pick(list, rng) {
  return list[Math.floor(rng() * list.length)];
}

function buildFrom(template, state, rng) {
  const words = {};
  for (const need of slotNeeds(template)) {
    words[need.key] = pick(candidatesFor(state, need), rng);
  }
  return { text: capitalize(template.build(words)), templateId: template.id };
}

export function sentenceReadiness(state) {
  const checked = SENTENCE_TEMPLATES.map((template) => {
    const missing = missingFor(state, template);
    return { template, missing, ready: missing.length === 0 };
  });
  return {
    viable: checked.filter((entry) => entry.ready),
    blocked: checked.filter((entry) => !entry.ready).sort((a, b) => a.missing.length - b.missing.length),
  };
}

function uniqueCapacity(state, templates) {
  let total = 0;
  for (const template of templates) {
    let product = 1;
    for (const need of slotNeeds(template)) {
      product *= candidatesFor(state, need).length;
      if (product > 5000) break;
    }
    total += product;
    if (total > 5000) return 5000;
  }
  return total;
}

export function sentenceCapacity(state) {
  const { viable } = sentenceReadiness(state);
  return uniqueCapacity(state, viable.map((entry) => entry.template));
}

export function planSentences(state, count, rng = Math.random) {
  const readiness = sentenceReadiness(state);
  if (readiness.viable.length === 0) return { sentences: [], readiness };

  const requested = Math.max(0, Math.floor(Number(count) || 0));
  const capacity = uniqueCapacity(state, readiness.viable.map((entry) => entry.template));
  const target = Math.min(requested, capacity, 200);

  const sentences = [];
  const used = new Set();
  const guardLimit = Math.max(400, target * 100);
  let guard = 0;

  while (sentences.length < target && guard < guardLimit) {
    guard += 1;
    const template = pick(readiness.viable, rng).template;
    const sentence = buildFrom(template, state, rng);
    if (used.has(sentence.text)) continue;
    used.add(sentence.text);
    sentences.push(sentence);
  }

  return { sentences, readiness };
}

export function generateSentence(state, { avoid = new Set(), rng = Math.random } = {}) {
  const readiness = sentenceReadiness(state);
  if (readiness.viable.length === 0) return null;

  for (let attempt = 0; attempt < 150; attempt += 1) {
    const template = pick(readiness.viable, rng).template;
    const sentence = buildFrom(template, state, rng);
    if (!avoid.has(sentence.text)) return sentence;
  }
  return null;
}
