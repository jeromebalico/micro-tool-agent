#!/usr/bin/env node
// Builds the paid download: dist/tip-split-pro.html, one self-contained file.
// Upload that file to your Payhip (or Gumroad) product. dist/ is not committed.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

function buildPro() {
  const src = fs.readFileSync(path.join(ROOT, 'pro/tip-split-pro.html'), 'utf8');
  return src.replace(/\/\*INLINE:([\w./-]+)\*\//g, (_, f) => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<\/script/gi, '<\\/script'));
}

if (require.main === module) {
  const out = path.join(ROOT, 'dist/tip-split-pro.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, buildPro());
  console.log('wrote', path.relative(ROOT, out));
}
module.exports = { buildPro };
