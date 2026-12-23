'use client';
import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { calculatorCallbackHref } from '@/lib/campaign-attribution';
import { calculatorContactId, calculatorDemoHref, calculatorLocation, type CalculatorId } from '@/lib/calculator-pathways';
import { DEMO_BOOKING_URL } from '@/lib/conversion-messaging';

// The server renders a usable, tagged fallback. After hydration preserve only
// approved campaign query values from the actual landing URL.
const subscribe = () => () => {};
const currentUrl = () => window.location.href;
const serverUrl = () => '';

export function CalculatorCallbackLink({ id }: { id: CalculatorId }) {
  const url = useSyncExternalStore(subscribe, currentUrl, serverUrl);
  return <Link href={calculatorCallbackHref(id, url || undefined)} data-track="cta_click" data-location={calculatorLocation(id) + '_callback'}>Request a callback</Link>;
}

export function InformationDemoLink() {
  const url = useSyncExternalStore(subscribe, currentUrl, serverUrl);
  const calculator = url ? calculatorContactId(new URL(url)) : undefined;
  return <a className="rf-button" href={calculator ? calculatorDemoHref(calculator) : DEMO_BOOKING_URL} data-track="demo_cta_click" data-location={calculator ? calculatorLocation(calculator) + '_contact_demo' : 'information_demo'}>Book a demo <span aria-hidden="true">↗</span></a>;
}
