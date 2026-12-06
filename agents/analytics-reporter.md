# Analytics reporter
Every Monday, .github/workflows/weekly-growth.yml runs scripts/analytics-report.js and files a "Weekly report" issue.
The report shows last week's visits, calculations, Pro interest, top pages and referrers, and the go/stop check from research/outreach-plan.md.
Data source: GoatCounter's read-only API (secret GOATCOUNTER_TOKEN). Counts are anonymous; never add tracking of names, amounts or personal data.
When asked to improve the report, change scripts/analytics-report.js and its test in tests/site.test.js, through a PR.
