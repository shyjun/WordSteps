# WordSteps

**Every word is a step forward.**

**Try it live:** <https://shyjun.github.io/WordSteps/>

WordSteps is an offline-first English vocabulary and dictation app. You keep the
words a learner has been taught, then run word or sentence dictation using only
those words. Several separate dictionaries can live on the same device, and one
file backs all of them up.

It is a Progressive Web App: installable, fully offline after the first load,
and storing everything in the browser. No accounts, no server, no tracking.

## Who it is for

- **Parents** helping one child, or several children who each need their own
  word list and their own practice.
- **Teachers** who keep a dictionary per class — for example 1st standard and
  4th standard — and use it for dictation, revision or a quick spelling test.
- **Tutors** with a separate list for each learner.

The interface calls each profile a **child**. A profile can just as easily be a
class or a group: enter `1st standard` as the name and use the optional grade
field for anything else you want to remember. The dictionaries never mix.

## At a glance

- Multiple independent profiles on one device, switching instantly
- Spelling-pattern lists, Names, and Generic words
- Basic starter words on a new profile, so both kinds of dictation work straight away
- Practise only recent words, by date or by the number of words added
- Word dictation with the word hidden until you reveal it, and no repeats in an
  exercise
- Sentence dictation composed from the learner's own words, with safe grammar
- **Hold to finish** and **Hold to end**, so a stray tap cannot end an exercise
- Word lists in **Added order** or **A–Z**, remembered per device
- One backup file containing every profile, with a dry-run restore report
- Plain `.txt` import for a whole week's spelling list
- Fully offline; no data leaves the device

## Status

**v2.6.0** — **Recently learned** word dictation can be measured two ways:
by date, as before, or by **the latest N words you added** (20 by default).
The latest-words option ignores dates, so a spelling batch entered weeks ago
still works without adding anything new. It counts distinct spellings across
the whole dictionary and uses stored added order.

**v2.5.0** — new profiles start with **30 basic starter words**, so a fresh
install can run word and sentence dictation before the parent adds anything.
The starter list is an ordinary list called **Starter words**: it works with
word dictation, unlocks 13 of the 17 sentence templates, and can be edited or
deleted in one action. Every new child gets their own copy by default, and the
**Add starter words** checkbox can be unticked to start empty. Starter words are
dated in the past, so the by-date form of **Recently learned** ignores them; the
by-number form reaches them only if you ask for more words than have been added
since.

Multiple profiles each have their own dictionary, patterns and practice.
Backups contain every profile in one plain JSON file, and older
single-dictionary backups still import. Sentence dictation recognises everyday
words automatically, so a plain word list is enough. Word lists can be shown in
added or alphabetical order, exercise exit buttons require a short
press-and-hold, and word dictation starts from **All words** by default.
Words can be typed or pasted in bulk, one per line, on every screen that adds
words — including the **Add generic words** and **Add names** dialogs. Word
dictation can also be limited to recent words, either by date or by how many
words were added last.

Release history:

- [x] Phase 1 — project shell, storage, data model, backup logic, tests
- [x] Phase 2 — dictionary screen: patterns, names, other words
- [x] Phase 3 — word dictation: pattern or all words, reveal, progress
- [x] Phase 4 — sentence dictation: templates with grammar-safe slots
- [x] Phase 5 — backup / restore screen, polish, v1.0.0
- [x] Phase 6 — v1.2.0: text-file import
- [x] Phase 7 — v1.3.0: automatic word typing for sentence dictation
- [x] Phase 8 — v2.0.0: multiple profiles with separate dictionaries
- [x] Phase 9 — v2.1.0: alphabetical or added-order word lists
- [x] Phase 10 — v2.2.0: hold-to-confirm exercise exit buttons
- [x] Phase 11 — v2.2.1: All words is the default dictation source
- [x] Phase 12 — v2.3.0: multi-line word entry in the word list
- [x] Phase 13 — v2.3.1: bulk entry in the add dialogs, and one name for generic words
- [x] Phase 14 — v2.4.0: practise only words added in the last few days
- [x] Phase 15 — v2.5.0: starter words so a new profile can practise immediately
- [x] Phase 16 — v2.6.0: recent words by date or by how many were added

## Features

| Area | What it does |
| --- | --- |
| Profiles | Pick whose dictionary to use, or add another. Each one has its own words, patterns and practice. |
| Dictionary | Spelling-pattern lists (`ck`, `th`, …), Names, and Generic words. A generic word can optionally belong to a pattern. |
| Word order | Show any list in added order (the teaching order) or A–Z. Display only — storage and dictation are unaffected. |
| Add words | Type or paste a list straight into the word box, one word per line or comma-separated, or import a `.txt` file. The **Add generic words** and **Add names** dialogs accept a list too. Duplicates are skipped and reported. |
| Dictate Words | All words is the default; switch to a pattern, or limit the exercise to recent words by date or by the latest N words added. Choose how many words, then step through them with reveal, next and previous. |
| Dictate Sentences | Sentences composed from the learner's known words using safe grammar and compatibility rules. |
| Backup / Restore | Export every profile to `wordsteps-backup.json`; merge a file back in, with a report of anything skipped. |
| Offline | A service worker precaches the whole app; IndexedDB holds the data. |

## Quick start

### Use the live app

Open <https://shyjun.github.io/WordSteps/>. Data is stored in that browser on
that device, so a different browser or device starts empty until you restore a
backup.

On a fresh install, choose **Add child** and enter a name. The new profile
arrives with 30 **starter words**, so **Dictate Words** and **Dictate
Sentences** both work straight away. Add the child's name from **Add names** to
unlock the remaining sentence patterns, then add their real word lists whenever
you are ready.

### Install it

- **Android (Chrome):** menu → *Add to Home screen* / *Install app*.
- **Desktop (Chrome/Edge):** use the install icon in the address bar.
- **iPhone/iPad (Safari):** Share → *Add to Home Screen*. Works, though iOS is
  not the primary target.
- **Firefox desktop:** install support is limited; the app still works in a tab.

Installation and offline mode need HTTPS or `localhost`. Any static host works:
GitHub Pages, Netlify, Cloudflare Pages, or a folder on your own server.

### Run it locally

A local server is required — service workers and ES modules do not run from
`file://`.

```bash
python3 -m http.server 8080     # or: npm start
```

Open <http://localhost:8080>. Run the tests with `npm test`.

## Using WordSteps

### Profiles

- The app opens on **Children**. Choose a profile to open its dashboard, or
  choose **Add child** to create a new one.
- Adding a profile asks for a name and an optional grade or class. The new
  profile becomes active and starts with **30 basic starter words** unless you
  untick **Add starter words**.
- Words, patterns, names, word dictation and sentence practice never mix
  between profiles.
- The active profile is shown in the header on every screen. Tap it to switch.
- **Rename** changes the name or the grade note. **Delete** permanently removes
  that profile and its dictionary, after you type the name to confirm.
- Dictionary, word dictation and sentence dictation need an active profile.
  Backup / Restore stays reachable without one, so a backup can be restored on
  a fresh device first.
- Upgrading from v1.x keeps your existing dictionary under a profile called
  **“My child”**. Rename it from the Children screen; nothing is lost.

### Dictionary

- **Patterns** group words by spelling rule. Create, rename and delete them on
  the Dictionary screen. Patterns are listed A–Z. The words inside keep their
  added order unless you switch the display to A–Z.
- **Names** is its own list for people (Nancy, George). Names are tagged as
  names and can appear in sentences.
- **Generic words** holds vocabulary that is not in a pattern yet. The
  **Add generic words** dialog takes a whole list at once, and optionally puts
  all of those words into one pattern.
- The **Add names** dialog also takes several names at once, one per line.
- The word box is multi-line. Type or paste one word per line, or separate
  words with commas, then press **Add**. The button counts what is waiting
  (`Add 4 words`). Enter starts a new line; **Ctrl/⌘+Enter** adds the list
  without reaching for the button.
- After adding, the box clears and keeps focus for the next batch. If everything
  typed was already in the list, the text stays in the box so nothing is lost.
- Duplicates within the same list are skipped, ignoring case and surrounding
  spaces, and the screen tells you how many were skipped. The same spelling can
  exist in different lists or different profiles.
- **Edit** changes a word's text, or moves it to another pattern. **Delete**
  removes only that word.
- Deleting a pattern deletes the words inside it.
- **Switch order**: every word list has **Added order** and **A–Z** buttons. A
  tick marks the current choice. A–Z ignores case and understands numbers, so
  `word 2` comes before `word 10`. The choice is remembered on the device and
  only affects what is displayed.

### Starter words

A new profile starts with a list called **Starter words**: 30 basic words —
animals, things, food, drinks, actions, describing words and a few sight words —
so word and sentence dictation work immediately. It is an ordinary list:

- Dictate from **All words** or from the **Starter words** pattern.
- Add your own words and patterns alongside it; sentence practice uses
  everything available.
- Delete the list in one action when the learner has moved on. It only removes
  that child's copy.
- Starter words are dated in the past, so the by-date form of **Recently
  learned** ignores them. The by-number form counts back from the newest words,
  so it reaches them only if you ask for more words than have been added since.
- Sentence patterns that need a name (for example *“Aarav, come here and
  play.”*) unlock when you add the child's name from **Add names**.
- If you untick **Add starter words** while adding a profile, the dictionary
  starts empty. The dashboard and Dictionary screen also offer **Add starter
  words** as long as the dictionary is still empty.

### Importing a text file

On the Dictionary screen, choose **Import from text file**, then pick a `.txt`
file. Choose a named list or Generic words. Every non-empty line is one word, and
commas also separate words. Blank lines and duplicates are skipped. Importing
into an existing list name merges into that list. Imported words are plain
vocabulary and work with both word and sentence dictation immediately.

### Word dictation

- **All words** is selected by default. Switch to **A spelling pattern** if you
  want to drill one group, such as `ck`. Then choose how many words to practise;
  ask for more than exist and the exercise uses everything available.
- **Recently learned** limits the pool in one of two ways:
  - **Added in the last** a number of days (7 by default). It ignores spelling
    patterns, so it is the quick way to test this week's words. Words saved
    before dates were recorded, or imported without a date, stay available
    under **All words** but cannot appear in this form.
  - **The latest** a number of words (20 by default). This ignores dates and
    takes the most recently added words in stored order, so a batch entered
    weeks ago still works. It counts distinct spellings across the whole
    dictionary, including names and Generic words. If the number is larger than
    the dictionary, everything available is used.
- Each word appears at most once per exercise and the order is randomised. In
  **All words**, a spelling that exists in two patterns is practised once.
- The word starts hidden because the learner can see the screen. Tap **Reveal
  word**, read it aloud, then **Hide word** while they write.
- **Previous** and **Next** move without revealing the word again. **Restart
  exercise** starts the same set from the beginning. **Hold to finish** shows a
  summary.
- **Hold to finish** and **Hold to end** only act after the button is held for
  about a second. A quick tap does nothing, which protects against accidental
  taps. Touch, mouse and holding Space/Enter all work; releasing early cancels.
- On a keyboard: ← and → move, Space reveals or hides.
- The summary offers **Practise again** with the same settings, or **Change
  settings** to go back to setup.

### Sentence dictation

- Sentences are built from the words in the active dictionary using 17
  grammatical templates. It is not free-form AI: a sentence is produced only
  when the required words and compatible word types are present.
- The engine uses the whole word bag — patterns, Names and Generic words — so
  `Come here and play` or `The cat can run` becomes possible as soon as those
  words are in the dictionary.
- **No tagging is needed.** WordSteps recognises roughly 12,300 headwords across
  everyday categories — animals, food, drinks, people, places, objects, actions
  and describing words — including simple plurals (`grapes`) and common verb
  forms (`ran`, `saw`, `playing`). Unknown or ambiguous spellings stay available
  for word dictation but are left out of sentences rather than forced into a
  nonsense one. Manual tags from older versions still work as overrides.
- Common function words are used literally when present (`come`, `here`, `and`).
  Small grammar glue such as articles may be added by the template.
- Choose how many sentences. Ask for more than can be safely formed and the
  exercise uses what is available; sentences within one exercise are distinct.
- The sentence starts hidden. Tap **Reveal sentence**, read it aloud, then
  **Hide sentence**. **Another sentence** swaps in a different safe sentence.
- **Previous**, **Next**, **Restart**, **Hold to finish** and **Hold to end**
  work as in word dictation, including the keyboard shortcuts.

## Your data

### Where it is stored

Everything lives in IndexedDB in this browser, on this device. Nothing is sent
anywhere. Clearing site data (or using a private window) can therefore remove
your words — export a backup regularly, especially before changing phones or
reinstalling the browser.

The saved document holds every profile plus which one is active:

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

Each profile owns a dictionary with the same shape as the old
single-dictionary document. The rest of the app only ever sees the active
profile's dictionary, which keeps practice properly separated.

- `patternId: null` means the word is not in a spelling pattern (a Name or
  another generic word).
- A spelling appears at most once per list, compared case-insensitively. The
  same spelling can exist in different lists or profiles.
- `role` is `noun`, `verb`, `adjective`, `name`, `pronoun`, or `null` (inferred
  automatically). `nounType` refines nouns and pronouns: `thing`, `animal`,
  `person`, `place`, `food`, `drink`, `object`, `subject` or `null`.

On the first launch after upgrading from v1.x, the existing dictionary becomes
the first profile automatically.

### Backup and restore

- **Export** downloads `wordsteps-backup.json`: a plain JSON file you can keep on
  a USB drive, in a cloud folder, or send to another device. Every profile is
  included, and each profile's last backup date is recorded.
- **Restore / merge** checks the file first. Broken JSON, a different app, or a
  newer schema version is rejected with a readable message. Nothing is written
  until you confirm the dry-run report.
- Profiles are matched by `id` first, then by normalised name, so the same
  profile restored on another device merges rather than duplicating.
- Merge never overwrites. Existing entries win, and duplicate words in the same
  list (ignoring case and whitespace) are skipped.
- **Older single-dictionary backups still import.** Choose which profile to
  merge them into, or let WordSteps create a **“Restored child”** when the
  device has no profiles yet.
- The final report lists what was added, merged and skipped. Nothing is deleted
  silently.

### Backup file format

`wordsteps-backup.json` is a stable, storage-independent document:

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

## How automatic word typing works

Sentence generation must never produce something like “The mom is on the
school.” Templates have slots with a grammatical role, and a word only fills a
slot when its inferred (or manually overridden) type matches.

Types come from a compact lexicon generated from WordNet 3.1 plus curated
early-learner words; closed-class words and common first names are handled by
rules. The lexicon is regenerated with `scripts/build-lexicon.py`; corrections
go in that script's overrides rather than being hand-edited.

If the vocabulary is too thin for a template, the sentence screen explains what
kinds of words are missing instead of showing a broken exercise. Unknown words
still work perfectly for word dictation.

## Development

### Tests

```bash
npm test
```

71 unit tests cover the pure logic in `js/core/` — dictionary rules, profiles
and migration, dictation, sentence generation, word typing, and backup
validation/merge. There is no DOM or IndexedDB in those suites.

### Project layout

```
index.html            app shell
manifest.webmanifest  PWA manifest
sw.js                 service worker (precache + offline fallback)
css/styles.css        all styling, light and dark
scripts/
  build-lexicon.py    regenerates the sentence lexicon from WordNet
js/
  app.js              boot
  core/               pure logic, no DOM and no storage
    schema.js         document shape, validation, migrations
    profiles.js       profiles, active profile, per-profile dictionary operations
    dictionary.js     pattern and word rules, sorting, plain-text import
    dictation.js      available words, random selection
    sentences.js      grammatical templates and sentence generation
    word-types.js     roles, function words, name rules
    lexicon.js        generated word knowledge for sentence typing
    backup.js         export, validate, merge
    util.js           ids, text normalisation
    config.js         app version
  storage/
    db.js             IndexedDB access (the only file that knows about it)
    store.js          load / transact / subscribe
  ui/
    router.js         hash routes, including dictionary sub-routes
    dashboard.js      active profile's home screen
    kids.js           profile picker: open, add, rename, delete
    header.js         active-profile chip and switch link
    dictionary.js     patterns overview (create, rename, delete, import text)
    word-list.js      words in a pattern, Names, or Generic words; ordering
    dictate-words.js  word dictation setup, exercise and summary
    dictate-sentences.js  sentence dictation setup, exercise and summary
    hold-button.js    press-and-hold confirmation button
    backup.js         export, dry-run merge, restore report
    dialogs.js        native <dialog> forms and confirmations
    add-summary.js    shared "Added N words · M skipped" wording
    dom.js            tiny element helper
tests/                node:test suites for core logic
```

Rules of thumb: UI code calls `store.transact()` with a pure function from
`js/core/` and never touches IndexedDB. A feature belongs in `js/core/` if it
can be tested without a browser. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Troubleshooting

**My words disappeared.** Site data or browser storage was cleared, or you are
in a different browser or browser profile. Restore `wordsteps-backup.json` on
the Backup / Restore screen.

**An update is not showing.** The service worker serves a cached copy first.
Reload once or twice; the app refreshes assets in the background. A new release
also changes the cache name, so the old cache is discarded on activation.

**Sentences are limited or unavailable.** Sentence vocabulary is stricter than
word vocabulary. Add more everyday nouns, verbs and describing words — most
common ones are recognised automatically.

**Finish does nothing.** That is intentional: press and hold the button for
about a second. A quick tap is ignored to protect the exercise.

**Sorting does not change dictation.** Correct. A–Z is a display preference
only; the stored order and the random word selection are unchanged.

## Roadmap

All planned phases are complete: shell and storage, dictionary, word dictation,
sentence dictation, backup/restore, text import, automatic word typing,
multiple profiles, list ordering and hold-to-confirm exits.

Deliberately out of scope for now: cloud sync, audio/text-to-speech, score
tracking and games.

Ideas under consideration (not built): classroom-friendly labels as an
alternative to “child”, and a printable word list for handing out a written
test.

## Credits

Sentence typing uses a lexicon derived from
[WordNet 3.1](https://wordnet.princeton.edu/) (Princeton University), plus
curated early-learner words. WordNet is distributed under the
[WordNet license](https://wordnet.princeton.edu/license).

## License

MIT — see [LICENSE](LICENSE).
