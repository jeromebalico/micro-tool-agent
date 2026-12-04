# Niche ideas (first pass, 2026-12-04)

**Honest caveat:** the evidence below comes mostly from public idea lists and competitor pricing pages, not from a scan of real customer complaints. Treat every idea as a hypothesis. The owner should validate the top pick (see "Validate before building") before we write code.

Scoring: 1 (bad) to 5 (good). Effort is "5 = easiest".

| # | Idea | Demand | Competition | Effort | Total |
|---|------|--------|-------------|--------|-------|
| 1 | Tip-split calculator for small restaurants and salons | 3 | 4 | 4 | 11 |
| 2 | Offline gym workout logger, one-time price | 4 | 2 | 4 | 10 |
| 3 | "Start, stop, invoice" time tracker for freelancers | 3 | 2 | 4 | 9 |
| 4 | Plain flashcards with free spaced repetition | 3 | 1 | 3 | 7 |

## 1. Tip-split calculator (recommended)
- **Who:** owners and managers of small restaurants, cafés and salons who split tips by hours or role by hand each shift.
- **Problem:** spreadsheets break, staff dispute the math, and dedicated tools are priced and built for bigger operators. Redwerk lists tip pooling as a niche owners adopt "to end staff disputes".
- **Existing tools:** TipHaus, Tiplo, TipJar, JustTip (payroll-style platforms, sales-led).
- **Our version:** a no-login web app. Enter staff, hours, role weights and the tip total, then get a printable or shareable breakdown. Runs fully in the browser, so no customer data is stored.
- **Price idea:** free for 1 shift a week; $19 one-time or $4/month for unlimited, saved staff lists and CSV export.
- **Risk:** tip rules are set by local labor law. The tool must say it only does the math and is not legal or payroll advice.
- Sources: [Redwerk](https://redwerk.com/blog/micro-saas-ideas-that-print-money/), [TipHaus pricing (G2)](https://www.g2.com/products/tiphaus/pricing), [Capterra: TipJar](https://www.capterra.com/p/10052967/TipJar/)

## 2. Offline gym workout logger
- **Who:** gym-goers who want progression tracking without a subscription.
- **Evidence:** PainPointMap cites Strong at about $70/year and FitNotes as Android-only.
- **Our version:** an installable web app (works offline on iPhone and Android) with a $9 one-time unlock.
- **Risk:** crowded app-store category, and it's hard to get noticed without paid ads.
- Source: [PainPointMap](https://www.painpointmap.com/blog/micro-saas-ideas-2026)

## 3. Freelancer time tracker plus invoice
- **Who:** freelancers who "just want to press start, press stop, and see a report".
- **Risk:** Clockify and Toggl have strong free tiers, so it's hard to charge.
- Source: [PainPointMap](https://www.painpointmap.com/blog/micro-saas-ideas-2026)

## 4. Flashcards with free spaced repetition
- **Risk:** Anki is free and loved. Skip unless we find a narrow niche, such as one specific licensing exam.
- Source: [PainPointMap](https://www.painpointmap.com/blog/micro-saas-ideas-2026)

## Validate before building (owner does this, about 1 week)
Agents don't post or message anyone, so these steps are for the owner:
1. Ask 5 to 10 restaurant or salon owners or managers you know (or in a group where self-promotion is allowed) how they split tips today and what annoys them.
2. If at least 3 say it's a real weekly pain, we build a free 1-page version first and add the paid unlock after people use it.
3. If not, we move to idea #2.
