import assert from 'node:assert/strict';
import test from 'node:test';
import { parseAnalyticsChoice, isProductionAnalyticsHost, isPublicMarketingPath } from '../lib/analytics';

test('analytics consent is opt-in and malformed stored values fail closed', () => {
  assert.equal(parseAnalyticsChoice('accepted'), 'accepted');
  assert.equal(parseAnalyticsChoice('declined'), 'declined');
  for (const value of [null, undefined, '', 'true', true, 'yes', 'ACCEPTED', {}]) {
    assert.equal(parseAnalyticsChoice(value), 'unset');
  }
});
test('production analytics excludes preview and private routes', () => {
  assert.equal(isProductionAnalyticsHost('phototrackly.com'), true);
  assert.equal(isProductionAnalyticsHost('www.phototrackly.com'), true);
  for (const host of ['localhost', 'phototrackly.vercel.app', 'phototrackly.com.example.org']) {
    assert.equal(isProductionAnalyticsHost(host), false);
  }
  const registered = new Set(['/contact', '/insights/property-media-job-triage']);
  for (const path of ['/workspace/jobs', '/delivery/sample', '/early-access/preferences', '/api/early-access', '/insights/example', '/resources/unknown']) {
    assert.equal(isPublicMarketingPath(path, registered), false);
  }
  assert.equal(isPublicMarketingPath('/insights/property-media-job-triage', registered), true);
  assert.equal(isPublicMarketingPath('/contact', registered), true);
});
