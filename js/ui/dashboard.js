import { counts } from '../core/dictionary.js';
import { STARTER_PATTERN_NAME } from '../core/starter-words.js';
import { effectiveTags } from '../core/word-types.js';
import { APP_VERSION } from '../core/config.js';
import { addStarterWords, getActiveChild } from '../storage/store.js';
import { el, formatDate } from './dom.js';

const SECTIONS = [
  {
    href: '#/dictionary',
    title: 'Dictionary',
    text: 'Group words by spelling pattern, and keep names and other words you want to practise.',
    action: 'Open dictionary',
  },
  {
    href: '#/words',
    title: 'Dictate Words',
    text: 'Read words aloud while your child writes them. Choose a pattern or the whole dictionary.',
    action: 'Practise words',
  },
  {
    href: '#/sentences',
    title: 'Dictate Sentences',
    text: 'Build simple, correct sentences from words your child already knows.',
    action: 'Practise sentences',
  },
  {
    href: '#/backup',
    title: 'Backup / Restore',
    text: 'Export every child to one file, or merge a backup in from another device.',
    action: 'Manage backup',
  },
];

async function seedStarterWords(button) {
  button.disabled = true;
  try {
    await addStarterWords();
  } catch (error) {
    button.disabled = false;
    window.alert(error?.message ?? 'Could not add the starter words.');
  }
}

function stat(value, label) {
  return el(
    'div',
    { class: 'stat' },
    el('span', { class: 'stat-value', text: String(value) }),
    el('span', { class: 'stat-label', text: label }),
  );
}

export function renderDashboard(view, { state }) {
  const totals = counts(state);
  const sentenceWords = state.words.filter((word) => effectiveTags(word).role).length;
  const child = getActiveChild();
  const childName = child?.name ?? 'your child';
  const neverBackedUp = !state.settings?.lastBackupAt;
  const isEmpty = totals.patterns === 0 && totals.names === 0 && totals.otherWords === 0;
  const starterOnly =
    state.patterns.length === 1 &&
    state.patterns[0].name === STARTER_PATTERN_NAME &&
    state.words.length > 0 &&
    state.words.every((word) => word.patternId === state.patterns[0].id);

  view.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Home' }),
      el('p', {
        class: 'lead',
        text: `Keep the words ${childName} has learned, then practise them together.`,
      }),
    ),

    el(
      'section',
      { class: 'section' },
      el('h2', { class: 'section-title', text: 'At a glance' }),
      el(
        'div',
        { class: 'stat-grid' },
        stat(totals.patterns, 'Patterns'),
        stat(totals.words, 'Pattern words'),
        stat(totals.names, 'Names'),
        stat(totals.otherWords, 'Generic words'),
        stat(sentenceWords, 'Sentence words'),
      ),
      isEmpty
        ? el(
            'div',
            { class: 'empty' },
            el('p', { text: 'Nothing here yet. Add a spelling pattern and a few words, or start with the starter words.' }),
            el(
              'div',
              { class: 'button-row' },
              el('button', {
                class: 'button small',
                type: 'button',
                text: 'Add starter words',
                onclick: (event) => seedStarterWords(event.currentTarget),
              }),
              el('a', { class: 'button small ghost', href: '#/dictionary', text: 'Open dictionary' }),
            ),
            el('p', {
              class: 'hint',
              text: 'Starter words are 30 basic words so word and sentence practice work right away. You can delete the list later.',
            }),
          )
        : starterOnly
          ? el('p', {
              class: 'hint',
              text: 'This is the starter list. Add your own words to make practice personal — the starter list can be deleted any time.',
            })
          : null,
    ),

    el(
      'section',
      { class: 'section' },
      el('h2', { class: 'section-title', text: 'Practise and manage' }),
      el(
        'div',
        { class: 'card-grid' },
        ...SECTIONS.map((section) =>
          el(
            'a',
            { class: 'card', href: section.href },
            el('h3', { text: section.title }),
            el('p', { class: 'card-text', text: section.text }),
            el('span', { class: 'card-action', text: `${section.action} →` }),
          ),
        ),
      ),
    ),

    el(
      'aside',
      { class: `notice ${neverBackedUp ? 'notice-warn' : ''}` },
      el(
        'div',
        {},
        el('strong', { text: neverBackedUp ? 'No backup yet' : 'Last backup' }),
        el('p', {
          class: 'notice-text',
          text: neverBackedUp
            ? 'Every child\'s words live only in this browser. Export a copy so a cleared cache cannot lose them.'
            : `${formatDate(state.settings.lastBackupAt)} · stored on this device only.`,
        }),
      ),
      el('a', { class: 'button small', href: '#/backup', text: neverBackedUp ? 'Create backup' : 'Backup again' }),
    ),

    el('p', { class: 'version', text: `WordSteps ${APP_VERSION}` }),
  );
}
