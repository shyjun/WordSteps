/**
 * Dictionary overview: patterns, names, and generic words with no pattern.
 * Adding words gives two clear options: Generic word or Name.
 */

import {
  addPattern,
  addWords,
  deletePattern,
  importWords,
  parseWordList,
  patternSummary,
  counts,
  renamePattern,
  splitWordList,
} from '../core/dictionary.js';
import { addStarterWords, getState, transact } from '../storage/store.js';
import { el } from './dom.js';
import { confirmDialog, formDialog } from './dialogs.js';
import { describeAdd } from './add-summary.js';

let viewEl = null;
let status = null;
let importDraft = {
  destination: 'pattern',
  name: 'School words',
  fileName: '',
  text: '',
  preview: null,
};

export function renderDictionary(view, { state }) {
  viewEl = view;
  status = null;
  paint(state);
}

function setStatus(tone, text) {
  status = { tone, text };
  paint(getState());
}

async function seedStarterWords() {
  try {
    await addStarterWords();
    setStatus('', 'Starter words added. You can edit or delete the list any time.');
  } catch (error) {
    setStatus('error', error?.message ?? 'Could not add the starter words.');
  }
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
        text: 'Collect words your child is learning. Add names, or add generic words and put them in a spelling pattern. Sentence practice recognises common words automatically.',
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
          el('button', { class: 'button small', type: 'button', text: 'Add generic words', onclick: openAddGenericWord }),
          el('button', { class: 'button ghost small', type: 'button', text: 'Add names', onclick: openAddName }),
        ),
      ),
      el('p', { class: 'field-hint', text: 'Generic words are used in word dictation. Sentence dictation recognises common words by itself. Names are kept separate.' }),
    ),
    importSection(),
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
            totals.words === 0 && totals.names === 0 && totals.otherWords === 0
              ? el(
                  'div',
                  { class: 'button-row' },
                  el('button', {
                    class: 'button small',
                    type: 'button',
                    text: 'Add starter words',
                    onclick: seedStarterWords,
                  }),
                )
              : null,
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
        bucketRow('Generic words', '#/dictionary/other', totals.otherWords, 'Words not in a spelling pattern'),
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

function importSection() {
  const isPattern = importDraft.destination === 'pattern';
  const canImport = Boolean(importDraft.text) && (importDraft.preview?.words.length ?? 0) > 0;

  const destination = el(
    'select',
    {
      class: 'input',
      id: 'import-destination',
      onchange: (event) => {
        importDraft.destination = event.target.value;
        status = null;
        paint(getState());
      },
    },
    el('option', { value: 'pattern', text: 'A named list' }),
    el('option', { value: 'other', text: 'Generic words' }),
  );
  destination.value = importDraft.destination;

  const nameInput = el('input', {
    class: 'input',
    id: 'import-list-name',
    type: 'text',
    value: importDraft.name,
    placeholder: 'School words',
    autocomplete: 'off',
    autocapitalize: 'words',
    spellcheck: 'false',
    oninput: (event) => {
      importDraft.name = event.target.value;
    },
  });

  const fileInput = el('input', {
    id: 'import-words-file',
    class: 'visually-hidden-input',
    type: 'file',
    accept: '.txt,text/plain',
    onchange: handleImportFile,
  });

  return el(
    'section',
    { class: 'panel' },
    el('h2', { class: 'section-title', text: 'Import from text file' }),
    el('p', {
      class: 'field-hint',
      text: 'Choose a plain .txt file with one word per line. Blank lines and duplicates are skipped. Common words are recognised for sentence practice automatically.',
    }),
    el(
      'form',
      { class: 'add-word', novalidate: '', onsubmit: handleImportSubmit },
      el(
        'div',
        { class: 'tag-row' },
        el(
          'div',
          { class: 'field' },
          el('label', { for: 'import-destination', text: 'Add to' }),
          destination,
        ),
        isPattern
          ? el(
              'div',
              { class: 'field' },
              el('label', { for: 'import-list-name', text: 'List name' }),
              nameInput,
            )
          : null,
      ),
      el(
        'div',
        { class: 'field' },
        el('label', { for: 'import-words-file', text: 'Words file' }),
        fileInput,
        el('label', {
          class: 'file-picker button ghost',
          for: 'import-words-file',
          text: importDraft.fileName ? 'Choose another file…' : 'Choose .txt file…',
        }),
        el('p', {
          class: 'field-hint',
          'aria-live': 'polite',
          text: importFileSummary(),
        }),
      ),
      el('button', {
        class: 'button',
        type: 'submit',
        text: 'Import words',
        disabled: canImport ? null : '',
      }),
    ),
  );
}

function importFileSummary() {
  if (!importDraft.fileName || !importDraft.preview) {
    return 'One word per line. Commas also separate words.';
  }

  const { fileName, preview } = importDraft;
  if (preview.words.length === 0) return `${fileName} · no words found.`;

  const parts = [
    `${preview.words.length} unique ${preview.words.length === 1 ? 'word' : 'words'} from ${preview.total} ${preview.total === 1 ? 'entry' : 'entries'}`,
  ];
  if (preview.duplicates.length > 0) {
    parts.push(
      `${preview.duplicates.length} duplicate${preview.duplicates.length === 1 ? '' : 's'} skipped`,
    );
  }
  return `${fileName} · ${parts.join(' · ')}`;
}

async function handleImportFile(event) {
  const input = event.target;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;

  try {
    const text = await file.text();
    const preview = parseWordList(text);
    importDraft = { ...importDraft, fileName: file.name, text, preview };
    status = preview.words.length === 0
      ? { tone: 'warn', text: `No words found in ${file.name}.` }
      : null;
    paint(getState());
  } catch (error) {
    console.error(error);
    importDraft = { ...importDraft, fileName: '', text: '', preview: null };
    setStatus('error', 'Could not read that file.');
  }
}

async function handleImportSubmit(event) {
  event.preventDefault();

  if (!importDraft.text || (importDraft.preview?.words.length ?? 0) === 0) {
    setStatus('error', 'Choose a text file with at least one word first.');
    return;
  }

  const isPattern = importDraft.destination === 'pattern';
  const name = isPattern ? importDraft.name.trim() : '';
  if (isPattern && !name) {
    setStatus('error', 'Enter a name for the list.');
    return;
  }

  try {
    const result = await transact((state) =>
      importWords(state, { texts: importDraft.text, patternName: name }),
    );
    importDraft = { ...importDraft, fileName: '', text: '', preview: null };
    setStatus('ok', importSummary(result, name));
  } catch (error) {
    setStatus('error', error.message);
  }
}

function importSummary(result, listName) {
  const target = listName ? `"${result.pattern?.name ?? listName}"` : 'Generic words';
  const added = result.added === 0
    ? `No new words added to ${target}`
    : `Added ${result.added} ${result.added === 1 ? 'word' : 'words'} to ${target}`;

  const skipped = [];
  if (result.alreadyPresent > 0) {
    skipped.push(`${result.alreadyPresent} already in the list`);
  }
  if (result.duplicatesInFile > 0) {
    skipped.push(
      `${result.duplicatesInFile} duplicate${result.duplicatesInFile === 1 ? '' : 's'} in the file`,
    );
  }

  const created = result.patternCreated ? 'New list created. ' : '';
  return skipped.length ? `${created}${added} · ${skipped.join(' · ')}.` : `${created}${added}.`;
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

async function openAddGenericWord() {
  const state = getState();
  const patternOptions = [
    { value: '', label: 'No pattern' },
    ...state.patterns.map((pattern) => ({ value: pattern.id, label: pattern.name })),
  ];

  const summary = await formDialog({
    title: 'Add generic words',
    description: 'Add one word per line, or separate words with commas. Generic words work in word dictation, and sentence dictation recognises common words automatically. You can optionally assign them all to a spelling pattern.',
    fields: [
      {
        name: 'texts',
        label: 'Words',
        type: 'textarea',
        rows: 4,
        placeholder: 'water\ntheatre\nchicken',
        hint: 'One word per line, or separated by commas.',
        required: true,
      },
      { name: 'patternId', label: 'Pattern (optional)', type: 'select', options: patternOptions, value: '' },
    ],
    confirmLabel: 'Add words',
    submit: async (values) => {
      const entries = splitWordList(values.texts);
      if (entries.length === 0) throw new Error('No words found in that text.');

      const result = await transact((s) =>
        addWords(s, {
          patternId: values.patternId || null,
          texts: entries,
        }),
      );

      // Keep the dialog open when nothing could be added, so nothing is lost.
      if (result.added.length === 0) throw new Error(describeAdd(result, 'word'));
      return result;
    },
  });

  if (summary) setStatus('ok', describeAdd(summary, 'word'));
}

async function openAddName() {
  const summary = await formDialog({
    title: 'Add names',
    description: 'Names can be anything your child knows: George, Nancy, Mom, Grandma...',
    fields: [
      {
        name: 'texts',
        label: 'Names',
        type: 'textarea',
        rows: 4,
        placeholder: 'Nancy\nGeorge\nMom',
        hint: 'One name per line, or separated by commas.',
        required: true,
      },
    ],
    confirmLabel: 'Add names',
    submit: async (values) => {
      const entries = splitWordList(values.texts);
      if (entries.length === 0) throw new Error('No names found in that text.');

      const result = await transact((s) =>
        addWords(s, { patternId: null, texts: entries, role: 'name' }),
      );

      if (result.added.length === 0) throw new Error(describeAdd(result, 'name'));
      return result;
    },
  });

  if (summary) setStatus('ok', describeAdd(summary, 'name'));
}
