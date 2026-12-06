/**
 * A button that only confirms after a deliberate press-and-hold.
 *
 * Exercise screens use this for leaving actions, so a quick accidental tap
 * does nothing. Touch, mouse and keyboard all work: hold the pointer on the
 * button or hold Space/Enter for the same amount of time.
 */

import { el } from './dom.js';

export function holdButton({
  label,
  holdingLabel = 'Keep holding…',
  className = 'button',
  duration = 1000,
  title = 'Press and hold for one second',
  onConfirm,
}) {
  const button = el('button', {
    class: `${className} hold-button`,
    type: 'button',
    text: label,
    title,
    style: '--hold-progress: 0',
  });

  let running = false;
  let frame = 0;
  let startedAt = 0;

  function setProgress(value) {
    button.style.setProperty('--hold-progress', String(value));
  }

  function addWindowListeners() {
    window.addEventListener('pointerup', cancel);
    window.addEventListener('pointercancel', cancel);
    window.addEventListener('blur', cancel);
    document.addEventListener('visibilitychange', handleVisibility);
  }

  function removeWindowListeners() {
    window.removeEventListener('pointerup', cancel);
    window.removeEventListener('pointercancel', cancel);
    window.removeEventListener('blur', cancel);
    document.removeEventListener('visibilitychange', handleVisibility);
  }

  function handleVisibility() {
    if (document.hidden) cancel();
  }

  function resetButton() {
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    removeWindowListeners();
    button.classList.remove('is-holding');
    button.textContent = label;
    setProgress(0);
  }

  function complete() {
    if (!running) return;
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    removeWindowListeners();
    setProgress(1);
    button.classList.remove('is-holding');
    button.classList.add('is-complete');
    onConfirm?.();
  }

  function tick(now) {
    if (!running) return;
    const progress = Math.min(1, (now - startedAt) / duration);
    setProgress(progress);

    if (progress >= 1) {
      complete();
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    running = true;
    startedAt = performance.now();
    button.classList.remove('is-complete');
    button.textContent = holdingLabel;
    button.classList.add('is-holding');
    setProgress(0);
    addWindowListeners();
    frame = requestAnimationFrame(tick);
  }

  function cancel() {
    if (!running) return;
    resetButton();
  }

  button.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    button.focus({ preventScroll: true });
    start();
  });

  button.addEventListener('keydown', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (event.repeat) return;
    start();
  });

  button.addEventListener('keyup', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    cancel();
  });

  button.addEventListener('blur', cancel);
  button.addEventListener('contextmenu', (event) => event.preventDefault());

  return button;
}
