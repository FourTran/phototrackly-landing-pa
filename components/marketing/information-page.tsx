import { DEMO_BOOKING_URL } from '@/lib/conversion-messaging';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Navigation from '@/components/prelaunch/navigation';
import LeadForm from '@/components/prelaunch/lead-form';
import { Wordmark } from '@/components/prelaunch/primitives';
import './prelaunch.css';
import './seo-page.css';
import './insights.css';

export default function InformationPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return <div className="pl reference-site"><Navigation /><main id="main" className="seo-main">
    <article className="seo-wrap in-article"><h1>{title}</h1><p className="seo-intro">{intro}</p>{children}</article>
    <section id="early-access" className="seo-signup"><div className="seo-wrap seo-signup-grid"><div><h2>Explore PhotoTrackly with your team in mind.</h2><p>Book a personalized demo or request a callback. A demo does not guarantee production access.</p><a className="rf-button" href={DEMO_BOOKING_URL} data-track="demo_cta_click" data-location="information_demo">Book a demo <span aria-hidden="true">↗</span></a></div><LeadForm variant="footer" /></div></section>
  </main><footer><div className="seo-wrap rf-foot-inner"><Wordmark /><p>Property media work, connected.</p><div className="rf-footer-links"><Link href="/resources">Resources</Link><Link href="/insights">Insights</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/build-notes">Build notes</Link><Link href="/privacy">Privacy</Link></div></div></footer></div>;
}
