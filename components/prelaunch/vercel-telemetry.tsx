'use client';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { isInternalQaSession } from '@/lib/analytics';
import { filterVercelTelemetry, publicTelemetryUrl, safeTelemetryReferrer } from '@/lib/vercel-telemetry-privacy';

// Check current location at send time too: SDK scripts can survive client navigation.
function beforeSend<T extends { url: string }>(event: T): T | null {
  try {
    return filterVercelTelemetry(event, window.location.href, document.referrer, isInternalQaSession());
  } catch { return null; }
}

export default function VercelTelemetry() {
  const pathname = usePathname();
  const [eligiblePath, setEligiblePath] = useState<string | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const eligible = !isInternalQaSession()
        && publicTelemetryUrl(window.location.href, window.location.origin) !== null
        && safeTelemetryReferrer(document.referrer, window.location.origin);
      setEligiblePath(eligible ? pathname : null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  if (!pathname || eligiblePath !== pathname) return null;
  return <><Analytics beforeSend={beforeSend} /><SpeedInsights beforeSend={beforeSend} /></>;
}
