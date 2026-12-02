/**
 * Word list for one pattern, or for Special Words (patternId === null).
 * Words are shown in the order they were added, so a parent can keep the
 * teaching sequence they use at school.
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
  { value: 'name', label: 'Name' },
];

const NOUN_TYPE_OPTIONS = [
  { value: '', label: 'Any' },
  { value: 'thing', label: 'Thing' },
  { value: 'animal', label: 'Animal' },
  { value: 'person', label: 'Person' },
  { value: 'place', label: 'Place' },
];

const ROLE_LABELS = { noun: 'Noun', verb: 'Verb', adjective: 'Adjective', name: 'Name' };

let viewEl = null;
let patternId = null;
let status = null;
let draft = { text: '', role: '', nounType: '' };

export function renderWordList(view, { state, params }) {
  viewEl = view;
  patternId = params.patternId ?? null;
  status = null;
  draft = { text: '', role: '', nounType: '' };
  paint(state);
}

function setStatus(tone, text) {
  status = { tone, text };
  paint(getState());
}

function paint(state) {
  if (patternId !== null && !state.patterns.some((pattern) => pattern.id === patternId)) {
    renderMissing();
    return;
  }

  const pattern = patternId === null ? null : state.patterns.find((entry) => entry.id === patternId);
  const list = wordsIn(state, patternId);
  const title = pattern ? pattern.name : 'Special Words';

  viewEl.replaceChildren(
    el(
      'header',
      { class: 'page-head' },
      el('a', { class: 'back-link', href: '#/dictionary', text: '← Dictionary' }),
      el(
        'div',
        { class: 'page-head-row' },
        el('h1', { text: title }),
        el('span', {
          class: 'count-pill',
          text: `${list.length} ${list.length === 1 ? 'word' : 'words'}`,
        }),
      ),
      el('p', {
        class: 'lead',
        text: pattern
          ? 'Words in this pattern, in the order you added them.'
          : 'Names, places and words that do not belong to a spelling pattern.',
      }),
    ),

    statusBar(),

    el(
      'section',
      { class: 'panel' },
      el(
        'div',
        { class: 'section-head' },
        el('h2', { class: 'section-title', text: 'Add words' }),
        el('button', {
          class: 'button ghost small',
          type: 'button',
          text: 'Add many at once',
          onclick: openBulkDialog,
        }),
      ),
      addWordForm(),
      el('p', {
        class: 'field-hint',
        text: 'Grammar tags are optional and only used to build sentences. Word dictation uses every word.',
      }),
    ),

    el(
      'section',
      { class: 'section' },
      el('h2', { class: 'section-title', text: `Words (${list.length})` }),
      list.length > 0
        ? el('ul', { class: 'word-list' }, ...list.map(wordRow))
        : el('div', { class: 'empty' }, el('p', { text: 'No words yet. Add the first one above.' })),
    ),
  );

  if (draft.text) {
    viewEl.querySelector('#new-word-text')?.focus();
  }
}
function statusBar() {
  return el('p', {
    class: `status ${status?.tone ?? ''}`,
    role: 'status',
    'aria-live': 'polite',
    text: status?.text ?? '',
  });
}

function tagSelect(name, id, value) {
  return el('select', { class: 'input', name, id }, ...selectOptions(name, value));
}

function selectOptions(kind, value) {
  const options = kind === 'role' ? ROLE_OPTIONS : NOUN_TYPE_OPTIONS;
  return options.map((entry) => {
    const node = el('option', { value: entry.value, text: entry.label });
    if (entry.value === value) node.selected = true;
    return node;
  });
}

function addWordForm() {
  return el(
    'form',
    { class: 'add-word', novalidate: '', onsubmit: handleAddWord },
    el(
      'div',
      { class: 'add-row' },
      el(
        'div',
        { class: 'field grow' },
        el('label', { for: 'new-word-text', text: 'Word' }),
        el('input', {
          id: 'new-word-text',
          class: 'input',
          type: 'text',
          name: 'text',
          value: draft.text,
          placeholder: 'Type a word',
          autocomplete: 'off',
          autocapitalize: 'off',
          spellcheck: 'false',
          enterkeyhint: 'done',
        }),
      ),
      el('button', { class: 'button add-button', type: 'submit', text: 'Add' }),
    ),
    el(
      'div',
      { class: 'tag-row' },
      el(
        'div',
        { class: 'field' },
        el('label', { for: 'new-word-role', text: 'Grammar' }),
        tagSelect('role', 'new-word-role', draft.role),
      ),
      el(
        'div',
        { class: 'field' },
        el('label', { for: 'new-word-noun', text: 'Noun kind' }),
        tagSelect('nounType', 'new-word-noun', draft.nounType),
      ),
    ),
  );
}

async function handleAddWord(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const text = form.elements.namedItem('text').value;
  const role = form.elements.namedItem('role').value;
  const nounType = form.elements.namedItem('nounType').value;

  if (!text.trim()) {
    setStatus('error', 'Type a word first.');
    viewEl.querySelector('#new-word-text')?.focus();
    return;
  }

  draft = { text, role, nounType };

  try {
    const { word } = await transact((state) =>
      addWord(state, {
        patternId,
        text,
        role: role || null,
        nounType: nounType || null,
      }),
    );
    draft = { text: '', role, nounType };
    status = { tone: 'ok', text: `Added "${word.text}".` };
  } catch (error) {
    status = { tone: 'error', text: error.message };
  }

  paint(getState());
  viewEl.querySelector('#new-word-text')?.focus();
}

async function openBulkDialog() {
  const summary = await formDialog({
    title: 'Add many words',
    description: 'One word per line, or separated by commas. Words already in this list are skipped.',
    fields: [
      {
        name: 'words',
        label: 'Words',
        type: 'textarea',
        rows: 6,
        placeholder: 'duck\nluck\nclock',
        required: true,
      },
      {
        name: 'role',
        label: 'Grammar tag for these words',
        type: 'select',
        options: ROLE_OPTIONS,
        value: draft.role,
      },
      {
        name: 'nounType',
        label: 'Noun kind (nouns only)',
        type: 'select',
        options: NOUN_TYPE_OPTIONS,
        value: draft.nounType,
      },
    ],
    confirmLabel: 'Add words',
    submit: async (values) => {
      const entries = splitWordList(values.words);
      if (entries.length === 0) throw new Error('No words found in that text.');

      return transact((state) =>
        addWords(state, {
          patternId,
          texts: entries,
          role: values.role || null,
          nounType: values.nounType || null,
        }),
      );
    },
  });

  if (!summary) return;

  const added = summary.added.length;
  const skipped = summary.skipped.length;
  const parts = [`Added ${added} ${added === 1 ? 'word' : 'words'}`];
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
  const savedText = await formDialog({
    title: 'Edit word',
    fields: [
      { name: 'text', label: 'Word', type: 'text', value: word.text, required: true },
      {
        name: 'role',
        label: 'Grammar tag',
        type: 'select',
        options: ROLE_OPTIONS,
        value: word.role ?? '',
      },
      {
        name: 'nounType',
        label: 'Noun kind (nouns only)',
        type: 'select',
        options: NOUN_TYPE_OPTIONS,
        value: word.nounType ?? '',
      },
    ],
    confirmLabel: 'Save',
    submit: async (values) => {
      await transact((state) =>
        updateWord(state, word.id, {
          text: values.text,
          role: values.role || null,
          nounType: values.nounType || null,
        }),
      );
      return values.text;
    },
  });

  if (savedText) setStatus('ok', `Saved "${savedText}".`);
}

async function removeWord(word) {
  const confirmed = await confirmDialog({
    title: `Delete "${word.text}"?`,
    message: 'This cannot be undone.',
    confirmLabel: 'Delete word',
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
