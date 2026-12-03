import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { insights } from '../lib/insights';
import { editorialNextSteps, relatedInsights } from '../lib/insight-topics';

test('editorial discovery links resolve to existing distinct articles', () => {
  const bySlug = new Map(insights.map(article => [article.slug, article]));
  for (const [source, targets] of Object.entries(editorialNextSteps)) {
    const article = bySlug.get(source);
    assert.ok(article, source);
    assert.ok(targets.length <= 4);
    assert.equal(new Set(targets).size, targets.length);
    for (const target of targets) {
      assert.ok(bySlug.has(target), target);
      assert.notEqual(target, source);
    }
    const related = relatedInsights(article).map(item => item.slug);
    assert.deepEqual(related.slice(0, targets.length), targets);
    assert.ok(related.length <= 4);
    assert.equal(new Set(related).size, related.length);
  }
});

test('homepage contains direct links to priority discovery pages', () => {
  const landing = readFileSync(new URL('../components/marketing/landing.tsx', import.meta.url), 'utf8');
  for (const path of ['/insights', '/resources', '/contact', '/privacy',
    '/insights/property-media-job-information-checklist',
    '/insights/prevent-property-editor-bottlenecks-busy-season',
    '/insights/real-estate-video-qc-checklist',
    '/insights/in-house-versus-outsourced-property-photo-editing',
    '/resources/property-job-status-board-template']) {
    assert.ok(landing.includes('href="' + path + '"'), path);
    if (path.startsWith('/insights/')) assert.ok(insights.some(article => '/insights/' + article.slug === path), path);
  }
});
