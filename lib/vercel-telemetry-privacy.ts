import { isProductionAnalyticsHost, isPublicMarketingPath } from './analytics';

/** Keep only public marketing URLs. Do not forward any query or fragment. */
export function publicTelemetryUrl(raw: string, origin: string, publicPaths: ReadonlySet<string>): string | null {
  try {
    if (typeof raw !== 'string' || !raw || raw.trim() !== raw) return null;
    if (!raw.startsWith('/') && !raw.startsWith('https://')) return null;
    const url = new URL(raw, origin);
    if (url.origin !== origin || url.protocol !== 'https:' || url.username || url.password ||
        url.port || !isProductionAnalyticsHost(url.hostname)) return null;
    if (!isPublicMarketingPath(url.pathname, publicPaths)) return null;
    const path = url.pathname.replace(/\/$/, '') || '/';
    if (!publicPaths.has(path)) return null;
    // Only ordinary public article/resource slugs; reject encoded or nested paths.
    if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)?)?\/?$/.test(url.pathname)) return null;
    if (url.searchParams.get('pt_qa') === '1') return null;
    return url.origin + url.pathname;
  } catch { return null; }
}

/** SDKs may collect document.referrer independently. Fail closed for unsafe inputs. */
export function safeTelemetryReferrer(raw: string, origin: string, publicPaths: ReadonlySet<string>): boolean {
  if (raw === '') return true;
  try {
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
        url.search || url.hash) return false;
    if (url.origin === origin) return publicTelemetryUrl(raw, origin, publicPaths) !== null;
    return url.pathname === '/';
  } catch { return false; }
}

export function filterVercelTelemetry<T extends { url: string }>(
  event: T, currentUrl: string, referrer: string, qa: boolean, publicPaths: ReadonlySet<string>,
): T | null {
  try {
    if (qa) return null;
    const origin = new URL(currentUrl).origin;
    if (!publicTelemetryUrl(currentUrl, origin, publicPaths) || !safeTelemetryReferrer(referrer, origin, publicPaths)) return null;
    const url = publicTelemetryUrl(event.url, origin, publicPaths);
    if (!url) return null;
    // Web Analytics is for page views here, not custom payloads.
    if ('type' in event && event.type === 'event') return null;
    if ('referrer' in event && typeof event.referrer === 'string' &&
        !safeTelemetryReferrer(event.referrer, origin, publicPaths)) return null;
    // Normalize optional SDK route/referrer fields as well as the documented URL.
    return {
      ...event, url,
      ...('route' in event ? { route: new URL(url).pathname } : {}),
      ...('referrer' in event && typeof event.referrer === 'string' ? {
        referrer: event.referrer ? new URL(event.referrer).origin : '',
      } : {}),
    };
  } catch { return null; }
}
