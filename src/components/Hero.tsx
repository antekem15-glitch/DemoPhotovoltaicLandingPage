import { useState, type FormEvent } from 'react';
import { ShieldCheck, Phone, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { COMPANY_INFO, type OfferVariant } from '../config/offerVariants';

interface HeroProps {
  variant: OfferVariant;
  onStartFunnel: (eircode?: string) => void;
}

export default function Hero({ variant, onStartFunnel }: HeroProps) {
  const [eircodeInput, setEircodeInput] = useState('');
  const [eircodeError, setEircodeError] = useState('');

  const handleQuickStart = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = eircodeInput.trim().toUpperCase();
    if (cleaned && !/^[A-Z0-9]{3}\s?[A-Z0-9]{4}$/.test(cleaned)) {
      setEircodeError(
        'Please enter a valid 7-character Eircode (e.g. D12 X8P4) or leave blank.'
      );
      return;
    }
    setEircodeError('');
    onStartFunnel(cleaned);
  };

  return (
    <header className="bg-slate-900 text-white border-b-2 border-slate-800">
      {/* Strictly Isolated Conversion Header: NO Navigation Menu */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 bg-emerald-600 border-2 border-emerald-400 flex items-center justify-center font-extrabold text-slate-950 text-lg tracking-tighter select-none"
            aria-hidden="true"
          >
            EG
          </div>
          <div>
            <span className="block font-extrabold text-lg tracking-tight text-white">
              {COMPANY_INFO.brandName}
            </span>
            <span className="block text-xs text-slate-300 font-medium">
              {COMPANY_INFO.authoritySubline}
            </span>
          </div>
        </div>

        {/* Above-the-Fold Trust & Mobile Click-to-Call */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>SEAI Reg: {COMPANY_INFO.seaiRegNumber}</span>
          </div>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-4 bg-slate-800 hover:bg-slate-700 border-2 border-slate-600 text-white font-bold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            aria-label={`Call our Dublin engineering desk at ${COMPANY_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Modular Industrial Bento Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="inline-block bg-emerald-950 border border-emerald-600 text-emerald-300 text-xs font-bold tracking-wider uppercase px-3 py-1 mb-5">
                {variant.eyebrow}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white mb-5">
                {variant.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-7 max-w-2xl">
                {variant.subheadline}
              </p>
            </div>

            <form
              onSubmit={handleQuickStart}
              className="bg-slate-800 border-2 border-slate-600 p-4 sm:p-5"
              noValidate
            >
              <label
                htmlFor="hero-eircode"
                className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
              >
                Step 1 Trigger · Enter Your Eircode (Optional for Instant Roof Check)
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <MapPin
                    className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-eircode"
                    type="text"
                    maxLength={8}
                    value={eircodeInput}
                    onChange={(e) => setEircodeInput(e.target.value)}
                    placeholder="e.g. D12 X8P4"
                    className="w-full min-h-[56px] pl-11 pr-4 bg-white text-slate-950 font-bold uppercase placeholder:normal-case placeholder:font-normal placeholder:text-slate-500 border-2 border-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[56px] px-6 bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-base tracking-tight flex items-center justify-center gap-2 border-2 border-orange-400 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{variant.ctaText}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
              </div>

              {eircodeError && (
                <p role="alert" className="mt-2 text-xs font-semibold text-amber-300">
                  {eircodeError}
                </p>
              )}

              <p className="mt-3 text-xs sm:text-sm text-slate-300 font-medium">
                {variant.ctaMicroCopy}
              </p>
            </form>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="bg-slate-800/90 border-2 border-slate-700 p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Verified Contractor Credentials
                </span>
                <span className="text-xs font-mono text-slate-400">IE-COMPLIANT</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-100">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>SEAI Registered Contractor</strong> ({COMPANY_INFO.seaiRegNumber}) — Individual &amp; One-Stop-Shop grant pathways
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Safe Electric (RECI)</strong> certified electrical &amp; battery storage commissioning ({COMPANY_INFO.safeElectricId})
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>ESB Networks NC6 Form</strong> filed before installation day
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>{COMPANY_INFO.liabilityInsurance}</strong> cover
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-emerald-950/70 border-2 border-emerald-700 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">
                Service Guarantee
              </p>
              <p className="text-lg font-extrabold text-white mb-1">
                {COMPANY_INFO.turnaroundGuarantee}
              </p>
              <p className="text-xs text-slate-200 leading-relaxed">
                Includes satellite LiDAR roof layout, shading loss calculation, and a line-by-line fixed price valid for 90 days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}