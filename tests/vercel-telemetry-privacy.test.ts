import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterVercelTelemetry as filterWithPaths, publicTelemetryUrl as urlWithPaths, safeTelemetryReferrer as referrerWithPaths } from '../lib/vercel-telemetry-privacy';

const origin = 'https://phototrackly.com';
const page = origin + '/insights/example-guide';
const allowed = new Set(['/','/contact','/insights','/insights/example-guide','/resources']);
const publicTelemetryUrl = (raw: string, base: string) => urlWithPaths(raw, base, allowed);
const safeTelemetryReferrer = (raw: string, base: string) => referrerWithPaths(raw, base, allowed);
const filterVercelTelemetry = <T extends { url: string }>(event: T, current: string, referrer: string, qa: boolean) => filterWithPaths(event, current, referrer, qa, allowed);
const filter = (url: string, current = page, referrer = '', qa = false) =>
  filterVercelTelemetry({ url, type: 'pageview', route: '/insights/[slug]' }, current, referrer, qa);

test('public page events retain their canonical path and no query or fragment', () => {
  assert.deepEqual(filter(page + '?email=synthetic%40example.invalid#synthetic-secret'), {
    url: page, type: 'pageview', route: '/insights/example-guide',
  });
  assert.equal(publicTelemetryUrl('/contact?token=synthetic#token', origin), origin + '/contact');
});

test('private, unknown, nested, encoded and nonproduction paths fail closed', () => {
  for (const path of ['/early-access/preferences#synthetic', '/workspace/pipeline', '/delivery/test',
    '/api/early-access', '/admin', '/unknown', '/insights/a/b', '/insights/%61',
    '//other.example/path', 'https://preview.example/insights/a', 'https://phototrackly.com:444/contact']) {
    assert.equal(publicTelemetryUrl(path, origin), null, path);
    assert.equal(filter(path), null, path);
  }
});

test('late events are dropped after navigating to a private route', () => {
  assert.equal(filter(page, origin + '/early-access/preferences#synthetic'), null);
  assert.equal(filter(origin + '/workspace/pipeline', page), null);
});

test('referrers with sensitive paths, queries or fragments are denied', () => {
  for (const ref of [origin + '/early-access/preferences', origin + '/contact?token=synthetic',
    origin + '/contact#synthetic', 'https://external.example/private', 'not-a-url']) {
    assert.equal(safeTelemetryReferrer(ref, origin), false);
    assert.equal(filter(page, page, ref), null);
  }
  assert.equal(safeTelemetryReferrer('https://external.example/', origin), true);
  assert.equal(safeTelemetryReferrer(origin + '/contact', origin), true);
});

test('QA, custom event payloads and malformed URLs are excluded', () => {
  assert.equal(filter(page, page, '', true), null);
  assert.equal(filter(page + '?pt_qa=1'), null);
  assert.equal(filter(page, page + '?pt_qa=1'), null);
  assert.equal(filterVercelTelemetry({ url: page, type: 'event', data: { token: 'synthetic' } }, page, '', false), null);
  assert.equal(publicTelemetryUrl('not-a-url', origin), null);
});

test('optional event referrer is normalized, unsafe event referrer rejected', () => {
  const event = { url: page, referrer: origin + '/contact', metric: 'LCP' };
  assert.deepEqual(filterVercelTelemetry(event, page, '', false), { ...event, referrer: origin });
  assert.equal(filterVercelTelemetry({ ...event, referrer: origin + '/workspace/pipeline' }, page, '', false), null);
});

test('unregistered article, resource and unpublished draft paths are rejected', () => {
  for (const path of ['/insights/synthetic-private-id', '/resources/unknown', '/insights/multi-location-property-media-studio-permissions']) {
    assert.equal(publicTelemetryUrl(path, origin), null);
    assert.equal(filter(path), null);
    assert.equal(filter(page, origin + path), null);
  }
});
