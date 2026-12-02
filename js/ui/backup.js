/**
 * Backup / Restore screen.
 *
 * Export writes a plain JSON file the parent can keep elsewhere. Import
 * validates first, shows a dry-run merge report, and only writes on explicit
 * confirmation. Merge never overwrites existing data.
 */

import {
  BACKUP_FILENAME,
  mergeBackup,
  parseBackup,
  serializeBackup,
} from '../core/backup.js';
import { getState, transact } from '../storage/store.js';
import { el, formatDate } from './dom.js';

let viewEl = null;
let status = null;
let report = null;

export function renderBackup(view, { state }) {
  viewEl = view;
  status = null;
  report = null;
  paint(state);
}

function setStatus(tone, text) {
  status = { tone, text };
  paint(getState());
}

function setReport(next) {
  report = next;
  paint(getState());
}

function paint(state) {
  const totals = {
    patterns: state.patterns.length,
    words: state.words.length,
  };
  const lastBackup = state.settings?.lastBackupAt;

  viewEl.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Backup / Restore' }),
      el('p', {
        class: 'lead',
        text: 'Export your dictionary to a plain JSON file, or merge a backup back in on this device.',
      }),
    ),

    status
      ? el('p', { class: `status ${status.tone}`, role: 'status', text: status.text })
      : null,

    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'Export' }),
      el('p', {
        text: `Save a copy of ${totals.patterns} ${totals.patterns === 1 ? 'pattern' : 'patterns'} and ${totals.words} ${totals.words === 1 ? 'word' : 'words'} as ${BACKUP_FILENAME}.`,
      }),
      el('p', {
        class: 'field-hint',
        text: lastBackup
          ? `Last backup: ${formatDate(lastBackup)}.`
          : 'No backup yet. Words live only in this browser until you export them.',
      }),
      el('button', {
        class: 'button',
        type: 'button',
        text: 'Export backup',
        onclick: handleExport,
      }),
    ),

    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'Restore / merge' }),
      el('p', {
        text: 'Choose a WordSteps backup file. It will be checked first, then merged in. Existing words and patterns are never overwritten or duplicated.',
      }),
      el('input', {
        id: 'backup-file',
        class: 'visually-hidden-input',
        type: 'file',
        accept: '.json,application/json',
        onchange: handleFilePicked,
      }),
      el(
        'label',
        { class: 'file-picker button ghost', for: 'backup-file' },
        'Choose backup file…',
      ),
      el('p', {
        class: 'field-hint',
        text: 'The file stays on your device. Nothing is uploaded.',
      }),
    ),

    report ? renderReport(report) : null,

    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'How merge works' }),
      el(
        'ul',
        { class: 'missing-list' },
        el('li', { text: 'Existing data wins. A word or pattern already on this device is kept.' }),
        el('li', { text: 'Same word in the same list (ignoring case) is skipped as a duplicate.' }),
        el('li', { text: 'A pattern with the same name but a different id is merged into the existing pattern.' }),
        el('li', { text: 'Everything skipped is reported. Nothing is deleted silently.' }),
      ),
    ),
  );
}

function renderReport(current) {
  const { summary, payload, tone, title } = current;
  const items = [];

  if (payload) {
    items.push(
      el('p', {
        class: 'field-hint',
        text: `File contains ${payload.patterns.length} ${payload.patterns.length === 1 ? 'pattern' : 'patterns'} and ${payload.words.length} ${payload.words.length === 1 ? 'word' : 'words'}.`,
      }),
    );
  }

  if (summary) {
    items.push(
      el(
        'div',
        { class: 'stat-grid stat-grid-compact' },
        stat(summary.patternsAdded, 'Patterns added'),
        stat(summary.patternsSkipped, 'Patterns skipped'),
        stat(summary.wordsAdded, 'Words added'),
        stat(summary.wordsSkipped, 'Words skipped'),
      ),
    );

    if (summary.skipped.length > 0) {
      items.push(
        el('h3', { class: 'section-title', text: 'Skipped details' }),
        el(
          'ul',
          { class: 'missing-list' },
          ...summary.skipped.map((entry) => el('li', { text: entry.message })),
        ),
      );
    } else if (current.kind === 'done') {
      items.push(el('p', { class: 'field-hint', text: 'Nothing was skipped.' }));
    }
  }

  if (current.kind === 'preview') {
    items.push(
      el(
        'div',
        { class: 'button-row' },
        el('button', { class: 'button', type: 'button', text: 'Merge into this device', onclick: applyMerge }),
        el('button', { class: 'button ghost', type: 'button', text: 'Cancel', onclick: clearReport }),
      ),
    );
  }

  return el(
    'section',
    { class: `panel report ${tone}` },
    el('h2', { class: 'section-title', text: title }),
    ...items,
  );
}

function stat(value, label) {
  return el(
    'div',
    { class: 'stat' },
    el('span', { class: 'stat-value', text: String(value) }),
    el('span', { class: 'stat-label', text: label }),
  );
}

async function handleExport() {
  try {
    status = null;
    const text = serializeBackup(getState());
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = el('a', { href: url, download: BACKUP_FILENAME });
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);

    await transact((state) => ({
      ...state,
      settings: {
        ...state.settings,
        lastBackupAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }));

    setStatus('ok', `Backup exported as ${BACKUP_FILENAME}.`);
  } catch (error) {
    console.error(error);
    setStatus('error', 'Could not export the backup. Please try again.');
  }
}

async function handleFilePicked(event) {
  const input = event.target;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;

  status = null;
  report = null;
  paint(getState());

  try {
    const text = await file.text();
    const payload = parseBackup(text);
    const dryRun = mergeBackup(getState(), payload);

    setReport({
      kind: 'preview',
      tone: 'notice',
      title: `Ready to merge "${file.name}"`,
      payload,
      summary: dryRun.summary,
      apply: () => dryRun,
    });
  } catch (error) {
    console.error(error);
    const message =
      error?.code === 'invalid-json' ||
      error?.code === 'invalid-backup' ||
      error?.code === 'newer-backup'
        ? error.message
        : 'Could not read that backup file.';
    setReport({
      kind: 'error',
      tone: 'error',
      title: 'Backup could not be imported',
      payload: null,
      summary: null,
    });
    setStatus('error', message);
  }
}

async function applyMerge() {
  if (!report || report.kind !== 'preview') return;

  try {
    const payload = report.payload;
    const result = await transact((state) => mergeBackup(state, payload));
    setReport({
      kind: 'done',
      tone: 'ok',
      title: 'Merge complete',
      payload,
      summary: result.summary,
    });
    setStatus('ok', mergeStatus(result.summary));
  } catch (error) {
    console.error(error);
    setStatus('error', 'The merge could not be saved. Your existing data was not changed.');
  }
}

function clearReport() {
  report = null;
  status = null;
  paint(getState());
}

function mergeStatus(summary) {
  const added = summary.patternsAdded + summary.wordsAdded;
  const skipped = summary.patternsSkipped + summary.wordsSkipped;
  if (added === 0 && skipped === 0) return 'The backup was merged. Nothing new to add.';
  if (added === 0) return `Nothing new was added. ${skipped} ${skipped === 1 ? 'item was' : 'items were'} skipped.`;
  if (skipped === 0) return `Merged ${summary.patternsAdded} ${summary.patternsAdded === 1 ? 'pattern' : 'patterns'} and ${summary.wordsAdded} ${summary.wordsAdded === 1 ? 'word' : 'words'}.`;
  return `Added ${summary.patternsAdded} ${summary.patternsAdded === 1 ? 'pattern' : 'patterns'} and ${summary.wordsAdded} ${summary.wordsAdded === 1 ? 'word' : 'words'} · ${skipped} skipped.`;
}
