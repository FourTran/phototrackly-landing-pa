import { DEMO_BOOKING_URL } from '@/lib/conversion-messaging';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navigation from '@/components/prelaunch/navigation';
import LeadForm from '@/components/prelaunch/lead-form';
import AnalyticsConsent, { CookieSettingsButton } from '@/components/prelaunch/analytics-consent';
import { Wordmark } from '@/components/prelaunch/primitives';
import { getInsight, insightSlugs } from '@/lib/insights';
import { commercialOwnerForInsight, relatedInsights, topicFor, publicationLabel, insightWorksheets } from '@/lib/insight-topics';
import { siteUrl } from '@/lib/site';
import { calculatorLinkForInsight } from '@/lib/calculator-pathways';
import { workflowExamples } from '@/lib/workflow-examples';
import '@/components/marketing/prelaunch.css';
import '@/components/marketing/seo-page.css';
import '@/components/marketing/insights.css';

export const dynamicParams = false;
export function generateStaticParams() { return insightSlugs.map(slug => ({ slug })); }
function modifiedDateFor(article: NonNullable<ReturnType<typeof getInsight>>): string | undefined {
  const practice = workflowExamples[article.slug];
  const recorded = [
    practice?.updatedAt,
    article.slug === 'manage-real-estate-photographers-editors-jobs' ? '2026-12-30' : undefined,
    article.slug === 'evaluate-property-media-workflow-software' ? '2026-12-23' : undefined,
    article.slug === 'tonomo-alternatives-real-estate-photography' ? '2026-12-16' : undefined,
    article.slug === 'real-estate-photography-software-pricing-models' ? '2026-12-17' : undefined,
    article.slug === 'track-every-active-property-media-job' ? '2026-12-10' : undefined,
    article.slug === 'schedule-multiple-property-photographers' ? '2026-12-22' : undefined,
  ].filter((value): value is string => !!value);
  const published = article.publishedAt ? Date.parse(article.publishedAt) : NaN;
  if (!Number.isFinite(published)) return undefined;
  const dates = recorded.map(value => Date.parse(value)).filter(value => Number.isFinite(value) && value >= published);
  return dates.length ? new Date(Math.max(...dates)).toISOString() : undefined;
}

// Search-title overrides based on recorded on-page audits.
// Preserve the editorial headings and canonical URLs.
const searchTitles: Record<string, string> = {
  "real-estate-photography-crm-vs-production-management": "Real Estate Photography CRM vs Production Tools",
  "prevent-double-booked-photographers": "Prevent Double-Booked Photographers",
  "real-estate-photography-software-stack": "Real Estate Photography Software Stack",
  "track-every-active-property-media-job": "Track Every Real Estate Photography Job",
  "property-media-editing-queue": "Real Estate Photography Editing Queue",
  "real-estate-photography-software-pricing-models": "Real Estate Photography Software Pricing",
  "balance-photographer-editor-weekly-capacity": "Weekly Capacity Planning for Property Media Teams"
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const article = getInsight(slug);
  if (!article) return {};
  return {
    title: searchTitles[slug] ?? article.title,
    description: article.description,
    alternates: { canonical: `/insights/${slug}` },
    authors: [{ name: 'PhotoTrackly editorial', url: '/about#editorial' }],
    openGraph: { type: 'article', publishedTime: article.publishedAt, modifiedTime: modifiedDateFor(article), title: article.title, description: article.description, url: `/insights/${slug}`, images: [{ url: article.image, alt: article.imageAlt }] },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description, images: [article.image] },
  };
}
export default async function InsightDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const article = getInsight(slug); if (!article) notFound();
  const calculatorLink = calculatorLinkForInsight(slug, article.related);
  const practice = workflowExamples[slug];
  const worksheet = insightWorksheets[slug];
  const commercialOwner = commercialOwnerForInsight(article);
  const refreshed = slug === 'track-every-active-property-media-job';
  const visibleUpdateDate = modifiedDateFor(article);
  const visibleUpdateLabel = visibleUpdateDate ? publicationLabel(visibleUpdateDate) : undefined;
  const articleUrl = `${siteUrl()}/insights/${slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: new URL(article.image, siteUrl()).href,
    mainEntityOfPage: articleUrl,
    publisher: { '@type': 'Organization', name: 'PhotoTrackly', url: siteUrl() },
    author: { '@type': 'Organization', name: 'PhotoTrackly editorial', url: `${siteUrl()}/about#editorial` },
    datePublished: article.publishedAt,
    ...(visibleUpdateDate ? { dateModified: visibleUpdateDate } : {}),
    ...(article.sources?.length ? { citation: article.sources.map(source => source.url) } : {}),
  };
  return <div className="pl reference-site"><Navigation /><main id="main" className="seo-main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }} />
    <div className="seo-wrap seo-breadcrumb"><Link href="/">PhotoTrackly</Link><span aria-hidden="true">/</span><Link href="/insights">Insights</Link><span aria-hidden="true">/</span><span>{article.title}</span></div>
    <article className="seo-wrap in-article"><header><p className="rf-eyebrow">{article.category.toUpperCase()} · {article.readingMinutes} MIN READ</p><h1>{article.title}</h1><p className="in-byline"><Link href="/about#editorial">PhotoTrackly editorial</Link>{article.publishedAt && <> · Published <time dateTime={article.publishedAt}>{publicationLabel(article.publishedAt)}</time></>}{visibleUpdateDate && <> · Updated <time dateTime={visibleUpdateDate}>{visibleUpdateLabel}</time></>}</p><p className="seo-intro">{article.intro}</p></header>
      <figure className="in-hero-image"><Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 900px) 100vw, 900px" priority /><figcaption>AI-generated illustration of a property media workflow</figcaption></figure>
      <section className="in-answer" aria-label="Quick answer"><p className="rf-eyebrow">QUICK ANSWER</p><p>{article.answer}</p></section>
      {practice && <figure className="in-workflow-practice" aria-label="Illustrative job workflow example">
        <p className="rf-eyebrow">WORKED OPERATING EXAMPLE</p>
        <h2>{practice.title}</h2>
        <p>{practice.scenario}</p>
        <ol className="in-practice-steps">{practice.checkpoints.map(step => <li key={step.stage}><h3>{step.stage}</h3><p><strong>Owner:</strong> {step.owner}</p><p><strong>Signal:</strong> {step.signal}</p><p><strong>Next action:</strong> {step.nextAction}</p><p><strong>Proof of completion:</strong> {step.evidence}</p></li>)}</ol>
        <figcaption><strong>Decision rule:</strong> {practice.decisionRule} This is fictional sample data, not an observed studio, case study, or PhotoTrackly product screenshot. <a href={`/worksheets/${practice.worksheet}.csv`} download>{practice.worksheetLabel} (CSV)</a> or <a href={`/worksheets/${practice.worksheet}-example.csv`} download>study the fictional filled-in version (CSV)</a>.</figcaption>
      </figure>}
      {article.sections.map(section => <section className="in-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}{section.table && <div className="in-table-scroll"><table><thead><tr>{section.table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => column === 0 ? <th scope="row" key={column}>{cell}</th> : <td key={column}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>)}
      {article.vendorEvidence?.length ? <aside className="resource-takeaway vendor-evidence" aria-label="Vendor documentation and test questions">
        <h2>What vendor documentation shows — and what to verify</h2>
        <p>Checked against publicly available vendor material on October 12, 2026. These are vendor-published descriptions, not independent demonstrations or an endorsement. Availability may vary by product tier or change over time.</p>
        <div className="in-table-scroll"><table>
          <caption>Evidence-led real estate media software evaluation</caption>
          <thead><tr><th scope="col">Vendor</th><th scope="col">Documented workflow</th><th scope="col">Question for a real product demo</th></tr></thead>
          <tbody>{article.vendorEvidence.map(item => <tr key={item.vendor}><th scope="row"><a href={item.sourceUrl} rel="noopener noreferrer">{item.vendor}</a></th><td>{item.publishedCapability}</td><td>{item.testQuestion}</td></tr>)}</tbody>
        </table></div>
        <p>For PhotoTrackly, use the personalized demo to distinguish demonstrated behavior from intended first-release scope; a demo is not production availability.</p>
      </aside> : null}
      {worksheet && <aside className="resource-takeaway"><h2>Use the worksheet</h2><p>Download a starting worksheet for the process in this guide. Open the CSV in your spreadsheet app, adapt it to your team, and keep private job information in your own storage. These are operating templates, not PhotoTrackly product exports.</p><a href={`/worksheets/${worksheet.file}.csv`} download>{worksheet.label} (CSV)</a></aside>}
      {article.sources?.length ? <aside className="resource-takeaway" aria-label="Sources and further reading"><h2>Sources and further reading</h2><p>The links below are primary vendor materials, checked for this guide{refreshed ? ' in December 2026' : ' against the recorded editorial sources'}. They describe vendor-published capabilities, not independently tested performance. PhotoTrackly is in development.</p><ul>{article.sources.map(source => <li key={source.url}><a href={source.url} rel="noopener noreferrer">{source.label}</a></li>)}</ul></aside> : null}
      <aside className="resource-takeaway"><h2>Takeaway</h2><p>{article.closing}</p></aside>
      <div className="in-related"><h2>Continue with a practical tool</h2>{(calculatorLink ? [calculatorLink, ...article.related] : article.related).map(link => <Link key={link.href} href={link.href}>{link.label}<span aria-hidden="true">↗</span></Link>)}</div>
    </article>
    <section className="seo-wrap in-more"><p className="rf-eyebrow">MORE FROM PHOTOTRACKLY</p><h2>Keep exploring</h2>
      <p><Link href={`/insights#${topicFor(article)?.id || "operations"}`}>Browse this topic</Link> · <Link href="/insights">All insights</Link> · <Link href="/resources">Free property-media templates</Link></p>
      {slug === "property-media-editing-queue" && <p>For the full job handoff, use the <Link href="/resources/shoot-to-delivery-checklist">free shoot-to-delivery checklist</Link> alongside your editing queue.</p>}
      {commercialOwner && <p>Considering a connected workflow for your team? <Link href={commercialOwner.href} data-track="article_cta_click" data-location="article_commercial">Explore {commercialOwner.label}</Link>. PhotoTrackly is in development, not available as production software today.</p>}<div>{relatedInsights(article).map(other => <Link key={other.slug} href={`/insights/${other.slug}`}>{other.title}<span aria-hidden="true">↗</span></Link>)}</div></section>
    <section className="seo-signup" id="early-access"><div className="seo-wrap seo-signup-grid"><div><p className="rf-eyebrow">BOOK A DEMO</p><h2>Explore a connected workflow for your studio.</h2><p>Bring your current property-media workflow to a personalized PhotoTrackly demo. Product development is ongoing; confirm which capabilities can be demonstrated. If you prefer to talk later, request a callback.</p><a className="rf-button" href={DEMO_BOOKING_URL} data-track="demo_cta_click" data-location="article_demo">Book a demo <span aria-hidden="true">↗</span></a></div><LeadForm variant="footer" /></div></section>
  </main><footer><div className="seo-wrap rf-foot-inner"><Wordmark /><p>Property media work, connected.</p><div className="rf-footer-links"><Link href="/insights">Insights</Link><Link href="/resources">Resources</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/build-notes">Build notes</Link><Link href="/privacy">Privacy</Link><CookieSettingsButton /></div></div></footer><AnalyticsConsent /></div>;
}

