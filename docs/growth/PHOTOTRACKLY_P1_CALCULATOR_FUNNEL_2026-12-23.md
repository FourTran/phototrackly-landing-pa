# P1 organic acquisition: calculator funnel

Scope: PhotoTrackly only. Implementation builds on the 2026-12-23 GSC/GA4 review; it does not publish another article, modify PR #100, change GA4 settings, enable outreach or create a schedule.

## Changes

- Four scheduling/capacity articles, the job profitability guide and the software pricing guide link to their relevant existing indexed calculators. The four software buying pages also link to relevant tools. No article dates or canonical URLs change.
- `calculator_engaged` is queued only after an intentional changed numeric input produces a valid calculation, once per calculator per consented eligible browser tab. Defaults, reset, currency changes, invalid input, declined/unset consent, previews, private routes and internal QA are not counted. This is a browser-tab approximation of engagement, not an exact GA session count. No numeric calculator inputs or results are sent or stored.
- Existing demo clicks remain intent signals. Calculator-to-Calendly links carry `utm_source=phototrackly`, `utm_medium=website`, `utm_campaign=calculator_demo` and one of `calculator_capacity`, `calculator_profit`, `calculator_pricing` as content. This identifies the site handoff, not the original acquisition source.
- Callback links preserve safe campaign values already on the URL and pass strictly allowlisted `pt_calculator` only to /contact. GA4 uses sanitized page location including that marker and the existing confirmed-persistence `generate_lead` event. The existing receiver schema is unchanged: the calculator marker fills an empty utm_content field for a submitted callback; a preexisting external utm_content remains intact. Separate durable calculator attribution alongside nonempty external utm_content would require a separately deployed and verified receiver/schema update. No fake live submission.
- No new GA4 custom dimensions are needed to read calculator engagement and CTA events by pagePath and eventName or to identify contact conversion paths via pagePathPlusQueryString. The fixed location event parameter is available for diagnostic use but is not presumed registered as a custom dimension.

## Measurement

Baseline, settled November 24–December 21, 2026: GSC 263 impressions, 1 organic Google click, 0.38% CTR, 40.48 average position; GA4 15 active users, 16 sessions, 9 engaged sessions, 0 recorded key events. No calculator-specific clicks were observed in that window. The three calculators were confirmed indexed December 23; two launched December 22. These periods do not establish a conversion rate or stable demand.

After a verified release, compare equivalent settled 7- and 28-day windows: GSC impressions/clicks/CTR and average position per exact calculator and commercial URL; GA4 sessions and engaged sessions by landing page and source/medium, calculator_engaged event counts and distinct users by calculator page, demo_cta_click and cta_click event counts by calculator page, generate_lead by contact URL with fixed calculator marker. Check actual callback receipts separately from analytics and actual Calendly event/invitee records (including tracking tags and cancellation state). A demo click does not establish a meeting. A meeting does not establish a qualified lead or customer. Count qualified requests only after genuine buyer fit, external provenance and human review.

Proposed directional 28-day targets: 10 organic Google clicks across the site, 10 genuine calculator landing sessions and first confirmed qualified demo. Targets are not forecasts; track uncertainty, consent coverage, reporting lag and small samples. Keep the existing monitoring job unchanged.

## Release gates

Run existing TypeScript, lint, unit and browser suites and the Vercel build/preview gates. Preview analytics must continue to fail closed. Test known fictional input examples and callback URL creation without contacting Calendly or submitting a real production request. Verify production build identity, six reciprocal article links, four buyer links, canonical URLs and calculator interactions after an authorized release. Confirm live measurement only from real consented traffic and genuine receipts.
