# micro-tool-agent

Agents that help build, sell and maintain one small paid micro-tool.
A human (the owner) approves anything that goes outside the repo: releases, prices, emails, posts.

## Phases
1. **Niche research** (`agents/niche-researcher.md`): find real, repeated complaints that a small tool could fix. Output: 3–5 ranked ideas in `research/ideas.md`. Owner picks one.
2. **Build** (Claude Code): MVP in `app/`, a landing page and checkout through a merchant of record (Lemon Squeezy, Payhip or Gumroad).
3. **Run** (`agents/maintainer.md`, `agents/support-drafter.md`): watch for bugs, draft fixes as PRs, draft customer replies in Gmail for the owner to send.

## Rules every agent follows
- No spam: no unsolicited bulk email, no fake reviews, no automated posting to forums or marketplaces.
- Respect each platform's terms. Read public pages only, no scraping behind logins.
- Never handle payment details or customer passwords. Payments go through the merchant of record.
- Draft, don't send. The owner sends emails, publishes releases and changes prices.

## Owner provides
- Seller account (passes ID check) and payout method (PayPal or bank).
- ~30 minutes a week to review drafts and PRs.
