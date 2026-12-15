'use client';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  GA_MEASUREMENT_ID, isInternalQaSession, isProductionAnalyticsHost,
  isPublicMarketingPath, registerAnalyticsPublicPaths, track, hasAnalyticsConsent, subscribeAnalyticsChoice, readAnalyticsChoice, applyGoogleAnalyticsDisabled,
} from '@/lib/analytics';
import { sanitizedAnalyticsLocation } from '@/lib/campaign-attribution';

export default function GoogleAnalytics({ publicPaths }: { publicPaths: readonly string[] }) {
  const pathname = usePathname();
  const allowed = useMemo(() => new Set(publicPaths), [publicPaths]);
  const publicPage = isPublicMarketingPath(pathname || '', allowed);
  const [enabled, setEnabled] = useState(false);
  const choice = useSyncExternalStore(subscribeAnalyticsChoice, readAnalyticsChoice, () => 'unset' as const);
  const configured = useRef(false);
  const lastTrackedLocation = useRef('');

  const sendPageView = useCallback(() => {
    try {
      if (!hasAnalyticsConsent() || !publicPage || !isProductionAnalyticsHost(window.location.hostname)
        || !isPublicMarketingPath(window.location.pathname, allowed) || isInternalQaSession() || !window.gtag) return;
      const pageLocation = sanitizedAnalyticsLocation(window.location.href);
      if (pageLocation === lastTrackedLocation.current) return;
      window.gtag('event', 'page_view', {
        page_location: pageLocation,
        page_title: document.title,
      });
      lastTrackedLocation.current = pageLocation;
    } catch { /* Analytics must never block the site. */ }
  }, [publicPage, allowed]);

  useLayoutEffect(() => {
    registerAnalyticsPublicPaths(publicPaths);
    // Persist the explicit QA flag even on non-production hosts.
    const qa = isInternalQaSession();
    applyGoogleAnalyticsDisabled();
    const frame = requestAnimationFrame(() => {
      setEnabled(choice === 'accepted' && publicPage && !qa && isProductionAnalyticsHost(window.location.hostname)
        && isPublicMarketingPath(window.location.pathname, allowed));
    });
    return () => cancelAnimationFrame(frame);
  }, [publicPage, pathname, choice, publicPaths, allowed]);

  useEffect(() => {
    const click = (event: MouseEvent) => {
      const el = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-track]') : null;
      if (el?.dataset.track === 'demo_cta_click') track('demo_cta_click', { location: el.dataset.location });
      if (el?.dataset.track === 'cta_click') track('cta_click', { location: el.dataset.location });
      if (el?.dataset.track === 'early_access_cta_click') track('early_access_cta_click', { location: el.dataset.location });
      if (el?.dataset.track === 'article_cta_click') track('article_cta_click', { location: el.dataset.location });
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  useEffect(() => {
    if (configured.current && choice === 'accepted') sendPageView();
  }, [pathname, sendPageView, choice]);

  function init() {
    if (!enabled || !hasAnalyticsConsent() || !isProductionAnalyticsHost(window.location.hostname)
      || !isPublicMarketingPath(window.location.pathname, allowed) || isInternalQaSession() || configured.current) return;
    window.dataLayer = window.dataLayer || [];
    // eslint-disable-next-line prefer-rest-params
    window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: sanitizedAnalyticsLocation(location.href),
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    });
    configured.current = true;
    sendPageView();
  }

  return enabled && choice === 'accepted' && publicPage ? (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      strategy="afterInteractive"
      onReady={init}
    />
  ) : null;
}
