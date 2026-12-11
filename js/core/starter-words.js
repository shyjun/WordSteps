/**
 * The small vocabulary a new child starts with.
 *
 * The point is the first five minutes: a brand-new install can run both word
 * and sentence dictation without the parent adding anything first. The words
 * are deliberately basic, cover every sentence slot the templates use (except
 * a name, which the parent adds themselves), and sit in one ordinary list so
 * they can be deleted in a single action.
 *
 * Starter words are dated well in the past so "Recently learned" never treats
 * them as this week's words. They keep their stored order for added-order
 * display.
 */

import { createEmptyState } from './schema.js';
import { addPattern, addWord } from './dictionary.js';

export const STARTER_PATTERN_NAME = 'Starter words';
const STARTER_TIMESTAMP = '2000-01-01T00:00:00.000Z';

export const STARTER_WORDS = [
  // Animals
  { text: 'cat', role: 'noun', nounType: 'animal' },
  { text: 'dog', role: 'noun', nounType: 'animal' },
  { text: 'duck', role: 'noun', nounType: 'animal' },
  { text: 'fish', role: 'noun', nounType: 'animal' },

  // Things
  { text: 'ball', role: 'noun', nounType: 'thing' },
  { text: 'bat', role: 'noun', nounType: 'object' },
  { text: 'cup', role: 'noun', nounType: 'object' },
  { text: 'hat', role: 'noun', nounType: 'thing' },

  // Food
  { text: 'egg', role: 'noun', nounType: 'food' },
  { text: 'apple', role: 'noun', nounType: 'food' },
  { text: 'banana', role: 'noun', nounType: 'food' },

  // Drinks
  { text: 'water', role: 'noun', nounType: 'drink' },
  { text: 'milk', role: 'noun', nounType: 'drink' },

  // Actions
  { text: 'run', role: 'verb', nounType: null },
  { text: 'jump', role: 'verb', nounType: null },
  { text: 'play', role: 'verb', nounType: null },
  { text: 'swim', role: 'verb', nounType: null },
  { text: 'eat', role: 'verb', nounType: null },
  { text: 'drink', role: 'verb', nounType: null },
  { text: 'see', role: 'verb', nounType: null },
  { text: 'like', role: 'verb', nounType: null },
  { text: 'have', role: 'verb', nounType: null },
  { text: 'has', role: 'verb', nounType: null },
  { text: 'come', role: 'verb', nounType: null },
  { text: 'cut', role: 'verb', nounType: null },

  // Describing words
  { text: 'big', role: 'adjective', nounType: null },
  { text: 'red', role: 'adjective', nounType: null },

  // Sight words and sentence glue that the templates use literally
  { text: 'I', role: 'pronoun', nounType: 'subject' },
  { text: 'here', role: null, nounType: null },
  { text: 'and', role: null, nounType: null },
];

/**
 * Build a fresh dictionary containing one "Starter words" list.
 * Returns a new document; never touches storage.
 */
export function createStarterDictionary() {
  let state = createEmptyState();
  const created = addPattern(state, STARTER_PATTERN_NAME);
  state = created.state;

  for (const entry of STARTER_WORDS) {
    state = addWord(state, { patternId: created.pattern.id, ...entry }).state;
  }

  // Samples are a starting point, not recent learning. Keeping their dates in
  // the past also keeps "Practise again" and Recently learned honest.
  state.words = state.words.map((word) => ({
    ...word,
    createdAt: STARTER_TIMESTAMP,
    updatedAt: STARTER_TIMESTAMP,
  }));

  return state;
}
