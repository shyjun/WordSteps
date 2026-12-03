# WordSteps

**Every word is a step forward.**

WordSteps is a parent-assisted English learning app for young children. A parent
keeps a list of the words their child has learned, then uses the app to run word
and sentence dictation exercises using only that vocabulary.

It is a Progressive Web App: installable, fully offline after the first load,
and storing everything locally. No accounts, no server, no cloud.

## Status

**v1.3.0** — the app runs fully offline, stores data locally in the browser,
and can export/merge backups as plain JSON. Sentence dictation composes
meaningful sentences from your child's word bag and recognises everyday words
automatically, so a plain word list is enough. The Dictionary screen can import
a plain `.txt` word file.

- [x] Phase 1 — project shell, storage layer, data model, backup logic, tests
- [x] Phase 2 — dictionary screen (patterns, special words, automatic word typing)
- [x] Phase 3 — word dictation (pattern and all-words, reveal, progress)
- [x] Phase 4 — sentence dictation (templates, grammar-safe slots)
- [x] Phase 5 — backup / restore screen, polish, v1.0.0
- [x] Phase 6 — v1.2.0: text-file import
- [x] Phase 7 — v1.3.0: automatic word typing for sentence dictation

## Features

| Area | What it does |
| --- | --- |
| Dictionary | Spelling-pattern groups (e.g. `ck`, `th`), Names, and other generic words. A generic word can optionally belong to a pattern. |
| Import text | Load a plain `.txt` file of words into a named list or into Other words, skipping blanks and duplicates |
| Dictate Words | Pick a pattern or the whole dictionary, choose how many words, then step through them with reveal / next / previous |
| Dictate Sentences | Meaningful sentences composed from the child's known word bag using safe grammar/compatibility rules |
| Backup / Restore | Export everything to `wordsteps-backup.json`; merge a file back in, reporting anything skipped |
| Offline | Service worker precaches the app; IndexedDB holds the data |

## Using the dictionary

- **Two word types**: add a **Generic word** or a **Name**. Names (Nancy, George)
  are kept in the Names list. Generic words can be assigned to a spelling pattern
  (`ck`, `th`, etc.) or left as “Other words”.
- Words inside a pattern are kept **in the order you add them**, so the list can
  follow the order they are taught at school. Patterns themselves are sorted A–Z.
- Add words one at a time — pressing Enter submits and leaves the cursor in the
  field — or paste a whole list, separated by newlines or commas. Duplicates in
  the same list are skipped and reported.
- **Import a text file**: on the Dictionary screen, choose **Import from text
  file**, pick a `.txt` file, and choose a named list or Other words. Every
  non-empty line is one word; blank lines and duplicates are skipped. Importing
  into an existing list name merges into that list. Imported words are plain
  vocabulary and work with both word and sentence dictation straight away.
- **Sentence typing is automatic.** WordSteps recognises common animals, food,
  drinks, people, places, things, actions and describing words from a bundled
  offline word list, including simple plurals and verb forms. Unknown or
  ambiguous spellings stay available for word dictation but are left out of
  sentences rather than forced into a nonsense one. Manual tags from older
  versions still work as overrides.
- Deleting a pattern deletes the words inside it. Deleting a word affects only
  that list; the same spelling can exist in another pattern or in Names/Other words.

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

- Sentences are composed from the **words in your child’s dictionary** using
  safe grammar and compatibility rules. It’s not free-form AI: a sentence is
  only generated when the required words and compatible word types exist.
- The engine uses the whole word bag: spelling patterns, Names, and Other words.
  This lets you build sentences like `Come here and play` or
  `The cat can run`, as long as the needed words are present.
- **No tagging needed.** WordSteps infers whether a word is an animal, food,
  drink, person, place, thing, action or describing word using a bundled
  offline lexicon. It also understands simple plurals (`grapes`) and common
  verb forms (`ran`, `saw`, `playing`). Unknown words are skipped in sentences
  but remain usable in word dictation.
- Some common function words can be used as literal words when present in the
  dictionary (`come`, `here`, `and`...). Small grammar glue like articles may be
  added by the template where needed.
- Choose how many sentences; ask for more than can be safely formed and the
  exercise uses what is available. Sentences within one exercise are distinct.
- The sentence starts hidden. Tap **Reveal sentence**, read it aloud, then
  **Hide sentence** while your child writes. **Another sentence** swaps the
  current one for a different safe sentence.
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

- `patternId: null` means the word is not in a spelling pattern (it may be a Name or another generic word).
- A word appears at most once per list, compared case-insensitively.
- `role` is one of `noun`, `verb`, `adjective`, `name`, `pronoun`, or `null` (no manual override; inferred automatically).
  `nounType` is a subtype/kind such as `thing`, `animal`, `person`, `place`, `food`, `drink`, `object`, `subject`, or `null`.

### How automatic word typing works

Sentence generation must never produce "The mom is on the school." Templates have
slots with a grammatical role, and a word only fills a slot when its inferred
(or manually overridden) type matches. Types come from a compact lexicon
generated from WordNet 3.1 plus curated early-learner words; function words and
common names are handled by rules. Unknown or ambiguous words still work for
word dictation, but the sentence screen leaves them out and explains what kinds
of words are missing. Parents never have to tag words.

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
    dictionary.js     pattern and word rules, plain-text import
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
    dictionary.js     patterns overview (create, rename, delete, import text)
    word-list.js      words inside a pattern, Names, or Other words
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
