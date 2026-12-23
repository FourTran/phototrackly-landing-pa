import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { insights } from '../lib/insights';

test('every insight has a distinct local or approved CDN cover image', async () => {
  const images = insights.map(article => article.image);
  assert.equal(new Set(images).size, insights.length);
  const hashes = new Set<string>();
  for (const article of insights) {
    assert.ok(article.imageAlt.trim(), `${article.slug} needs descriptive alt text`);
    let bytes: Buffer;
    if (article.image.startsWith('/')) {
      assert.equal(article.image, `/images/insights/${article.slug}.webp`);
      const file = join(process.cwd(), 'public', article.image.slice(1));
      assert.ok(existsSync(file), `${article.slug} has a missing cover`);
      assert.ok(statSync(file).size > 10_000, `${article.slug} has an empty cover`);
      bytes = readFileSync(file);
    } else {
      const url = new URL(article.image);
      assert.equal(url.origin, 'https://phototrackly-assets.tranvantu4444.workers.dev');
      assert.equal(url.search + url.hash + url.username + url.password, '');
      const version = url.pathname.slice(`/insights/${article.slug}-v`.length);
      assert.match(version, /^[1-9][0-9]*\.webp$/);
      assert.equal(url.pathname, `/insights/${article.slug}-v${version}`);
      const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
      assert.equal(response.status, 200, article.slug);
      assert.match(response.headers.get('content-type') ?? '', /^image\/webp(?:;|$)/i);
      bytes = Buffer.from(await response.arrayBuffer());
      assert.ok(bytes.length > 10_000 && bytes.length <= 2_000_000, article.slug);
    }
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', article.slug);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', article.slug);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, article.slug);
    const digest = createHash('sha256').update(bytes).digest('hex');
    assert.ok(!hashes.has(digest), `${article.slug} reuses existing cover bytes`);
    hashes.add(digest);
  }
});

test('every insight has distinct search metadata and valid internal next steps', () => {
  assert.equal(new Set(insights.map(article => article.slug)).size, insights.length);
  assert.equal(new Set(insights.map(article => article.title)).size, insights.length);
  assert.equal(new Set(insights.map(article => article.description)).size, insights.length);

  for (const article of insights) {
    assert.match(article.slug, /^[a-z0-9-]+$/);
    assert.ok(article.answer.length >= 120, `${article.slug} needs a substantive direct answer`);
    assert.equal(article.sections.length, 4, `${article.slug} needs four worked sections`);
    if (article.slug === 'evaluate-property-media-workflow-software') {
      // Owner-approved buyer guide includes one practical tool and three distinct product paths.
      assert.deepEqual(article.related.map(link => link.href), [
        '/resources/shoot-to-delivery-checklist',
        '/real-estate-photography-business-software',
        '/real-estate-photography-workflow-software',
        '/real-estate-media-production-management',
      ]);
    } else {
      assert.equal(article.related.length, 2, `${article.slug} needs two relevant next steps`);
    }
    for (const link of article.related) assert.match(link.href, /^\/(?:insights|resources|real-estate-)/);
  }
});
