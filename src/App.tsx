import { useState, useEffect, lazy, Suspense } from 'react';
import { resolveActiveVariant } from './config/offerVariants';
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
  const [variant] = useState(() => resolveActiveVariant());
  const [attribution, setAttribution] = useState<AttributionPayload>({});
  const [prefilledEircode, setPrefilledEircode] = useState('');
  const [submission, setSubmission] = useState<FunnelSubmissionResult | null>(null);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

  useEffect(() => {
    setAttribution(captureAttribution());
  }, []);

  if (pathname === '/legal-notice') {
    return (
      <Suspense fallback={<div className="p-8 text-sm">Loading Company Information...</div>}>
        <LegalNoticePage />
      </Suspense>
    );
  }

  if (pathname === '/privacy-policy') {
    return (
      <Suspense fallback={<div className="p-8 text-sm">Loading Privacy Policy...</div>}>
        <PrivacyPolicyPage />
      </Suspense>
    );
  }

  const scrollToFunnel = (eircode = '') => {
    if (eircode) setPrefilledEircode(eircode);
    const el = document.getElementById('eligibility-funnel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {!submission ? (
        <>
          <Hero variant={variant} onStartFunnel={scrollToFunnel} />
          <main className="flex-1">
            <ProofMatrix />
            <FunnelErrorBoundary>
              <MultiStepFunnel
                initialEircode={prefilledEircode}
                variant={variant}
                attribution={attribution}
                onComplete={(data) => {
                  setSubmission(data);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </FunnelErrorBoundary>
            <OfferStack onJumpToFunnel={() => scrollToFunnel()} />
          </main>
        </>
      ) : (
        <ThankYouView submission={submission} />
      )}

      <LegalFooter onOpenCookieSettings={() => setCookieModalOpen(true)} />

      <CookieBanner forceOpen={cookieModalOpen} onClose={() => setCookieModalOpen(false)} />
    </div>
  );
}