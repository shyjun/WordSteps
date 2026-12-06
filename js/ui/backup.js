/**
 * Backup / Restore screen.
 *
 * Export writes one plain JSON file containing every child and their
 * dictionary. Import still accepts older single-dictionary backups, which are
 * merged into a chosen child. Restore is a dry run until the parent confirms.
 * Merge never overwrites existing data.
 */

import {
  BACKUP_FILENAME,
  mergeBackup,
  mergeProfilesBackup,
  parseBackupFile,
  serializeProfilesBackup,
} from '../core/backup.js';
import {
  createChild,
  getActiveChild,
  getChildren,
  getProfiles,
  markBackupCompleted,
  replaceProfiles,
  switchChild,
  transact,
} from '../storage/store.js';
import { el, formatDate } from './dom.js';

let viewEl = null;
let status = null;
let report = null;

export function renderBackup(view) {
  viewEl = view;
  status = null;
  report = null;
  paint();
}

function setStatus(tone, text) {
  status = { tone, text };
  paint();
}

function setReport(next) {
  report = next;
  paint();
}

function paint() {
  const root = getProfiles();
  const children = root.children;
  const active = getActiveChild();
  const totals = children.reduce(
    (sum, child) => ({
      patterns: sum.patterns + child.dictionary.patterns.length,
      words: sum.words + child.dictionary.words.length,
    }),
    { patterns: 0, words: 0 },
  );
  const lastBackup = active?.dictionary.settings?.lastBackupAt;

  viewEl.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Backup / Restore' }),
      el('p', {
        class: 'lead',
        text: 'Export every child to one plain JSON file, or merge a backup back in on this device.',
      }),
    ),

    ...(status
      ? [el('p', { class: `status ${status.tone}`, role: 'status', text: status.text })]
      : []),

    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'Export' }),
      el('p', {
        text: `Save ${children.length} ${children.length === 1 ? 'child' : 'children'}, ${totals.patterns} ${totals.patterns === 1 ? 'pattern' : 'patterns'} and ${totals.words} ${totals.words === 1 ? 'word' : 'words'} as ${BACKUP_FILENAME}.`,
      }),
      el('p', {
        class: 'field-hint',
        text: lastBackup
          ? `Last backup for ${active?.name ?? 'this child'}: ${formatDate(lastBackup)}.`
          : 'No backup yet. Everything lives only in this browser until you export it.',
      }),
      el('p', {
        class: 'field-hint',
        text: 'All children are included in the same file.',
      }),
      el('button', {
        class: 'button',
        type: 'button',
        text: 'Export backup',
        disabled: children.length === 0,
        onclick: handleExport,
      }),
    ),

    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'Restore / merge' }),
      el('p', {
        text: 'Choose a WordSteps backup file. It will be checked first, then merged. Existing words, patterns and children are never overwritten or duplicated.',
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
        text: children.length === 0
          ? 'An older single-dictionary backup will create a child called "Restored child". You can rename it afterwards.'
          : 'Older single-dictionary backups can be merged into the child you choose.',
      }),
    ),

    ...(report ? [renderReport(report)] : []),

    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'How merge works' }),
      el(
        'ul',
        { class: 'missing-list' },
        el('li', { text: 'Existing data wins. A word, pattern or child already on this device is kept.' }),
        el('li', { text: 'Children are matched by id first, then by name.' }),
        el('li', { text: 'Same word in the same list (ignoring case) is skipped as a duplicate.' }),
        el('li', { text: 'A pattern with the same name but a different id is merged into the existing pattern.' }),
        el('li', { text: 'Everything skipped is reported. Nothing is deleted silently.' }),
      ),
    ),
  );
}

function renderReport(current) {
  const children = getChildren();
  const items = [];

  if (current.payload) {
    const message =
      current.format === 'profiles'
        ? `File contains ${current.payload.children.length} ${current.payload.children.length === 1 ? 'child' : 'children'} and ${current.payload.children.reduce((sum, child) => sum + child.words.length, 0)} words.`
        : `File contains ${current.payload.patterns.length} ${current.payload.patterns.length === 1 ? 'pattern' : 'patterns'} and ${current.payload.words.length} ${current.payload.words.length === 1 ? 'word' : 'words'}.`;
    items.push(el('p', { class: 'field-hint', text: message }));
  }

  if (current.summary) {
    if (current.format === 'profiles') {
      items.push(
        el(
          'div',
          { class: 'stat-grid stat-grid-compact' },
          stat(current.summary.childrenAdded, 'Children added'),
          stat(current.summary.childrenMerged, 'Children merged'),
          stat(current.summary.wordsAdded, 'Words added'),
          stat(current.summary.wordsSkipped, 'Words skipped'),
        ),
      );

      if (current.summary.children.length > 0) {
        items.push(
          el('h3', { class: 'section-title', text: 'Children' }),
          el(
            'ul',
            { class: 'missing-list' },
            ...current.summary.children.map((child) =>
              el('li', {
                text: `${child.name}: ${child.added} ${child.added === 1 ? 'word' : 'words'} added${child.skipped > 0 ? `, ${child.skipped} skipped` : ''}.`,
              }),
            ),
          ),
        );
      }
    } else {
      items.push(
        el(
          'div',
          { class: 'stat-grid stat-grid-compact' },
          stat(current.summary.patternsAdded, 'Patterns added'),
          stat(current.summary.patternsSkipped, 'Patterns skipped'),
          stat(current.summary.wordsAdded, 'Words added'),
          stat(current.summary.wordsSkipped, 'Words skipped'),
        ),
      );
    }

    if (current.summary.skipped.length > 0) {
      items.push(
        el('h3', { class: 'section-title', text: 'Skipped details' }),
        el(
          'ul',
          { class: 'missing-list' },
          ...current.summary.skipped.map((entry) => el('li', { text: entry.message })),
        ),
      );
    } else if (current.kind === 'done') {
      items.push(el('p', { class: 'field-hint', text: 'Nothing was skipped.' }));
    }
  }

  if (current.kind === 'preview' && current.format === 'dictionary') {
    if (children.length === 0) {
      items.push(
        el('p', {
          class: 'field-hint',
          text: 'A new child called "Restored child" will be created for this backup.',
        }),
      );
    } else if (children.length > 1) {
      const select = el(
        'select',
        {
          id: 'backup-target',
          class: 'input',
          onchange: (event) => {
            const next = buildDictionaryReport(current.payload, current.fileName, event.target.value);
            setReport(next);
          },
        },
        ...children.map((child) => el('option', { value: child.id, text: child.name })),
      );
      select.value = current.targetId ?? children[0].id;
      items.push(
        el(
          'div',
          { class: 'field' },
          el('label', { for: 'backup-target', text: 'Merge into child' }),
          select,
        ),
      );
    } else {
      items.push(
        el('p', {
          class: 'field-hint',
          text: `Merging into ${children[0].name}.`,
        }),
      );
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
    { class: `panel report ${current.tone}` },
    el('h2', { class: 'section-title', text: current.title }),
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

function buildProfilesReport(payload, fileName) {
  const dryRun = mergeProfilesBackup(getProfiles(), payload);
  return {
    kind: 'preview',
    tone: 'notice',
    title: `Ready to merge "${fileName}"`,
    fileName,
    format: 'profiles',
    payload,
    summary: dryRun.summary,
  };
}

function buildDictionaryReport(payload, fileName, targetId) {
  const children = getChildren();
  const target =
    children.find((child) => child.id === targetId) ??
    getActiveChild() ??
    children[0] ??
    null;

  if (!target) {
    return {
      kind: 'preview',
      tone: 'notice',
      title: `Ready to merge "${fileName}"`,
      fileName,
      format: 'dictionary',
      payload,
      targetId: null,
      summary: {
        patternsAdded: payload.patterns.length,
        patternsSkipped: 0,
        wordsAdded: payload.words.length,
        wordsSkipped: 0,
        skipped: [],
      },
    };
  }

  const dryRun = mergeBackup(target.dictionary, payload);
  return {
    kind: 'preview',
    tone: 'notice',
    title: `Ready to merge "${fileName}"`,
    fileName,
    format: 'dictionary',
    payload,
    targetId: target.id,
    summary: dryRun.summary,
  };
}

async function handleExport() {
  try {
    status = null;
    const root = getProfiles();
    if (root.children.length === 0) {
      setStatus('warn', 'Add a child before creating a backup.');
      return;
    }

    const text = serializeProfilesBackup(root);
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = el('a', { href: url, download: BACKUP_FILENAME });
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);

    await markBackupCompleted();
    setStatus('ok', `Backup exported as ${BACKUP_FILENAME}. All children are included.`);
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
  paint();

  try {
    const text = await file.text();
    const parsed = parseBackupFile(text);
    const next =
      parsed.kind === 'profiles'
        ? buildProfilesReport(parsed.payload, file.name)
        : buildDictionaryReport(parsed.payload, file.name, getActiveChild()?.id ?? null);
    setReport(next);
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
  const current = report;

  try {
    if (current.format === 'profiles') {
      const result = mergeProfilesBackup(getProfiles(), current.payload);
      await replaceProfiles(result.state);
      setReport({
        ...current,
        kind: 'done',
        tone: 'ok',
        title: 'Merge complete',
        summary: result.summary,
      });
      setStatus('ok', mergeStatus(result.summary, 'profiles'));
      return;
    }

    let target = current.targetId
      ? getChildren().find((child) => child.id === current.targetId) ?? null
      : null;

    if (!target) {
      target = await createChild({ name: 'Restored child' });
    } else if (getActiveChild()?.id !== target.id) {
      await switchChild(target.id);
    }

    const result = await transact((state) => mergeBackup(state, current.payload));
    setReport({
      ...current,
      kind: 'done',
      tone: 'ok',
      title: 'Merge complete',
      summary: result.summary,
    });
    setStatus('ok', mergeStatus(result.summary, 'dictionary'));
  } catch (error) {
    console.error(error);
    setStatus('error', 'The merge could not be saved. Your existing data was not changed.');
  }
}

function clearReport() {
  report = null;
  status = null;
  paint();
}

function mergeStatus(summary, format) {
  if (format === 'profiles') {
    const added = summary.wordsAdded;
    const skipped = summary.wordsSkipped;
    if (summary.childrenAdded === 0 && summary.childrenMerged === 0) {
      return 'The backup contained no children.';
    }
    const childPart = `${summary.childrenAdded} ${summary.childrenAdded === 1 ? 'child' : 'children'} added, ${summary.childrenMerged} merged`;
    if (added === 0 && skipped === 0) return `${childPart}. Nothing new to add.`;
    if (added === 0) return `${childPart} · nothing new was added, ${skipped} ${skipped === 1 ? 'item was' : 'items were'} skipped.`;
    if (skipped === 0) return `${childPart} · ${added} ${added === 1 ? 'word' : 'words'} added.`;
    return `${childPart} · ${added} ${added === 1 ? 'word' : 'words'} added, ${skipped} skipped.`;
  }

  const added = summary.patternsAdded + summary.wordsAdded;
  const skipped = summary.patternsSkipped + summary.wordsSkipped;
  if (added === 0 && skipped === 0) return 'The backup was merged. Nothing new to add.';
  if (added === 0) return `Nothing new was added. ${skipped} ${skipped === 1 ? 'item was' : 'items were'} skipped.`;
  if (skipped === 0) return `Merged ${summary.patternsAdded} ${summary.patternsAdded === 1 ? 'pattern' : 'patterns'} and ${summary.wordsAdded} ${summary.wordsAdded === 1 ? 'word' : 'words'}.`;
  return `Added ${summary.patternsAdded} ${summary.patternsAdded === 1 ? 'pattern' : 'patterns'} and ${summary.wordsAdded} ${summary.wordsAdded === 1 ? 'word' : 'words'} · ${skipped} skipped.`;
}
