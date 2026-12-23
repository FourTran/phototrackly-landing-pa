import assert from 'node:assert/strict';
import test from 'node:test';
import sitemap from '../app/sitemap';
import { marketingPageSlugs } from '../lib/marketing-pages';
import { resourceSlugs } from '../lib/resources';
import { insights, insightSlugs } from '../lib/insights';
import { CAPACITY_PLANNER_PATH } from '../lib/studio-capacity';
import { studioCalculators } from '../lib/studio-calculators';

function inVercelEnvironment(value: string, run: () => void) {
  const previous = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = value;
  try { run(); }
  finally {
    if (previous === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previous;
  }
}

test('production sitemap publishes each canonical public page once', () => {
  inVercelEnvironment('production', () => {
    const entries = sitemap();
    const expectedCount = 5 + marketingPageSlugs.length + 1 + resourceSlugs.length + 1 /* capacity planner */ + studioCalculators.length + 1 + insightSlugs.length;
    assert.equal(entries.length, expectedCount);
    const urls = entries.map(entry => entry.url);
    assert.equal(new Set(urls).size, urls.length);
    assert.ok(urls.includes('https://phototrackly.com' + CAPACITY_PLANNER_PATH));
    for (const tool of studioCalculators) assert.ok(urls.includes('https://phototrackly.com' + tool.path));
    for (const url of urls) {
      assert.match(url, /^https:\/\/phototrackly\.com\//);
      assert.ok(!url.includes('qrtrackly.com'));
    }
  });
});

test('sitemap dates use verified historical updates, never current build time', () => {
  inVercelEnvironment('production', () => {
    const entries = sitemap();
    const byPath = new Map(entries.map(entry => [new URL(entry.url).pathname, entry]));
    assert.equal((byPath.get('/')?.lastModified as Date).toISOString(), '2026-12-11T05:40:23.000Z');
    assert.equal((byPath.get('/contact')?.lastModified as Date).toISOString(), '2026-12-11T05:40:23.000Z');
    assert.equal((byPath.get('/build-notes')?.lastModified as Date).toISOString(), '2026-10-12T00:00:00.000Z');
    assert.equal((byPath.get('/about')?.lastModified as Date).toISOString(), '2026-10-13T00:00:00.000Z');
    const hubModified = byPath.get('/insights')?.lastModified;
    assert.ok(hubModified instanceof Date);
    assert.equal(hubModified.toISOString(), new Date(Math.max(Date.parse('2026-11-11T09:10:00Z'), ...insights.map(article => Date.parse(article.publishedAt || '')).filter(Number.isFinite))).toISOString());
    assert.equal((byPath.get('/resources')?.lastModified as Date).toISOString(), '2026-12-22T00:00:00.000Z');
    assert.equal((byPath.get('/resources/shoot-to-delivery-checklist')?.lastModified as Date).toISOString(), '2026-10-13T00:00:00.000Z');
    assert.equal((byPath.get('/real-estate-photography-workflow-software')?.lastModified as Date).toISOString(), '2026-12-11T05:40:23.000Z');
    assert.equal((byPath.get('/insights/evaluate-property-media-workflow-software')?.lastModified as Date).toISOString(), '2026-12-23T00:00:00.000Z');
    for (const slug of ["scale-photography-business-without-owner-bottleneck","real-estate-photography-editing-workflow","property-media-editing-queue","prevent-double-booked-photographers","manage-property-photographer-availability"]) {
      assert.equal((byPath.get('/insights/' + slug)?.lastModified as Date).toISOString(), '2026-10-14T00:00:00.000Z', slug);
    }
    assert.equal((byPath.get(CAPACITY_PLANNER_PATH)?.lastModified as Date).toISOString(), '2026-12-22T00:00:00.000Z');
    for (const tool of studioCalculators) assert.equal((byPath.get(tool.path)?.lastModified as Date).toISOString(), '2026-12-22T00:00:00.000Z');
    const article = byPath.get('/insights/property-media-job-triage');
    assert.equal((article?.lastModified as Date).toISOString(), '2026-10-12T00:00:00.000Z');
    assert.equal((byPath.get('/insights/handle-client-delivery-revisions-property-media')?.lastModified as Date).toISOString(), '2026-10-12T00:00:00.000Z');
    assert.equal((byPath.get('/insights/handle-five-property-shoots-per-day')?.lastModified as Date).toISOString(), '2026-10-07T19:39:45.000Z');
    for (const entry of entries) {
      if (entry.lastModified !== undefined) {
        assert.ok(entry.lastModified instanceof Date);
        assert.ok(Number.isFinite(entry.lastModified.getTime()));
      }
    }
  });
});

test('preview deployments do not publish indexing sitemap entries', () => {
  inVercelEnvironment('preview', () => assert.deepEqual(sitemap(), []));
});
