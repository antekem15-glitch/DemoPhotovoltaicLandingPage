import { Compass, FileCheck2, Wrench, type LucideIcon } from 'lucide-react';

interface ProcessStep {
  step: string;
  title: string;
  icon: LucideIcon;
  description: string;
}

const STEPS: readonly ProcessStep[] = [
  {
    step: 'PHASE 01',
    title: '45-Second Eircode & Property Check',
    icon: Compass,
    description:
      'Select your home type and target upgrade below. Our Dublin desk runs a 3D LiDAR satellite check on your roof pitch, orientation, and chimney shading.'
  },
  {
    step: 'PHASE 02',
    title: 'SEAI Grant & ESB Networks Verification',
    icon: FileCheck2,
    description:
      'We verify your pre-2011 build status and MPRN eligibility so SEAI grants are factored into your written fixed-price proposal from day one.'
  },
  {
    step: 'PHASE 03',
    title: '1–2 Day Clean Installation & BER Sign-Off',
    icon: Wrench,
    description:
      'Our in-house Safe Electric and roofing teams complete installation, bird-proofing, and ESB NC6 notification—with zero subcontractor markups.'
  }
];

export default function ProofMatrix() {
  return (
    <section
      aria-labelledby="process-heading"
      className="py-12 sm:py-16 bg-slate-50 border-b-2 border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
              HOW IT WORKS · ZERO-SURPRISE ENGINEERING
            </p>
            <h2
              id="process-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              From Eircode Check to Fixed-Price Installation in 3 Clear Steps
            </h2>
          </div>
          <p className="text-sm text-slate-700 font-medium max-w-md">
            Built for Irish weather and grid rules: no generic calculators, no high-pressure kitchen-table sales pitches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => {
            const IconComponent = item.icon;
            return (
              <article
                key={item.step}
                className="bg-white border-2 border-slate-900 p-6 flex flex-col justify-between shadow-[4px_4px_0px_0px_#0f172a]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold tracking-widest bg-slate-900 text-white px-2.5 py-1">
                      {item.step}
                    </span>
                    <IconComponent className="w-6 h-6 text-emerald-700" aria-hidden="true" />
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

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white border-2 border-slate-900 p-5">
          <div className="border-b sm:border-b-0 sm:border-r border-slate-200 pb-3 sm:pb-0 sm:pr-4">
            <p className="text-xs font-bold uppercase text-slate-600">Technical Report SLA</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5">
              Within 48 Hours
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Delivered via email before any site visit
            </p>
          </div>
          <div className="border-b sm:border-b-0 sm:border-r border-slate-200 pb-3 sm:pb-0 sm:px-4">
            <p className="text-xs font-bold uppercase text-slate-600">Quote Price Lock</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5">
              90 Calendar Days
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Includes scaffolding &amp; consumer board check
            </p>
          </div>
          <div className="sm:pl-4">
            <p className="text-xs font-bold uppercase text-slate-600">
              Verified Regional Track Record
            </p>
            <p className="text-sm font-bold text-slate-900 mt-1">
              [PLACEHOLDER: Verifizierte Anzahl installierter Anlagen &amp; Google-Bewertungs-Score vor Launch ergänzen]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}