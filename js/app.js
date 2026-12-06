import { init } from './storage/store.js';
import { startRouter, DEFAULT_ROUTE } from './ui/router.js';
import { startHeader } from './ui/header.js';
import { el } from './ui/dom.js';
import { APP_VERSION } from './core/config.js';

function renderFatal(view, error) {
  view.replaceChildren(
    el(
      'section',
      { class: 'panel' },
      el('h1', { text: 'WordSteps could not start' }),
      el('p', { text: error?.message ?? 'Local storage is unavailable.' }),
      el('p', {
        class: 'hint',
        text: 'Try a normal (non-private) browser window, or allow site data for this page.',
      }),
    ),
  );
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (!['http:', 'https:'].includes(window.location.protocol)) return;

  const start = () => {
    navigator.serviceWorker.register('sw.js').catch((error) => {
      console.warn('Offline support could not be enabled.', error);
    });
  };

  // boot() awaits storage before this runs, so `load` may already have fired.
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

async function boot() {
  const view = document.getElementById('main');
  const versionSlot = document.querySelector('[data-version]');
  if (versionSlot) versionSlot.textContent = APP_VERSION;

  if (!window.location.hash) {
    window.location.replace(`${window.location.pathname}${window.location.search}#${DEFAULT_ROUTE}`);
  }

  try {
    await init();
  } catch (error) {
    console.error(error);
    renderFatal(view, error);
    return;
  }

  startHeader();
  startRouter(view);
  registerServiceWorker();
}

boot();
