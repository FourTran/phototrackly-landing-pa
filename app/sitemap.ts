import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { marketingPageSlugs } from '@/lib/marketing-pages';
import { resourceSlugs } from '@/lib/resources';
import { insights } from '@/lib/insights';
import { workflowExamples } from '@/lib/workflow-examples';
import { CAPACITY_PLANNER_PATH } from '@/lib/studio-capacity';
import { studioCalculators } from '@/lib/studio-calculators';

// Use recorded substantive content-update dates, never a build-time "last modified" value.
// Milestone 2 refreshed homepage and four commercial-page copy on October 13.
// Milestone 4 expanded the existing vendor-evaluation guide with researched changes on October 13.
// The two navigation hubs gained new task-focused guidance on October 12.
// Resource guides gained new, visible source and sharing guidance on October 13. Earlier article dates are retained.
const homepageAndCommercialContentUpdated = new Date('2026-12-11T05:40:23Z'); // Verified demo CTA release, PR #88.
const articleNavigationUpdated = new Date('2026-10-07T19:39:45Z');
const buyingGuideUpdated = new Date('2026-12-23');
const resourceSchemaUpdated = new Date('2026-10-08T07:41:41Z');
const contentHubsUpdated = new Date('2026-11-11T09:10:00Z');
const originalResourceExamplesUpdated = new Date('2026-10-12T00:00:00Z');
const resourceSharingUpdated = new Date('2026-10-13T00:00:00Z');

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === 'preview') return [];

  const origin = siteUrl();
  return [
    // Do not fabricate a date when the last meaningful page update is unknown.
    { url: `${origin}/`, lastModified: homepageAndCommercialContentUpdated },
    { url: `${origin}/about`, lastModified: new Date('2026-10-13T00:00:00Z') },
    { url: `${origin}/build-notes`, lastModified: new Date('2026-10-12T00:00:00Z') },
    { url: `${origin}/contact`, lastModified: homepageAndCommercialContentUpdated },
    { url: `${origin}/privacy`, lastModified: new Date('2026-12-11T00:00:00Z') },
    ...marketingPageSlugs.map(slug => ({
      url: `${origin}/${slug}`,
      lastModified: homepageAndCommercialContentUpdated,
    })),
    { url: `${origin}/resources`, lastModified: new Date('2026-12-22') },
    { url: `${origin}${CAPACITY_PLANNER_PATH}`, lastModified: new Date('2026-12-22') },
    ...studioCalculators.map(tool => ({ url: `${origin}${tool.path}`, lastModified: new Date('2026-12-22') })),
    ...resourceSlugs.map(slug => ({
      url: `${origin}/resources/${slug}`,
      lastModified: resourceSharingUpdated,
    })),
    { url: `${origin}/insights`, lastModified: new Date(Math.max(contentHubsUpdated.getTime(), ...insights.map(article => article.publishedAt ? Date.parse(article.publishedAt) : 0).filter(Number.isFinite))) },
    ...insights.map(article => ({
      url: `${origin}/insights/${article.slug}`,
      lastModified: new Date(Math.max(
        articleNavigationUpdated.getTime(),
        article.slug === 'manage-real-estate-photographers-editors-jobs' ? Date.parse('2026-12-30') : 0,
        article.slug === 'evaluate-property-media-workflow-software' ? buyingGuideUpdated.getTime() : 0,
        article.slug === 'tonomo-alternatives-real-estate-photography' ? Date.parse('2026-12-16') : 0,
        article.slug === 'real-estate-photography-software-pricing-models' ? Date.parse('2026-12-17') : 0,
        article.slug === 'track-every-active-property-media-job' ? Date.parse('2026-12-10T00:00:00Z') : 0,
        article.slug === 'schedule-multiple-property-photographers' ? Date.parse('2026-12-22') : 0,
        workflowExamples[article.slug]?.updatedAt
          ? Date.parse(`${workflowExamples[article.slug].updatedAt}T00:00:00Z`)
          : Object.prototype.hasOwnProperty.call(workflowExamples, article.slug) ? originalResourceExamplesUpdated.getTime() : 0,
        article.publishedAt ? Date.parse(article.publishedAt) : 0,
      )),
    })),
  ];
}
