import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

const privatePaths = ['/workspace/', '/delivery/', '/api/'];

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === 'preview') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: privatePaths },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: privatePaths },
      { userAgent: 'Claude-SearchBot', allow: '/', disallow: privatePaths },
      { userAgent: 'Google-Extended', allow: '/', disallow: privatePaths },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
