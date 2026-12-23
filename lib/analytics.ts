import { sanitizedAnalyticsLocation } from './campaign-attribution';
import { calculatorLinks, calculatorLocation, type CalculatorId } from './calculator-pathways';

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
  try { (window as Window & { 'ga-disable-G-GJQ82ZDWL2'?: boolean })['ga-disable-G-GJQ82ZDWL2'] = !canTrackAnalytics(); }
  catch { /* Fail closed: no script load without eligibility. */ }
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

// Populated once by the root analytics component from the server's registered routes.
// No article bodies are shipped to client code. Before registration, deny all events.
let registeredPublicPaths: ReadonlySet<string> = new Set<string>();
export function registerAnalyticsPublicPaths(paths: readonly string[]): void {
  registeredPublicPaths = new Set(paths);
}

/** Only exact registered marketing paths qualify; permit one trailing slash. */
export function isPublicMarketingPath(pathname: string, publicPaths: ReadonlySet<string> = registeredPublicPaths): boolean {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)?)?\/?$/.test(pathname) || pathname.startsWith('//')) return false;
  const path = pathname.replace(/\/$/, '') || '/';
  return publicPaths.has(path);
}

export function canTrackAnalytics(): boolean {
  try {
    return hasAnalyticsConsent() && isProductionAnalyticsHost(window.location.hostname)
      && isPublicMarketingPath(window.location.pathname) && !isInternalQaSession();
  } catch { return false; }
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
  | 'calculator_engaged'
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
    if (!canTrackAnalytics() || !window.gtag) return false;
    // Explicit sanitized route context also works after client-side navigation.
    // Never pass input values, form details, raw URLs or free text to analytics.
    window.gtag('event', event, { ...params, page_location: sanitizedAnalyticsLocation(window.location.href) });
    return true;
  } catch { return false; /* Analytics must never block registration or page controls. */ }
}

// Called only after a user intentionally changes a numeric input and the full
// calculation is valid. Store a fixed per-tool marker, never a numeric value.
export function trackCalculatorEngagement(id: CalculatorId): void {
  try {
    if (!canTrackAnalytics() || window.location.pathname.replace(/\/$/, '') !== calculatorLinks[id].href) return;
    const key = 'phototrackly.calculator-engaged.v1.' + id;
    if (!window.gtag || sessionStorage.getItem(key) === '1') return;
    // Reserve before emission so a failed storage write cannot cause duplicate events.
    sessionStorage.setItem(key, '1');
    if (!track('calculator_engaged', { location: calculatorLocation(id) })) {
      sessionStorage.removeItem(key);
    }
  } catch { /* No tracking if browser storage or analytics is unavailable. */ }
}
