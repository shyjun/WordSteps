/**
 * Modal dialogs built on the native <dialog> element.
 *
 * Forms stay open when a submit handler throws, so a duplicate-name or
 * duplicate-word error is shown next to the field instead of closing the
 * dialog and losing what the parent typed.
 */

import { el } from './dom.js';

let openDialog = null;

function mount(dialog) {
  document.body.append(dialog);
  openDialog = dialog;
  dialog.addEventListener('close', () => {
    if (openDialog === dialog) openDialog = null;
    dialog.remove();
  });
}

function modalDialog(children, { initialFocus } = {}) {
  const dialog = el('dialog', { class: 'dialog' }, ...children);
  mount(dialog);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    dialog.close('cancel');
  });
  dialog.showModal();
  initialFocus?.focus();
  return dialog;
}

/**
 * Ask for confirmation. Resolves true only when the confirm button is used.
 */
export function confirmDialog({ title, message, confirmLabel = 'Delete', danger = true }) {
  if (openDialog) return Promise.resolve(false);

  return new Promise((resolve) => {
    const dialog = modalDialog([
      el(
        'div',
        { class: 'dialog-body' },
        el('h2', { class: 'dialog-title', text: title }),
        el('p', { class: 'dialog-text', text: message }),
        el(
          'div',
          { class: 'dialog-actions' },
          el('button', {
            class: 'button ghost',
            type: 'button',
            text: 'Cancel',
            onclick: () => dialog.close('cancel'),
          }),
          el('button', {
            class: `button${danger ? ' danger' : ''}`,
            type: 'button',
            text: confirmLabel,
            onclick: () => dialog.close('confirm'),
          }),
        ),
      ),
    ]);

    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'));
  });
}

/**
 * A small form in a dialog.
 *
 * fields: [{ name, label, type: 'text' | 'textarea' | 'select' | 'checkbox',
 *            value, checked, placeholder, rows, options, hint, required }]
 * submit(values) is awaited. If it throws, the message is shown and the dialog
 * stays open. Whatever submit returns is handed back to the caller.
 */
export function formDialog({ title, description, fields, confirmLabel = 'Save', danger = false, submit }) {
  if (openDialog) return Promise.resolve(null);

  return new Promise((resolve) => {
    const error = el('p', { class: 'form-error', role: 'alert' });
    const controls = new Map();

    const fieldNodes = fields.map((field) => {
      const id = `dialog-field-${field.name}`;
      let control;

      if (field.type === 'checkbox') {
        control = el('input', { id, type: 'checkbox' });
        control.checked = Boolean(field.checked);
        controls.set(field.name, control);

        return el(
          'div',
          { class: 'field checkbox-field' },
          el(
            'label',
            { class: 'checkbox-label', for: id },
            control,
            el('span', { text: field.label }),
          ),
          field.hint ? el('p', { class: 'field-hint', text: field.hint }) : null,
        );
      }

      if (field.type === 'select') {
        control = el(
          'select',
          { id, class: 'input' },
          ...(field.options ?? []).map((option) =>
            el('option', { value: option.value, text: option.label }),
          ),
        );
        control.value = field.value ?? '';
      } else if (field.type === 'textarea') {
        control = el('textarea', {
          id,
          class: 'input',
          rows: field.rows ?? 5,
          placeholder: field.placeholder ?? '',
        });
        control.value = field.value ?? '';
      } else {
        control = el('input', {
          id,
          class: 'input',
          type: 'text',
          placeholder: field.placeholder ?? '',
          autocomplete: 'off',
          autocapitalize: 'off',
          spellcheck: 'false',
        });
        control.value = field.value ?? '';
      }

      controls.set(field.name, control);

      return el(
        'div',
        { class: 'field' },
        el('label', { for: id, text: field.label }),
        control,
        field.hint ? el('p', { class: 'field-hint', text: field.hint }) : null,
      );
    });

    const form = el(
      'form',
      { class: 'dialog-form', novalidate: '' },
      el('h2', { class: 'dialog-title', text: title }),
      description ? el('p', { class: 'dialog-text', text: description }) : null,
      ...fieldNodes,
      error,
      el(
        'div',
        { class: 'dialog-actions' },
        el('button', {
          class: 'button ghost',
          type: 'button',
          text: 'Cancel',
          onclick: () => dialog.close('cancel'),
        }),
        el('button', {
          class: `button${danger ? ' danger' : ''}`,
          type: 'submit',
          text: confirmLabel,
        }),
      ),
    );

    let savedValue = null;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const values = Object.fromEntries(
        [...controls].map(([name, node]) => [
          name,
          node.type === 'checkbox' ? node.checked : node.value.trim(),
        ]),
      );

      const missing = fields.find((field) => field.required && !values[field.name]);
      if (missing) {
        error.textContent = `${missing.label} is required.`;
        controls.get(missing.name)?.focus();
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      error.textContent = '';

      try {
        savedValue = (await submit(values)) ?? true;
        dialog.close('saved');
      } catch (submitError) {
        error.textContent = submitError?.message ?? 'Something went wrong.';
        submitButton.disabled = false;
      }
    });

    const dialog = modalDialog([el('div', { class: 'dialog-body' }, form)], {
      initialFocus: controls.values().next().value,
    });

    dialog.addEventListener('close', () => {
      resolve(dialog.returnValue === 'saved' ? savedValue : null);
    });
  });
}
