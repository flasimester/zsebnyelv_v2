#!/usr/bin/env python3
"""Data sanity checks. Run:  python3 tests/test_data.py"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(n): return json.load(open(os.path.join(ROOT, 'src', 'data', n), encoding='utf-8'))
data, syn, pron, dlg = load('data.json'), load('syn.json'), load('pron.json'), load('dialogues.json')
ipa = load('ipa.json')
for w in pron:
    if w not in ipa: print('no IPA for', w); sys.exit(1)
errors = []
def words(t):
    t = re.sub(r'\([^)]*\)', '', t.replace('*', ''))
    return [w.lower() for w in re.findall(r"[A-Za-z]+(?:['’][A-Za-z]+)*", t)]

topics = data['topics']
for e in data['e']:
    if e['k'] not in ('N', 'W', 'P'): errors.append('bad kind: %r' % e)
    if e['l'] not in (1, 2, 3): errors.append('bad level: %r' % e['en'])
    if not (0 <= e['t'] < len(topics)): errors.append('bad topic: %r' % e['en'])
    if not e['en'].strip() or not e['hu'].strip(): errors.append('empty text: %r' % e)
    if e['en'].count('*') % 2 or e['hu'].count('*') % 2: errors.append('unbalanced * marks: %r' % e['en'])
    for w in words(e['en']):
        if w not in pron: errors.append('no pronunciation for %r (in %r)' % (w, e['en']))
ids = [e['k'] + e['en'] for e in data['e']]
dups = {i for i in ids if ids.count(i) > 1}
if len(dups) > 1: errors.append('duplicate ids: %r' % sorted(dups))
for d in dlg:
    if not d['lines']: errors.append('empty dialogue ' + d['id'])
    for who, en, hu in d['lines']:
        if who not in ('me', 'them'): errors.append('bad speaker in ' + d['id'])
        for w in words(en):
            if w not in pron: errors.append('no pronunciation for %r (dialogue %s)' % (w, d['id']))
for w, p in pron.items():
    if not p.strip(): errors.append('empty pronunciation: ' + w)
print('%d entries, %d topics, %d pronunciations, %d dialogues' % (len(data['e']), len(topics), len(pron), len(dlg)))
if errors:
    print('\n'.join(errors[:60])); print(len(errors), 'problem(s)'); sys.exit(1)
print('data OK')
