# Contributing to WordSteps

Thanks for helping out. WordSteps is deliberately small: plain HTML, CSS and
JavaScript, no build step, no runtime dependencies.

## Running it

```bash
python3 -m http.server 8080   # or: npm start
```

Then open <http://localhost:8080>. A server is required: service workers and ES
modules do not work from `file://`.

## Tests

```bash
npm test
```

Tests cover the pure logic in `js/core/` (no DOM, no IndexedDB).

## Before opening a pull request

- Keep the stack dependency-free unless there is a strong reason; explain it in
  the PR if you add one.
- Keep business logic out of the UI layer. Dictionary rules live in
  `js/core/dictionary.js`, sentence rules in `js/core/sentences.js`, and all
  persistence goes through `js/storage/store.js`.
- Run `npm test` and check the app still loads offline (DevTools → Application →
  Service Workers → Offline).
- Write plain, direct code. Avoid abstractions that only have one caller.
- By contributing you agree that your work is licensed under the MIT License.
