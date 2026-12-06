#!/usr/bin/env node
// Builds every page of the site from pages/*.json + templates/.
//   node scripts/build-pages.js          write docs/**/index.html and docs/sitemap.xml
//   node scripts/build-pages.js --check  fail if the committed files are out of date
// Page JSON is plain data (no code runs from it), so an agent can draft a new page safely.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BASE = 'https://jeromebalico.github.io/micro-tool-agent/';
const SITE = 'Tip Split';
const GOAT = 'https://jbtipsplit.goatcounter.com/count';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '');
const BAD_HTML = /<\s*(script|iframe|object|embed|form|style|link|meta)\b|\son\w+\s*=|javascript:/i;

function loadPages(dir = path.join(ROOT, 'pages')) {
  return fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => {
    const p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    p.file = f;
    return p;
  });
}

// Returns a list of problems; empty means the page is fine.
function validate(p) {
  const errs = [];
  const need = ['title', 'description', 'h1', 'sub', 'updated'];
  need.forEach(k => { if (typeof p[k] !== 'string' || !p[k].trim()) errs.push(`${p.file}: missing "${k}"`); });
  if (typeof p.slug !== 'string' || !/^[a-z0-9-]*$/.test(p.slug)) errs.push(`${p.file}: slug must be lowercase letters, digits and dashes`);
  if (p.title && p.title.length > 65) errs.push(`${p.file}: title over 65 characters`);
  if (p.description && (p.description.length < 70 || p.description.length > 160)) errs.push(`${p.file}: description should be 70-160 characters`);
  if (p.updated && !/^\d{4}-\d{2}-\d{2}$/.test(p.updated)) errs.push(`${p.file}: updated must be YYYY-MM-DD`);
  const html = [...(p.intro || []), ...(p.sections || []).map(s => s.html), ...(p.faq || []).map(f => f.a)];
  html.forEach(h => { if (BAD_HTML.test(h)) errs.push(`${p.file}: disallowed HTML (scripts, forms, inline handlers)`); });
  (p.sections || []).forEach(s => { if (!s.h || !s.html) errs.push(`${p.file}: each section needs "h" and "html"`); });
  (p.faq || []).forEach(f => { if (!f.q || !f.a) errs.push(`${p.file}: each FAQ needs "q" and "a"`); });
  if (p.preset) {
    const names = (p.preset.roles || []).map(r => r.name);
    if (!names.length) errs.push(`${p.file}: preset.roles is empty`);
    (p.preset.roles || []).forEach(r => { if (!(r.weight >= 0)) errs.push(`${p.file}: bad weight for ${r.name}`); });
    (p.preset.staffRoles || []).forEach(r => { if (!names.includes(r)) errs.push(`${p.file}: staffRoles uses unknown role "${r}"`); });
  }
  return errs;
}

function jsonLd(p, pages) {
  const url = BASE + (p.slug ? p.slug + '/' : '');
  const graph = [];
  if (p.kind === 'pro') {
    graph.push({ '@type': 'WebPage', name: p.title, description: p.description, url });
  } else {
    graph.push({ '@type': 'WebApplication', name: SITE, url, description: p.description,
      applicationCategory: 'BusinessApplication', operatingSystem: 'Any (runs in a web browser)',
      isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } });
  }
  if (p.faq && p.faq.length) {
    graph.push({ '@type': 'FAQPage', mainEntity: p.faq.map(f => ({ '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })) });
  }
  if (p.slug) {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE, item: BASE },
      { '@type': 'ListItem', position: 2, name: p.h1, item: url }] });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c');
}

function render(p, pages, calculator) {
  const up = p.slug ? '../' : '';
  const url = BASE + (p.slug ? p.slug + '/' : '');
  const calc = p.kind !== 'pro';
  const others = pages.filter(o => o.slug !== p.slug && o.kind !== 'pro').sort((a, b) => (a.slug ? 1 : 0) - (b.slug ? 1 : 0));
  const out = [];
  out.push(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">
${jsonLd(p, pages)}
</script>
<script data-goatcounter="${GOAT}" async src="//gc.zgo.at/count.js"></script>
</head>
<body>
<main>
<header class="noprint">`);
  if (p.slug) out.push(`  <nav class="crumbs"><a href="${up}">${SITE}</a> › ${esc(p.h1)}</nav>`);
  out.push(`  <h1>${esc(p.h1)}</h1>
  <p class="sub">${esc(p.sub)}</p>`);
  (p.intro || []).forEach(t => out.push(`  <p class="intro">${t}</p>`));
  out.push('</header>\n');
  if (calc) {
    out.push(calculator.trimEnd());
    out.push(`
<section class="card noprint pro-cta">
  <h2>Need this every shift?</h2>
  <p class="note" style="margin-top:0">Tip Split Pro saves several staff lists, logs each shift and adds up every person's tips for the week or month. Works offline.</p>
  <div class="actions" style="margin-top:0"><a class="btn" href="${up}pro/">See Tip Split Pro</a></div>
</section>`);
  }
  (p.sections || []).forEach(s => out.push(`
<section class="card prose">
  <h2>${esc(s.h)}</h2>
  ${s.html}
</section>`));
  if (p.kind === 'pro') out.push(`
<section class="card noprint" id="buyBox">
  <h2>Get Tip Split Pro</h2>
  <p class="price" id="price"></p>
  <div class="actions" style="margin-top:0"><a class="btn primary" id="buy" href="#">Buy</a></div>
  <p class="note" id="buyMsg"></p>
</section>`);
  if (p.faq && p.faq.length) {
    out.push(`
<section class="card prose" id="faq">
  <h2>Questions</h2>`);
    p.faq.forEach(f => out.push(`  <h3>${esc(f.q)}</h3>\n  <p>${f.a}</p>`));
    out.push('</section>');
  }
  if (others.length) {
    out.push(`
<nav class="card noprint related">
  <h2>More tip calculators and guides</h2>
  <ul>`);
    others.forEach(o => out.push(`    <li><a href="${up}${o.slug ? o.slug + '/' : ''}">${o.slug ? esc(o.h1) : 'Free tip split calculator'}</a></li>`));
    out.push(`  </ul>
</nav>`);
  }
  out.push(`
<footer>
  <p><strong>This tool only does the math.</strong> Tip pooling rules depend on your local labor laws (for example, who may join a pool and whether managers can share). Check them yourself. This is not legal or payroll advice.</p>
  <p>Your staff list is saved only in this browser. We count anonymous visits (no cookies, no names or amounts) to see if the tool is useful.</p>
</footer>
</main>
`);
  if (calc) {
    if (p.preset) out.push(`<script>window.TIPSPLIT_PRESET = ${JSON.stringify(p.preset).replace(/</g, '\\u003c')};</script>`);
    out.push(`<script src="${up}split.js"></script>\n<script src="${up}app.js"></script>`);
  } else {
    out.push(`<script src="${up}config.js"></script>\n<script src="${up}pro.js"></script>`);
  }
  out.push('</body>\n</html>\n');
  return out.join('\n');
}

function sitemap(pages) {
  const urls = pages.map(p => `  <url><loc>${BASE}${p.slug ? p.slug + '/' : ''}</loc><lastmod>${p.updated}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// Returns {path: content} for every generated file.
function build(pages = loadPages()) {
  const errs = pages.flatMap(validate);
  const slugs = pages.map(p => p.slug);
  slugs.forEach((s, i) => { if (slugs.indexOf(s) !== i) errs.push(`duplicate slug "${s}"`); });
  if (errs.length) throw new Error('Page errors:\n' + errs.join('\n'));
  const calculator = fs.readFileSync(path.join(ROOT, 'templates/calculator.html'), 'utf8');
  const files = {};
  pages.forEach(p => { files[path.join('docs', p.slug, 'index.html')] = render(p, pages, calculator); });
  files['docs/sitemap.xml'] = sitemap(pages);
  return files;
}

if (require.main === module) {
  const files = build();
  const check = process.argv.includes('--check');
  const stale = [];
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(ROOT, rel);
    const cur = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
    if (cur === content) continue;
    if (check) stale.push(rel);
    else { fs.mkdirSync(path.dirname(abs), { recursive: true }); fs.writeFileSync(abs, content); console.log('wrote', rel); }
  }
  if (stale.length) { console.error('Out of date, run: node scripts/build-pages.js\n' + stale.join('\n')); process.exit(1); }
}

module.exports = { build, validate, loadPages, BASE };
