import { useState, useEffect } from 'react';
import { getSavedConsent, applyConsentDecision } from '../utils/consent';
import { COMPANY_INFO } from '../config/offerVariants';

interface CookieBannerProps {
  forceOpen?: boolean;
  onClose?: () => void;
}

export default function CookieBanner({ forceOpen = false, onClose }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);
  const [showGranular, setShowGranular] = useState(false);
  const [analyticsChecked, setAnalyticsChecked] = useState(false);
  const [marketingChecked, setMarketingChecked] = useState(false);

  useEffect(() => {
    const existing = getSavedConsent();
    if (existing) {
      setAnalyticsChecked(existing.analytics);
      setMarketingChecked(existing.marketing);
      return;
    }

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
    };

    const timer = window.setTimeout(reveal, 4500);
    window.addEventListener('pointerdown', reveal, { once: true, passive: true });
    window.addEventListener('keydown', reveal, { once: true });
    window.addEventListener('scroll', reveal, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', reveal);
      window.removeEventListener('keydown', reveal);
      window.removeEventListener('scroll', reveal);
    };
  }, []);

  useEffect(() => {
    if (forceOpen) setVisible(true);
  }, [forceOpen]);

  if (!visible) return null;

  const handleDecision = (analytics: boolean, marketing: boolean) => {
    applyConsentDecision({ analytics, marketing });
    setVisible(false);
    if (onClose) onClose();
  };

  return (
    <aside
      aria-label="Cookie and Privacy Preferences"
      className="fixed bottom-0 inset-x-0 z-50 bg-slate-950 text-white border-t-2 border-emerald-500 p-4 sm:p-6 shadow-2xl"
    >
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-sm font-extrabold text-white mb-1">
            Cookie &amp; Privacy Settings (EU GDPR &amp; Irish ePrivacy Regulations)
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            {COMPANY_INFO.legalName} uses strictly necessary cookies to secure your assessment form and store your A/B test variant. With your explicit consent, we also use analytics and advertising measurement tags (Google Ads / Meta) to measure campaign performance. Read our{' '}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-emerald-400 font-semibold"
            >
              Privacy Policy
            </a>
            .
          </p>

          {showGranular && (
            <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap gap-6 text-xs">
              <label className="inline-flex items-center gap-2 text-slate-300">
                <input type="checkbox" checked disabled className="w-4 h-4" />
                <span>Strictly Necessary (Always Active)</span>
              </label>
              <label className="inline-flex items-center gap-2 text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={analyticsChecked}
                  onChange={(e) => setAnalyticsChecked(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500"
                />
                <span>Analytics Measurement</span>
              </label>
              <label className="inline-flex items-center gap-2 text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={marketingChecked}
                  onChange={(e) => setMarketingChecked(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500"
                />
                <span>Marketing Attribution</span>
              </label>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowGranular((prev) => !prev)}
            className="min-h-[48px] px-4 bg-transparent hover:bg-slate-800 text-slate-200 border border-slate-600 text-xs font-bold cursor-pointer"
          >
            {showGranular ? 'Hide Settings' : 'Customise'}
          </button>

          {showGranular && (
            <button
              type="button"
              onClick={() => handleDecision(analyticsChecked, marketingChecked)}
              className="min-h-[48px] px-5 bg-slate-800 hover:bg-slate-700 text-white border-2 border-white text-xs font-extrabold cursor-pointer"
            >
              Save Selection
            </button>
          )}

          <button
            type="button"
            onClick={() => handleDecision(false, false)}
            className="min-h-[48px] px-5 bg-slate-800 hover:bg-slate-700 text-white border-2 border-white text-xs font-extrabold cursor-pointer"
          >
            Reject All (Necessary Only)
          </button>

          <button
            type="button"
            onClick={() => handleDecision(true, true)}
            className="min-h-[48px] px-5 bg-slate-800 hover:bg-slate-700 text-white border-2 border-white text-xs font-extrabold cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
