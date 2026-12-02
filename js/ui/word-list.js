/**
 * Word list for a pattern, Names, or Other generic words (no pattern).
 * Words are shown in the order they were added (teaching order).
 */

import {
  addWord,
  addWords,
  deleteWord,
  updateWord,
  wordsIn,
  splitWordList,
} from '../core/dictionary.js';
import { getState, transact } from '../storage/store.js';
import { el } from './dom.js';
import { confirmDialog, formDialog } from './dialogs.js';

const ROLE_OPTIONS = [
  { value: '', label: 'Not tagged' },
  { value: 'noun', label: 'Noun' },
  { value: 'verb', label: 'Verb' },
  { value: 'adjective', label: 'Adjective' },
  { value: 'pronoun', label: 'Pronoun' },
  { value: 'name', label: 'Name' },
];

const GENERIC_ROLE_OPTIONS = ROLE_OPTIONS.filter((option) => option.value !== 'name');

const SUBTYPE_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'thing', label: 'Noun: thing' },
  { value: 'animal', label: 'Noun: animal' },
  { value: 'person', label: 'Noun: person' },
  { value: 'place', label: 'Noun: place' },
  { value: 'food', label: 'Noun: food' },
  { value: 'drink', label: 'Noun: drink' },
  { value: 'object', label: 'Noun: object' },
  { value: 'subject', label: 'Pronoun: subject (I, you...)' },
  { value: 'pobj', label: 'Pronoun: object (me, us...)' },
];

function uiSubtypeToStored(role, value) {
  if (!value) return null;
  if (value === 'pobj') return role === 'pronoun' ? 'object' : null;
  return value;
}

function storedSubtypeToUi(role, value) {
  if (role === 'pronoun' && value === 'object') return 'pobj';
  return value ?? '';
}

const ROLE_LABELS = { noun: 'Noun', verb: 'Verb', adjective: 'Adjective', name: 'Name', pronoun: 'Pronoun' };

let viewEl = null;
let patternId = null;
let bucket = 'pattern'; // 'pattern' | 'names' | 'other'
let status = null;
let draft = { text: '', role: '', nounType: '' };

export function renderWordList(view, { state, params }) {
  viewEl = view;
  patternId = params.patternId ?? null;
  bucket = params.bucket ?? (patternId === null ? 'names' : 'pattern');
  status = null;
  draft = { text: '', role: bucket === 'names' ? 'name' : '', nounType: '' };
  paint(state);
}

function setStatus(tone, text) {
  status = { tone, text };
  paint(getState());
}

function paint(state) {
  if (bucket === 'pattern' && !state.patterns.some((pattern) => pattern.id === patternId)) {
    renderMissing();
    return;
  }

  const pattern = bucket === 'pattern' ? state.patterns.find((entry) => entry.id === patternId) : null;
  const list = visibleWords(state);
  const title = pattern ? pattern.name : bucket === 'names' ? 'Names' : 'Other words';

  viewEl.replaceChildren(
    el(
      'header',
      { class: 'page-head' },
      el('a', { class: 'back-link', href: '#/dictionary', text: '← Dictionary' }),
      el(
        'div',
        { class: 'page-head-row' },
        el('h1', { text: title }),
        el('span', { class: 'count-pill', text: `${list.length} ${list.length === 1 ? 'word' : 'words'}` }),
      ),
      el('p', { class: 'lead', text: leadText(pattern) }),
    ),

    statusBar(),

    el(
      'section',
      { class: 'panel' },
      el(
        'div',
        { class: 'section-head' },
        el('h2', { class: 'section-title', text: bucket === 'names' ? 'Add names' : 'Add words' }),
        el('button', { class: 'button ghost small', type: 'button', text: 'Add many at once', onclick: openBulkDialog }),
      ),
      addWordForm(),
      el('p', { class: 'field-hint', text: hintText() }),
    ),

    el(
      'section',
      { class: 'section' },
      el('h2', { class: 'section-title', text: `${bucket === 'names' ? 'Names' : 'Words'} (${list.length})` }),
      list.length > 0
        ? el('ul', { class: 'word-list' }, ...list.map(wordRow))
        : el('div', { class: 'empty' }, el('p', { text: emptyText() })),
    ),
  );

  if (draft.text) viewEl.querySelector('#new-word-text')?.focus();
}

function visibleWords(state) {
  if (bucket === 'names') return state.words.filter((word) => word.patternId === null && word.role === 'name');
  if (bucket === 'other') return state.words.filter((word) => word.patternId === null && word.role !== 'name');
  return wordsIn(state, patternId);
}

function leadText(pattern) {
  if (pattern) return 'Words in this pattern, in the order you added them. Generic words here can also be used in sentence dictation.';
  if (bucket === 'names') return 'Names your child knows, like George or Nancy. Names can be used in sentence dictation.';
  return 'Generic words that are not in a spelling pattern yet. You can assign them to a pattern later by editing them.';
}

function hintText() {
  if (bucket === 'names') return 'Names are saved as name words and can be used in sentences like "Nancy, come here."';
  return 'Grammar tags are optional and help sentence dictation build meaningful sentences. Word dictation uses every word.';
}

function emptyText() {
  if (bucket === 'names') return 'No names yet. Add the first name above.';
  if (bucket === 'other') return 'No other words yet. Add a generic word above.';
  return 'No words yet. Add the first one above.';
}
function statusBar() {
  return el('p', {
    class: `status ${status?.tone ?? ''}`,
    role: 'status',
    'aria-live': 'polite',
    text: status?.text ?? '',
  });
}

function tagSelect(name, id, value, options) {
  const entries = options ?? (name === 'role' ? ROLE_OPTIONS : SUBTYPE_OPTIONS);
  return el(
    'select',
    { class: 'input', name, id },
    ...entries.map((entry) => {
      const node = el('option', { value: entry.value, text: entry.label });
      if (entry.value === value) node.selected = true;
      return node;
    }),
  );
}

function addWordForm() {
  const isNames = bucket === 'names';
  return el(
    'form',
    { class: 'add-word', novalidate: '', onsubmit: handleAddWord },
    el(
      'div',
      { class: 'add-row' },
      el(
        'div',
        { class: 'field grow' },
        el('label', { for: 'new-word-text', text: isNames ? 'Name' : 'Word' }),
        el('input', {
          id: 'new-word-text',
          class: 'input',
          type: 'text',
          name: 'text',
          value: draft.text,
          placeholder: isNames ? 'e.g. Nancy' : 'Type a word',
          autocomplete: 'off',
          autocapitalize: isNames ? 'words' : 'off',
          spellcheck: 'false',
          enterkeyhint: 'done',
        }),
      ),
      el('button', { class: 'button add-button', type: 'submit', text: 'Add' }),
    ),
    isNames
      ? null
      : el(
          'div',
          { class: 'tag-row' },
          el(
            'div',
            { class: 'field' },
            el('label', { for: 'new-word-role', text: 'Grammar tag (optional)' }),
            tagSelect('role', 'new-word-role', draft.role, GENERIC_ROLE_OPTIONS),
          ),
          el(
            'div',
            { class: 'field' },
            el('label', { for: 'new-word-noun', text: 'Type (optional)' }),
            tagSelect('nounType', 'new-word-noun', draft.nounType, SUBTYPE_OPTIONS),
          ),
        ),
  );
}

async function handleAddWord(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const text = form.elements.namedItem('text').value;
  const isNames = bucket === 'names';
  const role = isNames ? 'name' : (form.elements.namedItem('role')?.value || null);
  const rawSubtype = form.elements.namedItem('nounType')?.value || '';
  const nounType = isNames ? null : uiSubtypeToStored(role, rawSubtype);

  if (!text.trim()) {
    setStatus('error', isNames ? 'Type a name first.' : 'Type a word first.');
    viewEl.querySelector('#new-word-text')?.focus();
    return;
  }

  draft = { text, role: isNames ? 'name' : (role ?? ''), nounType: rawSubtype };

  try {
    const { word } = await transact((state) =>
      addWord(state, {
        patternId: bucket === 'pattern' ? patternId : null,
        text,
        role,
        nounType,
      }),
    );
    draft = { text: '', role: isNames ? 'name' : (role ?? ''), nounType: rawSubtype };
    status = { tone: 'ok', text: `Added "${word.text}".` };
  } catch (error) {
    status = { tone: 'error', text: error.message };
  }

  paint(getState());
  viewEl.querySelector('#new-word-text')?.focus();
}

async function openBulkDialog() {
  const isNames = bucket === 'names';
  const fields = [
    {
      name: 'words',
      label: isNames ? 'Names' : 'Words',
      type: 'textarea',
      rows: 6,
      placeholder: isNames ? 'Nancy\nGeorge\nMom' : 'duck\nluck\nclock',
      required: true,
    },
  ];

  if (!isNames) {
    fields.push(
      { name: 'role', label: 'Grammar tag for these words', type: 'select', options: GENERIC_ROLE_OPTIONS, value: draft.role || '' },
      { name: 'nounType', label: 'Type (optional)', type: 'select', options: SUBTYPE_OPTIONS, value: draft.nounType || '' },
    );
  }

  const summary = await formDialog({
    title: isNames ? 'Add many names' : 'Add many words',
    description: isNames
      ? 'One name per line, or separated by commas. Names already in this list are skipped.'
      : 'One word per line, or separated by commas. Words already in this list are skipped.',
    fields,
    confirmLabel: isNames ? 'Add names' : 'Add words',
    submit: async (values) => {
      const entries = splitWordList(values.words);
      if (entries.length === 0) throw new Error('No words found in that text.');

      const role = isNames ? 'name' : (values.role || null);
      return transact((state) =>
        addWords(state, {
          patternId: bucket === 'pattern' ? patternId : null,
          texts: entries,
          role,
          nounType: isNames ? null : uiSubtypeToStored(role, values.nounType),
        }),
      );
    },
  });

  if (!summary) return;

  const added = summary.added.length;
  const skipped = summary.skipped.length;
  const unit = isNames ? 'name' : 'word';
  const parts = [`Added ${added} ${added === 1 ? unit : `${unit}s`}`];
  if (skipped > 0) parts.push(`${skipped} duplicate${skipped === 1 ? '' : 's'} skipped`);
  setStatus(added > 0 ? 'ok' : 'warn', `${parts.join(' · ')}.`);
}

function wordRow(word) {
  return el(
    'li',
    { class: 'word-row' },
    el(
      'div',
      { class: 'word-main' },
      el('span', { class: 'word-text', text: word.text }),
      tagBadge(word),
    ),
    el(
      'div',
      { class: 'row-actions' },
      el('button', {
        class: 'button ghost small',
        type: 'button',
        text: 'Edit',
        onclick: () => editWord(word),
      }),
      el('button', {
        class: 'button ghost small danger',
        type: 'button',
        text: 'Delete',
        onclick: () => removeWord(word),
      }),
    ),
  );
}

function tagBadge(word) {
  if (!word.role) return null;
  const label = ROLE_LABELS[word.role] ?? word.role;
  const detail = word.role === 'noun' && word.nounType ? ` · ${word.nounType}` : '';
  return el('span', { class: 'badge', text: `${label}${detail}` });
}

async function editWord(word) {
  const isName = word.role === 'name';
  const state = getState();
  const patternOptions = [
    { value: '', label: 'No pattern' },
    ...state.patterns.map((pattern) => ({ value: pattern.id, label: pattern.name })),
  ];

  const fields = [
    { name: 'text', label: isName ? 'Name' : 'Word', type: 'text', value: word.text, required: true },
  ];

  if (!isName) {
    fields.push(
      { name: 'patternId', label: 'Pattern (optional)', type: 'select', options: patternOptions, value: word.patternId ?? '' },
      { name: 'role', label: 'Grammar tag (optional)', type: 'select', options: GENERIC_ROLE_OPTIONS, value: word.role ?? '' },
      { name: 'nounType', label: 'Type (optional)', type: 'select', options: SUBTYPE_OPTIONS, value: storedSubtypeToUi(word.role, word.nounType) },
    );
  }

  const savedText = await formDialog({
    title: isName ? 'Edit name' : 'Edit word',
    fields,
    confirmLabel: 'Save',
    submit: async (values) => {
      const role = isName ? 'name' : (values.role || null);
      await transact((s) =>
        updateWord(s, word.id, {
          text: values.text,
          patternId: isName ? null : (values.patternId || null),
          role,
          nounType: isName ? null : uiSubtypeToStored(role, values.nounType),
        }),
      );
      return values.text;
    },
  });

  if (savedText) setStatus('ok', `Saved "${savedText}".`);
}

async function removeWord(word) {
  const isName = word.role === 'name';
  const confirmed = await confirmDialog({
    title: `Delete "${word.text}"?`,
    message: 'This cannot be undone.',
    confirmLabel: isName ? 'Delete name' : 'Delete word',
  });

  if (!confirmed) return;

  try {
    await transact((state) => deleteWord(state, word.id));
    setStatus('ok', `Deleted "${word.text}".`);
  } catch (error) {
    setStatus('error', error.message);
  }
}

function renderMissing() {
  viewEl.replaceChildren(
    el(
      'section',
      { class: 'panel' },
      el('h1', { text: 'Pattern not found' }),
      el('p', { text: 'It may have been deleted on this device.' }),
      el('a', { class: 'button', href: '#/dictionary', text: 'Back to dictionary' }),
    ),
  );
}
