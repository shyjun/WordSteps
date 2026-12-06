/**
 * Dictate Sentences: setup, exercise and summary.
 *
 * Sentences come only from the template engine, so the screen never invents
 * grammar. Common words are recognised automatically; when the vocabulary is
 * too thin, setup explains what kinds of words to add instead of showing a
 * useless exercise.
 */

import {
  generateSentence,
  planSentences,
  sentenceCapacity,
  sentenceReadiness,
} from '../core/sentences.js';
import { getState } from '../storage/store.js';
import { el } from './dom.js';
import { holdButton } from './hold-button.js';

let viewEl = null;
let session = null;
let finished = false;
let setup = { count: 5 };
let setupError = null;
let keyHandler = null;

export function renderSentences(view, { state }) {
  viewEl = view;
  setupError = null;

  if (session && session.items.length > 0) {
    if (finished) paintSummary(state);
    else paintExercise(state);
    return;
  }

  paintSetup(state);
}

/* -------------------------------------------------------------------------- */
/* Setup                                                                       */
/* -------------------------------------------------------------------------- */

function paintSetup(state) {
  detachKeys();

  const readiness = sentenceReadiness(state);
  const errorText = setupError;
  setupError = null;

  if (readiness.viable.length === 0) {
    viewEl.replaceChildren(
      el(
        'section',
        { class: 'hero' },
        el('h1', { text: 'Dictate Sentences' }),
        el('p', {
          class: 'lead',
          text: 'Sentences are built from words your child has learned, using fixed, grammatical patterns.',
        }),
      ),
      el(
        'section',
        { class: 'panel' },
        el('h2', { class: 'section-title', text: 'Not enough sentence words yet' }),
        el('p', {
          text: 'WordSteps recognises everyday words automatically — action words, animals, food, people, places, and describing words. Add a few words below in the dictionary and come back.',
        }),
        missingList(readiness),
        el('a', { class: 'button', href: '#/dictionary', text: 'Open dictionary' }),
      ),
    );
    return;
  }

  const capacity = sentenceCapacity(state);
  const count = Math.min(Math.max(1, setup.count), capacity);
  setup.count = count;

  const countInput = el('input', {
    class: 'input',
    type: 'number',
    id: 'sentence-count',
    name: 'count',
    min: '1',
    max: String(capacity),
    step: '1',
    inputmode: 'numeric',
    value: String(count),
    oninput: (event) => {
      setup.count = Number(event.target.value);
    },
  });

  const form = el(
    'form',
    {
      class: 'setup-form',
      novalidate: '',
      onsubmit: (event) => {
        event.preventDefault();
        startFromSetup(countInput.value, capacity);
      },
    },
    el(
      'div',
      { class: 'count-row' },
      el(
        'div',
        { class: 'field' },
        el('label', { for: 'sentence-count', text: 'How many sentences' }),
        countInput,
      ),
      el('p', {
        class: 'hint',
        text: `Up to ${capacity} different ${capacity === 1 ? 'sentence' : 'sentences'} available`,
      }),
    ),
    el('p', {
      class: 'field-hint',
      text: 'Words are recognised automatically. Small words like "the", "is" and "can" come from the sentence pattern.',
    }),
    readiness.blocked.length > 0 ? missingHint(readiness) : null,
    errorText ? el('p', { class: 'status error', role: 'alert', text: errorText }) : null,
    el('button', { class: 'button', type: 'submit', text: 'Start practising' }),
  );

  viewEl.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Dictate Sentences' }),
      el('p', {
        class: 'lead',
        text: 'Read each sentence aloud while your child writes it. The sentence stays hidden until you reveal it.',
      }),
    ),
    el('section', { class: 'panel' }, el('h2', { class: 'section-title', text: 'New exercise' }), form),
  );
}

/** Unique missing slots, closest templates first. */
function missingLabels(readiness, limit = 4) {
  const labels = new Set();
  for (const entry of readiness.blocked) {
    for (const label of entry.missing) labels.add(label);
    if (labels.size >= limit) break;
  }
  return [...labels].slice(0, limit);
}

function missingList(readiness) {
  return el(
    'ul',
    { class: 'missing-list' },
    ...missingLabels(readiness).map((label) => el('li', { text: label })),
  );
}

function missingHint(readiness) {
  const labels = missingLabels(readiness, 3);
  return el('p', {
    class: 'field-hint',
    text: `Add ${labels.join(', ')} to unlock more sentence patterns.`,
  });
}

function startFromSetup(rawCount, capacity) {
  const state = getState();
  const requested = Number.parseInt(rawCount, 10);

  if (!Number.isInteger(requested) || requested < 1) {
    setupError = 'Choose how many sentences to practise, at least one.';
    paintSetup(state);
    return;
  }

  const count = Math.min(requested, capacity);
  const { sentences } = planSentences(state, count);

  if (sentences.length === 0) {
    setupError = 'No sentence fits the words so far. Add a few everyday words to the dictionary.';
    paintSetup(state);
    return;
  }

  setup.count = sentences.length;
  session = { items: sentences, index: 0, revealed: false };
  finished = false;
  paintExercise(state);
}

/* -------------------------------------------------------------------------- */
/* Exercise                                                                    */
/* -------------------------------------------------------------------------- */

function paintExercise(state) {
  detachKeys();

  const total = session.items.length;
  const current = session.items[session.index];
  const percent = ((session.index + 1) / total) * 100;
  const canSwap = sentenceCapacity(state) > total;

  const sentenceNode = session.revealed
    ? el('p', { class: 'sentence-display', text: current.text })
    : el('p', {
        class: 'sentence-display hidden',
        text: '•••',
        role: 'img',
        'aria-label': 'Sentence hidden',
      });

  viewEl.replaceChildren(
    el(
      'header',
      { class: 'page-head' },
      el(
        'div',
        { class: 'page-head-row' },
        el('h1', { text: `Sentence ${session.index + 1} of ${total}` }),
        holdButton({
          label: 'Hold to end',
          className: 'button ghost small',
          title: 'Press and hold for one second to leave this exercise',
          onConfirm: endExercise,
        }),
      ),
      el('p', {
        class: 'lead',
        text: 'Reveal the sentence to read it aloud, then hide it while your child writes.',
      }),
    ),

    el(
      'div',
      {
        class: 'progress',
        role: 'progressbar',
        'aria-label': 'Exercise progress',
        'aria-valuemin': '1',
        'aria-valuemax': String(total),
        'aria-valuenow': String(session.index + 1),
      },
      el('div', { class: 'progress-bar', style: `width: ${percent}%` }),
    ),

    el(
      'section',
      { class: 'exercise-card' },
      sentenceNode,
      el('button', {
        class: 'button',
        type: 'button',
        text: session.revealed ? 'Hide sentence' : 'Reveal sentence',
        onclick: toggleReveal,
      }),
    ),

    el(
      'div',
      { class: 'exercise-nav' },
      el('button', {
        class: 'button ghost',
        type: 'button',
        text: '← Previous',
        disabled: session.index === 0 ? '' : null,
        onclick: () => move(-1),
      }),
      el('button', {
        class: 'button ghost',
        type: 'button',
        text: 'Next →',
        disabled: session.index === total - 1 ? '' : null,
        onclick: () => move(1),
      }),
    ),

    el(
      'div',
      { class: 'exercise-footer' },
      el('button', {
        class: 'button ghost small',
        type: 'button',
        text: 'Another sentence',
        disabled: canSwap ? null : '',
        title: canSwap ? 'Replace this sentence with a different one' : 'No other sentence fits the words so far',
        onclick: swapCurrent,
      }),
      el('button', {
        class: 'button ghost small',
        type: 'button',
        text: 'Restart exercise',
        onclick: restart,
      }),
      holdButton({
        label: 'Hold to finish',
        title: 'Press and hold for one second to finish the exercise',
        onConfirm: finish,
      }),
    ),

    el('p', {
      class: 'kbd-hint',
      text: 'Keyboard: ← and → to move, Space to reveal or hide.',
    }),
  );

  keyHandler = (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target instanceof Element && target.closest('input, textarea, select, button, dialog, a')) {
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    } else if (event.key === ' ') {
      event.preventDefault();
      toggleReveal();
    }
  };
  document.addEventListener('keydown', keyHandler);
}

function move(delta) {
  if (!session) return;
  const nextIndex = session.index + delta;
  if (nextIndex < 0 || nextIndex >= session.items.length) return;

  session.index = nextIndex;
  session.revealed = false;
  paintExercise(getState());
}

function toggleReveal() {
  if (!session) return;
  session.revealed = !session.revealed;
  paintExercise(getState());
}

function swapCurrent() {
  if (!session) return;
  const avoid = new Set(session.items.map((item) => item.text));
  const replacement = generateSentence(getState(), { avoid });
  if (!replacement) return;

  session.items[session.index] = replacement;
  session.revealed = false;
  paintExercise(getState());
}

function restart() {
  if (!session) return;
  session.index = 0;
  session.revealed = false;
  paintExercise(getState());
}

function finish() {
  if (!session) return;
  finished = true;
  paintSummary(getState());
}

function endExercise() {
  session = null;
  finished = false;
  paintSetup(getState());
}

/* -------------------------------------------------------------------------- */
/* Summary                                                                     */
/* -------------------------------------------------------------------------- */

function paintSummary(state) {
  detachKeys();

  const total = session.items.length;

  viewEl.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Exercise complete' }),
      el('p', {
        class: 'lead',
        text: `You practised ${total} ${total === 1 ? 'sentence' : 'sentences'}.`,
      }),
    ),
    el(
      'div',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'What next?' }),
      el('p', { text: 'Try another set of sentences, or go back and change the exercise.' }),
      el(
        'div',
        { class: 'button-row' },
        el('button', {
          class: 'button',
          type: 'button',
          text: 'Practise again',
          onclick: () => {
            finished = false;
            startSession(session.items.length);
          },
        }),
        el('button', {
          class: 'button ghost',
          type: 'button',
          text: 'Change settings',
          onclick: () => {
            session = null;
            finished = false;
            paintSetup(getState());
          },
        }),
      ),
    ),
  );
}

function startSession(count) {
  const state = getState();
  const { sentences } = planSentences(state, count);

  if (sentences.length === 0) {
    session = null;
    finished = false;
    setupError = 'No sentence fits the words so far. Add a few everyday words to the dictionary.';
    paintSetup(state);
    return;
  }

  session = { items: sentences, index: 0, revealed: false };
  finished = false;
  paintExercise(state);
}

/* -------------------------------------------------------------------------- */

function detachKeys() {
  if (keyHandler) {
    document.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
}

// Leaving the screen must drop the exercise shortcuts.
window.addEventListener('hashchange', () => {
  if (!window.location.hash.startsWith('#/sentences')) detachKeys();
});
