import { expect, test } from '@playwright/test';

import { insights } from '../../lib/insights';
import { calculatorLinkForInsight } from '../../lib/calculator-pathways';

const slugs = insights.map(article => article.slug);

test('the insights hub links to distinct articles', async ({ page }) => {
  await page.goto('/insights');
  await expect(page.locator('main h1')).toContainText('work around every shoot');
  await expect(page.locator('.in-card')).toHaveCount(slugs.length);
  for (const slug of slugs) await expect(page.locator(`.in-card a[href="/insights/${slug}"]`).first()).toBeVisible();
  await expect(page.locator('.in-card-image img')).toHaveCount(slugs.length);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/insights$/);
});

for (const slug of slugs) {
  test(`article ${slug} has an answer, worked content, and a relevant next step`, async ({ page }) => {
    await page.goto(`/insights/${slug}`);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('.in-answer p:last-child')).not.toBeEmpty();
    await expect(page.locator('.in-section')).toHaveCount(insights.find(article => article.slug === slug)!.sections.length);
    const cover = page.locator('.in-hero-image img');
    await expect(cover).toBeVisible();
    const coverSource = decodeURIComponent(await cover.getAttribute('src') || '');
    expect(coverSource).toContain(insights.find(article => article.slug === slug)!.image);
    expect(await cover.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    const related = insights.find(article => article.slug === slug)!.related;
    const calculatorLink = calculatorLinkForInsight(slug, related);
    const expectedLinks = calculatorLink ? [calculatorLink, ...related] : related;
    await expect(page.locator('.in-related a')).toHaveCount(expectedLinks.length);
    for (const [index, link] of expectedLinks.entries()) {
      await expect(page.locator('.in-related a').nth(index)).toHaveAttribute('href', link.href);
    }
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`/insights/${slug}$`));
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
    const articleData = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || '{}');
    expect(articleData).toMatchObject({ '@type': 'Article', image: expect.stringContaining(insights.find(article => article.slug === slug)!.image), mainEntityOfPage: expect.stringMatching(new RegExp(`/insights/${slug}$`)), publisher: { name: 'PhotoTrackly' } });
    await expect(page.getByRole('button', { name: 'Request a callback', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth + 2));
  });
}

test('production sitemap includes all insight URLs', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.ok()).toBeTruthy();
  const body = await response.text();
  for (const slug of slugs) expect(body).toContain(`/insights/${slug}`);
});


test('software buying guide prioritizes practical evaluation and PhotoTrackly without competitor promotion', async ({ page }) => {
  await page.goto('/insights/evaluate-property-media-workflow-software');
  const article = page.locator('article');
  await expect(article.getByRole('heading', { name: 'Compare Real Estate Photography Software', exact: true })).toBeVisible();
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/insights\/evaluate-property-media-workflow-software$/);
  await expect(article.getByRole('heading', { name: 'How PhotoTrackly is approaching the property media workflow' })).toBeVisible();
  await expect(article.getByRole('complementary', { name: 'Vendor documentation and test questions' })).toHaveCount(0);
  await expect(article.getByRole('complementary', { name: 'Sources and further reading' })).toHaveCount(0);
  await expect(article).not.toContainText(/Tonomo|HDPhotoHub|Aryeo|Spiro|Skyline OS|Opsicom|Ubookr/i);
  await expect(article.locator('a[href^="http"]')).toHaveCount(0);
  const example = page.getByRole('figure', { name: 'Illustrative job workflow example' });
  await expect(example).toHaveCount(1);
  await expect(example).toContainText('Floor-plan sources missing');
  await expect(example.getByRole('link', { name: /Download the blank/ })).toHaveAttribute('href', '/worksheets/software-evaluation.csv');
  await expect(example.locator('a[href="/worksheets/software-evaluation-example.csv"]')).toHaveCount(1);
  const checklist = article.locator('.in-section').filter({ has: page.getByRole('heading', { name: 'Ten workflow checks before making a decision' }) });
  await expect(checklist.getByRole('listitem')).toHaveCount(10);
  for (const href of ['/real-estate-photography-business-software', '/real-estate-photography-workflow-software', '/real-estate-media-production-management', '/resources/shoot-to-delivery-checklist']) {
    await expect(article.locator('.in-related a[href="' + href + '"]')).toBeVisible();
  }
  await expect(page.locator('.in-more')).not.toContainText(/Tonomo|HDPhotoHub|Aryeo|Spiro|Skyline OS|Opsicom|Ubookr/i);
  await expect(article).toContainText('PhotoTrackly is in development');
  await expect(article).toContainText('A demo is not access to released production software.');
  await expect(page.getByRole('link', { name: /Book a demo/ }).last()).toBeVisible();
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || '{}');
  expect(schema.citation).toBeUndefined();
  expect(schema.dateModified).toBe('2026-12-23T00:00:00.000Z');
  await expect(page.locator('article time').last()).toHaveAttribute('datetime', '2026-12-23T00:00:00.000Z');
});

test('five expanded articles show original example figures and correctly dated source evidence', async ({ page }) => {
  const examples = [
    ['property-media-job-triage', 'P-101'],
    ['multi-service-shoot-scheduling', 'Late access change'],
    ['real-estate-media-delivery-readiness', 'Photos'],
    ['evaluate-property-media-workflow-software', 'Brief to appointment'],
    ['handle-client-delivery-revisions-property-media', 'Revision request'],
  ];
  for (const [slug, term] of examples) {
    await page.goto('/insights/' + slug);
    const example = page.getByRole('figure', { name: 'Illustrative job workflow example' });
    await expect(example).toContainText('WORKED OPERATING EXAMPLE');
    await expect(example).toContainText(term);
    await expect(example).toContainText('Proof of completion:');
    await expect(example.getByRole('listitem')).toHaveCount(slug === 'property-media-job-triage' ? 3 : 4);
    await expect(example.getByRole('link', { name: /Download the blank/ })).toHaveAttribute('href', /worksheets\/.*\.csv$/);
    await expect(example).toContainText('fictional sample data');
    const article = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || '{}');
    if (slug === 'evaluate-property-media-workflow-software') {
      expect(article.dateModified).toBe('2026-12-23T00:00:00.000Z');
      await expect(page.locator('article time').last()).toHaveAttribute('datetime', article.dateModified);
    } else {
      // Historical examples have no recorded substantive update date.
      expect(article.dateModified).toBeUndefined();
      await expect(page.locator('article time')).toHaveCount(1);
      await expect(page.locator('article time').first()).toHaveAttribute('datetime', article.datePublished);
    }
    await expect(page.locator('.in-section')).toHaveCount(insights.find(article => article.slug === slug)!.sections.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
  }
});

test('five October 14 editorial expansions show actionable fictional steps and correct dates', async ({ page }) => {
  const refreshed = ["scale-photography-business-without-owner-bottleneck","real-estate-photography-editing-workflow","property-media-editing-queue","prevent-double-booked-photographers","manage-property-photographer-availability"];
  for (const slug of refreshed) {
    await page.goto('/insights/' + slug);
    const example = page.getByRole('figure', { name: 'Illustrative job workflow example' });
    await expect(example).toBeVisible();
    await expect(example.getByRole('listitem')).toHaveCount(4);
    await expect(example).toContainText('Proof of completion:');
    await expect(example).toContainText('fictional sample data');
    await expect(example.getByRole('link', { name: /Download the blank/ })).toHaveAttribute('href', /worksheets\/.*\.csv$/);
    const article = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || '{}');
    expect(article.dateModified).toBe('2026-10-14T00:00:00.000Z');
    await expect(page.locator('article time').last()).toHaveAttribute('datetime', article.dateModified);
    await expect(page.locator('article h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
  }
});
