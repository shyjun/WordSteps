/**
 * Word list for a pattern, Names, or Other generic words (no pattern).
 * Words are shown in the order they were added (teaching order).
 */

import {
  addWord,
  addWords,
  deleteWord,
  sortWords,
  updateWord,
  wordsIn,
  splitWordList,
} from '../core/dictionary.js';
import { getState, transact } from '../storage/store.js';
import { el } from './dom.js';
import { confirmDialog, formDialog } from './dialogs.js';

const WORD_ORDER_KEY = 'wordsteps:word-order';
const WORD_ORDERS = new Set(['added', 'alphabetical']);

let viewEl = null;
let patternId = null;
let bucket = 'pattern'; // 'pattern' | 'names' | 'other'
let status = null;
let draft = { text: '' };
let wordOrder = readWordOrder();

function readWordOrder() {
  try {
    const saved = window.localStorage.getItem(WORD_ORDER_KEY);
    return WORD_ORDERS.has(saved) ? saved : 'added';
  } catch {
    return 'added';
  }
}

function saveWordOrder(order) {
  try {
    window.localStorage.setItem(WORD_ORDER_KEY, order);
  } catch {
    // A private window can reject localStorage. The screen still works.
  }
}

export function renderWordList(view, { state, params }) {
  viewEl = view;
  patternId = params.patternId ?? null;
  bucket = params.bucket ?? (patternId === null ? 'names' : 'pattern');
  status = null;
  draft = { text: '' };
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
  const list = sortWords(visibleWords(state), wordOrder);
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
      el(
        'div',
        { class: 'section-head' },
        el('h2', { class: 'section-title', text: `${bucket === 'names' ? 'Names' : 'Words'} (${list.length})` }),
        sortControls(),
      ),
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
  if (pattern) {
    return wordOrder === 'alphabetical'
      ? 'Words in this pattern, sorted A–Z. Sorting only changes this screen; sentence dictation recognises common words automatically.'
      : 'Words in this pattern, in the order you added them. Sentence dictation recognises common words automatically.';
  }
  if (bucket === 'names') return 'Names your child knows, like George or Nancy. Names can be used in sentence dictation.';
  return 'Generic words that are not in a spelling pattern yet. You can assign them to a pattern later by editing them.';
}

function sortControls() {
  return el(
    'div',
    { class: 'sort-toggle', role: 'group', 'aria-label': 'Word order' },
    sortButton('added', 'Added order', 'Sort by the order words were added'),
    sortButton('alphabetical', 'A–Z', 'Sort alphabetically'),
  );
}

function sortButton(order, label, ariaLabel) {
  const active = wordOrder === order;
  return el('button', {
    class: `button small${active ? '' : ' ghost'}`,
    type: 'button',
    text: active ? `✓ ${label}` : label,
    'aria-label': ariaLabel,
    'aria-pressed': active ? 'true' : 'false',
    'data-word-order': order,
    onclick: () => setWordOrder(order),
  });
}

function setWordOrder(order) {
  if (wordOrder === order) return;
  wordOrder = order;
  saveWordOrder(order);
  paint(getState());
  viewEl.querySelector(`[data-word-order="${order}"]`)?.focus();
}

function hintText() {
  if (bucket === 'names') return 'Names are saved as names and can be used in sentences like "Nancy, come here."';
  return 'Word dictation uses every word. Sentence dictation recognises common words automatically.';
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
  );
}

async function handleAddWord(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const text = form.elements.namedItem('text').value;
  const isNames = bucket === 'names';

  if (!text.trim()) {
    setStatus('error', isNames ? 'Type a name first.' : 'Type a word first.');
    viewEl.querySelector('#new-word-text')?.focus();
    return;
  }

  draft = { text };

  try {
    const { word } = await transact((state) =>
      addWord(state, {
        patternId: bucket === 'pattern' ? patternId : null,
        text,
        role: isNames ? 'name' : null,
      }),
    );
    draft = { text: '' };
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

      return transact((state) =>
        addWords(state, {
          patternId: bucket === 'pattern' ? patternId : null,
          texts: entries,
          role: isNames ? 'name' : null,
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
    );
  }

  const savedText = await formDialog({
    title: isName ? 'Edit name' : 'Edit word',
    fields,
    confirmLabel: 'Save',
    submit: async (values) => {
      await transact((s) =>
        updateWord(s, word.id, {
          text: values.text,
          patternId: isName ? null : (values.patternId || null),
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
