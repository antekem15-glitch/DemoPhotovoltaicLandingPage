import { CheckSquare, AlertTriangle, ArrowDown } from 'lucide-react';
import type { PresetConfig } from '../config/offerVariants';

interface OfferStackProps {
  preset: PresetConfig;
  onJumpToFunnel: () => void;
}

export default function OfferStack({ preset, onJumpToFunnel }: OfferStackProps) {
  const isEditorial = preset.archetype === 'editorial-calm';

  return (
    <section
      aria-labelledby="offer-stack-heading"
      className={`${isEditorial ? 'py-16 sm:py-20' : 'py-12 sm:py-16'} bg-white border-b-2 border-slate-200`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <p
              style={{ color: 'var(--theme-secondary)' }}
              className="text-xs font-bold uppercase tracking-wider mb-1"
            >
              {preset.offerStack.eyebrow}
            </p>
            <h2
              id="offer-stack-heading"
              className={`text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-4 ${
                isEditorial ? 'font-serif' : ''
              }`}
            >
              {preset.offerStack.heading}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed mb-6">
              {preset.offerStack.intro}
            </p>

            <div className="space-y-4">
              {preset.offerStack.items.map((item) => (
                <div
                  key={item.id}
                  className={`bg-slate-50 p-4 sm:p-5 flex items-start gap-3.5 ${
                    isEditorial
                      ? 'rounded-2xl border border-slate-200 shadow-sm'
                      : 'border-2 border-slate-900'
                  }`}
                >
                  <CheckSquare
                    style={{ color: 'var(--theme-secondary)' }}
                    className="w-6 h-6 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="font-extrabold text-slate-900 text-base">{item.title}</h3>
                      <span className="text-xs font-bold bg-emerald-100 text-emerald-950 border border-emerald-700 px-2.5 py-0.5 rounded">
                        {item.valueTag}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div
              style={{ backgroundColor: 'var(--theme-primary)' }}
              className={`text-white p-6 ${
                isEditorial ? 'rounded-2xl shadow-sm' : 'border-2 border-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider mb-3">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{preset.offerStack.admissionBadge}</span>
              </div>
              <h3 className={`text-xl font-extrabold mb-3 ${isEditorial ? 'font-serif' : ''}`}>
                {preset.offerStack.admissionHeading}
              </h3>
              <p className="text-sm text-slate-100 leading-relaxed mb-4">
                {preset.offerStack.admissionBody}
              </p>
              <p className="text-xs text-slate-200 border-t border-white/20 pt-3">
                {preset.offerStack.admissionFooter}
              </p>
            </div>

            <div
              className={`bg-slate-50 p-6 ${
                isEditorial
                  ? 'rounded-2xl border border-slate-200 shadow-sm'
                  : 'border-2 border-slate-900'
              }`}
            >
              <p className="text-sm font-bold text-slate-900 mb-3">
                {preset.offerStack.ctaBoxPrompt}
              </p>
              <button
                type="button"
                onClick={onJumpToFunnel}
                style={{ backgroundColor: 'var(--theme-accent)' }}
                className={`w-full min-h-[56px] px-5 hover:opacity-95 text-white font-extrabold text-base flex items-center justify-center gap-2 border-2 border-slate-900 transition-opacity cursor-pointer ${
                  isEditorial ? 'rounded-xl border-transparent' : ''
                }`}
              >
                <span>{preset.offerStack.ctaBoxButton}</span>
                <ArrowDown className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>
              <p className="text-xs text-slate-600 mt-2.5 text-center">
                {preset.offerStack.ctaBoxMicro}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
