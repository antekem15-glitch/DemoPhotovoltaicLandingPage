import { CheckCircle2, Calendar, FileText, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../config/offerVariants';
import type { ChannelCategory } from '../utils/attribution';
import type { FunnelSubmissionResult } from './MultiStepFunnel';

interface ThankYouViewProps {
  submission: FunnelSubmissionResult;
}

const CHANNEL_MESSAGES: Record<
  ChannelCategory,
  { badge: string; headline: string; expectation: string }
> = {
  cold_paid: {
    badge: 'PRIORITY CALLBACK QUEUED',
    headline: 'Your Roof & SEAI Grant Assessment Is Now With Our Dublin Desk.',
    expectation:
      'Because you requested an express eligibility check, Senior Surveyor Liam O’Connor or a lead engineer will call you within 2 business hours to confirm your roof orientation before generating your 3D LiDAR layout.'
  },
  high_intent_search: {
    badge: 'TECHNICAL AUDIT CONFIRMED',
    headline: 'Assessment Logged. Your 48-Hour Fixed-Price Blueprint Is Underway.',
    expectation:
      'We are running your Eircode through our satellite shading model and verifying your SEAI grant tier. You will receive your written fixed-price proposal by email within 48 hours, or you can lock in a 15-minute review slot below.'
  },
  warm_outreach_qr: {
    badge: 'DIRECT PARTNER / INVITATION PRIORITY',
    headline: 'Welcome — Your Property Assessment Has Been Fast-Tracked.',
    expectation:
      'Your request is tagged for direct engineering review with zero middlemen. Pick a convenient 15-minute phone slot below or wait for your written 48-hour report.'
  },
  organic_direct: {
    badge: 'ASSESSMENT REQUEST RECEIVED',
    headline: 'Thank You — Your Home Energy Blueprint Is In Progress.',
    expectation:
      'Our engineering team will review your property details and send your SEAI grant & fixed-price breakdown within 48 hours.'
  }
};

export default function ThankYouView({ submission }: ThankYouViewProps) {
  const channelConfig =
    CHANNEL_MESSAGES[submission.channelCategory] ?? CHANNEL_MESSAGES.organic_direct;

  return (
    <main className="py-12 sm:py-16 bg-slate-50 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white border-2 border-slate-900 p-6 sm:p-10 shadow-[6px_6px_0px_0px_#0f172a]">
          <div className="inline-flex items-center gap-2 bg-emerald-100 border border-emerald-700 text-emerald-950 text-xs font-extrabold px-3 py-1 mb-4">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span>
              {channelConfig.badge} · REF #{submission.leadId}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
            {submission.fullName}, {channelConfig.headline}
          </h1>

          <p className="text-base text-slate-700 leading-relaxed mb-8">
            {channelConfig.expectation}
          </p>

          <div className="bg-slate-900 text-white p-6 mb-8">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-emerald-400 mb-4">
              How to Prepare for Your 15-Minute Engineering Review
            </h2>
            <ul className="space-y-3 text-sm text-slate-100">
              <li className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>1. Locate your MPRN (11-digit Meter Point Reference Number):</strong> Found at the top of any recent electricity bill (starts with 10...). Needed for SEAI grant verification.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>2. Check your annual kWh usage:</strong> Listed on your annual electricity summary so we size your battery and panel array accurately.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>3. Save our Dublin desk number:</strong> {COMPANY_INFO.phoneDisplay} so our surveyor&rsquo;s call isn&rsquo;t filtered as unknown.
                </span>
              </li>
            </ul>
          </div>

          <div className="border-2 border-slate-900 bg-slate-50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-6 h-6 text-orange-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  Want to Lock In Your 15-Minute Review Time Now?
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Choose a time that suits you—no obligation, direct with a senior surveyor.
                </p>
              </div>
            </div>
            <a
              href={COMPANY_INFO.phoneHref}
              className="min-h-[52px] px-5 bg-orange-700 hover:bg-orange-800 text-white font-extrabold text-sm inline-flex items-center justify-center border-2 border-slate-900 shrink-0"
            >
              Call Desk: {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}