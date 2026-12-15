'use client';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { isInternalQaSession } from '@/lib/analytics';
import { filterVercelTelemetry, publicTelemetryUrl, safeTelemetryReferrer } from '@/lib/vercel-telemetry-privacy';

export default function VercelTelemetry({ publicPaths }: { publicPaths: readonly string[] }) {
  const pathname = usePathname();
  const allowed = useMemo(() => new Set(publicPaths), [publicPaths]);
  const [eligiblePath, setEligiblePath] = useState<string | null>(null);
  // SDK scripts may survive navigation; check current and event paths at send time.
  const beforeSend = useCallback(<T extends { url: string }>(event: T): T | null => {
    try {
      return filterVercelTelemetry(event, window.location.href, document.referrer, isInternalQaSession(), allowed);
    } catch { return null; }
  }, [allowed]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const eligible = !isInternalQaSession()
        && publicTelemetryUrl(window.location.href, window.location.origin, allowed) !== null
        && safeTelemetryReferrer(document.referrer, window.location.origin, allowed);
      setEligiblePath(eligible ? pathname : null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, allowed]);

  if (!pathname || eligiblePath !== pathname) return null;
  return <><Analytics beforeSend={beforeSend} /><SpeedInsights beforeSend={beforeSend} /></>;
}
