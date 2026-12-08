#!/usr/bin/env python3
"""Build Zsebnyelv.

  python3 build.py              ->  index.html  (+ sw.js, for GitHub Pages / offline use)
  python3 build.py --artifact   ->  dist/artifact.html  (page body only, no <html> wrapper)

Sources:  src/index.template.html   page shell
          src/css/style.css         all styles
          src/js/NN-*.js            app code, concatenated in file-name order into one scope
          src/data/*.json           words/phrases, synonyms, pronunciations, dialogues
"""
import glob, hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
def rd(*p):
    with open(os.path.join(ROOT, *p), encoding='utf-8') as f:
        return f.read()

def compact(name):
    return json.dumps(json.loads(rd('src', 'data', name)), ensure_ascii=False, separators=(',', ':'))

def build_body():
    js_files = sorted(glob.glob(os.path.join(ROOT, 'src', 'js', '*.js')))
    js = "(function(){\n'use strict';\n" + ''.join(open(f, encoding='utf-8').read().rstrip('\n') + '\n' for f in js_files) + "})();\n"
    page = rd('src', 'index.template.html')
    page = page.replace('{{CSS}}', rd('src', 'css', 'style.css'))
    for key, name in (('DATA', 'data.json'), ('SYN', 'syn.json'), ('PRON', 'pron.json'), ('IPA', 'ipa.json'), ('DLG', 'dialogues.json')):
        page = page.replace('{{%s}}' % key, compact(name).replace('</', '<\\/'))
    page = page.replace('{{JS}}', js)
    return page

def build_full(body):
    i = body.index('<style>')
    head, rest = body[:i], body[i:]
    rest = rest.replace('</style>\n', '</style>\n</head>\n<body>\n', 1)
    return (
        '<!doctype html>\n<html lang="hu">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<meta name="theme-color" content="#ff7a50">\n'
        '<meta name="description" content="Zsebnyelv – magyar–angol zsebszótár turistáknak: tanulás, mondatépítés, párbeszédek, szómixer.">\n'
        '<link rel="icon" type="image/svg+xml" href="assets/logo.svg">\n'
        '<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">\n'
        '<link rel="apple-touch-icon" href="assets/logo-192.png">\n'
        '<link rel="manifest" href="manifest.webmanifest">\n'
        '<style>html{color-scheme:light}:root[data-theme="dark"]{color-scheme:dark}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n'
        + head + rest.rstrip() + '\n</body>\n</html>\n')

def build_sw(index_html):
    ver = hashlib.sha1(index_html.encode('utf-8')).hexdigest()[:10]
    return rd('src', 'sw.template.js').replace('__VERSION__', ver)

if __name__ == '__main__':
    body = build_body()
    if '--artifact' in sys.argv:
        os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
        out = os.path.join(ROOT, 'dist', 'artifact.html')
        open(out, 'w', encoding='utf-8').write(body)
        print('wrote', out, len(body) // 1024, 'KB')
    else:
        full = build_full(body)
        open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(full)
        open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8').write(build_sw(full))
        print('wrote index.html', len(full) // 1024, 'KB and sw.js')
