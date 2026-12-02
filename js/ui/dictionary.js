/**
 * Dictionary overview: spelling patterns and the Special Words shortcut.
 * Creating, renaming and deleting happens in dialogs; word editing lives in
 * word-list.js.
 */

import {
  addPattern,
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
        text: 'Collect the words your child learns, grouped by spelling pattern. Names and odd words go in Special Words.',
      }),
    ),
    statusBar(),
    el(
      'section',
      { class: 'section' },
      el(
        'div',
        { class: 'section-head' },
        el('h2', { class: 'section-title', text: `Patterns (${totals.patterns})` }),
        el('button', {
          class: 'button small',
          type: 'button',
          text: 'New pattern',
          onclick: createPattern,
        }),
      ),
      patterns.length > 0
        ? el('ul', { class: 'list' }, ...patterns.map(patternRow))
        : el(
            'div',
            { class: 'empty' },
            el('p', { text: 'No patterns yet. Create one for a spelling pattern your child is learning, such as "ck" or "at".' }),
            el('p', { class: 'hint', text: 'For example: ck — duck, luck, clock.' }),
          ),
    ),
    el(
      'section',
      { class: 'section' },
      el('h2', { class: 'section-title', text: 'Special Words' }),
      el(
        'a',
        { class: 'list-row special-row', href: '#/dictionary/special' },
        el(
          'span',
          { class: 'row-main' },
          el('span', { class: 'row-title', text: 'Special Words' }),
          el('span', {
            class: 'row-meta',
            text: `${totals.specialWords} ${totals.specialWords === 1 ? 'word' : 'words'} · names, places, one-offs`,
          }),
        ),
        el('span', { class: 'row-chevron', text: '→', 'aria-hidden': 'true' }),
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
