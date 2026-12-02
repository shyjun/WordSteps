import { el } from './dom.js';

/** Temporary screen for sections that arrive in a later phase. */
export function renderPlaceholder(view, { title, description, next }) {
  view.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: title }),
      el('p', { class: 'lead', text: description }),
    ),
    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'Not built yet' }),
      el('p', { text: next }),
      el('p', { class: 'hint', text: 'This screen is part of the next phase of work.' }),
      el('a', { class: 'button', href: '#/dashboard', text: 'Back to home' }),
    ),
  );
}
