import { el } from './dom.js';

/** Temporary screen for sections that arrive in a later phase. */
export function renderPlaceholder(view, { meta }) {
  view.replaceChildren(
    el(
      'section',
      { class: 'hero' },
      el('h1', { text: meta.title }),
      el('p', { class: 'lead', text: meta.description }),
    ),
    el(
      'section',
      { class: 'panel' },
      el('h2', { class: 'section-title', text: 'Not built yet' }),
      el('p', { text: meta.next }),
      el('p', { class: 'hint', text: 'This screen is part of the next phase of work.' }),
      el('a', { class: 'button', href: '#/dashboard', text: 'Back to home' }),
    ),
  );
}
