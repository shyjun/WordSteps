# WordSteps

**Every word is a step forward.**

**Try it live:** <https://shyjun.github.io/WordSteps/>

WordSteps is a parent-assisted English learning app for young children. A parent
keeps a list of the words each child has learned, then uses the app to run word
and sentence dictation exercises using only that child's vocabulary. Several
children can use one device, each with their own separate dictionary.

It is a Progressive Web App: installable, fully offline after the first load,
and storing everything locally. No accounts, no server, no cloud.

## Status

**v2.2.0** — the app supports multiple children, each with their own separate
dictionary, spelling patterns and practice. Everything still runs fully offline
and stores data locally in the browser. Backups contain every child in one
plain JSON file, and older single-dictionary backups still import. Sentence
dictation composes meaningful sentences from the active child's word bag and
recognises everyday words automatically, so a plain word list is enough.

- [x] Phase 1 — project shell, storage layer, data model, backup logic, tests
- [x] Phase 2 — dictionary screen (patterns, special words, automatic word typing)
- [x] Phase 3 — word dictation (pattern and all-words, reveal, progress)
- [x] Phase 4 — sentence dictation (templates, grammar-safe slots)
- [x] Phase 5 — backup / restore screen, polish, v1.0.0
- [x] Phase 6 — v1.2.0: text-file import
- [x] Phase 7 — v1.3.0: automatic word typing for sentence dictation
- [x] Phase 8 — v2.0.0: multiple children, each with a separate dictionary
- [x] Phase 9 — v2.1.0: alphabetical or added-order word lists
- [x] Phase 10 — v2.2.0: hold-to-confirm exercise exit buttons

## Features

| Area | What it does |
| --- | --- |
| Children | Pick whose dictionary to use, or add another child. Each child has a separate word list, spelling patterns and practice. |
| Dictionary | Spelling-pattern groups (e.g. `ck`, `th`), Names, and other generic words. A generic word can optionally belong to a pattern. |
| Import text | Load a plain `.txt` file of words into a named list or into Other words, skipping blanks and duplicates |
| Dictate Words | Pick a pattern or the whole dictionary, choose how many words, then step through them with reveal / next / previous |
| Dictate Sentences | Meaningful sentences composed from the active child's known word bag using safe grammar/compatibility rules |
| Backup / Restore | Export every child to `wordsteps-backup.json`; merge a file back in, reporting anything skipped |
| Offline | Service worker precaches the app; IndexedDB holds the data |

## Using children

- The app opens on the **Children** screen. Choose a child to open their
  dashboard, or choose **Add child** to create a new one.
- Each child has their own dictionary. Words, patterns, names, word dictation
  and sentence practice never mix between children.
- **Add child** asks for a name and an optional grade or class. Creating a child
  makes them current and starts with an empty dictionary.
- The **current child** is shown in the header on every screen. Tap it to switch.
- **Rename** changes a child's name or grade. **Delete** permanently removes that
  child and their dictionary after typing the name to confirm.
- If you have existing data from an older version, it is kept as a child called
  **“My child”**. Rename it from the Children screen so it is easy to recognise.
  Nothing is lost during the upgrade.

## Using the dictionary

- **Two word types**: add a **Generic word** or a **Name**. Names (Nancy, George)
  are kept in the Names list. Generic words can be assigned to a spelling pattern
  (`ck`, `th`, etc.) or left as “Other words”.
- **Find words quickly**: switch the word list between **Added order** (the order
  you added them, also the teaching order) and **A–Z**. Sorting only changes the
  screen; the saved dictionary order and dictation are unchanged. The choice is
  remembered on this device.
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
  starts the same set from the beginning; **Hold to finish** shows a summary.
  On a keyboard, ← and → move and Space reveals.
- **Finish** and **End exercise** require a short press-and-hold, so a quick
  accidental tap does not end the exercise. Touch, mouse, and holding
  Space/Enter all work.

## Using backup / restore

- **Export** downloads `wordsteps-backup.json`, a plain JSON file you can keep on
  a USB drive, cloud folder, or send to another device. Every child is included
  in the same file. Export also records the last backup date on this device.
- **Restore / merge** validates the file first. If it is broken, not a WordSteps
  backup, or from a newer schema version, it is rejected with a readable message.
- New backups contain all children. Children are matched by id first, then by
  name, so the same child restored on another device merges instead of being
  duplicated.
- **Older single-dictionary backups still import.** Choose which child to merge
  the words into, or let WordSteps create a “Restored child” when there is no
  child yet.
- Merge never overwrites existing data. Matching is by id, then by normalised
  pattern name; duplicate words in the same list (ignoring case/whitespace) are
  skipped.
- Before anything is written, the app shows a dry-run report: how many children,
  patterns and words will be added or skipped. You confirm to apply it, and the
  final report lists anything skipped.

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
  including the ← / → / Space shortcuts. **Hold to finish** and **Hold to end**
  protect the session from accidental taps.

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
- **iOS/Safari:** not a primary target; the app still works in Safari.

Installation and offline mode require HTTPS (or `localhost`). Any static host
works — GitHub Pages, Netlify, Cloudflare Pages, or a folder on your own server.

## How data is stored

All data lives in IndexedDB in this browser, on this device. The saved document
holds every child, plus which child is currently active:

```js
{
  schemaVersion: 2,
  activeChildId: "uuid",
  children: [
    {
      id: "uuid",
      name: "Aarav",
      grade: "4th standard",      // optional
      createdAt, updatedAt,
      dictionary: {
        schemaVersion: 1,
        patterns: [{ id, name, createdAt, updatedAt }],
        words: [{ id, patternId, text, role, nounType, createdAt, updatedAt }],
        settings: { lastBackupAt, updatedAt }
      }
    }
  ]
}
```

Each child owns a dictionary with exactly the same shape as the old
single-dictionary document. The rest of the app only ever sees the active
child's dictionary, which keeps word and sentence practice child-scoped. On the
first launch after upgrading from v1.x, the existing dictionary becomes the
first child automatically.

- `patternId: null` means the word is not in a spelling pattern (it may be a Name or another generic word).
- A word appears at most once per list, compared case-insensitively. The same spelling can exist in different children or different lists.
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
storage implementation. New backups contain every child:

```json
{
  "app": "wordsteps",
  "format": "profiles",
  "schemaVersion": 2,
  "exportedAt": "2026-12-02T10:00:00.000Z",
  "children": [
    {
      "id": "uuid",
      "name": "Aarav",
      "grade": "4th standard",
      "createdAt": "…",
      "updatedAt": "…",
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
  ]
}
```

Older backups keep the original single-dictionary shape and remain importable:

```json
{
  "app": "wordsteps",
  "format": "dictionary",
  "schemaVersion": 1,
  "patterns": [],
  "words": []
}
```

**Import rules**

- Files are validated first: wrong app/format, newer `schemaVersion`, broken JSON
  and dangling `patternId` references are rejected with a readable message.
- Merge never overwrites. Existing entries win.
- Children are matched by `id` first, then by normalised name. A pattern is
  matched by `id`, then by normalised name.
- Duplicate words (same text in the same list, ignoring case) are skipped.
- A legacy dictionary backup is merged into a child you choose, or into a new
  “Restored child” if the device has no children yet.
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
    profiles.js       children, active child, per-child dictionary operations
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
    dashboard.js      active child's home screen
    kids.js           child picker: open, add, rename, delete
    header.js         current-child chip and switch link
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
6. **Multiple children** — separate dictionaries with one backup, v2.0.0. *(done)*

Deliberately out of scope for now: sync, audio/TTS, statistics, games.

## License

MIT — see [LICENSE](LICENSE).
