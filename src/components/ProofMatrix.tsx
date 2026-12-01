import { Compass, FileCheck, Wrench } from 'lucide-react';
import type { PresetConfig } from '../config/offerVariants';

interface ProofMatrixProps {
  preset: PresetConfig;
}

const ICONS = {
  compass: Compass,
  fileCheck: FileCheck,
  wrench: Wrench
} as const;

export default function ProofMatrix({ preset }: ProofMatrixProps) {
  const isEditorial = preset.archetype === 'editorial-calm';

  return (
    <section
      aria-labelledby="process-heading"
      className={`${isEditorial ? 'py-16 sm:py-20 bg-white' : 'py-12 sm:py-16 bg-slate-50'} border-b-2 border-slate-200`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p
              style={{ color: 'var(--theme-secondary)' }}
              className="text-xs font-bold uppercase tracking-wider mb-1"
            >
              {preset.proofMatrix.eyebrow}
            </p>
            <h2
              id="process-heading"
              className={`text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 ${
                isEditorial ? 'font-serif' : ''
              }`}
            >
              {preset.proofMatrix.heading}
            </h2>
          </div>
          <p className="text-sm text-slate-700 font-medium max-w-md">
            {preset.proofMatrix.subline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {preset.proofMatrix.steps.map((item) => {
            const IconComponent = ICONS[item.iconKey];
            return (
              <article
                key={item.step}
                className={`bg-white p-6 flex flex-col justify-between ${
                  isEditorial
                    ? 'rounded-2xl border border-slate-200 shadow-sm'
                    : 'border-2 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      style={{ backgroundColor: 'var(--theme-primary)' }}
                      className={`text-xs font-extrabold tracking-widest text-white px-2.5 py-1 ${
                        isEditorial ? 'rounded-lg' : ''
                      }`}
                    >
                      {item.step}
                    </span>
                    <IconComponent
                      style={{ color: 'var(--theme-secondary)' }}
                      className="w-6 h-6"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div
          className={`mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-5 ${
            isEditorial
              ? 'rounded-2xl border border-slate-200 shadow-sm'
              : 'border-2 border-slate-900'
          }`}
        >
          {preset.proofMatrix.metrics.map((m, idx) => (
            <div
              key={m.label}
              className={
                idx < preset.proofMatrix.metrics.length - 1
                  ? 'border-b sm:border-b-0 sm:border-r border-slate-200 pb-3 sm:pb-0 sm:pr-4'
                  : 'sm:pl-2'
              }
            >
              <p className="text-xs font-bold uppercase text-slate-600">{m.label}</p>
              {m.isPlaceholder ? (
                <p className="text-sm font-bold text-slate-900 mt-1">{m.value}</p>
              ) : (
                <>
                  <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                    {m.value}
                  </p>
                  {m.sub && <p className="text-xs text-slate-600 mt-1">{m.sub}</p>}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
