import { CAPACITY_PLANNER_PATH, CAPACITY_PLANNER_TITLE } from './studio-capacity';
import { studioCalculators } from './studio-calculators';
import { DEMO_BOOKING_URL } from './conversion-messaging';

export const calculatorIds = ['capacity', 'profit', 'pricing'] as const;
export type CalculatorId = typeof calculatorIds[number];
export const calculatorLinks: Record<CalculatorId, { href: string; label: string }> = {
  capacity: { href: CAPACITY_PLANNER_PATH, label: CAPACITY_PLANNER_TITLE },
  profit: { href: studioCalculators[0].path, label: studioCalculators[0].title },
  pricing: { href: studioCalculators[1].path, label: studioCalculators[1].title },
};

export function parseCalculatorId(value: unknown): CalculatorId | undefined {
  return calculatorIds.find(id => id === value);
}

export function calculatorContactId(url: URL): CalculatorId | undefined {
  if (url.pathname !== '/contact' && url.pathname !== '/contact/') return undefined;
  return parseCalculatorId(url.searchParams.get('pt_calculator'));
}

export const calculatorLocation = (id: CalculatorId) => `calculator_${id}`;

export function calculatorDemoHref(id: CalculatorId): string {
  const url = new URL(DEMO_BOOKING_URL);
  // These describe the website-to-Calendly handoff, not the original acquisition channel.
  url.searchParams.set('utm_source', 'phototrackly');
  url.searchParams.set('utm_medium', 'website');
  url.searchParams.set('utm_campaign', 'calculator_demo');
  url.searchParams.set('utm_content', calculatorLocation(id));
  return url.href;
}

const insightCalculator: Readonly<Record<string, CalculatorId>> = {
  'schedule-multiple-property-photographers': 'capacity',
  'prevent-double-booked-photographers': 'capacity',
  'photographer-daily-shoot-capacity': 'capacity',
  'balance-photographer-editor-weekly-capacity': 'capacity',
  'real-estate-photography-job-profitability': 'profit',
  'real-estate-photography-software-pricing-models': 'pricing',
};

export function calculatorLinkForInsight(slug: string, existing: readonly { href: string; label: string }[]) {
  const id = Object.hasOwn(insightCalculator, slug) ? insightCalculator[slug] : undefined;
  const link = id ? calculatorLinks[id] : undefined;
  return link && !existing.some(item => item.href === link.href) ? link : undefined;
}

export const calculatorByBuyerPage: Readonly<Record<string, CalculatorId>> = {
  'real-estate-photography-business-software': 'pricing',
  'real-estate-photography-workflow-software': 'profit',
  'real-estate-photography-scheduling-software': 'capacity',
  'real-estate-media-production-management': 'capacity',
};
