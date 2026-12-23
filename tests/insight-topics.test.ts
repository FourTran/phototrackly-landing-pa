import assert from 'node:assert/strict';
import test from 'node:test';
import { insights } from '../lib/insights';
import { insightTopics, relatedInsights, topicFor, editorialNextSteps } from '../lib/insight-topics';

test('topic hub accounts for every published article exactly once', () => {
  for (const article of insights) {
    assert.equal(insightTopics.filter(topic => topic.categories.includes(article.category)).length, 1, article.slug);
    assert.ok(article.publishedAt && Number.isFinite(Date.parse(article.publishedAt)), article.slug);
  }
});
test('related links stay in the current topic, exclude self and stay bounded', () => {
  for (const article of insights) {
    const related = relatedInsights(article);
    assert.ok(related.length > 0 && related.length <= 4, article.slug);
    assert.equal(new Set(related.map(other => other.slug)).size, related.length);
    for (const other of related) {
      assert.notEqual(other.slug, article.slug);
      assert.ok(topicFor(other), other.slug);
      assert.ok(topicFor(other)?.id === topicFor(article)?.id || editorialNextSteps[article.slug]?.includes(other.slug), `${article.slug}: unexpected cross-topic link`);
    }
  }
});

test('buyer guide serves PhotoTrackly-first workflow evaluation without competitor promotion', () => {
  const article = insights.find(item => item.slug === 'evaluate-property-media-workflow-software');
  assert.ok(article);
  assert.equal(article.title, 'Compare Real Estate Photography Software');
  assert.equal(article.category, 'Buying guide');
  assert.equal(article.vendorEvidence, undefined);
  assert.equal(article.sources, undefined);
  assert.doesNotMatch(JSON.stringify(article), /Tonomo|HDPhotoHub|Aryeo|Spiro|Skyline OS|Opsicom|Ubookr/i);
  assert.equal(article.sections.find(section => section.heading === 'Ten workflow checks before making a decision')?.bullets?.length, 10);
  assert.match(article.closing, /in development/);
  assert.match(article.closing, /not access to released production software/);
  for (const href of ['/real-estate-photography-business-software', '/real-estate-photography-workflow-software', '/real-estate-media-production-management', '/resources/shoot-to-delivery-checklist']) {
    assert.ok(article.related.some(item => item.href === href), href);
  }
  assert.deepEqual(relatedInsights(article).map(item => item.slug), [
    'property-media-job-triage',
    'folders-not-production-management',
    'deliver-floor-plans-with-property-photography',
    'photographer-daily-shoot-capacity',
  ]);
});
