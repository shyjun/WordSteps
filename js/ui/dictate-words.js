/**
 * Dictate Words: setup screen and the exercise itself.
 *
 * The word is hidden by default because the child may see the screen. The
 * parent reveals it, reads it aloud, and hides it again while the child writes.
 */

import { patternSummary } from '../core/dictionary.js';
import {
  wordsForDictation,
  pickRandomWords,
  dictationSourceLabel,
} from '../core/dictation.js';
import { getState } from '../storage/store.js';
import { el } from './dom.js';
import { holdButton } from './hold-button.js';

let viewEl = null;
let session = null;
let finished = false;
let setup = { mode: 'all', patternId: null, count: 10, recentBy: 'days', recentDays: 7, recentWords: 20 };
let setupError = null;
let keyHandler = null;

export function renderWords(view, { state }) {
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

  const patterns = patternSummary(state).filter((pattern) => pattern.wordCount > 0);
  const allWords = wordsForDictation(state, null);
  const errorText = setupError;
  setupError = null;

  if (allWords.length === 0) {
    viewEl.replaceChildren(
      el(
        'section',
        { class: 'hero' },
        el('h1', { text: 'Dictate Words' }),
        el('p', {
          class: 'lead',
          text: 'Practise the words your child has learned, one at a time.',
        }),
      ),
      el(
        'div',
        { class: 'panel' },
        el('h2', { class: 'section-title', text: 'No words yet' }),
        el('p', {
          text: 'Add words to the dictionary first. Then come back here to practise them.',
        }),
        el('a', { class: 'button', href: '#/dictionary', text: 'Open dictionary' }),
      ),
    );
    return;
  }

  if (patterns.length === 0 && setup.mode === 'pattern') setup.mode = 'all';
  if (setup.mode === 'pattern' && !patterns.some((pattern) => pattern.id === setup.patternId)) {
    setup.patternId = patterns[0]?.id ?? null;
  }

  const modeField = el(
    'fieldset',
    { class: 'fieldset' },
    el('legend', { text: 'Choose words from' }),
    el(
      'div',
      { class: 'radio-list' },
      modeOption('all', 'All words', 'Everything in the dictionary, including names and other words.', false),
      modeOption('pattern', 'A spelling pattern', 'Practise one word group, such as "ck".', patterns.length === 0),
      modeOption('recent', 'Recently learned', 'Only words added recently — by date or by how many words you added last.', false),
    ),
    patterns.length === 0
      ? el('p', { class: 'field-hint', text: 'No patterns have words yet.' })
      : null,
  );

  const patternSelect = el(
    'select',
    {
      class: 'input',
      id: 'pattern-select',
      onchange: (event) => {
        setup.patternId = event.target.value;
        refreshAvailability();
      },
    },
    ...patterns.map((pattern) => {
      const optionNode = el('option', {
        value: pattern.id,
        text: `${pattern.name} (${pattern.wordCount})`,
      });
      if (pattern.id === setup.patternId) optionNode.selected = true;
      return optionNode;
    }),
  );

  const patternField = el(
    'div',
    { class: 'field' },
    el('label', { for: 'pattern-select', text: 'Pattern' }),
    patternSelect,
  );
  patternField.hidden = setup.mode !== 'pattern';

  const daysInput = el('input', {
    class: 'input',
    type: 'number',
    id: 'recent-days',
    name: 'recent-days',
    min: '1',
    step: '1',
    inputmode: 'numeric',
    value: String(setup.recentDays),
    onfocus: () => {
      setup.recentBy = 'days';
      refreshAvailability();
    },
    oninput: (event) => {
      setup.recentDays = Number(event.target.value);
      setup.recentBy = 'days';
      refreshAvailability();
    },
  });

  const recentWordsInput = el('input', {
    class: 'input',
    type: 'number',
    id: 'recent-words',
    name: 'recent-words',
    min: '1',
    step: '1',
    inputmode: 'numeric',
    value: String(setup.recentWords),
    onfocus: () => {
      setup.recentBy = 'words';
      refreshAvailability();
    },
    oninput: (event) => {
      setup.recentWords = Number(event.target.value);
      setup.recentBy = 'words';
      refreshAvailability();
    },
  });

  const recentRow = (value, title, input, unit) => {
    const id = `recent-by-${value}`;
    return el(
      'div',
      {
        class: 'radio-row recent-row',
        onclick: () => {
          if (setup.recentBy === value) return;
          setup.recentBy = value;
          input.focus();
          refreshAvailability();
        },
      },
      el('input', {
        type: 'radio',
        id,
        name: 'recent-by',
        value,
        checked: setup.recentBy === value ? '' : null,
        onchange: () => {
          setup.recentBy = value;
          refreshAvailability();
        },
      }),
      el('label', { class: 'recent-row-label', for: id }, el('span', { class: 'radio-title', text: title })),
      el('span', { class: 'recent-inline' }, input, el('span', { class: 'recent-unit', text: unit })),
    );
  };

  const recentChoice = el(
    'div',
    { class: 'recent-choice', id: 'recent-choice' },
    el('p', { class: 'field-hint', text: 'Measure “recent” by date, or by how many words you added last.' }),
    recentRow('days', 'Added in the last', daysInput, 'days'),
    recentRow('words', 'The latest', recentWordsInput, 'words'),
  );
  recentChoice.hidden = setup.mode !== 'recent';

  const availability = el('p', { class: 'hint', id: 'availability' });

  const countInput = el('input', {
    class: 'input',
    type: 'number',
    id: 'word-count',
    name: 'count',
    min: '1',
    step: '1',
    inputmode: 'numeric',
    value: String(setup.count),
    oninput: (event) => {
      setup.count = Number(event.target.value);
      refreshAvailability();
    },
  });

  const form = el(
    'form',
    {
      class: 'setup-form',
      novalidate: '',
      onsubmit: (event) => {
        event.preventDefault();
        startFromSetup(countInput.value);
      },
    },
    modeField,
    patternField,
    recentChoice,
    el(
      'div',
      { class: 'count-row' },
      el(
        'div',
        { class: 'field' },
        el('label', { for: 'word-count', text: 'How many words' }),
        countInput,
      ),
      availability,
    ),
    el('p', {
      class: 'field-hint',
      text: 'Words are chosen at random and each word appears once per exercise.',
    }),
    errorText ? el('p', { class: 'status error', role: 'alert', text: errorText }) : null,
    el('button', { class: 'button', type: 'submit', text: 'Start practising' }),
  );

  viewEl.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Dictate Words' }),
      el('p', {
        class: 'lead',
        text: 'Read each word aloud while your child writes it. The word stays hidden until you reveal it.',
      }),
    ),
    el('section', { class: 'panel' }, el('h2', { class: 'section-title', text: 'New exercise' }), form),
  );

  refreshAvailability();
}

function modeOption(value, title, text, disabled) {
  const id = `mode-${value}`;
  return el(
    'label',
    { class: 'radio-row', for: id },
    el('input', {
      type: 'radio',
      id,
      name: 'dictation-mode',
      value,
      checked: setup.mode === value ? '' : null,
      disabled: disabled ? '' : null,
      onchange: () => {
        setup.mode = value;
        refreshAvailability();
      },
    }),
    el(
      'span',
      {},
      el('span', { class: 'radio-title', text: title }),
      el('span', { class: 'radio-text', text: text }),
    ),
  );
}

function refreshAvailability() {
  const form = viewEl.querySelector('.setup-form');
  if (!form) return;

  const select = form.querySelector('#pattern-select');
  const countInput = form.querySelector('#word-count');
  const availability = form.querySelector('#availability');
  const patternField = form.querySelector('#pattern-select')?.closest('.field');
  const recentChoice = form.querySelector('#recent-choice');
  if (!availability || !countInput) return;

  for (const radio of form.querySelectorAll('input[name="recent-by"]')) {
    radio.checked = radio.value === setup.recentBy;
  }

  const state = getState();
  const days = setup.mode === 'recent' && setup.recentBy === 'days' ? chosenDays() : null;
  const recentWords = setup.mode === 'recent' && setup.recentBy === 'words' ? chosenRecentWords() : null;
  let available;

  if (setup.mode === 'recent') {
    available =
      setup.recentBy === 'days'
        ? days === null
          ? []
          : wordsForDictation(state, null, { addedWithinDays: days })
        : recentWords === null
          ? []
          : wordsForDictation(state, null, { recentCount: recentWords });
  } else if (setup.mode === 'pattern') {
    available = wordsForDictation(state, setup.patternId ?? select?.value);
  } else {
    available = wordsForDictation(state, null);
  }

  if (setup.mode === 'recent' && setup.recentBy === 'days' && days === null) {
    availability.textContent = 'Enter a number of days.';
  } else if (setup.mode === 'recent' && setup.recentBy === 'words' && recentWords === null) {
    availability.textContent = 'Enter how many recent words to include.';
  } else {
    availability.textContent = `${available.length} ${available.length === 1 ? 'word' : 'words'} available`;
  }

  countInput.max = String(Math.max(1, available.length));
  if (available.length > 0 && Number(countInput.value) > available.length) {
    countInput.value = String(available.length);
    setup.count = available.length;
  }
  if (patternField) patternField.hidden = setup.mode !== 'pattern';
  if (recentChoice) recentChoice.hidden = setup.mode !== 'recent';
}

/** The days field as a whole number, or null when it is empty or invalid. */
function chosenDays() {
  const days = Number(setup.recentDays);
  return Number.isInteger(days) && days >= 1 ? days : null;
}

/** The latest-words field as a whole number, or null when it is invalid. */
function chosenRecentWords() {
  const words = Number(setup.recentWords);
  return Number.isInteger(words) && words >= 1 ? words : null;
}

function daysLabel(days) {
  return days === 1 ? 'day' : `${days} days`;
}

function wordsLabel(words) {
  return words === 1 ? 'word' : `${words} words`;
}

function startFromSetup(rawCount) {
  const state = getState();
  const days = setup.mode === 'recent' && setup.recentBy === 'days' ? chosenDays() : null;
  const recentWords = setup.mode === 'recent' && setup.recentBy === 'words' ? chosenRecentWords() : null;

  if (setup.mode === 'recent' && setup.recentBy === 'days' && days === null) {
    setupError = 'Choose how many days back to look, at least one.';
    paintSetup(state);
    return;
  }

  if (setup.mode === 'recent' && setup.recentBy === 'words' && recentWords === null) {
    setupError = 'Choose how many recent words to include, at least one.';
    paintSetup(state);
    return;
  }

  const available =
    setup.mode === 'pattern'
      ? wordsForDictation(state, setup.patternId)
      : setup.mode === 'recent'
        ? setup.recentBy === 'days'
          ? wordsForDictation(state, null, { addedWithinDays: days })
          : wordsForDictation(state, null, { recentCount: recentWords })
        : wordsForDictation(state, null);

  if (setup.mode === 'pattern' && available.length === 0) {
    setupError = 'That pattern has no words yet.';
    paintSetup(state);
    return;
  }

  if (setup.mode === 'recent' && available.length === 0) {
    setupError =
      setup.recentBy === 'days'
        ? `No words were added in the last ${daysLabel(days)}. Try a larger number or add new words.`
        : 'No words are available yet. Add some words first.';
    paintSetup(state);
    return;
  }

  const requested = Number.parseInt(rawCount, 10);
  if (!Number.isInteger(requested) || requested < 1) {
    setupError = 'Choose how many words to practise, at least one.';
    paintSetup(state);
    return;
  }

  startSession({
    mode: setup.mode,
    patternId: setup.mode === 'pattern' ? setup.patternId : null,
    recentDays: days,
    recentCount: recentWords,
    count: Math.min(requested, available.length),
  });
}

/* -------------------------------------------------------------------------- */
/* Exercise                                                                    */
/* -------------------------------------------------------------------------- */

function startSession(settings) {
  const state = getState();
  const filter =
    settings.mode === 'recent'
      ? settings.recentDays !== null && settings.recentDays !== undefined
        ? { addedWithinDays: settings.recentDays }
        : { recentCount: settings.recentCount }
      : {};
  const pool = wordsForDictation(state, settings.patternId, filter);
  const items = pickRandomWords(pool, settings.count);

  if (items.length === 0) {
    setupError = 'No words are available for that choice.';
    session = null;
    paintSetup(state);
    return;
  }

  setup = {
    mode: settings.mode,
    patternId: settings.patternId,
    count: items.length,
    recentBy:
      settings.mode === 'recent'
        ? settings.recentDays !== null && settings.recentDays !== undefined
          ? 'days'
          : 'words'
        : setup.recentBy,
    recentDays: settings.recentDays ?? setup.recentDays ?? 7,
    recentWords: settings.recentCount ?? setup.recentWords ?? 20,
  };
  session = { items, index: 0, revealed: false, settings: { ...settings, count: items.length } };
  finished = false;
  paintExercise(state);
}

function paintExercise(state) {
  detachKeys();

  const total = session.items.length;
  const current = session.items[session.index];
  const source = dictationSourceLabel(
    state,
    session.settings.patternId,
    session.settings.recentDays ?? null,
    session.settings.recentCount ?? null,
  );
  const percent = ((session.index + 1) / total) * 100;

  const wordNode = session.revealed
    ? el('p', { class: 'word-display', text: current.text })
    : el('p', {
        class: 'word-display hidden',
        text: '•••',
        role: 'img',
        'aria-label': 'Word hidden',
      });

  viewEl.replaceChildren(
    el(
      'header',
      { class: 'page-head' },
      el(
        'div',
        { class: 'page-head-row' },
        el('h1', { text: `Word ${session.index + 1} of ${total}` }),
        holdButton({
          label: 'Hold to end',
          className: 'button ghost small',
          title: 'Press and hold for one second to leave this exercise',
          onConfirm: endExercise,
        }),
      ),
      el('p', {
        class: 'lead',
        text: `${source} · Reveal the word to read it aloud, then hide it while your child writes.`,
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
      wordNode,
      el('button', {
        class: 'button',
        type: 'button',
        text: session.revealed ? 'Hide word' : 'Reveal word',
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
  const days = session.settings.recentDays ?? null;
  const recentCount = session.settings.recentCount ?? null;
  const source = dictationSourceLabel(state, session.settings.patternId, days, recentCount);
  const label = source === 'All words' ? 'the whole dictionary' : `"${source}"`;
  const practised =
    recentCount !== null
      ? `You practised ${total} ${total === 1 ? 'word' : 'words'} from the latest ${wordsLabel(recentCount)} you added.`
      : days !== null
        ? `You practised ${total} ${total === 1 ? 'word' : 'words'} added in the last ${daysLabel(days)}.`
        : `You practised ${total} ${total === 1 ? 'word' : 'words'} from ${label}.`;

  viewEl.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: 'Exercise complete' }),
      el('p', {
        class: 'lead',
        text: practised,
      }),
    ),
    el(
      'div',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'What next?' }),
      el('p', { text: 'Try another set of words, or go back and change the exercise.' }),
      el(
        'div',
        { class: 'button-row' },
        el('button', {
          class: 'button',
          type: 'button',
          text: 'Practise again',
          onclick: () => {
            finished = false;
            startSession(session.settings);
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

/* -------------------------------------------------------------------------- */

function detachKeys() {
  if (keyHandler) {
    document.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
}

// Leaving the screen (any route change) must drop the exercise shortcuts;
// otherwise arrows pressed on Home would keep driving a hidden exercise.
window.addEventListener('hashchange', () => {
  if (!window.location.hash.startsWith('#/words')) detachKeys();
});
