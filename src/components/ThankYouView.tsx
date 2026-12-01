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
import type { PresetConfig } from '../config/offerVariants';
import type { FunnelSubmissionResult } from './MultiStepFunnel';

interface ThankYouViewProps {
  preset: PresetConfig;
  submission: FunnelSubmissionResult;
}

export default function ThankYouView({ preset, submission }: ThankYouViewProps) {
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [slotConfirmed, setSlotConfirmed] = useState(false);
  const isEditorial = preset.archetype === 'editorial-calm';

  const channelConfig =
    preset.thankYou.channelMessages[submission.channelCategory] ??
    preset.thankYou.channelMessages.organic_direct;

  const isHighIntent = submission.leadScore >= 80;
  const priorityTier = isHighIntent
    ? preset.thankYou.priorityA
    : submission.leadScore >= 60
      ? preset.thankYou.priorityB
      : preset.thankYou.priorityC;

  return (
    <main className="py-12 sm:py-16 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div
          className={`bg-white p-6 sm:p-10 ${
            isEditorial
              ? 'rounded-2xl border border-slate-200 shadow-md'
              : 'border-2 border-slate-900 shadow-[6px_6px_0px_0px_#0f172a]'
          }`}
        >
          <div
            className={`inline-flex items-center gap-2 bg-emerald-100 border border-emerald-700 text-emerald-950 text-xs font-extrabold px-3 py-1 mb-4 ${
              isEditorial ? 'rounded-full' : ''
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span>
              {channelConfig.badge} · REF #{submission.leadId}
            </span>
          </div>

          <h1
            className={`text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3 ${
              isEditorial ? 'font-serif' : ''
            }`}
          >
            {submission.fullName}, {channelConfig.headline}
          </h1>

          <p className="text-base text-slate-700 leading-relaxed mb-8">
            {channelConfig.expectation}
          </p>

          <div
            className={`bg-slate-50 p-5 sm:p-6 mb-8 ${
              isEditorial ? 'rounded-2xl border border-slate-200' : 'border-2 border-slate-900'
            }`}
          >
            <div className="flex items-start gap-3 mb-4">
              <Calendar
                style={{ color: 'var(--theme-accent)' }}
                className="w-6 h-6 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-extrabold text-slate-900 text-base">
                  {preset.thankYou.slotHeading}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">{preset.thankYou.slotSub}</p>
              </div>
            </div>

            {!slotConfirmed ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {preset.thankYou.timeSlots.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`min-h-[52px] px-4 border-2 text-left text-sm font-bold flex items-center gap-2.5 cursor-pointer transition-colors ${
                          isEditorial ? 'rounded-xl' : ''
                        } ${
                          active
                            ? 'border-slate-900 bg-slate-100 text-slate-950'
                            : 'border-slate-300 bg-white hover:border-slate-900 text-slate-800'
                        }`}
                      >
                        <Clock
                          style={{ color: 'var(--theme-secondary)' }}
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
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
                    style={{ backgroundColor: selectedSlot ? 'var(--theme-accent)' : undefined }}
                    className={`flex-1 min-h-[52px] px-5 hover:opacity-95 disabled:bg-slate-300 disabled:text-slate-600 text-white font-extrabold text-sm border-2 border-slate-900 cursor-pointer ${
                      isEditorial ? 'rounded-xl border-transparent' : ''
                    }`}
                  >
                    {selectedSlot
                      ? `${preset.thankYou.slotConfirmPrefix} ${selectedSlot}`
                      : preset.thankYou.slotSelectPlaceholder}
                  </button>
                  <a
                    href={preset.company.phoneHref}
                    className={`min-h-[52px] px-5 bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-sm inline-flex items-center justify-center border-2 border-slate-900 ${
                      isEditorial ? 'rounded-xl' : ''
                    }`}
                  >
                    {preset.thankYou.orCallPrefix} {preset.company.phoneDisplay}
                  </a>
                </div>
              </div>
            ) : (
              <div
                role="status"
                className={`bg-emerald-50 border-2 border-emerald-700 p-4 text-sm text-slate-900 ${
                  isEditorial ? 'rounded-xl' : ''
                }`}
              >
                <p className="font-extrabold text-emerald-950">
                  ✓ {preset.thankYou.slotReservedPrefix} {selectedSlot}{' '}
                  {preset.thankYou.slotTimezoneNote}
                </p>
                <p className="text-xs text-slate-700 mt-1">
                  {preset.thankYou.calendarInviteSentTo} <strong>{submission.email}</strong>
                  {submission.marketingOptIn
                    ? ` + ${preset.thankYou.smsReminderQueuedFor} ${submission.phone}.`
                    : '.'}
                </p>
              </div>
            )}
          </div>

          <div
            style={{ backgroundColor: 'var(--theme-primary)' }}
            className={`text-white p-6 ${isEditorial ? 'rounded-2xl' : ''}`}
          >
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-emerald-300 mb-4">
              {preset.thankYou.checklistHeading}
            </h2>
            <ul className="space-y-3 text-sm text-slate-100">
              {preset.thankYou.checklistItems.map((item, idx) => (
                <li key={item.bold} className="flex items-start gap-3">
                  {idx < 2 ? (
                    <FileText
                      className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <PhoneCall
                      className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    <strong>{item.bold}</strong> {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section
          aria-label="Backend Automation and AI Lead Triage Output"
          className={`bg-slate-950 text-slate-200 border-2 border-emerald-600 p-6 sm:p-8 ${
            isEditorial ? 'rounded-2xl' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                {preset.thankYou.triageHeader}
              </span>
            </div>
            <span className="text-xs font-mono bg-emerald-950 border border-emerald-700 text-emerald-300 px-2.5 py-0.5 tabular-nums rounded">
              SCORE: {submission.leadScore}/100
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs mb-5">
            <div
              className={`bg-slate-900 border border-slate-800 p-4 space-y-2 ${
                isEditorial ? 'rounded-xl' : ''
              }`}
            >
              <p className="font-extrabold text-white uppercase tracking-wider">
                {preset.thankYou.dossierTitle}
              </p>
              <p>
                <span className="text-slate-400">Classification:</span>{' '}
                <strong className="text-emerald-400">{priorityTier}</strong>
              </p>
              <p>
                <span className="text-slate-400">Spec:</span>{' '}
                <span className="text-white">
                  {preset.thankYou.systemLabels[submission.upgradeSystem] ??
                    submission.upgradeSystem}
                </span>
              </p>
              <p>
                <span className="text-slate-400">Tier:</span>{' '}
                <span className="text-white">
                  {preset.thankYou.eraLabels[submission.buildEra] ?? submission.buildEra}
                </span>
              </p>
              <p>
                <span className="text-slate-400">Location:</span>{' '}
                <span className="text-white font-mono">
                  {submission.eircode || preset.thankYou.manualLookupLabel}
                </span>
              </p>
            </div>

            <div
              className={`bg-slate-900 border border-slate-800 p-4 space-y-2.5 ${
                isEditorial ? 'rounded-xl' : ''
              }`}
            >
              <p className="font-extrabold text-white uppercase tracking-wider">
                {preset.thankYou.routingTitle}
              </p>
              <p className="flex items-center gap-2 text-emerald-300">
                <Database className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {preset.thankYou.dbPersistedText} (#{submission.leadId})
                </span>
              </p>
              <p className="flex items-center gap-2 text-emerald-300">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{preset.thankYou.emailDispatchedText}</span>
              </p>
              <p className="flex items-center gap-2 text-emerald-300">
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isHighIntent
                    ? preset.thankYou.smsHighIntentText
                    : preset.thankYou.smsStandardText}
                </span>
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400">{preset.thankYou.prototypeNote}</p>
        </section>
      </div>
    </main>
  );
}
