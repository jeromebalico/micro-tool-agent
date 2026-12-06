# micro-tool-agent

Agents that help build, sell and maintain one small paid micro-tool.
A human (the owner) approves anything that goes outside the repo: releases, prices, emails, posts.

## Phases
1. **Niche research** (`agents/niche-researcher.md`): find real, repeated complaints that a small tool could fix. Output: 3–5 ranked ideas in `research/ideas.md`. Owner picks one.
2. **Build** (Claude Code): MVP in `app/`, a landing page and checkout through a merchant of record (Lemon Squeezy, Payhip or Gumroad).
3. **Run** (`agents/maintainer.md`, `agents/support-drafter.md`): watch for bugs, draft fixes as PRs, draft customer replies in Gmail for the owner to send.

## Growth agents (automated, inside GitHub only)
| Agent | What it does | Runs |
|---|---|---|
| `agents/growth-lead.md` | Reads the weekly numbers, picks the week's focus, keeps the owner's to-do list to 3 items | On request |
| `agents/seo-writer.md` | Writes one new landing page for a real search, opened as a PR | Weekly (workflow) |
| `agents/analytics-reporter.md` | Files a "Weekly report" issue from GoatCounter | Weekly (workflow) |
| `agents/directory-listing-drafter.md` | Drafts directory listings in `research/directories.md` | On request |
| `agents/community-reply-drafter.md` | Drafts Reddit/Facebook replies for the owner to post by hand | On request |

The workflow is `.github/workflows/weekly-growth.yml` (Mondays 01:00 UTC, or run it from the Actions tab).

## Site and Pro download
- Pages are built from `pages/*.json` with `node scripts/build-pages.js` (also writes `docs/sitemap.xml`). Don't edit `docs/**/index.html` by hand.
- The Pro download is built with `node scripts/build-pro.js` into `dist/tip-split-pro.html`. Upload that file to the store.
- Checkout link and price live in `docs/config.js`. Until a link is set, the Pro page counts "I want this" taps instead.

## Owner checklist (things only you can do)
1. **Store:** open a free Payhip account (connect PayPal for payouts), create a $9 digital product, upload `dist/tip-split-pro.html`, and send the product link to Claude (or paste it into `docs/config.js`). Lemon Squeezy no longer takes new sellers.
2. **Google Search Console:** add the site as a URL-prefix property, send Claude the HTML verification tag, then submit `sitemap.xml`.
3. **GoatCounter API key:** in GoatCounter, Settings > API, create a key with "read statistics" and save it as the repo secret `GOATCOUNTER_TOKEN`.
4. **Claude for the weekly page draft:** save `ANTHROPIC_API_KEY` (or `CLAUDE_CODE_OAUTH_TOKEN` from `claude setup-token`) as a repo secret, and tick Settings > Actions > General > "Allow GitHub Actions to create and approve pull requests".
5. **Weekly, ~20 minutes:** read the report issue, merge or close the page-draft PR, submit up to 2 directory listings.
6. **Optional:** post community replies from your own accounts using the drafts.

## Rules every agent follows
- No spam: no unsolicited bulk email, no fake reviews, no automated posting to forums or marketplaces.
- Respect each platform's terms. Read public pages only, no scraping behind logins.
- Never handle payment details or customer passwords. Payments go through the merchant of record.
- Draft, don't send. The owner sends emails, publishes releases and changes prices.

## Owner provides
- Seller account (passes ID check) and payout method (PayPal or bank).
- ~30 minutes a week to review drafts and PRs.
