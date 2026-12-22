/* eslint-disable @next/next/no-page-custom-font -- App Router root layout: this stylesheet is global across all routes, with system-font fallbacks. */
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { DM_Sans, Manrope, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import VercelTelemetry from '@/components/prelaunch/vercel-telemetry';
import GoogleAnalytics from '@/components/prelaunch/google-analytics';
import { GlobalAnalyticsConsent } from '@/components/prelaunch/analytics-consent';
import '@/components/marketing/prelaunch.css';
import { siteUrl } from '@/lib/site';
import { insights } from '@/lib/insights';
import { resourceSlugs } from '@/lib/resources';
import { marketingPageSlugs } from '@/lib/marketing-pages';
import { CAPACITY_PLANNER_PATH } from '@/lib/studio-capacity';
import { studioCalculators } from '@/lib/studio-calculators';
import './globals.css';

// Self-host fonts at build time instead of blocking mobile rendering on a Google CSS request.
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  ...(process.env.VERCEL_ENV === 'preview' ? { robots: { index: false, follow: false } } : {}),
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  title: { default: 'PhotoTrackly — One tool for the whole property media job.', template: '%s | PhotoTrackly' },
  description: 'One planned workspace for property media orders, scheduling, assignments, files, editing, review, and delivery. For US and Australian teams. Book a personalized demo or request a callback.',
  openGraph: { type: 'website', siteName: 'PhotoTrackly', title: 'One tool for the whole property media job.', description: 'Fewer lost details. Clearer handoffs. One planned workspace for real estate photography and property media teams.' },
  twitter: { card: 'summary_large_image', title: 'PhotoTrackly — One tool for the whole property media job.' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f5f7f4' };

const telemetryPublicPaths = ['/', '/about', '/contact', '/build-notes', '/privacy', '/insights', '/resources', CAPACITY_PLANNER_PATH,
  ...marketingPageSlugs.map(slug => `/${slug}`),
  ...insights.map(article => `/insights/${article.slug}`),
  ...resourceSlugs.map(slug => `/resources/${slug}`),
  ...studioCalculators.map(tool => tool.path),
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${manrope.variable} ${jetBrainsMono.variable} ${plusJakartaSans.variable}`}>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <VercelTelemetry publicPaths={telemetryPublicPaths} />
        <GlobalAnalyticsConsent publicPaths={telemetryPublicPaths} />
        <GoogleAnalytics publicPaths={telemetryPublicPaths} />
      </body>
    </html>
  );
}
