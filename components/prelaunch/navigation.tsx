'use client';
import Link from 'next/link';
import { DEMO_BOOKING_URL } from '@/lib/conversion-messaging';
import { useEffect, useRef, useState } from 'react';
import { Glyph, Wordmark } from './primitives';
const links = [['/#how', 'How it works'], ['/#features', 'What we’re building'], ['/resources', 'Resources'], ['/insights', 'Insights'], ['/#faq', 'FAQ']];
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape' && open) { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  return <><header className="rf-site-header"><Wordmark /><nav aria-label="Main navigation">{links.map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}<a className="rf-button rf-small" href={DEMO_BOOKING_URL} data-track="demo_cta_click" data-location="header">Book a demo<span aria-hidden="true">↗</span></a><button ref={trigger} type="button" className="rf-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="pl-mobile-nav" onClick={() => setOpen(!open)}><Glyph name={open ? 'close' : 'menu'} /></button></nav></header><nav id="pl-mobile-nav" className="rf-mobile-nav" aria-label="Mobile navigation" hidden={!open}>{links.map(([href,label]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">↗</span></Link>)}<a href={DEMO_BOOKING_URL} data-track="demo_cta_click" data-location="mobile_nav" onClick={() => setOpen(false)}>Book a demo<span aria-hidden="true">↗</span></a><Link href="/#early-access" onClick={() => setOpen(false)}>Request a callback<span aria-hidden="true">↗</span></Link></nav></>;
}
