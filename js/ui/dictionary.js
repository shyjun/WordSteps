/**
 * Dictionary overview: patterns, names, and generic words with no pattern.
 * Adding words gives two clear options: Generic word or Name.
 */

import {
  addPattern,
  addWord,
  deletePattern,
  patternSummary,
  counts,
  renamePattern,
} from '../core/dictionary.js';
import { getState, transact } from '../storage/store.js';
import { el } from './dom.js';
import { confirmDialog, formDialog } from './dialogs.js';

let viewEl = null;
let status = null;

export function renderDictionary(view, { state }) {
  viewEl = view;
  status = null;
  paint(state);
}

function setStatus(tone, text) {
  status = { tone, text };
  paint(getState());
}

function paint(state) {
  const patterns = patternSummary(state);
  const totals = counts(state);

  viewEl.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Dictionary' }),
      el('p', {
        class: 'lead',
        text: 'Collect words your child is learning. Add names, or add generic words and optionally put them in a spelling pattern.',
      }),
    ),
    statusBar(),
    el(
      'section',
      { class: 'section' },
      el(
        'div',
        { class: 'section-head' },
        el('h2', { class: 'section-title', text: 'Add words' }),
        el(
          'div',
          { class: 'button-row' },
          el('button', { class: 'button small', type: 'button', text: 'Add generic word', onclick: openAddGenericWord }),
          el('button', { class: 'button ghost small', type: 'button', text: 'Add name', onclick: openAddName }),
        ),
      ),
      el('p', { class: 'field-hint', text: 'Generic words can be used in word and sentence dictation. Names are kept separate and can be used in sentences too.' }),
    ),
    el(
      'section',
      { class: 'section' },
      el(
        'div',
        { class: 'section-head' },
        el('h2', { class: 'section-title', text: `Patterns (${totals.patterns})` }),
        el('button', { class: 'button small', type: 'button', text: 'New pattern', onclick: createPattern }),
      ),
      patterns.length > 0
        ? el('ul', { class: 'list' }, ...patterns.map(patternRow))
        : el(
            'div',
            { class: 'empty' },
            el('p', { text: 'No patterns yet. Create one for a spelling pattern your child is learning, such as "ck" or "th".' }),
            el('p', { class: 'hint', text: 'When you add a generic word, you can optionally assign it to a pattern.' }),
          ),
    ),
    el(
      'section',
      { class: 'section' },
      el('h2', { class: 'section-title', text: 'More word lists' }),
      el(
        'ul',
        { class: 'list' },
        bucketRow('Names', '#/dictionary/names', totals.names, 'People and names your child knows'),
        bucketRow('Other words', '#/dictionary/other', totals.otherWords, 'Generic words not in a spelling pattern'),
      ),
    ),
  );
}

function statusBar() {
  return el('p', {
    class: `status ${status?.tone ?? ''}`,
    role: 'status',
    'aria-live': 'polite',
    text: status?.text ?? '',
  });
}

function patternRow(pattern) {
  return el(
    'li',
    { class: 'list-row' },
    el(
      'a',
      { class: 'row-main', href: `#/dictionary/pattern/${encodeURIComponent(pattern.id)}` },
      el('span', { class: 'row-title', text: pattern.name }),
      el('span', {
        class: 'row-meta',
        text: `${pattern.wordCount} ${pattern.wordCount === 1 ? 'word' : 'words'}`,
      }),
    ),
    el(
      'div',
      { class: 'row-actions' },
      el('button', {
        class: 'button ghost small',
        type: 'button',
        text: 'Rename',
        onclick: () => renamePatternPrompt(pattern),
      }),
      el('button', {
        class: 'button ghost small danger',
        type: 'button',
        text: 'Delete',
        onclick: () => removePattern(pattern),
      }),
    ),
  );
}

async function createPattern() {
  const created = await formDialog({
    title: 'New pattern',
    description: 'A pattern is any group of words your child is learning together.',
    fields: [
      {
        name: 'name',
        label: 'Pattern name',
        type: 'text',
        placeholder: 'ck, at, sh, long a…',
        required: true,
      },
    ],
    confirmLabel: 'Create',
    submit: async (values) => {
      const { pattern } = await transact((state) => addPattern(state, values.name));
      return pattern;
    },
  });

  if (created) setStatus('ok', `Created pattern "${created.name}".`);
}

async function renamePatternPrompt(pattern) {
  const newName = await formDialog({
    title: 'Rename pattern',
    fields: [
      { name: 'name', label: 'Pattern name', type: 'text', value: pattern.name, required: true },
    ],
    confirmLabel: 'Save',
    submit: async (values) => {
      await transact((state) => renamePattern(state, pattern.id, values.name));
      return values.name;
    },
  });

  if (newName && newName !== pattern.name) {
    setStatus('ok', `Renamed "${pattern.name}" to "${newName}".`);
  }
}

async function removePattern(pattern) {
  const confirmed = await confirmDialog({
    title: `Delete "${pattern.name}"?`,
    message:
      pattern.wordCount > 0
        ? `This also deletes the ${pattern.wordCount} word${pattern.wordCount === 1 ? '' : 's'} in this pattern. This cannot be undone.`
        : 'This pattern has no words. This cannot be undone.',
    confirmLabel: 'Delete pattern',
  });

  if (!confirmed) return;

  try {
    await transact((state) => deletePattern(state, pattern.id));
    setStatus('ok', `Deleted pattern "${pattern.name}".`);
  } catch (error) {
    setStatus('error', error.message);
  }
}

function bucketRow(title, href, count, description) {
  return el(
    'li',
    {},
    el(
      'a',
      { class: 'list-row', href },
      el(
        'span',
        { class: 'row-main' },
        el('span', { class: 'row-title', text: title }),
        el('span', { class: 'row-meta', text: `${count} ${count === 1 ? 'word' : 'words'} · ${description}` }),
      ),
      el('span', { class: 'row-chevron', text: '→', 'aria-hidden': 'true' }),
    ),
  );
}

const GENERIC_ROLE_OPTIONS = [
  { value: '', label: 'Not tagged' },
  { value: 'noun', label: 'Noun' },
  { value: 'verb', label: 'Verb' },
  { value: 'adjective', label: 'Adjective' },
  { value: 'pronoun', label: 'Pronoun' },
];

const SUBTYPE_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'thing', label: 'Thing' },
  { value: 'animal', label: 'Animal' },
  { value: 'person', label: 'Person' },
  { value: 'place', label: 'Place' },
  { value: 'food', label: 'Food' },
  { value: 'drink', label: 'Drink' },
  { value: 'object', label: 'Object' },
  { value: 'subject', label: 'Subject pronoun' },
  { value: 'object-pronoun', label: 'Object pronoun' },
];

async function openAddGenericWord() {
  const state = getState();
  const patternOptions = [
    { value: '', label: 'No pattern' },
    ...state.patterns.map((pattern) => ({ value: pattern.id, label: pattern.name })),
  ];

  const created = await formDialog({
    title: 'Add generic word',
    description: 'Generic words can be used in word and sentence dictation. You can optionally assign this word to a spelling pattern.',
    fields: [
      { name: 'text', label: 'Word', type: 'text', placeholder: 'e.g. water, theatre, chicken', required: true },
      { name: 'patternId', label: 'Pattern (optional)', type: 'select', options: patternOptions, value: '' },
      { name: 'role', label: 'Grammar tag (optional)', type: 'select', options: GENERIC_ROLE_OPTIONS, value: '' },
      { name: 'nounType', label: 'Type (optional)', type: 'select', options: SUBTYPE_OPTIONS, value: '' },
    ],
    confirmLabel: 'Add word',
    submit: async (values) => {
      const rawSubtype = values.nounType === 'object-pronoun' ? 'object' : values.nounType;
      const role = values.role || null;
      const nounType = role === 'pronoun' && values.nounType === 'object-pronoun' ? 'object' : rawSubtype || null;
      const { word } = await transact((s) =>
        addWord(s, {
          patternId: values.patternId || null,
          text: values.text,
          role,
          nounType,
        }),
      );
      return word;
    },
  });

  if (created) setStatus('ok', `Added "${created.text}".`);
}

async function openAddName() {
  const created = await formDialog({
    title: 'Add name',
    description: 'Names can be anything your child knows: George, Nancy, Mom, Grandma...',
    fields: [
      { name: 'text', label: 'Name', type: 'text', placeholder: 'e.g. Nancy', required: true },
    ],
    confirmLabel: 'Add name',
    submit: async (values) => {
      const { word } = await transact((s) =>
        addWord(s, { patternId: null, text: values.text, role: 'name' }),
      );
      return word;
    },
  });

  if (created) setStatus('ok', `Added name "${created.text}".`);
}
