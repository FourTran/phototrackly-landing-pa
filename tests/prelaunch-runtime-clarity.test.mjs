import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const landing = readFileSync(new URL('../components/marketing/landing.tsx', import.meta.url), 'utf8');
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('Node engine matches the verified Vercel project runtime', () => {
  assert.equal(pkg.engines.node, '24.x');
});

test('homepage makes prelaunch status and buyer roles unambiguous', () => {
  assert.match(landing, /studio coordinators, photographers and editors/);
  assert.match(landing, /PhotoTrackly is in development/);
  assert.match(landing, /Book a personalized demo to discuss/);
  assert.match(landing, /Personalized demo available · Product in development/);
  assert.match(landing, /Prefer not to schedule\? Request a callback\./);
  assert.doesNotMatch(landing, /Join early access to share/);
});

test('demo conversion uses the owner-approved destination and preserves contact receipt semantics', () => {
  const copy = readFileSync(new URL('../lib/conversion-messaging.ts', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../app/insights/[slug]/page.tsx', import.meta.url), 'utf8');
  const form = readFileSync(new URL('../components/prelaunch/lead-form.tsx', import.meta.url), 'utf8');
  const analytics = readFileSync(new URL('../components/prelaunch/google-analytics.tsx', import.meta.url), 'utf8');
  assert.match(copy, /DEMO_BOOKING_URL = 'https:\/\/calendly\.com\/f4urtran\/phototrackly-demo'/);
  for (const page of [landing, article]) {
    assert.match(page, /href=\{DEMO_BOOKING_URL\} data-track="demo_cta_click"/);
    assert.match(page, /Book a demo/);
    assert.match(page, /Request a callback/i);
  }
  assert.match(article, /a demo is not production availability/);
  assert.match(form, /This does not book a demo or create a software account/);
  assert.match(form, /!response\.ok \|\| body\.ok !== true \|\| !body\.reference \|\| !body\.withdrawalToken/);
  assert.match(analytics, /track\('demo_cta_click', \{ location: el\.dataset\.location \}\)/);
});
