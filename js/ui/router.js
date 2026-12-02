/**
 * Hash-based router. Five destinations plus dictionary sub-routes, no framework.
 */

import { getState, subscribe } from '../storage/store.js';
import { renderDashboard } from './dashboard.js';
import { renderDictionary } from './dictionary.js';
import { renderWordList } from './word-list.js';
import { renderPlaceholder } from './placeholder.js';

const STATIC_ROUTES = {
  '/dashboard': { render: renderDashboard },
  '/dictionary': { render: renderDictionary },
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

function resolve(path) {
  if (path === '/dictionary/special') {
    return {
      render: renderWordList,
      params: { patternId: null },
      title: () => 'Special Words',
    };
  }

  const patternMatch = path.match(/^\/dictionary\/pattern\/([^/]+)$/);
  if (patternMatch) {
    const patternId = decodeURIComponent(patternMatch[1]);
    return {
      render: renderWordList,
      params: { patternId },
      title: (state) => state.patterns.find((pattern) => pattern.id === patternId)?.name ?? 'Dictionary',
    };
  }

  return STATIC_ROUTES[path] ?? null;
}

function markActiveNav(path) {
  const root = `/${path.split('/')[1] ?? ''}`;
  for (const link of document.querySelectorAll('.app-nav a')) {
    const target = link.getAttribute('href')?.replace(/^#/, '');
    if (target === root) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

export function startRouter(view) {
  const render = () => {
    let path = currentPath();
    let route = resolve(path);

    if (!route) {
      path = DEFAULT_ROUTE;
      route = STATIC_ROUTES[path];
    }

    const state = getState();
    const title = route.title ? route.title(state) : route.meta?.title;

    markActiveNav(path);
    document.title = title ? `${title} · WordSteps` : 'WordSteps';
    route.render(view, { state, params: route.params ?? {}, meta: route.meta ?? null });
    window.scrollTo({ top: 0 });
  };

  window.addEventListener('hashchange', render);
  subscribe(render);
  render();
}
