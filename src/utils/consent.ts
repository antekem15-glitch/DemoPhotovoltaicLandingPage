// src/utils/consent.ts
export interface ConsentDecision {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = 'eg_cookie_consent_ie_v1';

export function getSavedConsent(): ConsentDecision | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ConsentDecision) : null;
  } catch {
    return null;
  }
}

export function applyConsentDecision(input: {
  analytics: boolean;
  marketing: boolean;
}): ConsentDecision {
  const payload: ConsentDecision = {
    necessary: true,
    analytics: Boolean(input.analytics),
    marketing: Boolean(input.marketing),
    updatedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: payload.analytics ? 'granted' : 'denied',
      ad_storage: payload.marketing ? 'granted' : 'denied',
      ad_user_data: payload.marketing ? 'granted' : 'denied',
      ad_personalization: payload.marketing ? 'granted' : 'denied'
    });
  }

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({
      event: 'consent_preferences_updated',
      consent_analytics: payload.analytics,
      consent_marketing: payload.marketing
    });
  }

  return payload;
}

export function pushConsentGatedEvent(
  eventName: string,
  eventParams: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  const consent = getSavedConsent();
  if (!consent || (!consent.analytics && !consent.marketing)) {
    return;
  }
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: eventName,
    ...eventParams
  });
}