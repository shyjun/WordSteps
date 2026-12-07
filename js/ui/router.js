/**
 * Hash-based router. Six destinations plus dictionary sub-routes, no framework.
 */

import { getActiveChild, getState, subscribe } from '../storage/store.js';
import { renderDashboard } from './dashboard.js';
import { renderKids } from './kids.js';
import { renderDictionary } from './dictionary.js';
import { renderWordList } from './word-list.js';
import { renderWords } from './dictate-words.js';
import { renderSentences } from './dictate-sentences.js';
import { renderBackup } from './backup.js';

const STATIC_ROUTES = {
  '/kids': { render: renderKids, title: 'Children' },
  '/dashboard': { render: renderDashboard, title: 'Home' },
  '/dictionary': { render: renderDictionary, title: 'Dictionary' },
  '/words': { render: renderWords, title: 'Dictate Words' },
  '/sentences': { render: renderSentences, title: 'Dictate Sentences' },
  '/backup': { render: renderBackup, title: 'Backup / Restore' },
};

export const DEFAULT_ROUTE = '/kids';

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : DEFAULT_ROUTE;
}

function resolve(path) {
  if (path === '/dictionary/special' || path === '/dictionary/names') {
    return {
      render: renderWordList,
      params: { bucket: 'names' },
      title: () => 'Names',
    };
  }

  if (path === '/dictionary/other') {
    return {
      render: renderWordList,
      params: { bucket: 'other' },
      title: () => 'Generic words',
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
    if (target === root) {
      link.setAttribute('aria-current', 'page');
      // The nav scrolls horizontally on phones; keep the current screen visible.
      link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

export function startRouter(view) {
  const render = () => {
    let path = currentPath();
    let route = resolve(path);

    // Practice and dictionary screens only make sense with an active child.
    // Backup stays reachable without one so a backup can be restored on a
    // fresh device. If the last child was deleted, return to the picker.
    if (!getActiveChild() && path !== '/kids' && path !== '/backup') {
      path = '/kids';
      route = STATIC_ROUTES[path];
    }

    if (!route) {
      path = DEFAULT_ROUTE;
      route = STATIC_ROUTES[path];
    }

    const state = getState();
    const title =
      typeof route.title === 'function'
        ? route.title(state)
        : (route.title ?? route.meta?.title);

    markActiveNav(path);
    document.title = title ? `${title} · WordSteps` : 'WordSteps';
    route.render(view, { state, params: route.params ?? {}, meta: route.meta ?? null });
    window.scrollTo({ top: 0 });
  };

  window.addEventListener('hashchange', render);
  subscribe(render);
  render();
}
