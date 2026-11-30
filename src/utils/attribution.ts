// src/utils/attribution.ts
export type ChannelCategory =
  | 'cold_paid'
  | 'high_intent_search'
  | 'warm_outreach_qr'
  | 'organic_direct';

export interface AttributionPayload {
  landing_url?: string;
  referrer?: string;
  first_seen_at?: string;
  channel_category?: ChannelCategory;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  li_fat_id?: string;
  msclkid?: string;
}

const STORAGE_KEY = 'eg_funnel_attribution_v1';

const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
  'li_fat_id',
  'msclkid'
] as const;

export function classifyChannel(attr: AttributionPayload): ChannelCategory {
  const medium = (attr.utm_medium ?? '').toLowerCase();
  const source = (attr.utm_source ?? '').toLowerCase();

  if (
    attr.fbclid ||
    medium.includes('paid_social') ||
    source.includes('meta') ||
    source.includes('facebook')
  ) {
    return 'cold_paid';
  }
  if (attr.gclid || attr.msclkid || medium === 'cpc' || medium === 'ppc') {
    return 'high_intent_search';
  }
  if (
    attr.li_fat_id ||
    medium.includes('email') ||
    medium.includes('outreach') ||
    medium.includes('qr')
  ) {
    return 'warm_outreach_qr';
  }
  return 'organic_direct';
}

export function captureAttribution(): AttributionPayload {
  if (typeof window === 'undefined') return {};

  let existing: AttributionPayload = {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) existing = JSON.parse(raw) as AttributionPayload;
  } catch {
    existing = {};
  }

  const params = new URLSearchParams(window.location.search);
  const fresh: Record<string, string> = {};

  for (const key of TRACKED_PARAMS) {
    const val = params.get(key);
    if (val) fresh[key] = val.slice(0, 255);
  }

  const merged: AttributionPayload = {
    landing_url: existing.landing_url ?? window.location.href,
    referrer: existing.referrer ?? (document.referrer || 'direct'),
    first_seen_at: existing.first_seen_at ?? new Date().toISOString(),
    ...existing,
    ...fresh
  };

  merged.channel_category = classifyChannel(merged);

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota errors
  }

  return merged;
}