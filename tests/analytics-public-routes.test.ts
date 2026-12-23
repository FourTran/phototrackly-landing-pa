import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GA_MEASUREMENT_ID, isProductionAnalyticsHost, isPublicMarketingPath, registerAnalyticsPublicPaths, canTrackAnalytics, applyGoogleAnalyticsDisabled, track } from '../lib/analytics.ts';
import { CAPACITY_PLANNER_PATH } from '../lib/studio-capacity';
import { studioCalculators } from '../lib/studio-calculators';
import { insights } from '../lib/insights';
import { resourceSlugs } from '../lib/resources';
import { marketingPageSlugs } from '../lib/marketing-pages';

const publicPaths = ['/', '/about', '/contact', '/build-notes', '/privacy', '/insights', '/resources',
  ...marketingPageSlugs.map(slug => `/${slug}`),
  ...insights.map(article => `/insights/${article.slug}`),
  ...resourceSlugs.map(slug => `/resources/${slug}`),
  CAPACITY_PLANNER_PATH, ...studioCalculators.map(tool => tool.path),
];
const allowed = new Set(publicPaths);

test('GA4 uses the verified PhotoTrackly stream and only canonical production hosts', () => {
  assert.equal(GA_MEASUREMENT_ID, 'G-GJQ82ZDWL2');
  assert.equal(isProductionAnalyticsHost('phototrackly.com'), true);
  assert.equal(isProductionAnalyticsHost('www.phototrackly.com'), true);
  for (const host of ['localhost', 'phototrackly.cloud', 'example.com', 'preview.phototrackly.com']) {
    assert.equal(isProductionAnalyticsHost(host), false, host);
  }
});

test('public landing, buyer, article and resource URLs qualify for GA4 measurement', () => {
  for (const route of [
    '/', '/about', '/contact', '/build-notes', '/privacy',
    '/real-estate-photography-business-software',
    '/real-estate-photography-workflow-software',
    '/real-estate-photography-scheduling-software',
    '/real-estate-media-production-management',
    '/insights', '/insights/property-media-job-triage',
    '/resources', '/resources/shoot-to-delivery-checklist',
    CAPACITY_PLANNER_PATH, ...studioCalculators.map(tool => tool.path),
  ]) {
    assert.equal(isPublicMarketingPath(route, allowed), true, route);
    if (route !== '/') assert.equal(isPublicMarketingPath(route + '/', allowed), true, route + '/');
  }
});

test('private preferences, prototypes and unknown routes are never public analytics pages', () => {
  for (const route of [
    '', '/early-access', '/early-access/preferences', '/early-access/preferences/',
    '/api/early-access', '/workspace', '/workspace/pipeline', '/delivery/private-id',
    '/unknown', '/resources-private', '/insights-private',
    '/insights/unregistered', '/resources/unregistered', '/insights/property-media-job-triage/private',
    '/resources/shoot-to-delivery-checklist/private', '/insights/%70roperty-media-job-triage',
    '/insights/property-media-job-triage//', '//', '/contact?token=synthetic', '/contact#synthetic',
  ]) {
    assert.equal(isPublicMarketingPath(route, allowed), false, route);
  }
});

test('one global GA4 component requires opt-in and disables advertising signals', () => {
  const layout = readFileSync(new URL('../app/layout.tsx', import.meta.url), 'utf8');
  const landing = readFileSync(new URL('../components/marketing/landing.tsx', import.meta.url), 'utf8');
  const analytics = readFileSync(new URL('../components/prelaunch/google-analytics.tsx', import.meta.url), 'utf8');
  assert.equal((layout.match(/<GoogleAnalytics publicPaths=\{telemetryPublicPaths\} \/>/g) || []).length, 1);
  assert.doesNotMatch(landing, /CookieSettingsButton|AnalyticsConsent/);
  assert.match(analytics, /googletagmanager\.com\/gtag\/js/);
  assert.match(analytics, /GA_MEASUREMENT_ID/);
  assert.match(analytics, /send_page_view: false/);
  assert.match(analytics, /lastTrackedLocation/);
  assert.match(analytics, /sanitizedAnalyticsLocation\(window\.location\.href\)/);
  assert.match(analytics, /onReady=\{init\}/);
  assert.match(analytics, /allow_google_signals: false/);
  assert.match(analytics, /allow_ad_personalization_signals: false/);
  assert.match(analytics, /enabled && choice === 'accepted'/);
  assert.match(analytics, /function init\(\)\s*\{\s*if \(!enabled \|\| !hasAnalyticsConsent\(\) \|\| !isProductionAnalyticsHost\(window.location.hostname\)\s*\|\| !isPublicMarketingPath\(window.location.pathname, allowed\) \|\| isInternalQaSession\(\) \|\| configured.current\) return;/);
  assert.match(analytics, /applyGoogleAnalyticsDisabled\(\)/);
});

test('all current server-registered routes qualify and unregistered routes fail closed', () => {
  for (const route of publicPaths) assert.equal(isPublicMarketingPath(route, allowed), true, route);
  registerAnalyticsPublicPaths([]);
  assert.equal(isPublicMarketingPath('/contact'), false);
  registerAnalyticsPublicPaths(publicPaths);
  assert.equal(isPublicMarketingPath('/contact'), true);
  assert.equal(isPublicMarketingPath('/insights/unregistered'), false);
  registerAnalyticsPublicPaths([]);
});

test('live eligibility, SDK disabled flag and event emitter fail closed across route/consent/QA transitions', () => {
  const oldWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const oldStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  let choice = 'accepted', qa = false, deniedStorage = false;
  const calls: unknown[][] = [];
  const location = { hostname: 'phototrackly.com', pathname: '/contact', href: 'https://phototrackly.com/contact' };
  const browser = { location, localStorage: { getItem: () => choice }, gtag: (...args: unknown[]) => calls.push(args) } as Record<string, unknown>;
  try {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: browser });
    Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: {
      getItem: () => { if (deniedStorage) throw Error('storage denied'); return qa ? '1' : null; },
      setItem: () => { qa = true; },
    } });
    registerAnalyticsPublicPaths(publicPaths);
    function check(expected: boolean) {
      const count = calls.length;
      assert.equal(canTrackAnalytics(), expected);
      applyGoogleAnalyticsDisabled();
      assert.equal(browser['ga-disable-G-GJQ82ZDWL2'], !expected);
      track('demo_cta_click', { location: 'test' });
      assert.equal(calls.length, count + Number(expected));
    }
    check(true);
    location.pathname = '/insights/unregistered'; check(false);
    location.pathname = '/resources/shoot-to-delivery-checklist/private'; check(false);
    location.pathname = '/contact'; choice = 'declined'; check(false);
    choice = 'accepted'; check(true);
    qa = true; check(false);
    qa = false; deniedStorage = true; check(false);
    deniedStorage = false; location.hostname = 'preview.vercel.app'; check(false);
  } finally {
    registerAnalyticsPublicPaths([]);
    if (oldWindow) Object.defineProperty(globalThis, 'window', oldWindow); else Reflect.deleteProperty(globalThis, 'window');
    if (oldStorage) Object.defineProperty(globalThis, 'sessionStorage', oldStorage); else Reflect.deleteProperty(globalThis, 'sessionStorage');
  }
});
