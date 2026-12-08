// Browser tests. Needs Playwright:  npm i -D playwright && npx playwright install chromium
// Run (after python3 build.py):     node tests/e2e.js
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, q.url === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; r.end(); return; } r.setHeader('Content-Type', types[path.extname(f)] || 'text/plain'); r.end(d); });
}).listen(0, async () => {
  let failed = 0;
  const check = (name, ok, extra) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : '  ' + JSON.stringify(extra))); if (!ok) failed++; };
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 400, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:' + srv.address().port + '/'); await p.waitForTimeout(500);
  check('page loads without errors', errs.length === 0, errs);

  const r = await p.evaluate(() => {
    const z = __zs, e = z.E.find(x => x.k === 'P' && x.en.replace(/\*/g, '') === 'Help me, please');
    const toks = ['help', 'me', 'please', 'depends'];
    const g = a => z.gradeOrder({ toks, nReal: 3, line: a.map(w => toks.indexOf(w)) }, e);
    const m = (q, t) => z.qmatch(z.hayOf(z.E.find(x => x.k !== 'P' && x.en.replace(/\*/g, '').toLowerCase().replace(/^to /,'') === t)), z.qTokens(q));
    return {
      full: g(['help', 'me', 'please']).ok, pleaseFirst: g(['please', 'help', 'me']).ok,
      short: g(['please', 'help']).short, wrong: g(['me', 'help']).ok,
      stem1: m('kávét', 'coffee'), stem2: m('szobát', 'room'), neg: m('autót', 'coffee'),
      n1: z.numWords(416), n2: z.numWords(1750), n3: z.numWords(20000),
      t1: z.timeWords(3, 15, 'clock'), t2: z.timeWords(3, 40, 'clock'), t3: z.timeWords(21, 5, 'digital'),
      pr: z.pronEn('Thank you'),
      raw1: z.rawOf(z.E.find(x => x.k === 'P' && x.en.replace(/\*/g, '') === "I don't understand")),
    };
  });
  check('"please" can open the sentence', r.full && r.pleaseFirst && r.short && !r.wrong, r);
  check('search tolerates Hungarian endings', r.stem1 && r.stem2 && !r.neg, r);
  check('number words', r.n1 === 'four hundred and sixteen' && r.n2 === 'one thousand seven hundred and fifty' && r.n3 === 'twenty thousand', r);
  check('time words', r.t1 === 'quarter past three' && r.t2 === 'twenty to four' && r.t3 === 'twenty-one oh five', r);
  check('pronunciation', r.pr === 'szenk jú', r);
  check('raw sentence style', r.raw1 && r.raw1.en === 'no Understand', r.raw1);

  const u = await p.evaluate(() => { const s = __zs.UNITS.map(x => x.items.length); return { min: Math.min(...s), total: s.reduce((a, b) => a + b, 0), all: __zs.E.length }; });
  check('every course unit has at least 10 items, nothing lost', u.min >= 10 && u.total === u.all, u);

  for (const n of [1, 2, 3, 4, 5, 6]) {              // every Szótár sub-section opens
    await p.click('#tabs button:nth-child(2)'); await p.waitForTimeout(100);
    await p.click('#subtabs button:nth-child(' + n + ')'); await p.waitForTimeout(150);
  }
  check('all sub-tabs render without errors', errs.length === 0, errs);
  const sw = await p.evaluate(async () => { try { await navigator.serviceWorker.ready; return true; } catch (e) { return false; } });
  check('service worker registers', sw, sw);
  await b.close(); srv.close(); process.exit(failed ? 1 : 0);
});
