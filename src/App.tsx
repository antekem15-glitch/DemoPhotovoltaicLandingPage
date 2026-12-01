import { useState, useEffect, lazy, Suspense } from 'react';
import { resolveActivePreset, resolveActiveVariant } from './config/offerVariants';
import { captureAttribution, type AttributionPayload } from './utils/attribution';
import Hero from './components/Hero';
import ProofMatrix from './components/ProofMatrix';
import OfferStack from './components/OfferStack';
import MultiStepFunnel, { type FunnelSubmissionResult } from './components/MultiStepFunnel';
import ThankYouView from './components/ThankYouView';
import CookieBanner from './components/CookieBanner';
import LegalFooter from './components/LegalFooter';
import FunnelErrorBoundary from './components/FunnelErrorBoundary';

const LegalNoticePage = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.LegalNoticePage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);

export default function App() {
  const [preset] = useState(() => resolveActivePreset());
  const [variant] = useState(() => resolveActiveVariant(preset));
  const [attribution, setAttribution] = useState<AttributionPayload>({});
  const [prefilledEircode, setPrefilledEircode] = useState('');
  const [submission, setSubmission] = useState<FunnelSubmissionResult | null>(null);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

  useEffect(() => {
    setAttribution(captureAttribution());
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = preset.lang;
    root.style.setProperty('--theme-primary', preset.theme.primary);
    root.style.setProperty('--theme-secondary', preset.theme.secondary);
    root.style.setProperty('--theme-accent', preset.theme.accent);
    root.style.setProperty('--theme-accent-hover', preset.theme.accentHover);
    root.style.setProperty('--theme-bg', preset.theme.bg);
  }, [preset]);

  if (pathname === '/legal-notice') {
    return (
      <Suspense fallback={<div className="p-8 text-sm">Loading...</div>}>
        <LegalNoticePage preset={preset} />
      </Suspense>
    );
  }

  if (pathname === '/privacy-policy') {
    return (
      <Suspense fallback={<div className="p-8 text-sm">Loading...</div>}>
        <PrivacyPolicyPage preset={preset} />
      </Suspense>
    );
  }

  const scrollToFunnel = (eircode = '') => {
    if (eircode) setPrefilledEircode(eircode);
    const el = document.getElementById('eligibility-funnel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      style={{ backgroundColor: 'var(--theme-bg)' }}
      className="min-h-screen flex flex-col text-slate-900"
    >
      {!submission ? (
        <>
          <Hero preset={preset} variant={variant} onStartFunnel={scrollToFunnel} />
          <main className="flex-1">
            <ProofMatrix preset={preset} />
            <FunnelErrorBoundary preset={preset}>
              <MultiStepFunnel
                preset={preset}
                initialEircode={prefilledEircode}
                variant={variant}
                attribution={attribution}
                onComplete={(data) => {
                  setSubmission(data);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </FunnelErrorBoundary>
            <OfferStack preset={preset} onJumpToFunnel={() => scrollToFunnel()} />
          </main>
        </>
      ) : (
        <ThankYouView preset={preset} submission={submission} />
      )}

      <LegalFooter preset={preset} onOpenCookieSettings={() => setCookieModalOpen(true)} />

      <CookieBanner
        preset={preset}
        forceOpen={cookieModalOpen}
        onClose={() => setCookieModalOpen(false)}
      />
    </div>
  );
}
