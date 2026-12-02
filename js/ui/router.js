/**
 * Hash-based router. Four destinations, no framework.
 */

import { getState, subscribe } from '../storage/store.js';
import { renderDashboard } from './dashboard.js';
import { renderPlaceholder } from './placeholder.js';

const ROUTES = {
  '/dashboard': { render: renderDashboard },
  '/dictionary': {
    render: renderPlaceholder,
    meta: {
      title: 'Dictionary',
      description: 'Spelling patterns and the special words that do not fit one.',
      next: 'Creating patterns, adding words in bulk, editing, and deleting will land here.',
    },
  },
  '/words': {
    render: renderPlaceholder,
    meta: {
      title: 'Dictate Words',
      description: 'Pick a pattern or the whole dictionary, then read the words aloud.',
      next: 'Word selection, reveal, next/previous and progress tracking will land here.',
    },
  },
  '/sentences': {
    render: renderPlaceholder,
    meta: {
      title: 'Dictate Sentences',
      description: 'Simple sentences built only from vocabulary your child has learned.',
      next: 'The template engine and its grammar tags will land here.',
    },
  },
  '/backup': {
    render: renderPlaceholder,
    meta: {
      title: 'Backup / Restore',
      description: 'Move your dictionary between devices with a plain JSON file.',
      next: 'Export, validated import, and merge reporting will land here.',
    },
  },
};

export const DEFAULT_ROUTE = '/dashboard';

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : DEFAULT_ROUTE;
}

function markActiveNav(path) {
  for (const link of document.querySelectorAll('.app-nav a')) {
    const target = link.getAttribute('href')?.replace(/^#/, '');
    if (target === path) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

export function startRouter(view) {
  const render = () => {
    let path = currentPath();
    let route = ROUTES[path];

    if (!route) {
      path = DEFAULT_ROUTE;
      route = ROUTES[path];
    }

    markActiveNav(path);
    document.title = route.meta ? `${route.meta.title} · WordSteps` : 'WordSteps';
    if (route.meta) route.render(view, route.meta);
    else route.render(view, getState());
    window.scrollTo({ top: 0 });
  };

  window.addEventListener('hashchange', render);
  subscribe(render);
  render();
}
