import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatorIds, calculatorLinks, calculatorDemoHref, calculatorLinkForInsight, calculatorByBuyerPage, calculatorContactId } from '../lib/calculator-pathways';
import { calculatorCallbackHref, callbackCampaign, sanitizedAnalyticsLocation } from '../lib/campaign-attribution';
import { registerAnalyticsPublicPaths, track, trackCalculatorEngagement } from '../lib/analytics';

test('six targeted articles and four buyer routes lead to existing, relevant calculators without duplicates', () => {
  const sources = {
    'schedule-multiple-property-photographers': 'capacity',
    'prevent-double-booked-photographers': 'capacity',
    'photographer-daily-shoot-capacity': 'capacity',
    'balance-photographer-editor-weekly-capacity': 'capacity',
    'real-estate-photography-job-profitability': 'profit',
    'real-estate-photography-software-pricing-models': 'pricing',
  } as const;
  for (const [slug, id] of Object.entries(sources)) {
    assert.deepEqual(calculatorLinkForInsight(slug, []), calculatorLinks[id]);
    assert.equal(calculatorLinkForInsight(slug, [calculatorLinks[id]]), undefined);
  }
  assert.equal(calculatorLinkForInsight('evaluate-property-media-workflow-software', []), undefined);
  assert.equal(calculatorLinkForInsight('toString', []), undefined);
  assert.equal(Object.keys(calculatorByBuyerPage).length, 4);
  assert.equal(new Set(Object.values(calculatorLinks).map(x => x.href)).size, 3);
});

test('calculator demo links retain the approved meeting and add only fixed attribution tags', () => {
  for (const id of calculatorIds) {
    const url = new URL(calculatorDemoHref(id));
    assert.equal(url.origin + url.pathname, 'https://calendly.com/f4urtran/phototrackly-demo');
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      utm_source: 'phototrackly', utm_medium: 'website', utm_campaign: 'calculator_demo', utm_content: 'calculator_' + id,
    });
  }
});

test('callback paths preserve safe external campaigns, strip private queries, and identify only allowed calculator IDs', () => {
  const origin = 'https://phototrackly.com';
  const href = calculatorCallbackHref('profit', origin + calculatorLinks.profit.href + '?utm_source=google&utm_medium=organic&utm_campaign=studio&utm_content=external&email=a%40b.com&token=private#secret');
  assert.equal(href, '/contact?utm_source=google&utm_medium=organic&utm_campaign=studio&utm_content=external&pt_calculator=profit#early-access');
  assert.deepEqual(callbackCampaign(origin + href), {
    campaign: { utm_source: 'google', utm_medium: 'organic', utm_campaign: 'studio', utm_content: 'external' }, calculator: 'profit',
  });
  for (const id of calculatorIds) {
    const callback = origin + calculatorCallbackHref(id);
    assert.equal(callbackCampaign(callback).campaign.utm_content, 'calculator_' + id);
    assert.equal(calculatorContactId(new URL(callback)), id);
    assert.equal(sanitizedAnalyticsLocation(callback), origin + '/contact?pt_calculator=' + id);
  }
  assert.equal(callbackCampaign(origin + '/contact?pt_calculator=user%40example.com').calculator, undefined);
  assert.equal(sanitizedAnalyticsLocation(origin + '/contact?pt_calculator=unknown'), origin + '/contact');
  assert.equal(calculatorContactId(new URL(origin + '/about?pt_calculator=profit')), undefined);
});

test('calculator engagement is eligible only on the matching production page, once per tool per tab, after opt-in', () => {
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  const calls: unknown[][] = [];
  const storage = new Map<string, string>();
  let consent = 'unset', blockedStorage = false, blockedWrite = false;
  const location = { hostname: 'phototrackly.com', pathname: calculatorLinks.capacity.href, href: '' };
  const gtag = (...args: unknown[]) => calls.push(args);
  const browser = { location, localStorage: { getItem: () => consent }, gtag: undefined as typeof gtag | undefined };
  function navigate(path: string, query = '', hostname = 'phototrackly.com') {
    location.hostname = hostname;
    location.pathname = path;
    location.href = 'https://' + hostname + path + query;
  }
  try {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: browser });
    Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: {
      getItem: (key: string) => { if (blockedStorage) throw Error('denied'); return storage.get(key) ?? null; },
      setItem: (key: string, value: string) => { if (blockedWrite) throw Error('denied'); storage.set(key, value); },
      removeItem: (key: string) => { storage.delete(key); },
    } });
    registerAnalyticsPublicPaths(['/contact', ...Object.values(calculatorLinks).map(x => x.href)]);
    navigate(calculatorLinks.capacity.href);
    trackCalculatorEngagement('capacity');
    assert.equal(storage.size, 0);
    consent = 'accepted';
    trackCalculatorEngagement('capacity'); // SDK not available yet
    assert.equal(storage.size, 0);
    browser.gtag = gtag;
    trackCalculatorEngagement('profit'); // wrong route
    assert.equal(calls.length, 0);
    blockedStorage = true;
    trackCalculatorEngagement('capacity');
    assert.equal(calls.length, 0);
    blockedStorage = false;
    blockedWrite = true;
    trackCalculatorEngagement('capacity');
    assert.equal(calls.length, 0);
    blockedWrite = false;
    browser.gtag = () => { throw Error('sdk unavailable'); };
    trackCalculatorEngagement('capacity');
    assert.equal(storage.size, 0);
    browser.gtag = gtag;
    navigate(calculatorLinks.capacity.href, '', 'preview.vercel.app');
    trackCalculatorEngagement('capacity');
    assert.equal(calls.length, 0);
    navigate(calculatorLinks.capacity.href, '?email=private%40example.com#secret');
    trackCalculatorEngagement('capacity');
    trackCalculatorEngagement('capacity');
    assert.deepEqual(calls, [['event', 'calculator_engaged', { location: 'calculator_capacity', page_location: 'https://phototrackly.com' + calculatorLinks.capacity.href }]]);
    consent = 'declined';
    navigate(calculatorLinks.profit.href);
    trackCalculatorEngagement('profit');
    assert.equal(calls.length, 1);
    consent = 'accepted';
    trackCalculatorEngagement('profit');
    assert.equal(calls.length, 2);
    navigate(calculatorLinks.pricing.href, '?pt_qa=1');
    trackCalculatorEngagement('pricing');
    navigate(calculatorLinks.pricing.href);
    trackCalculatorEngagement('pricing');
    assert.equal(calls.length, 2);
    storage.clear();
    trackCalculatorEngagement('pricing');
    assert.equal(calls.length, 3);
    navigate('/contact', '?pt_calculator=pricing&token=private');
    track('generate_lead', { location: 'calculator_pricing_callback' });
    assert.deepEqual(calls[3], ['event', 'generate_lead', { location: 'calculator_pricing_callback', page_location: 'https://phototrackly.com/contact?pt_calculator=pricing' }]);
    assert.ok(!JSON.stringify(calls).includes('private'));
  } finally {
    registerAnalyticsPublicPaths([]);
    if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow); else Reflect.deleteProperty(globalThis, 'window');
    if (previousStorage) Object.defineProperty(globalThis, 'sessionStorage', previousStorage); else Reflect.deleteProperty(globalThis, 'sessionStorage');
  }
});
