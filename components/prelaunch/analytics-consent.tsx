'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { isPublicMarketingPath, isProductionAnalyticsHost, readAnalyticsChoice, saveAnalyticsChoice, subscribeAnalyticsChoice, type AnalyticsChoice } from '@/lib/analytics';

const OPEN_SETTINGS = 'phototrackly:open-analytics-settings';

// Legacy call sites keep their existing footer controls. Only the root renders a prompt.
export function CookieSettingsButton() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}>Cookie settings</button>;
}
export default function AnalyticsConsent() { return null; }

export function GlobalAnalyticsConsent({ publicPaths }: { publicPaths: readonly string[] }) {
  const pathname = usePathname();
  const allowed = useMemo(() => new Set(publicPaths), [publicPaths]);
  const choice = useSyncExternalStore(subscribeAnalyticsChoice, readAnalyticsChoice, (): AnalyticsChoice => 'unset');
  const [requested, setRequested] = useState(false);
  const [production, setProduction] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setProduction(isProductionAnalyticsHost(window.location.hostname)));
    const open = () => setRequested(true);
    window.addEventListener(OPEN_SETTINGS, open);
    return () => { cancelAnimationFrame(frame); window.removeEventListener(OPEN_SETTINGS, open); };
  }, []);
  if (!production || !isPublicMarketingPath(pathname || '', allowed)) return null;
  function choose(value: 'accepted' | 'declined') {
    saveAnalyticsChoice(value);
    setRequested(false);
  }
  return <>
    {choice !== 'unset' && !requested && <div style={{ padding: '12px 20px', textAlign: 'center', fontSize: 13 }}><CookieSettingsButton /></div>}
    {(choice === 'unset' || requested) && <aside aria-label="Optional analytics preferences" style={{ padding: '16px 20px', background: '#f5f7f4', color: '#18342d', borderTop: '1px solid #cbd5ce' }}>
      <p><strong>Optional analytics</strong></p>
      <p>Allow Google Analytics to help us understand site visits and improve PhotoTrackly. You can decline and still book a demo or request a callback. <Link href="/privacy">Privacy notice</Link>.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <button type="button" onClick={() => choose('accepted')}>Accept analytics</button>
        <button type="button" onClick={() => choose('declined')}>Decline analytics</button>
      </div>
    </aside>}
  </>;
}
