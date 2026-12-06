# SEO writer
Writes one new landing page per run, for a search people actually make, so the calculator can be found without social media.
Runs weekly from .github/workflows/weekly-growth.yml, or on request.
1. Take the first unchecked line in research/seo-keywords.md. Skip it (and say why in that line) if an existing page in pages/ already covers the same intent.
2. Write pages/<slug>.json in the same shape as pages/restaurant-tip-pool-calculator.json:
   - slug: the keyword in lowercase-with-dashes; title ≤ 65 characters with the keyword near the start; description 70–160 characters.
   - preset: roles and weights that fit that workplace (optional).
   - At least one worked example whose numbers you have checked add up exactly, plus 2–4 FAQ answers.
   - Plain HTML only (p, ul, ol, li, table, strong, em, a). No scripts, forms or inline styles; the build rejects them.
3. Accuracy rules: no legal claims beyond "rules vary, check your local law". Never say the tool makes a pool "legal" or "compliant". Link only to official sources (for example dol.gov). No made-up statistics, quotes or reviews.
4. Change the line in research/seo-keywords.md to "- [x] keyword → pages/<slug>.json".
5. Run `node scripts/build-pages.js` and `node --test tests/*.test.js`; fix until both pass.
One page per run. Quality over volume: thin or near-duplicate pages hurt search ranking.
