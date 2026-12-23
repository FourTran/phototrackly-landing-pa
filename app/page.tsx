import type { Metadata } from 'next';
import Landing from '@/components/marketing/landing';
import { siteUrl } from '@/lib/site';

const siteOrigin = siteUrl();
const homepageUrl = `${siteOrigin}/`;

export const metadata: Metadata = {
  title: { absolute: 'PhotoTrackly — Property Media Operations for Growing Studios' },
  description: 'Planned real estate photography workflow software for US and Australian studios. Coordinate shoot, editing and delivery handoffs. Book a personalized demo.',
  alternates: { canonical: homepageUrl },
  openGraph: {
    title: 'PhotoTrackly — Property Media Operations for Growing Studios',
    url: homepageUrl,
  },
  twitter: { title: 'PhotoTrackly — Property Media Operations for Growing Studios' },
};

export default function HomePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteOrigin}/#organization`,
        name: 'PhotoTrackly',
        alternateName: 'photoTrackly',
        url: homepageUrl,
        logo: `${siteOrigin}/icon.svg`,
        description: 'PhotoTrackly is developing a connected shoot-to-delivery workspace for real estate photography and property media teams in the United States and Australia.',
        areaServed: ['US', 'AU'],
        knowsAbout: [
          'Real Estate Photography Workflow',
          'Property Media Operations',
          'Photo Editing Handoff',
          'Client Gallery Delivery',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteOrigin}/#website`,
        name: 'PhotoTrackly',
        url: homepageUrl,
        publisher: { '@id': `${siteOrigin}/#organization` },
      },
    ],
  };

  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><Landing /></>;
}
