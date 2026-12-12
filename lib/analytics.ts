export const GA_MEASUREMENT_ID = 'G-GJQ82ZDWL2';
export const ANALYTICS_CONSENT_KEY = 'phototrackly.analytics-consent.v1';
export const ANALYTICS_CONSENT_CHANGED = 'phototrackly:analytics-consent-changed';
export type AnalyticsChoice = 'accepted' | 'declined' | 'unset';

export function parseAnalyticsChoice(value: unknown): AnalyticsChoice {
  return value === 'accepted' || value === 'declined' ? value : 'unset';
}
export function readAnalyticsChoice(): AnalyticsChoice {
  try { return parseAnalyticsChoice(window.localStorage.getItem(ANALYTICS_CONSENT_KEY)); }
  catch { return 'unset'; }
}
export function hasAnalyticsConsent(): boolean {
  return readAnalyticsChoice() === 'accepted';
}
export function subscribeAnalyticsChoice(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === ANALYTICS_CONSENT_KEY || event.key === null) {
      applyGoogleAnalyticsDisabled();
      onChange();
    }
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(ANALYTICS_CONSENT_CHANGED, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(ANALYTICS_CONSENT_CHANGED, onChange);
  };
}
export function applyGoogleAnalyticsDisabled(): void {
  try { (window as Window & { 'ga-disable-G-GJQ82ZDWL2'?: boolean })['ga-disable-G-GJQ82ZDWL2'] = !hasAnalyticsConsent(); }
  catch { /* Fail closed: no script load without consent. */ }
}
export function saveAnalyticsChoice(choice: Exclude<AnalyticsChoice, 'unset'>): void {
  try { window.localStorage.setItem(ANALYTICS_CONSENT_KEY, choice); }
  catch { /* Without a stored acceptance, analytics remains disabled. */ }
  applyGoogleAnalyticsDisabled();
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_CHANGED));
}

const QA_SESSION_KEY = 'phototrackly.internal-analytics-qa.v1';

/** Never send local development, preview or unrecognized hostnames to production GA4. */
export function isProductionAnalyticsHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/\.$/, '');
  return host === 'phototrackly.com' || host === 'www.phototrackly.com';
}

/**
 * Only public marketing pages are measurable. Private registration preferences,
 * illustrative workspace routes and delivery previews must never be tracked.
 */
export function isPublicMarketingPath(pathname: string): boolean {
  if (!pathname.startsWith('/')) return false;
  const path = pathname.replace(/\/$/, '') || '/';
  if (path === '/' || ['/about', '/contact', '/build-notes', '/privacy',
    '/real-estate-photography-business-software',
    '/real-estate-photography-workflow-software',
    '/real-estate-photography-scheduling-software',
    '/real-estate-media-production-management',
  ].includes(path)) return true;
  return path === '/insights' || path.startsWith('/insights/')
    || path === '/resources' || path.startsWith('/resources/');
}

/** QA links suppress analytics for this browser tab; do not use for customer campaigns. */
export function isInternalQaSession(): boolean {
  try {
    if (new URL(window.location.href).searchParams.get('pt_qa') === '1') {
      sessionStorage.setItem(QA_SESSION_KEY, '1');
    }
    return sessionStorage.getItem(QA_SESSION_KEY) === '1';
  } catch {
    // If QA exclusion cannot be checked, do not send production analytics.
    return true;
  }
}


type EventName =
  | 'demo_cta_click'
  | 'cta_click'
  | 'early_access_cta_click'
  | 'article_cta_click'
  | 'early_access_form_start'
  | 'early_access_submit'
  | 'early_access_success'
  | 'generate_lead'
  | 'early_access_error'
  | 'sample_stage_view'
  | 'board_filter'
  | 'faq_open';
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; } }
export function track(event: EventName, params: { location?: string; stage?: string; category?: string; question?: string } = {}) {
  try {
    if (!hasAnalyticsConsent() || !isProductionAnalyticsHost(window.location.hostname) || !isPublicMarketingPath(window.location.pathname)
      || isInternalQaSession()) return;
    // Never pass form values, email, company, names, URLs, or free text to analytics.
    window.gtag?.('event', event, params);
  } catch { /* Analytics must never block registration or page controls. */ }
}