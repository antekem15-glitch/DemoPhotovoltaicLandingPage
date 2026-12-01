import { useState, useEffect, useRef, type FormEvent } from 'react';
import {
  Home,
  Building2,
  Sun,
  Flame,
  BatteryCharging,
  Layers,
  ArrowLeft,
  ArrowRight,
  Lock,
  Loader2,
  CheckCircle2,
  type LucideIcon
} from 'lucide-react';
import type { OfferVariant, PresetConfig } from '../config/offerVariants';
import { pushConsentGatedEvent } from '../utils/consent';
import type { AttributionPayload, ChannelCategory } from '../utils/attribution';

export interface FunnelSubmissionResult {
  leadId: string;
  leadScore: number;
  fullName: string;
  phone: string;
  email: string;
  eircode: string;
  propertyType: string;
  upgradeSystem: string;
  buildEra: string;
  timeline: string;
  marketingOptIn: boolean;
  channelCategory: ChannelCategory;
}

interface MultiStepFunnelProps {
  preset: PresetConfig;
  initialEircode?: string;
  variant: OfferVariant;
  attribution: AttributionPayload;
  onComplete: (result: FunnelSubmissionResult) => void;
}

interface FunnelFormState {
  propertyType: string;
  upgradeSystem: string;
  buildEra: string;
  timeline: string;
  eircode: string;
  fullName: string;
  phone: string;
  email: string;
  privacyAcknowledged: boolean;
  marketingOptIn: boolean;
  websiteUrlHoneypot: string;
}

const ICON_MAP: Record<string, LucideIcon> = {
  home: Home,
  building: Building2,
  sun: Sun,
  battery: BatteryCharging,
  flame: Flame,
  layers: Layers
};

export default function MultiStepFunnel({
  preset,
  initialEircode = '',
  variant,
  attribution,
  onComplete
}: MultiStepFunnelProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [formData, setFormData] = useState<FunnelFormState>({
    propertyType: '',
    upgradeSystem: '',
    buildEra: '',
    timeline: '',
    eircode: initialEircode,
    fullName: '',
    phone: '',
    email: '',
    privacyAcknowledged: false,
    marketingOptIn: false,
    websiteUrlHoneypot: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const isEditorial = preset.archetype === 'editorial-calm';

  const idempotencyKeyRef = useRef<string>(
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `lead-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  useEffect(() => {
    if (initialEircode) {
      setFormData((prev) => ({ ...prev, eircode: initialEircode }));
    }
  }, [initialEircode]);

  useEffect(() => {
    if (step === 3) {
      const timer = setTimeout(() => {
        pushConsentGatedEvent('funnel_step_3_complete', {
          offer_id: variant.offerId,
          variant_id: variant.variantId
        });
        setStep(4);
      }, 1300);
      return () => clearTimeout(timer);
    }
  }, [step, variant]);

  const progressMap: Record<1 | 2 | 3 | 4, number> = { 1: 35, 2: 65, 3: 85, 4: 95 };
  const progressPercent = progressMap[step];

  const handleSelectProperty = (propertyId: string) => {
    setFormData((prev) => ({ ...prev, propertyType: propertyId }));
    pushConsentGatedEvent('funnel_step_1_complete', {
      property_type: propertyId,
      offer_id: variant.offerId,
      variant_id: variant.variantId
    });
    setStep(2);
  };

  const handleStep2Continue = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.upgradeSystem) nextErrors.upgradeSystem = preset.funnel.upgradeError;
    if (!formData.buildEra) nextErrors.buildEra = preset.funnel.buildEraError;
    if (!formData.timeline) nextErrors.timeline = preset.funnel.timelineError;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    pushConsentGatedEvent('funnel_step_2_complete', {
      upgrade_system: formData.upgradeSystem,
      build_era: formData.buildEra,
      offer_id: variant.offerId,
      variant_id: variant.variantId
    });
    setStep(3);
  };

  const validateStep4 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = preset.funnel.nameError;
    }
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');
    const phoneRegex = new RegExp(preset.funnel.phoneRegexSource);
    if (!phoneRegex.test(cleanPhone)) {
      nextErrors.phone = preset.funnel.phoneError;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = preset.funnel.emailError;
    }
    if (!formData.privacyAcknowledged) {
      nextErrors.privacyAcknowledged = preset.funnel.privacyError;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFinalSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateStep4()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Idempotency-Key': idempotencyKeyRef.current
        },
        body: JSON.stringify({
          lead: {
            fullName: formData.fullName.trim(),
            phone: formData.phone.trim(),
            email: formData.email.trim(),
            eircode: formData.eircode.trim().toUpperCase(),
            propertyType: formData.propertyType,
            upgradeSystem: formData.upgradeSystem,
            buildEra: formData.buildEra,
            timeline: formData.timeline
          },
          consent: {
            privacyAcknowledged: formData.privacyAcknowledged,
            marketingOptIn: formData.marketingOptIn
          },
          experiment: {
            offerId: variant.offerId,
            variantId: variant.variantId
          },
          attribution,
          websiteUrlHoneypot: formData.websiteUrlHoneypot
        })
      });

      const result = (await response.json()) as {
        ok?: boolean;
        leadId?: string;
        leadScore?: number;
        error?: string;
      };

      if (!response.ok || !result.ok || !result.leadId) {
        throw new Error(result.error ?? 'Submission error');
      }

      pushConsentGatedEvent('generate_lead', {
        offer_id: variant.offerId,
        variant_id: variant.variantId,
        event_id: result.leadId,
        currency: 'EUR',
        value: 0
      });

      onComplete({
        leadId: result.leadId,
        leadScore: result.leadScore ?? 75,
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        eircode: formData.eircode.trim().toUpperCase(),
        propertyType: formData.propertyType,
        upgradeSystem: formData.upgradeSystem,
        buildEra: formData.buildEra,
        timeline: formData.timeline,
        marketingOptIn: formData.marketingOptIn,
        channelCategory: attribution.channel_category ?? 'organic_direct'
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error';
      setSubmitError(
        preset.funnel.submitErrorTemplate
          .replace('{msg}', msg)
          .replace('{phone}', preset.company.phoneDisplay)
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="eligibility-funnel"
      aria-labelledby="funnel-main-heading"
      className={`${isEditorial ? 'py-16 sm:py-20 bg-slate-50' : 'py-12 sm:py-16 bg-slate-100'} border-b-2 border-slate-300`}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div
          className={`bg-white overflow-hidden ${
            isEditorial
              ? 'rounded-2xl border border-slate-200 shadow-md'
              : 'border-2 border-slate-900 shadow-[6px_6px_0px_0px_#0f172a]'
          }`}
        >
          <div
            style={{ backgroundColor: 'var(--theme-primary)' }}
            className="text-white px-5 py-4"
          >
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
              <span>{preset.funnel.headerTitle}</span>
              <span className="tabular-nums text-amber-300">
                {progressPercent}
                {preset.funnel.completeSuffix}
              </span>
            </div>
            <div
              className={`w-full h-2.5 bg-white/20 overflow-hidden ${isEditorial ? 'rounded-full' : ''}`}
              role="progressbar"
              aria-label={preset.funnel.progressAriaLabel}
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                style={{ width: `${progressPercent}%`, backgroundColor: 'var(--theme-accent)' }}
                className="h-full transition-all duration-300"
              />
            </div>
          </div>

          <div className="p-5 sm:p-8">
            {step === 1 && (
              <div>
                <h2
                  id="funnel-main-heading"
                  className={`text-xl sm:text-2xl font-extrabold text-slate-900 mb-2 ${
                    isEditorial ? 'font-serif' : ''
                  }`}
                >
                  {preset.funnel.step1Title}
                </h2>
                <p className="text-sm text-slate-600 mb-6">{preset.funnel.step1Sub}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {preset.funnel.propertyTypes.map((item) => {
                    const IconComponent = item.iconKey ? ICON_MAP[item.iconKey] : undefined;
                    const selected = formData.propertyType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectProperty(item.id)}
                        className={`min-h-[72px] p-4 border-2 text-left flex items-center gap-4 transition-colors cursor-pointer ${
                          isEditorial ? 'rounded-xl' : ''
                        } ${
                          selected
                            ? 'border-slate-900 bg-slate-100'
                            : 'border-slate-300 hover:border-slate-900 bg-white hover:bg-slate-50'
                        }`}
                      >
                        {IconComponent && (
                          <div
                            style={{ backgroundColor: 'var(--theme-primary)' }}
                            className={`w-11 h-11 text-emerald-300 flex items-center justify-center shrink-0 ${
                              isEditorial ? 'rounded-lg' : ''
                            }`}
                          >
                            <IconComponent className="w-6 h-6" aria-hidden="true" />
                          </div>
                        )}
                        <div>
                          <span className="block font-extrabold text-slate-900 text-base">
                            {item.label}
                          </span>
                          <span className="block text-xs text-slate-600">{item.sub}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 min-h-[44px] px-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{preset.funnel.backLabel}</span>
                  </button>
                  <span className="text-xs font-bold text-slate-500">
                    {preset.funnel.step2Indicator}
                  </span>
                </div>

                <h2
                  id="funnel-main-heading"
                  className={`text-xl sm:text-2xl font-extrabold text-slate-900 mb-5 ${
                    isEditorial ? 'font-serif' : ''
                  }`}
                >
                  {preset.funnel.step2Title}
                </h2>

                <fieldset className="mb-6">
                  <legend className="text-sm font-extrabold text-slate-900 mb-3">
                    {preset.funnel.upgradeLegend}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {preset.funnel.upgradeSystems.map((sys) => {
                      const IconComponent = sys.iconKey ? ICON_MAP[sys.iconKey] : undefined;
                      const active = formData.upgradeSystem === sys.id;
                      return (
                        <button
                          key={sys.id}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, upgradeSystem: sys.id }))
                          }
                          className={`min-h-[64px] p-3.5 border-2 text-left flex items-center gap-3 cursor-pointer ${
                            isEditorial ? 'rounded-xl' : ''
                          } ${
                            active
                              ? 'border-slate-900 bg-slate-100'
                              : 'border-slate-300 hover:border-slate-900 bg-white'
                          }`}
                        >
                          {IconComponent && (
                            <IconComponent
                              style={{ color: 'var(--theme-secondary)' }}
                              className="w-5 h-5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <span className="block font-bold text-sm text-slate-900">
                              {sys.label}
                            </span>
                            <span className="block text-xs text-slate-600">{sys.sub}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {errors.upgradeSystem && (
                    <p role="alert" className="mt-2 text-xs font-bold text-red-700">
                      {errors.upgradeSystem}
                    </p>
                  )}
                </fieldset>

                <fieldset className="mb-6">
                  <legend className="text-sm font-extrabold text-slate-900 mb-3">
                    {preset.funnel.buildEraLegend}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {preset.funnel.buildEras.map((era) => {
                      const active = formData.buildEra === era.id;
                      return (
                        <button
                          key={era.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, buildEra: era.id }))}
                          className={`min-h-[64px] p-3.5 border-2 text-left cursor-pointer ${
                            isEditorial ? 'rounded-xl' : ''
                          } ${
                            active
                              ? 'border-slate-900 bg-slate-100'
                              : 'border-slate-300 hover:border-slate-900 bg-white'
                          }`}
                        >
                          <span className="block font-bold text-sm text-slate-900">{era.label}</span>
                          <span className="block text-xs text-slate-600 mt-0.5">{era.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.buildEra && (
                    <p role="alert" className="mt-2 text-xs font-bold text-red-700">
                      {errors.buildEra}
                    </p>
                  )}
                </fieldset>

                <fieldset className="mb-6">
                  <legend className="text-sm font-extrabold text-slate-900 mb-3">
                    {preset.funnel.timelineLegend}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {preset.funnel.timelines.map((tl) => {
                      const active = formData.timeline === tl.id;
                      return (
                        <button
                          key={tl.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, timeline: tl.id }))}
                          className={`min-h-[60px] p-3.5 border-2 text-left cursor-pointer ${
                            isEditorial ? 'rounded-xl' : ''
                          } ${
                            active
                              ? 'border-slate-900 bg-slate-100'
                              : 'border-slate-300 hover:border-slate-900 bg-white'
                          }`}
                        >
                          <span className="block font-bold text-sm text-slate-900">{tl.label}</span>
                          <span className="block text-xs text-slate-600 mt-0.5">{tl.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeline && (
                    <p role="alert" className="mt-2 text-xs font-bold text-red-700">
                      {errors.timeline}
                    </p>
                  )}
                </fieldset>

                <button
                  type="button"
                  onClick={handleStep2Continue}
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                  className={`w-full min-h-[56px] px-6 hover:opacity-95 text-white font-extrabold text-base flex items-center justify-center gap-2 border-2 border-slate-900 cursor-pointer ${
                    isEditorial ? 'rounded-xl border-transparent' : ''
                  }`}
                >
                  <span>{preset.funnel.step2Button}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="py-12 text-center" role="status" aria-live="polite">
                <Loader2
                  style={{ color: 'var(--theme-secondary)' }}
                  className="w-10 h-10 animate-spin mx-auto mb-4"
                  aria-hidden="true"
                />
                <h2 id="funnel-main-heading" className="text-xl font-extrabold text-slate-900 mb-2">
                  {preset.funnel.step3Title}
                </h2>
                <p className="text-sm text-slate-600">{preset.funnel.step3Sub}</p>
              </div>
            )}

            {step === 4 && (
              <form onSubmit={handleFinalSubmit} noValidate>
                <div
                  className={`bg-emerald-50 border-2 border-emerald-700 p-4 mb-6 flex items-start gap-3 ${
                    isEditorial ? 'rounded-xl' : ''
                  }`}
                >
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-extrabold text-slate-900 text-sm">
                      {preset.funnel.step4BannerTitle}
                    </p>
                    <p className="text-xs text-slate-700 mt-0.5">{preset.funnel.step4BannerSub}</p>
                  </div>
                </div>

                <h2
                  id="funnel-main-heading"
                  className={`text-xl sm:text-2xl font-extrabold text-slate-900 mb-5 ${
                    isEditorial ? 'font-serif' : ''
                  }`}
                >
                  {preset.funnel.step4Title}
                </h2>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_url_hp">Leave this field empty</label>
                  <input
                    id="website_url_hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.websiteUrlHoneypot}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, websiteUrlHoneypot: e.target.value }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="lead-name" className="block text-sm font-bold text-slate-900 mb-1.5">
                      {preset.funnel.nameLabel}
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder={preset.funnel.namePlaceholder}
                      className={`w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-medium focus:outline-none ${
                        isEditorial ? 'rounded-xl' : ''
                      }`}
                    />
                    {errors.fullName && (
                      <p aria-live="assertive" className="mt-1 text-xs font-bold text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-eircode"
                      className="block text-sm font-bold text-slate-900 mb-1.5"
                    >
                      {preset.funnel.postalLabel}
                    </label>
                    <input
                      id="lead-eircode"
                      type="text"
                      maxLength={preset.hero.eircodeMaxLength}
                      autoComplete="postal-code"
                      value={formData.eircode}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, eircode: e.target.value }))
                      }
                      placeholder={preset.funnel.postalPlaceholder}
                      className={`w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-bold uppercase placeholder:normal-case placeholder:font-normal focus:outline-none ${
                        isEditorial ? 'rounded-xl' : ''
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-sm font-bold text-slate-900 mb-1.5"
                    >
                      {preset.funnel.phoneLabel}
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder={preset.funnel.phonePlaceholder}
                      className={`w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-medium focus:outline-none ${
                        isEditorial ? 'rounded-xl' : ''
                      }`}
                    />
                    {errors.phone && (
                      <p aria-live="assertive" className="mt-1 text-xs font-bold text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-sm font-bold text-slate-900 mb-1.5"
                    >
                      {preset.funnel.emailLabel}
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder={preset.funnel.emailPlaceholder}
                      className={`w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-medium focus:outline-none ${
                        isEditorial ? 'rounded-xl' : ''
                      }`}
                    />
                    {errors.email && (
                      <p aria-live="assertive" className="mt-1 text-xs font-bold text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={`space-y-3 mb-6 bg-slate-50 border border-slate-300 p-4 ${
                    isEditorial ? 'rounded-xl' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      id="gdpr-privacy-ack"
                      type="checkbox"
                      checked={formData.privacyAcknowledged}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, privacyAcknowledged: e.target.checked }))
                      }
                      className="w-5 h-5 mt-0.5 accent-slate-900 shrink-0 cursor-pointer"
                    />
                    <label
                      htmlFor="gdpr-privacy-ack"
                      className="text-xs text-slate-800 leading-relaxed cursor-pointer"
                    >
                      {preset.funnel.privacyPrefix}{' '}
                      <a
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold text-slate-950"
                      >
                        {preset.funnel.privacyLinkText}
                      </a>{' '}
                      {preset.funnel.privacySuffix}
                    </label>
                  </div>
                  {errors.privacyAcknowledged && (
                    <p aria-live="assertive" className="text-xs font-bold text-red-700 pl-8">
                      {errors.privacyAcknowledged}
                    </p>
                  )}

                  <div className="flex items-start gap-3 pt-2 border-t border-slate-200">
                    <input
                      id="gdpr-marketing-optin"
                      type="checkbox"
                      checked={formData.marketingOptIn}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, marketingOptIn: e.target.checked }))
                      }
                      className="w-5 h-5 mt-0.5 accent-slate-900 shrink-0 cursor-pointer"
                    />
                    <label
                      htmlFor="gdpr-marketing-optin"
                      className="text-xs text-slate-700 leading-relaxed cursor-pointer"
                    >
                      <strong>{preset.funnel.marketingPrefix}</strong> {preset.funnel.marketingBody}{' '}
                      {preset.company.email}.
                    </label>
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className={`mb-4 p-3.5 bg-red-50 border-2 border-red-700 text-xs font-bold text-red-900 ${
                      isEditorial ? 'rounded-xl' : ''
                    }`}
                  >
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                  className={`w-full min-h-[58px] px-6 hover:opacity-95 disabled:bg-slate-400 text-white font-extrabold text-base flex items-center justify-center gap-2 border-2 border-slate-900 transition-opacity cursor-pointer ${
                    isEditorial ? 'rounded-xl border-transparent' : ''
                  }`}
                >
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isSubmitting ? preset.funnel.submitLoading : preset.funnel.submitButton}
                  </span>
                </button>

                <p className="mt-3 text-center text-xs text-slate-600">{variant.proofMicroText}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
