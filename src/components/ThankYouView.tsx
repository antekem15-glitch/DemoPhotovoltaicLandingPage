import { useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  FileText,
  PhoneCall,
  Cpu,
  Mail,
  MessageSquare,
  Database,
  Clock
} from 'lucide-react';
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

const TIME_SLOTS = [
  'Tomorrow · 10:00 AM',
  'Tomorrow · 2:30 PM',
  'Thursday · 11:15 AM',
  'Thursday · 4:00 PM'
] as const;

const SYSTEM_LABELS: Record<string, string> = {
  solar_pv: 'Solar PV Array (4.4 – 6.2 kWp)',
  solar_battery: 'Hybrid Solar PV + 5.2 kWh Battery',
  heat_pump: 'Air-to-Water Heat Pump Retrofit',
  full_retrofit: 'Full Solar PV + Battery + Heat Pump Bundle'
};

const ERA_LABELS: Record<string, string> = {
  pre_2011: 'Pre-2011 (Full SEAI Solar & Heat Pump Grant Tier)',
  '2011_2020': '2011–2020 (SEAI Solar PV Grant Tier)',
  post_2020: 'Post-2020 (Standard / Non-Grant Tier)'
};

export default function ThankYouView({ submission }: ThankYouViewProps) {
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [slotConfirmed, setSlotConfirmed] = useState(false);

  const channelConfig =
    CHANNEL_MESSAGES[submission.channelCategory] ?? CHANNEL_MESSAGES.organic_direct;

  const isHighIntent = submission.leadScore >= 80;
  const priorityTier = isHighIntent
    ? 'PRIORITY A · HIGH-INTENT CLOSER ALERT'
    : submission.leadScore >= 60
      ? 'PRIORITY B · STANDARD ENGINEERING QUEUE'
      : 'PRIORITY C · NURTURE SEQUENCE';

  return (
    <main className="py-12 sm:py-16 bg-slate-50 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Primary Customer Confirmation Card */}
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

          {/* Interactive 15-Minute Self-Scheduling Slot Picker */}
          <div className="border-2 border-slate-900 bg-slate-50 p-5 sm:p-6 mb-8">
            <div className="flex items-start gap-3 mb-4">
              <Calendar className="w-6 h-6 text-orange-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-extrabold text-slate-900 text-base">
                  Lock In Your 15-Minute Engineering Review Call
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Select a preferred callback window—includes automated SMS &amp; calendar reminder to prevent missed calls.
                </p>
              </div>
            </div>

            {!slotConfirmed ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`min-h-[52px] px-4 border-2 text-left text-sm font-bold flex items-center gap-2.5 cursor-pointer transition-colors ${
                          active
                            ? 'border-orange-700 bg-orange-50 text-slate-950'
                            : 'border-slate-300 bg-white hover:border-slate-900 text-slate-800'
                        }`}
                      >
                        <Clock className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    disabled={!selectedSlot}
                    onClick={() => setSlotConfirmed(true)}
                    className="flex-1 min-h-[52px] px-5 bg-orange-700 hover:bg-orange-800 disabled:bg-slate-300 disabled:text-slate-600 text-white font-extrabold text-sm border-2 border-slate-900 cursor-pointer"
                  >
                    {selectedSlot
                      ? `Confirm Slot: ${selectedSlot}`
                      : 'Select a Time Slot Above'}
                  </button>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="min-h-[52px] px-5 bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-sm inline-flex items-center justify-center border-2 border-slate-900"
                  >
                    Or Call Now: {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            ) : (
              <div
                role="status"
                className="bg-emerald-50 border-2 border-emerald-700 p-4 text-sm text-slate-900"
              >
                <p className="font-extrabold text-emerald-950">
                  ✓ Callback Reserved: {selectedSlot} (Dublin Time)
                </p>
                <p className="text-xs text-slate-700 mt-1">
                  Calendar invite dispatched to <strong>{submission.email}</strong>
                  {submission.marketingOptIn
                    ? ` + SMS reminder queued for ${submission.phone}.`
                    : '.'}
                </p>
              </div>
            )}
          </div>

          {/* 3-Point Preparation Checklist */}
          <div className="bg-slate-900 text-white p-6">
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
        </div>

        {/* Live Backend Automation & AI Triage Blueprint Preview (For Prototype Demonstration) */}
        <section
          aria-label="Backend Automation and AI Lead Triage Output"
          className="bg-slate-950 text-slate-200 border-2 border-emerald-600 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                Behind-The-Scenes System Output · Automated Lead Triage &amp; Routing
              </span>
            </div>
            <span className="text-xs font-mono bg-emerald-950 border border-emerald-700 text-emerald-300 px-2.5 py-0.5 tabular-nums">
              SCORE: {submission.leadScore}/100
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs mb-5">
            <div className="bg-slate-900 border border-slate-800 p-4 space-y-2">
              <p className="font-extrabold text-white uppercase tracking-wider">
                1. AI Qualification Dossier
              </p>
              <p>
                <span className="text-slate-400">Classification:</span>{' '}
                <strong className="text-emerald-400">{priorityTier}</strong>
              </p>
              <p>
                <span className="text-slate-400">Recommended Spec:</span>{' '}
                <span className="text-white">
                  {SYSTEM_LABELS[submission.upgradeSystem] ?? submission.upgradeSystem}
                </span>
              </p>
              <p>
                <span className="text-slate-400">SEAI Grant Tier:</span>{' '}
                <span className="text-white">
                  {ERA_LABELS[submission.buildEra] ?? submission.buildEra}
                </span>
              </p>
              <p>
                <span className="text-slate-400">Location / LiDAR Target:</span>{' '}
                <span className="text-white font-mono">
                  {submission.eircode || 'Manual Address Lookup'}
                </span>
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 space-y-2.5">
              <p className="font-extrabold text-white uppercase tracking-wider">
                2. Real-Time Routing &amp; Alerts
              </p>
              <p className="flex items-center gap-2 text-emerald-300">
                <Database className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Fail-safe lead record persisted (#{submission.leadId})</span>
              </p>
              <p className="flex items-center gap-2 text-emerald-300">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>48h blueprint confirmation &amp; sales dossier dispatched</span>
              </p>
              <p className="flex items-center gap-2 text-emerald-300">
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isHighIntent
                    ? 'Instant SMS high-intent alert triggered for Senior Closer'
                    : 'Standard engineering desk queue assigned'}
                </span>
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400">
            Prototype Preview: Shows the structured qualification payload, scoring, and multi-channel routing generated automatically upon form submission.
          </p>
        </section>
      </div>
    </main>
  );
}
