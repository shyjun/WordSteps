# WordSteps

**Every word is a step forward.**

WordSteps is a parent-assisted English learning app for young children. A parent
keeps a list of the words their child has learned, then uses the app to run word
and sentence dictation exercises using only that vocabulary.

It is a Progressive Web App: installable, fully offline after the first load,
and storing everything locally. No accounts, no server, no cloud.

## Status

**v1.0.0** — all planned v1 phases are complete. The app runs fully offline,
stores data locally in the browser, and can export/merge backups as plain JSON.

- [x] Phase 1 — project shell, storage layer, data model, backup logic, tests
- [x] Phase 2 — dictionary screen (patterns, special words, tagging)
- [x] Phase 3 — word dictation (pattern and all-words, reveal, progress)
- [x] Phase 4 — sentence dictation (templates, grammar-safe slots)
- [x] Phase 5 — backup / restore screen, polish, v1.0.0

## Features

| Area | What it does |
| --- | --- |
| Dictionary | Spelling-pattern groups (e.g. `ck`: duck, luck, clock) plus Special Words for names and one-offs |
| Dictate Words | Pick a pattern or the whole dictionary, choose how many words, then step through them with reveal / next / previous |
| Dictate Sentences | Simple, grammatically safe sentences built from the child's tagged vocabulary using templates |
| Backup / Restore | Export everything to `wordsteps-backup.json`; merge a file back in, reporting anything skipped |
| Offline | Service worker precaches the app; IndexedDB holds the data |

## Using the dictionary

- Words inside a pattern are kept **in the order you add them**, so the list can
  follow the order they are taught at school. Patterns themselves are sorted A–Z.
- Add words one at a time — pressing Enter submits and leaves the cursor in the
  field — or paste a whole list, separated by newlines or commas. Duplicates in
  the same list are skipped and reported.
- **Grammar tags** (`noun`, `verb`, `adjective`, `name`, plus a noun kind) are
  optional. They are not needed for word dictation; they exist so sentence
  generation can only use words that fit a slot. Untagged words are ignored by
  the sentence screen rather than guessed at.
- Deleting a pattern deletes the words inside it. Deleting a word affects only
  that list; the same spelling can exist in another pattern or in Special Words.

## Using word dictation

- Pick **one pattern** or **all words**, then how many words to practise. If you
  ask for more than exist, the exercise uses everything available.
- Each word appears once per exercise and the order is randomised.
- The word starts hidden because the child can see the screen. Tap **Reveal
  word**, read it aloud, then **Hide word** while your child writes.
- **Previous** and **Next** move without revealing the word again; **Restart**
  starts the same set from the beginning; **Finish** shows a summary. On a
  keyboard, ← and → move and Space reveals.

## Using backup / restore

- **Export** downloads `wordsteps-backup.json`, a plain JSON file you can keep on
  a USB drive, cloud folder, or send to another device. Export also records the
  last backup date on this device.
- **Restore / merge** validates the file first. If it is broken, not a WordSteps
  backup, or from a newer schema version, it is rejected with a readable message.
- Merge never overwrites existing data. Matching is by id, then by normalised
  pattern name; duplicate words in the same list (ignoring case/whitespace) are
  skipped.
- Before anything is written, the app shows a dry-run report: how many patterns
  and words will be added or skipped. You confirm to apply it, and the final
  report lists anything skipped.

## Using sentence dictation

- Sentences are assembled from a fixed set of **grammatical templates**, never
  free-generated. A word only fills a slot when its grammar tag — and, for
  nouns, its kind — matches, so an animal cannot end up in a place slot.
- Only **tagged** words are used. Untagged words are ignored rather than guessed
  at. If the tagged vocabulary is too thin, the screen lists the kinds of words
  to add (for example "a verb" or "a thing") instead of showing a poor exercise.
- Small words (`the`, `is`, `in`, `can`, `has`, `I see`) come from the template.
  That keeps the dictionary to vocabulary and avoids conjugation and article
  mistakes: verbs are stored in their base form and only used after `can`.
- Choose how many sentences; ask for more than the vocabulary can produce and
  the exercise uses what is available. Sentences within one exercise are
  distinct.
- The sentence starts hidden. Tap **Reveal sentence**, read it aloud, then
  **Hide sentence** while your child writes. **Another sentence** swaps the
  current one for a different sentence from the same vocabulary.
- **Previous**, **Next**, **Restart** and **Finish** work as in word dictation,
  including the ← / → / Space shortcuts.

## Technology

Plain HTML, CSS and JavaScript (ES modules), IndexedDB, a web app manifest and a
service worker. No framework, no bundler, no runtime dependencies. Node is only
used for the test runner (`node:test`) and there is a single `package.json` script
to start a local static server.

## Run locally

A local server is required — service workers and ES modules do not run from
`file://`.

```bash
python3 -m http.server 8080     # or: npm start
```

Open <http://localhost:8080>.

Run the tests with:

```bash
npm test
```

## Install as an app

- **Android (Chrome):** open the site, then menu → *Add to Home screen* / *Install app*.
- **Desktop (Chrome/Edge):** use the install icon in the address bar.
- **Firefox desktop:** PWA installation is limited; the app still works in a tab.
- **iOS/Safari:** not a target for v1.

Installation and offline mode require HTTPS (or `localhost`). Any static host
works — GitHub Pages, Netlify, Cloudflare Pages, or a folder on your own server.

## How data is stored

All data lives in IndexedDB in this browser, on this device. The whole dictionary
is a single versioned document:

```js
{
  schemaVersion: 1,
  patterns: [{ id, name, createdAt, updatedAt }],
  words: [{ id, patternId, text, role, nounType, createdAt, updatedAt }],
  settings: { lastBackupAt, updatedAt }
}
```

- `patternId: null` means the word is in **Special Words**.
- A word appears at most once per list, compared case-insensitively.
- `role` is one of `noun`, `verb`, `adjective`, `name`, or `null` (untagged).
  `nounType` is `thing`, `animal`, `person`, `place`, or `null`.

### Why grammar tags exist

Sentence generation must never produce "The mom is on the school." Templates have
slots with a grammatical role, and only words tagged with a matching role can
fill them. Untagged words still work for word dictation; the sentence screen
explains what is missing instead of guessing. Tags are optional and added by the
parent when entering a word.

## Backup format

`wordsteps-backup.json` is a plain, stable JSON document, independent of the
storage implementation:

```json
{
  "app": "wordsteps",
  "format": "dictionary",
  "schemaVersion": 1,
  "exportedAt": "2026-12-02T10:00:00.000Z",
  "patterns": [
    { "id": "uuid", "name": "ck", "createdAt": "…", "updatedAt": "…" }
  ],
  "words": [
    {
      "id": "uuid",
      "patternId": "uuid-or-null",
      "text": "duck",
      "role": "noun",
      "nounType": "animal",
      "createdAt": "…",
      "updatedAt": "…"
    }
  ]
}
```

**Import rules**

- Files are validated first: wrong app/format, newer `schemaVersion`, broken JSON
  and dangling `patternId` references are rejected with a readable message.
- Merge never overwrites. Existing entries win.
- Matching is by `id`; a pattern with the same name but a different id on another
  device is merged into the existing pattern.
- Duplicate words (same text in the same list, ignoring case) are skipped.
- Everything skipped is counted and shown to the parent — no silent data loss.

## Project layout

```
index.html            app shell
manifest.webmanifest  PWA manifest
sw.js                 service worker (precache + offline fallback)
css/styles.css        all styling, light and dark
js/
  app.js              boot
  core/               pure logic, no DOM and no storage
    schema.js         document shape, validation, migrations
    dictionary.js     pattern and word rules
    dictation.js      which words are available, random selection
    sentences.js      grammatical templates and sentence generation
    backup.js         export, validate, merge
    util.js           ids, text normalisation
    config.js         version
  storage/
    db.js             IndexedDB access (the only file that knows about it)
    store.js          load / transact / subscribe
  ui/
    router.js         hash routes, including dictionary sub-routes
    dashboard.js      home screen
    dictionary.js     patterns overview (create, rename, delete)
    word-list.js      words inside a pattern, or Special Words
    dictate-words.js  word dictation setup, exercise and summary
    dictate-sentences.js  sentence dictation setup, exercise and summary
    backup.js         export, dry-run merge, restore report
    dialogs.js        native <dialog> forms and confirmations
    dom.js            tiny element helper
tests/                node:test suites for core logic
```

Rules of thumb: UI code calls `store.transact()` with a pure function from
`js/core/`; it never touches IndexedDB. New features belong in `js/core/` if they
can be tested without a browser.

## Roadmap

1. **Foundation** — shell, storage, schema, backup logic, tests. *(done)*
2. **Dictionary** — patterns and special words: create, edit, delete, bulk add. *(done)*
3. **Dictate words** — pattern and random modes, no repeats within an exercise. *(done)*
4. **Dictate sentences** — constrained templates, "need more words" states. *(done)*
5. **Backup/restore UI**, accessibility and offline polish, v1.0.0. *(done)*

Deliberately out of scope for v1: sync, multiple child profiles, audio/TTS,
statistics, games.

## License

MIT — see [LICENSE](LICENSE).
