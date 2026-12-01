import { useState, type FormEvent } from 'react';
import { ShieldCheck, Phone, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import type { OfferVariant, PresetConfig } from '../config/offerVariants';

interface HeroProps {
  preset: PresetConfig;
  variant: OfferVariant;
  onStartFunnel: (eircode?: string) => void;
}

export default function Hero({ preset, variant, onStartFunnel }: HeroProps) {
  const [eircodeInput, setEircodeInput] = useState('');
  const [eircodeError, setEircodeError] = useState('');
  const isEditorial = preset.archetype === 'editorial-calm';

  const handleQuickStart = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = eircodeInput.trim().toUpperCase();
    const regex = new RegExp(preset.hero.eircodeRegexSource);
    if (cleaned && !regex.test(cleaned)) {
      setEircodeError(preset.hero.eircodeError);
      return;
    }
    setEircodeError('');
    onStartFunnel(cleaned);
  };

  const initials = preset.company.brandName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <header
      style={{ backgroundColor: 'var(--theme-primary)' }}
      className="text-white border-b-2 border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/15">
        <div className="flex items-center gap-3">
          <div
            style={{ backgroundColor: 'var(--theme-secondary)' }}
            className={`w-10 h-10 border-2 border-white/40 flex items-center justify-center font-extrabold text-white text-lg tracking-tighter select-none ${
              isEditorial ? 'rounded-xl' : ''
            }`}
            aria-hidden="true"
          >
            {initials}
          </div>
          <div>
            <span className="block font-extrabold text-lg tracking-tight text-white">
              {preset.company.brandName}
            </span>
            <span className="block text-xs text-slate-200 font-medium">
              {preset.company.authoritySubline}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 text-xs font-semibold text-emerald-300 ${
              isEditorial ? 'rounded-xl' : ''
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{preset.company.seaiRegNumber}</span>
          </div>
          <a
            href={preset.company.phoneHref}
            className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-4 bg-white/10 hover:bg-white/20 border-2 border-white/30 text-white font-bold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isEditorial ? 'rounded-xl' : ''
            }`}
            aria-label={`${preset.hero.callAriaPrefix} ${preset.company.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
            <span>{preset.company.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <div className={`max-w-6xl mx-auto px-4 sm:px-6 ${isEditorial ? 'py-14 lg:py-20' : 'py-10 lg:py-14'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p
                className={`inline-block bg-black/30 border border-emerald-400/60 text-emerald-200 text-xs font-bold tracking-wider uppercase px-3 py-1 mb-5 ${
                  isEditorial ? 'rounded-full' : ''
                }`}
              >
                {variant.eyebrow}
              </p>

              <h1
                className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.14] text-white mb-5 ${
                  isEditorial ? 'font-serif' : ''
                }`}
              >
                {variant.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed mb-7 max-w-2xl">
                {variant.subheadline}
              </p>
            </div>

            <form
              onSubmit={handleQuickStart}
              className={`bg-black/25 border-2 border-white/25 p-4 sm:p-5 ${
                isEditorial ? 'rounded-2xl' : ''
              }`}
              noValidate
            >
              <label
                htmlFor="hero-eircode"
                className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-2"
              >
                {preset.hero.eircodeLabel}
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
                    maxLength={preset.hero.eircodeMaxLength}
                    value={eircodeInput}
                    onChange={(e) => setEircodeInput(e.target.value)}
                    placeholder={preset.hero.eircodePlaceholder}
                    className={`w-full min-h-[56px] pl-11 pr-4 bg-white text-slate-950 font-bold uppercase placeholder:normal-case placeholder:font-normal placeholder:text-slate-500 border-2 border-slate-900 focus:outline-none focus:ring-2 focus:ring-white ${
                      isEditorial ? 'rounded-xl' : ''
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                  className={`min-h-[56px] px-6 hover:opacity-95 text-white font-extrabold text-base tracking-tight flex items-center justify-center gap-2 border-2 border-white/50 transition-opacity cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isEditorial ? 'rounded-xl' : ''
                  }`}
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

              <p className="mt-3 text-xs sm:text-sm text-slate-200 font-medium">
                {variant.ctaMicroCopy}
              </p>
            </form>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div
              className={`bg-black/25 border-2 border-white/20 p-5 flex flex-col justify-between ${
                isEditorial ? 'rounded-2xl' : ''
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  {preset.hero.credentialsTitle}
                </span>
                <span className="text-xs font-mono text-slate-300">
                  {preset.hero.credentialsBadge}
                </span>
              </div>
              <ul className="space-y-3 text-sm text-slate-100">
                {preset.hero.credentialsList.map((item) => (
                  <li key={item.bold} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>{item.bold}</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{ backgroundColor: 'var(--theme-secondary)' }}
              className={`border-2 border-white/30 p-5 ${isEditorial ? 'rounded-2xl' : ''}`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-white/90 mb-1">
                {preset.hero.guaranteeLabel}
              </p>
              <p className="text-lg font-extrabold text-white mb-1">
                {preset.company.turnaroundGuarantee}
              </p>
              <p className="text-xs text-white/95 leading-relaxed">
                {preset.hero.guaranteeDetail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
