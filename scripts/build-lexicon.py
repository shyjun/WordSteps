#!/usr/bin/env python3
"""Generate js/core/lexicon.js from WordNet 3.1 data + curated overrides.

Usage:
  python3 scripts/build-lexicon.py /path/to/wordnet/dict js/core/lexicon.js

The dict directory must contain index.sense and data.* files from WordNet 3.1.
WordNet is distributed under the WordNet license:
https://wordnet.princeton.edu/license
"""
import os, re, sys, textwrap
from collections import defaultdict

WN = sys.argv[1] if len(sys.argv) > 1 else '/tmp/opencode/lexicon-test/package/dict'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'js/core/lexicon.js'

STD_NOUN = {
    0: 'Tops', 1: 'act', 2: 'animal', 3: 'artifact', 4: 'attribute',
    5: 'body', 6: 'cognition', 7: 'communication', 8: 'event',
    9: 'feeling', 10: 'food', 11: 'group', 12: 'location', 13: 'motive',
    14: 'object', 15: 'person', 16: 'phenomenon', 17: 'plant',
    18: 'possession', 19: 'process', 20: 'quantity', 21: 'relation',
    22: 'shape', 23: 'state', 24: 'substance', 25: 'time',
}


def noun_type(lexf):
    name = STD_NOUN.get(lexf - 3, '')
    if name == 'animal':
        return 'animal'
    if name == 'food':
        return 'food'
    if name == 'person':
        return 'person'
    if name == 'location':
        return 'place'
    if name in ('artifact', 'object', 'body', 'plant', 'shape'):
        return 'object'
    return None


sense = defaultdict(list)
for line in open(os.path.join(WN, 'index.sense')):
    parts = line.split()
    if len(parts) < 4:
        continue
    key, _off, sense_num, tag = parts[0], parts[1], parts[2], parts[3]
    m = re.match(r"(.+)%(\d):(\d\d):", key)
    if not m:
        continue
    word = m.group(1).replace('_', ' ').lower()
    sst = int(m.group(2))
    lexf = int(m.group(3))
    tag = int(tag)
    pos = {1: 'n', 2: 'v', 3: 'a', 5: 'a'}.get(sst)
    if not pos:
        continue
    sense[word].append((pos, lexf, tag, int(sense_num)))

CLOSED = set('''
a an the and or but if so because as than then that this these those there here
of in on at to for by with from into onto over under up down out off about after before
is are am was were be been being do does did done have has had having
can could will would shall should may might must
not no yes too yet very just only
i you he she it we they me him her us them my your his its our their
what who whom whose which when where why how
one two three four five six seven eight nine ten
'''.split())

NAMES = set('''
nancy george dan ned pam emma olivia noah liam ava sophia mia jackson lucas
mason logan ethan aiden harper evelyn abigail ella chloe grace
'''.split())

EXCLUDE = set('jat med'.split())

OVERRIDES = {}


def override(role, texts, noun=None):
    for t in texts.split():
        OVERRIDES[t] = (role, noun)


override('verb', 'play run see look cut drink eat jump sit stand sleep swim read write make have like love want go come get put speak spell spill spin spray spy fry win')
override('noun', 'cat dog fox frog sheep chick chimp cow duck hen pig bat ram pet', 'animal')
override('noun', 'egg jam fruit nut bun chilli grub lox grapes banana apple orange grape potato tomato carrot bread cake cheese chicken meat rice soup salad pasta pizza sandwich cookie biscuit butter sugar salt pepper corn bean pea pear peach plum cherry lemon lime melon strawberry blueberry raspberry mango pineapple coconut onion garlic', 'food')
override('noun', 'water milk juice tea coffee', 'drink')
override('noun', 'man grandpa son vet mom dad boy girl teacher kid baby tot', 'person')
override('noun', 'school park home shop farm zoo', 'place')
override('noun', 'net sponge chip dress drill paw tap bot sun mug cot log vat cam van jack pip frill', 'object')
override('adjective', 'hot cold big small fat wet dry green gray grey red blue tan happy sad sick fresh free tired scared excited bored surprised worried pleased interested broken hungry thirsty sleepy angry funny kind nice good bad clean dirty loud quiet soft hard fast slow long short tall little old new young pretty ugly strong weak full empty easy')

groups = {k: set() for k in ['animal', 'food', 'drink', 'person', 'place', 'object', 'verb', 'adjective']}

for word, senses in sense.items():
    if word in CLOSED or word in NAMES or word in EXCLUDE:
        continue
    if word in OVERRIDES:
        continue
    by = defaultdict(int)
    for pos, lexf, tag, num in senses:
        by[pos] += tag
    if not any(tag > 0 for _, _, tag, _ in senses):
        continue
    pos = max(by, key=lambda p: (by[p], {'v': 3, 'n': 2, 'a': 1}.get(p, 0)))
    if pos == 'n':
        noun_senses = [(tag, -num, lexf) for p, lexf, tag, num in senses if p == 'n' and tag > 0]
        if not noun_senses:
            continue
        lexf = max(noun_senses)[2]
        nt = noun_type(lexf)
        if nt:
            groups[nt].add(word)
    elif pos == 'v':
        groups['verb'].add(word)
    elif pos == 'a':
        if not word.endswith(('ed', 'ing')):
            groups['adjective'].add(word)

for word, (role, noun) in OVERRIDES.items():
    if role == 'noun':
        groups[noun].add(word)
    else:
        groups[role].add(word)

for word, (role, noun) in {
    'eat': ('verb', None), 'jump': ('verb', None), 'swim': ('verb', None),
    'sit': ('verb', None), 'stand': ('verb', None), 'sleep': ('verb', None),
    'read': ('verb', None), 'write': ('verb', None), 'make': ('verb', None),
    'love': ('verb', None), 'want': ('verb', None), 'go': ('verb', None),
    'water': ('noun', 'drink'), 'milk': ('noun', 'drink'),
    'juice': ('noun', 'drink'), 'tea': ('noun', 'drink'),
    'coffee': ('noun', 'drink'),
    'grandpa': ('noun', 'person'), 'grandma': ('noun', 'person'),
    'people': ('noun', 'person'), 'child': ('noun', 'person'),
    'woman': ('noun', 'person'), 'boy': ('noun', 'person'),
}.items():
    if role == 'noun':
        groups[noun].add(word)
    else:
        groups[role].add(word)


def js_string(words):
    text = ' '.join(sorted(w.replace(' ', '_') for w in words))
    lines = textwrap.wrap(text, width=96, break_long_words=False)
    if not lines:
        return "''"
    body = '\n'.join('    ' + line for line in lines)
    nl = chr(10)
    return f'`{nl}{body}{nl}  `'


with open(OUT, 'w') as f:
    f.write("""/**
 * Word knowledge used by automatic sentence typing.
 *
 * Generated from WordNet 3.1 (Princeton University) plus curated
 * early-learner overrides. WordNet is distributed under the WordNet license:
 * https://wordnet.princeton.edu/license
 *
 * Regenerate with scripts/build-lexicon.py. Do not hand-edit the groups below;
 * put corrections in OVERRIDES or the curated additions in that script.
 *
 * Closed-class words (the, and, she, can...) and common first names live in
 * word-types.js because they are rules, not vocabulary.
 */

export const LEXICON = {
""")
    for key in ['animal', 'food', 'drink', 'person', 'place', 'object', 'verb', 'adjective']:
        f.write(f'  {key}: {js_string(groups[key])},' + chr(10))
    f.write('};' + chr(10))

print({k: len(v) for k, v in groups.items()})
print('bytes', os.path.getsize(OUT))
