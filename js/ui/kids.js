/**
 * Child picker: the app's starting screen.
 *
 * Each child owns a separate dictionary. Choosing one makes it active and
 * returns to the current child's dashboard.
 */

import { counts } from '../core/dictionary.js';
import { DEFAULT_CHILD_NAME } from '../core/profiles.js';
import { normalizeText } from '../core/util.js';
import {
  createChild,
  getActiveChild,
  getChildren,
  removeChild,
  switchChild,
  updateChild,
} from '../storage/store.js';
import { formDialog } from './dialogs.js';
import { el } from './dom.js';

export function renderKids(view) {
  const children = getChildren();
  const active = getActiveChild();
  const needsRename = children.some((child) => child.name === DEFAULT_CHILD_NAME);

  const notice = needsRename
    ? el('p', {
        class: 'notice notice-warn',
        text: 'Your existing dictionary is under "My child". Rename it so it is easier to recognise.',
      })
    : null;

  view.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Children' }),
      el('p', {
        class: 'lead',
        text: 'Choose whose words to practise. Each child has their own dictionary, spelling patterns, and sentence practice.',
      }),
    ),

    ...(notice ? [notice] : []),

    el(
      'section',
      { class: 'section' },
      el(
        'div',
        { class: 'section-head' },
        el('h2', { class: 'section-title', text: children.length === 0 ? 'Add your first child' : 'Choose a child' }),
        el('button', {
          class: 'button small',
          type: 'button',
          text: 'Add child',
          onclick: openAddChild,
        }),
      ),
      children.length === 0
        ? el(
            'div',
            { class: 'empty' },
            el('p', { text: 'No children yet. Add a name to create the first dictionary.' }),
            el('p', { class: 'hint', text: 'You can add another child at any time. Their words are kept separate.' }),
          )
        : el('ul', { class: 'kids-list' }, ...children.map((child) => kidRow(child, active?.id === child.id))),
    ),
  );
}

function kidRow(child, isActive) {
  const totals = counts(child.dictionary);
  const totalWords = totals.words + totals.names + totals.otherWords;
  const meta = `${totalWords} ${totalWords === 1 ? 'word' : 'words'} · ${totals.patterns} ${totals.patterns === 1 ? 'pattern' : 'patterns'}`;
  const initial = child.name.trim().charAt(0).toUpperCase() || '?';

  return el(
    'li',
    { class: `kid-card${isActive ? ' is-current' : ''}` },
    el(
      'button',
      {
        class: 'kid-main',
        type: 'button',
        onclick: () => openChild(child.id),
        'aria-label': `Open ${child.name}'s dictionary`,
        'aria-current': isActive ? 'true' : null,
      },
      el('span', { class: 'kid-avatar', 'aria-hidden': 'true', text: initial }),
      el(
        'span',
        { class: 'kid-copy' },
        el(
          'span',
          { class: 'kid-name-row' },
          el('span', { class: 'kid-name', text: child.name }),
          isActive ? el('span', { class: 'pill', text: 'Current' }) : null,
        ),
        child.grade ? el('span', { class: 'kid-grade', text: child.grade }) : null,
        el('span', { class: 'kid-meta', text: meta }),
      ),
    ),
    el(
      'div',
      { class: 'kid-actions' },
      el('button', {
        class: 'button ghost small',
        type: 'button',
        text: 'Rename',
        onclick: () => openRenameChild(child),
      }),
      el('button', {
        class: 'button ghost small danger-text',
        type: 'button',
        text: 'Delete',
        onclick: () => openDeleteChild(child),
      }),
    ),
  );
}

async function openChild(childId) {
  try {
    if (getActiveChild()?.id !== childId) await switchChild(childId);
    window.location.hash = '#/dashboard';
  } catch (error) {
    console.error(error);
  }
}

async function openAddChild() {
  const child = await formDialog({
    title: 'Add child',
    description: 'Give each child their own dictionary. You can add a grade or class if you like.',
    fields: [
      { name: 'name', label: 'Name', type: 'text', placeholder: 'e.g. Aarav', required: true },
      { name: 'grade', label: 'Grade / class (optional)', type: 'text', placeholder: 'e.g. 1st standard' },
      {
        name: 'starterWords',
        label: 'Add starter words',
        type: 'checkbox',
        checked: true,
        hint: '30 basic words so you can try word and sentence practice right away. Each child gets their own copy, and you can delete the list later.',
      },
    ],
    confirmLabel: 'Add child',
    submit: async (values) =>
      createChild({
        name: values.name,
        grade: values.grade,
        starterWords: values.starterWords,
      }),
  });

  if (child) window.location.hash = '#/dashboard';
}

async function openRenameChild(child) {
  await formDialog({
    title: `Rename ${child.name}`,
    fields: [
      { name: 'name', label: 'Name', type: 'text', value: child.name, required: true },
      { name: 'grade', label: 'Grade / class (optional)', type: 'text', value: child.grade ?? '' },
    ],
    confirmLabel: 'Save changes',
    submit: async (values) => updateChild(child.id, { name: values.name, grade: values.grade }),
  });
}

async function openDeleteChild(child) {
  const confirmed = await formDialog({
    title: `Delete ${child.name}?`,
    description: `This permanently removes ${child.name}'s dictionary, including every word and spelling pattern. This cannot be undone. Type the name to confirm.`,
    fields: [
      { name: 'confirm', label: `Type "${child.name}" to confirm`, type: 'text', required: true },
    ],
    confirmLabel: 'Delete child',
    danger: true,
    submit: async (values) => {
      if (normalizeText(values.confirm) !== normalizeText(child.name)) {
        throw new Error('The name does not match.');
      }
      return true;
    },
  });

  if (confirmed) await removeChild(child.id);
}
