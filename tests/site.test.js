const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { build, validate, loadPages, BASE } = require('../scripts/build-pages.js');
const { buildPro } = require('../scripts/build-pro.js');
const ROOT = path.join(__dirname, '..');

test('generated pages are up to date (run: node scripts/build-pages.js)', () => {
  for (const [rel, content] of Object.entries(build())) {
    assert.strictEqual(fs.readFileSync(path.join(ROOT, rel), 'utf8'), content, rel + ' is stale');
  }
});
test('every page has valid JSON-LD, a canonical URL and is in the sitemap', () => {
  const sitemap = fs.readFileSync(path.join(ROOT, 'docs/sitemap.xml'), 'utf8');
  for (const p of loadPages()) {
    const html = fs.readFileSync(path.join(ROOT, 'docs', p.slug, 'index.html'), 'utf8');
    const url = BASE + (p.slug ? p.slug + '/' : '');
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`), p.file);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), p.file);
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    assert.ok(JSON.parse(ld)['@graph'].length >= 1, p.file);
  }
});
test('page validation rejects scripts and bad fields', () => {
  const ok = { file: 'x.json', slug: 'x', title: 'T', description: 'd'.repeat(100), h1: 'H', sub: 'S', updated: '2026-01-01' };
  assert.deepStrictEqual(validate(ok), []);
  assert.ok(validate({ ...ok, intro: ['<script>alert(1)</script>'] }).length);
  assert.ok(validate({ ...ok, sections: [{ h: 'a', html: '<img src=x onerror=alert(1)>' }] }).length);
  assert.ok(validate({ ...ok, slug: 'Bad Slug' }).length);
  assert.ok(validate({ ...ok, preset: { roles: [{ name: 'A', weight: 1 }], staffRoles: ['B'] } }).length);
});
test('pro download builds into one file with nothing left to inline', () => {
  const html = buildPro();
  assert.ok(!html.includes('/*INLINE:'));
  assert.ok(html.includes('function totals('));
});

const { summarize } = require('../scripts/analytics-report.js');
test('analytics summary reports visits, events and the go/stop check', () => {
  const hits = { hits: [
    { path: '/', event: false, count: 40 }, { path: 'calculated', event: true, count: 12 },
    { path: 'feedback-want-weekly', event: true, count: 4 }, { path: 'feedback-want-share', event: true, count: 1 },
    { path: 'pro-interest', event: true, count: 3 }] };
  const data = { total: { total: 60, total_events: 20 }, hits, refs: { stats: [{ name: 'google.com', count: 9 }] } };
  const md = summarize({ week: data, all: data, today: '2026-12-07' });
  assert.match(md, /Visits: \*\*40\*\*/);
  assert.match(md, /Calculations: \*\*12\*\*/);
  assert.match(md, /Feature-request taps 5 of 10/);
  assert.match(md, /Most wanted feature: weekly \(4\)/);
  assert.match(md, /\| google\.com \| 9 \|/);
});
