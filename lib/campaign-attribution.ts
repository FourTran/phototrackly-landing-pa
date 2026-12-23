import { calculatorContactId, calculatorLocation, type CalculatorId } from './calculator-pathways';

/**
 * Campaign attribution needs the original landing URL, but GA4 must never receive
 * arbitrary query strings (emails, withdrawal tokens or private form fields).
 * Keep only short, non-identifying marketing attribution values.
 */
const CAMPAIGN_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id',
  'gclid', 'msclkid', 'fbclid',
] as const;
const SAFE_CAMPAIGN_VALUE = /^[a-zA-Z0-9][a-zA-Z0-9._~-]{0,99}$/;

export function sanitizedAnalyticsLocation(rawUrl: string): string {
  const url = new URL(rawUrl);
  const campaign = new URLSearchParams();
  for (const key of CAMPAIGN_KEYS) {
    const value = url.searchParams.get(key);
    if (value && SAFE_CAMPAIGN_VALUE.test(value)) campaign.set(key, value);
  }
  const calculator = calculatorContactId(url);
  if (calculator) campaign.set('pt_calculator', calculator);
  const query = campaign.toString();
  return url.origin + url.pathname + (query ? `?${query}` : '');
}


// Preserve only validated campaign tags from the current calculator page. Do not
// introduce an internal UTM campaign or overwrite the visitor's acquisition source.
export function calculatorCallbackHref(id: CalculatorId, rawUrl?: string): string {
  const params = rawUrl ? new URL(sanitizedAnalyticsLocation(rawUrl)).searchParams : new URLSearchParams();
  params.set('pt_calculator', id);
  return '/contact?' + params.toString() + '#early-access';
}

// The existing live Google intake supports four UTM fields, not a separate
// calculator column. Use the calculator label only when utm_content is empty.
export function callbackCampaign(rawUrl: string) {
  const campaignUrl = new URL(sanitizedAnalyticsLocation(rawUrl));
  const calculator = calculatorContactId(campaignUrl);
  const campaign = {
    utm_source: campaignUrl.searchParams.get('utm_source') || '',
    utm_medium: campaignUrl.searchParams.get('utm_medium') || '',
    utm_campaign: campaignUrl.searchParams.get('utm_campaign') || '',
    utm_content: campaignUrl.searchParams.get('utm_content') || (calculator ? calculatorLocation(calculator) : ''),
  };
  return { campaign, calculator };
}
