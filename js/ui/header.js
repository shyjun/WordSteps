/**
 * Active-child chip in the app header. It doubles as the switch-child link.
 */

import { getActiveChild, subscribe } from '../storage/store.js';
import { el } from './dom.js';

let slot = null;

export function startHeader() {
  slot = document.querySelector('[data-active-child]');
  if (!slot) return;
  subscribe(paint);
  paint();
}

function paint() {
  if (!slot) return;
  const child = getActiveChild();

  if (!child) {
    slot.replaceChildren(
      el(
        'a',
        { class: 'child-chip child-chip-empty', href: '#/kids' },
        el('span', { class: 'child-avatar', 'aria-hidden': 'true', text: '?' }),
        el('span', { class: 'child-copy' }, el('span', { class: 'child-name', text: 'Choose child' })),
      ),
    );
    return;
  }

  const initial = child.name.trim().charAt(0).toUpperCase() || '?';
  slot.replaceChildren(
    el(
      'a',
      {
        class: 'child-chip',
        href: '#/kids',
        title: `Switch child (currently ${child.name})`,
      },
      el('span', { class: 'child-avatar', 'aria-hidden': 'true', text: initial }),
      el(
        'span',
        { class: 'child-copy' },
        el('span', { class: 'child-name', text: child.name }),
        el('span', { class: 'child-switch', text: child.grade ? `${child.grade} · Switch` : 'Switch' }),
      ),
    ),
  );
}
