import { CheckSquare, AlertTriangle, ArrowDown } from 'lucide-react';
import { OFFER_STACK_ITEMS } from '../config/offerVariants';

interface OfferStackProps {
  onJumpToFunnel: () => void;
}

export default function OfferStack({ onJumpToFunnel }: OfferStackProps) {
  return (
    <section
      aria-labelledby="offer-stack-heading"
      className="py-12 sm:py-16 bg-white border-b-2 border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
              WHAT YOU RECEIVE FOR FREE · NO OBLIGATION
            </p>
            <h2
              id="offer-stack-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-4"
            >
              Your Complete Home Energy &amp; SEAI Grant Blueprint
            </h2>
            <p className="text-base text-slate-700 leading-relaxed mb-6">
              Before you spend a single euro on equipment, our engineering team prepares four concrete deliverables tailored to your Eircode:
            </p>

            <div className="space-y-4">
              {OFFER_STACK_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="border-2 border-slate-900 bg-slate-50 p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <CheckSquare
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="font-extrabold text-slate-900 text-base">{item.title}</h3>
                      <span className="text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-700 px-2.5 py-0.5">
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
            <div className="bg-slate-900 text-white border-2 border-slate-900 p-6">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider mb-3">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Honest Upfront Policy (Damaging Admission)</span>
              </div>
              <h3 className="text-xl font-extrabold mb-3">
                We Will Tell You If Your Roof Is Not Suitable.
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed mb-4">
                Not every Irish home is an ideal candidate for Solar PV or an Air-to-Water Heat Pump. If your roof suffers from heavy north-facing shading, fragile asbestos/natural slate constraints, or poor insulation that would make a heat pump expensive to run, we will flag it immediately in your report—and advise you not to proceed.
              </p>
              <p className="text-xs text-slate-300 border-t border-slate-700 pt-3">
                Why? Because an honest &ldquo;no&rdquo; saves both of us wasted site visits and protects our SEAI contractor standing.
              </p>
            </div>

            <div className="bg-slate-50 border-2 border-slate-900 p-6">
              <p className="text-sm font-bold text-slate-900 mb-3">
                Ready to see your roof&rsquo;s real numbers?
              </p>
              <button
                type="button"
                onClick={onJumpToFunnel}
                className="w-full min-h-[56px] px-5 bg-orange-700 hover:bg-orange-800 text-white font-extrabold text-base flex items-center justify-center gap-2 border-2 border-slate-900 transition-colors cursor-pointer"
              >
                <span>Start 45-Second Eligibility Check</span>
                <ArrowDown className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>
              <p className="text-xs text-slate-600 mt-2.5 text-center">
                Step 1 takes 1 click · No typing required until the final step
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}