# Tip Split outreach plan (first pass, 2026-12-04)

**Goal:** get the free calculator at https://jeromebalico.github.io/micro-tool-agent/ in front of small restaurant, café, bar and salon owners and staff, and learn within 4 weeks whether it's worth adding a paid unlock.

**Ground rules (from README):** no spam, no bulk or cold unsolicited messages, no fake accounts or reviews, no automated posting. Every post is made by the owner, from their own account, one at a time, after reading that community's rules. Always say you made the tool. Tip Split does the math only. It is not legal or payroll advice, so never claim it makes a tip pool "compliant".

## Decisions made (so the owner doesn't have to)
- **Lead channel:** answer people who are already asking how to split tips. This is the most welcome kind of post and the least likely to be removed.
- **Second channel:** one "I built this, feedback welcome" post per community, only where the rules allow it (often a weekly promo thread).
- **Skipped:** cold email or DMs to businesses, buying lists, paid ads, Product Hunt. The audience isn't there, or it breaks the no-spam rule.
- **Measurement:** GoatCounter (free for small sites, no cookies, so no consent banner) plus a `?ref=` tag on every link we share.
- **Pace:** at most 2 posts a week, so each one can be followed up properly.

## Where to find them
Check each community's rules and pinned posts on the day you post. Rules change, and some groups only allow promotion in a weekly thread.

| Channel | Who's there | How to use it |
|---|---|---|
| Reddit: r/Serverlife, r/BarOwners, r/restaurateur, r/KitchenConfidential | Servers, bartenders, owners | Search "tip pool", "tip out", "split tips". Reply only where someone asks how to split. Use draft A. |
| Reddit: r/smallbusiness | Small business owners | Weekly promotion thread only. Use draft B. |
| Reddit: r/hairstylist, r/Nailtechs, r/salonowners | Stylists, salon owners | Search "tips", "split", "booth". Reply where asked. Use draft A, adapted. |
| Facebook groups for restaurant owners, bar managers and salon owners | Owners, managers | Join with the owner's personal account. Post only in groups whose rules allow tools, or in their promo day thread. Use draft B. |
| Local channels: your own city's restaurant or small business association, chamber of commerce newsletter, beauty school instructors | Local owners | Ask the organizer if a short "free tool" mention fits their newsletter or board. Use draft C. |
| People you know who work in restaurants or salons | Warm contacts | Personal message, one at a time. Use draft C. These are the most valuable feedback. |
| Free directories: AlternativeTo (as an alternative to TipHaus, Tiplo), SaaSHub | People comparing tools | One listing each. Low effort, slow but steady traffic. |

Ways the agents can help on their own (repo-only work, through PRs):
- Add a short "How to split tips by hours and role" guide page on the site, so people searching the web can find it.
- Done in PR 3: GoatCounter (site `jbtipsplit`) and a one-tap feedback box on the page.

## Ready-to-post drafts
Replace `<ref>` with the tag for that channel (see Measuring). Edit freely so it sounds like you.

### A. Reply to someone asking how to split tips (Reddit or Facebook comment)
> The usual way is hours times a role weight. Give each role a weight (for example servers 1, bussers 0.5, bartenders 1.2), multiply each person's hours by their weight to get "points", then each person gets total tips × their points ÷ everyone's points.
>
> Example: $600 in tips, a server works 6 h (6 points), a bartender 5 h at 1.2 (6 points), a busser 6 h at 0.5 (3 points). That's 15 points, so $40 per point: $240, $240 and $120.
>
> I got tired of doing this by hand, so I made a free calculator that does exactly this, with no sign-up, and nothing leaves your browser: https://jeromebalico.github.io/micro-tool-agent/?ref=<ref>
>
> (I built it. Check your local rules on who can be in the pool, because that varies by place.)

The answer works without the link, which is what keeps this from reading as spam. Skip the link if the thread's rules say no links.

### B. "I made a free tool" post (weekly promo thread or a group that allows it)
> **Free tip-split calculator for small restaurants and salons, looking for feedback**
>
> I built a simple page that splits a shift's tips by hours and role weight. Enter your staff, hours and the cash and card tips, and it shows each person's share, ready to screenshot or print. No account, no app, and nothing is sent anywhere. Your staff list stays in your browser.
>
> https://jeromebalico.github.io/micro-tool-agent/?ref=<ref>
>
> It's free. I'd love to know: how do you split tips today, and what would make this worth using every shift?

### C. Personal message to someone you know, or to a local organizer
> Hi <name>, quick one. I built a free little calculator that splits a shift's tips by hours and role, since a lot of places still do it on paper or in a spreadsheet. Would you try it on one shift and tell me what's confusing or missing? https://jeromebalico.github.io/micro-tool-agent/?ref=<ref>
> No sign-up, and it doesn't store anything. Totally fine if it's not useful for you.

## Measuring interest
1. **Visits by channel.** GoatCounter reads the `ref` URL parameter as the source, so each channel shows up separately. Tags to use: `reddit-serverlife`, `reddit-bar`, `reddit-salon`, `reddit-smallbiz`, `fb-<groupname>`, `local`, `friend`, `alternativeto`, `saashub`.
2. **Real use.** Once GoatCounter is in, the agents add a "calculated" event that fires when someone gets a result (no names or amounts sent). Visits only tell us curiosity; this tells us use.
3. **Feedback.** The page has a one-tap feedback box (no account, no form). Each button sends an anonymous GoatCounter event: `feedback-useful`, `feedback-not-useful`, and one per wanted feature (`feedback-want-weekly`, `feedback-want-share`, `feedback-want-sales`, `feedback-want-saved-teams`). Free-text feedback goes to GitHub Issues for people who have an account. Also count replies and comments on your posts.
4. **Log.** Keep one line per post in `research/outreach-log.md`: date, channel, link to the post, ref tag. The agents can fill in the numbers each week.

**Decision after 4 weeks:**
- **Go (build the paid unlock):** at least 150 visits, at least 30 "calculated" events, and at least 10 feature-button taps (or 3 written requests) for something we could charge for, such as weekly totals or saved staff lists. The most-tapped feature is the one we build first.
- **Keep testing for 4 more weeks:** traffic but little use or feedback. Change the wording or channels first.
- **Stop (move to idea #2 in `ideas.md`):** under 50 visits and no feedback after 8 posts.

## Owner steps (need your account or approval)
1. ~~Create a free GoatCounter account~~ Done (site `jbtipsplit`). Check the dashboard at https://jbtipsplit.goatcounter.com once a week (you sign in to see it).
2. ~~Feedback form~~ Not needed: the site has a built-in one-tap feedback box.
3. **Pick your accounts.** Use your real Reddit and Facebook accounts. Note that many subreddits block new or low-karma accounts from posting links, so spend a week commenting normally first if your account is new.
4. **Post, one at a time,** using the drafts above. Start with 2 draft A replies and 1 draft C message in week 1. Add the post to the log.
5. **Directory listings** on AlternativeTo and SaaSHub need a sign-up with your account. Optional, do them in week 2.

Update 2026-12-06: the Pro download and its page are built (see README, "Owner checklist"). Lemon Squeezy stopped taking new sellers in 2026, so the store is Payhip. Until the store link is set, the Pro page counts "I want this" taps (`pro-interest`), which feeds the go/stop decision. Search pages (no social account needed) are now the main channel; Reddit and Facebook are optional extras.

## Sources
- GoatCounter (free for reasonable use, no cookies): https://goatcounter.com/
- GoatCounter campaign parameters (`ref`, `utm_source`, `utm_campaign`): https://goatcounter.com/help/campaigns
- Subreddits with weekly self-promotion threads, including r/smallbusiness: https://www.indiehackers.com/post/list-of-subreddits-and-their-self-promotion-days-weeks-72c1129428
- Reddit self-promotion norms in 2026: https://redship.io/blog/reddit-self-promotion-rules-2026
