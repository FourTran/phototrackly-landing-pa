import { DEMO_BOOKING_URL } from '@/lib/conversion-messaging';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navigation from '@/components/prelaunch/navigation';
import LeadForm from '@/components/prelaunch/lead-form';
import AnalyticsConsent, { CookieSettingsButton } from '@/components/prelaunch/analytics-consent';
import { Wordmark } from '@/components/prelaunch/primitives';
import { getResource, resourceSlugs, resources } from '@/lib/resources';
import { PRODUCTION_SITE_URL, siteUrl } from '@/lib/site';
import '@/components/marketing/prelaunch.css';
import '@/components/marketing/seo-page.css';

export const dynamicParams = false;
export function generateStaticParams() { return resourceSlugs.map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const item = getResource(slug);
  if (!item) return {};
  return { title: item.title, description: item.description, alternates: { canonical: `/resources/${slug}` }, openGraph: { title: item.title, description: item.description, url: `/resources/${slug}` } };
}
export default async function ResourceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = getResource(slug); if (!item) notFound();
  // Explain the actual editorial guide; do not imply a launched product or customer results.
  const canonicalResourceUrl = `${PRODUCTION_SITE_URL}/resources/${slug}`;
  const guideSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: item.title,
    description: item.description,
    mainEntityOfPage: `${siteUrl()}/resources/${slug}`,
    author: { '@type': 'Organization', name: 'PhotoTrackly', url: siteUrl() },
    publisher: { '@type': 'Organization', name: 'PhotoTrackly', url: siteUrl() },
    dateModified: '2026-10-13T00:00:00Z',
  };
  return <div className="pl reference-site"><Navigation /><main id="main" className="seo-main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema).replace(/</g, '\\u003c') }} />
    <div className="seo-wrap seo-breadcrumb"><Link href="/">PhotoTrackly</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span>{item.title}</span></div>
    <article className="seo-wrap resource-article"><header><p className="rf-eyebrow">PRACTICAL STUDIO GUIDE · {item.updated}</p><h1>{item.title}</h1><p className="seo-intro">{item.intro}</p><p className="resource-note">An operational template for property media teams. Adapt it to your services, client agreements and local requirements.</p></header>
      <figure className="resource-image"><Image src="/images/reference/on-site.webp" alt="Photographer working at a property shoot" fill sizes="(max-width: 900px) 100vw, 800px" /><figcaption>Illustrative property media imagery</figcaption></figure>
      {item.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p><ul>{section.items.map(text => <li key={text}>{text}</li>)}</ul></section>)}
      <aside className="resource-takeaway" aria-label="Download original worksheets and worked sample"><h2>Try this template with your own workflow</h2>
        <p>Start with a clean worksheet; compare it with a separate, completely fictional filled-in example. The sample IDs, roles and dates are invented for teaching purposes and must not be treated as PhotoTrackly customer information.</p>
        <p><a href={`/worksheets/${item.worksheet.blank}.csv`} download>Download blank worksheet (CSV)</a> · <a href={`/worksheets/${item.worksheet.example}.csv`} download>Download worked fictional example (CSV)</a></p>
        <ol>{item.worksheet.instructions.map(instruction => <li key={instruction}>{instruction}</li>)}</ol>
      </aside>
      <aside className="resource-takeaway" aria-label="Source and sharing"><h2>Share or reference this free template</h2>
        <p>This PhotoTrackly guide and its blank worksheet are available to read without registering for early access. If you reference the workflow in an article, newsletter or industry discussion, link to the source so readers can inspect the current instructions and download the original template.</p>
        <p><strong>Source:</strong> <a href={canonicalResourceUrl}>{canonicalResourceUrl}</a></p>
        <p>The filled-in worksheet is a fictional teaching example, not observed customer data or an endorsement by another organisation. Do not include real client or property details when sharing.</p>
      </aside>
      <aside className="resource-takeaway"><h2>One question to check</h2><p>{item.takeaway}</p></aside>
    </article>
    <section className="seo-wrap seo-related"><div><p className="rf-eyebrow">KEEP EXPLORING</p><h2>More practical resources</h2></div><div>{resources.filter(other => other.slug !== slug).map(other => <Link key={other.slug} href={`/resources/${other.slug}`}>{other.title}<span aria-hidden="true">↗</span></Link>)}{slug === 'shoot-to-delivery-checklist' && <Link href="/insights/property-media-editing-queue">Build an editing queue that separates ready and blocked work<span aria-hidden="true">↗</span></Link>}{slug === 'media-editing-review-checklist' && <><Link href="/insights/overnight-real-estate-photo-editing-workflow">Coordinate overnight editing and next-morning review<span aria-hidden="true">↗</span></Link><Link href="/insights/property-media-operations-dashboard">Track editing queues, review ownership and job status<span aria-hidden="true">↗</span></Link></>}<Link href="/real-estate-photography-workflow-software">Explore the planned PhotoTrackly workflow<span aria-hidden="true">↗</span></Link></div></section>
    <section className="seo-signup" id="early-access"><div className="seo-wrap seo-signup-grid"><div><p className="rf-eyebrow">BOOK A DEMO</p><h2>Bring your workflow to a personalized demo.</h2><p>For US and Australian property-media studios: use this free template with your current tools, then bring a fictional job or an anonymized handoff question to a personalized PhotoTrackly demo. Product development is ongoing; a demo is not production access. Prefer to talk later? Request a callback.</p><a className="rf-button" href={DEMO_BOOKING_URL} data-track="demo_cta_click" data-location="resource_detail_demo">Book a demo <span aria-hidden="true">↗</span></a></div><LeadForm variant="footer" /></div></section>
  </main><footer><div className="seo-wrap rf-foot-inner"><Wordmark /><p>Property media work, connected.</p><div className="rf-footer-links"><Link href="/resources">Resources</Link><Link href="/insights">Insights</Link><Link href="/contact">Contact</Link><Link href="/build-notes">Build notes</Link><Link href="/privacy">Privacy</Link><CookieSettingsButton /><Link href="/">Home</Link></div></div></footer><AnalyticsConsent /></div>;
}
