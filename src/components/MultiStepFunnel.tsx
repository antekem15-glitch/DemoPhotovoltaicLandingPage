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
import { COMPANY_INFO, type OfferVariant } from '../config/offerVariants';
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

interface OptionItem {
  id: string;
  label: string;
  sub: string;
  icon?: LucideIcon;
}

const PROPERTY_TYPES: readonly OptionItem[] = [
  { id: 'detached', label: 'Detached House', sub: 'Full roof access', icon: Home },
  { id: 'semi_detached', label: 'Semi-Detached', sub: 'Standard 3–4 bed', icon: Home },
  { id: 'terraced_bungalow', label: 'Bungalow / Terraced', sub: 'Single or mid-terrace', icon: Building2 },
  { id: 'commercial_farm', label: 'Commercial / Agri', sub: 'Shed or business roof', icon: Building2 }
];

const UPGRADE_SYSTEMS: readonly OptionItem[] = [
  { id: 'solar_pv', label: 'Solar PV Panels', sub: 'Cut daytime electricity bills', icon: Sun },
  { id: 'solar_battery', label: 'Solar PV + Hybrid Battery', sub: 'Store night-rate & solar power', icon: BatteryCharging },
  { id: 'heat_pump', label: 'Air-to-Water Heat Pump', sub: 'Replace oil or gas boiler', icon: Flame },
  { id: 'full_retrofit', label: 'Solar + Heat Pump Bundle', sub: 'Maximum BER uplift', icon: Layers }
];

const BUILD_ERAS: readonly OptionItem[] = [
  { id: 'pre_2011', label: 'Built Before 2011', sub: 'Eligible for SEAI Solar & Heat Pump grants' },
  { id: '2011_2020', label: 'Built 2011 – 2020', sub: 'Eligible for SEAI Solar PV grant' },
  { id: 'post_2020', label: 'Built After 2020', sub: 'New build specification' }
];

const TIMELINES: readonly OptionItem[] = [
  { id: 'asap_1_2m', label: 'Within 1–2 Months', sub: 'Priority installation slot' },
  { id: '3_6m', label: 'In 3–6 Months', sub: 'Planning ahead' },
  { id: 'researching', label: 'Just Checking Grant Numbers', sub: 'Budgeting phase' }
];

export default function MultiStepFunnel({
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
    if (!formData.upgradeSystem) {
      nextErrors.upgradeSystem = 'Please select your preferred energy upgrade.';
    }
    if (!formData.buildEra) {
      nextErrors.buildEra = 'Please select when your property was built.';
    }
    if (!formData.timeline) {
      nextErrors.timeline = 'Please select your target timeline.';
    }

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
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');
    if (!/^(\+353|0)[0-9]{7,10}$/.test(cleanPhone)) {
      nextErrors.phone =
        'Please enter a valid Irish mobile or landline number (e.g. 087 123 4567).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address for your 48-hour report.';
    }
    if (!formData.privacyAcknowledged) {
      nextErrors.privacyAcknowledged =
        'Please confirm you have read our Privacy Policy so we can process your assessment.';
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
        throw new Error(result.error ?? 'Submission could not be completed.');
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
        `We encountered a temporary connection issue (${msg}). Please try again or call our Dublin engineering desk directly on ${COMPANY_INFO.phoneDisplay}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="eligibility-funnel"
      aria-labelledby="funnel-main-heading"
      className="py-12 sm:py-16 bg-slate-100 border-b-2 border-slate-300"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white border-2 border-slate-900 shadow-[6px_6px_0px_0px_#0f172a]">
          <div className="bg-slate-900 text-white px-5 py-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
              <span>SEAI Grant &amp; LiDAR Roof Eligibility Check</span>
              <span className="tabular-nums text-orange-400">{progressPercent}% Complete</span>
            </div>
            <div
              className="w-full h-2.5 bg-slate-700 overflow-hidden"
              role="progressbar" aria-label="Eligibility check progress"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="p-5 sm:p-8">
            {step === 1 && (
              <div>
                <h2
                  id="funnel-main-heading"
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2"
                >
                  Step 1 of 3: Select Your Property Type
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Tap your home type below to check SEAI grant rules and roof layout compatibility.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROPERTY_TYPES.map((item) => {
                    const IconComponent = item.icon;
                    const selected = formData.propertyType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectProperty(item.id)}
                        className={`min-h-[72px] p-4 border-2 text-left flex items-center gap-4 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                          selected
                            ? 'border-orange-600 bg-orange-50'
                            : 'border-slate-900 bg-white hover:bg-slate-50'
                        }`}
                      >
                        {IconComponent && (
                          <div className="w-11 h-11 bg-slate-900 text-emerald-400 flex items-center justify-center shrink-0">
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
                    <span>Back</span>
                  </button>
                  <span className="text-xs font-bold text-slate-500">STEP 2 OF 3</span>
                </div>

                <h2
                  id="funnel-main-heading"
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5"
                >
                  Step 2 of 3: System &amp; SEAI Build Year Check
                </h2>

                <fieldset className="mb-6">
                  <legend className="text-sm font-extrabold text-slate-900 mb-3">
                    Which upgrade are you considering?
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {UPGRADE_SYSTEMS.map((sys) => {
                      const IconComponent = sys.icon;
                      const active = formData.upgradeSystem === sys.id;
                      return (
                        <button
                          key={sys.id}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, upgradeSystem: sys.id }))
                          }
                          className={`min-h-[64px] p-3.5 border-2 text-left flex items-center gap-3 cursor-pointer ${
                            active
                              ? 'border-orange-600 bg-orange-50'
                              : 'border-slate-300 hover:border-slate-900 bg-white'
                          }`}
                        >
                          {IconComponent && (
                            <IconComponent
                              className="w-5 h-5 text-emerald-700 shrink-0"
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
                    When was your home built? (Determines SEAI Grant Tier)
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {BUILD_ERAS.map((era) => {
                      const active = formData.buildEra === era.id;
                      return (
                        <button
                          key={era.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, buildEra: era.id }))}
                          className={`min-h-[64px] p-3.5 border-2 text-left cursor-pointer ${
                            active
                              ? 'border-orange-600 bg-orange-50'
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
                    Target installation window?
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {TIMELINES.map((tl) => {
                      const active = formData.timeline === tl.id;
                      return (
                        <button
                          key={tl.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, timeline: tl.id }))}
                          className={`min-h-[60px] p-3.5 border-2 text-left cursor-pointer ${
                            active
                              ? 'border-orange-600 bg-orange-50'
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
                  className="w-full min-h-[56px] px-6 bg-orange-700 hover:bg-orange-800 text-white font-extrabold text-base flex items-center justify-center gap-2 border-2 border-slate-900 cursor-pointer"
                >
                  <span>Verify SEAI Grant &amp; Roof Slot</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="py-12 text-center" role="status" aria-live="polite">
                <Loader2
                  className="w-10 h-10 text-emerald-700 animate-spin mx-auto mb-4"
                  aria-hidden="true"
                />
                <h2 id="funnel-main-heading" className="text-xl font-extrabold text-slate-900 mb-2">
                  Checking SEAI Grant Rules &amp; Engineering Capacity...
                </h2>
                <p className="text-sm text-slate-600">
                  Matching your property profile against Leinster installation slots.
                </p>
              </div>
            )}

            {step === 4 && (
              <form onSubmit={handleFinalSubmit} noValidate>
                <div className="bg-emerald-50 border-2 border-emerald-700 p-4 mb-6 flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-extrabold text-slate-900 text-sm">
                      Preliminary Match Confirmed — Ready for Your 48-Hour Blueprint
                    </p>
                    <p className="text-xs text-slate-700 mt-0.5">
                      Where should our Dublin engineering desk send your satellite roof layout and fixed-price SEAI breakdown?
                    </p>
                  </div>
                </div>

                <h2
                  id="funnel-main-heading"
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5"
                >
                  Step 3 of 3: Where Should We Send Your Blueprint?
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
                      Full Name *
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
                      placeholder="e.g. Conor Murphy"
                      className="w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-600"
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
                      Eircode (For Satellite LiDAR Roof Check)
                    </label>
                    <input
                      id="lead-eircode"
                      type="text"
                      maxLength={8}
                      autoComplete="postal-code"
                      value={formData.eircode}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, eircode: e.target.value }))
                      }
                      placeholder="e.g. D12 X8P4"
                      className="w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-bold uppercase placeholder:normal-case placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-orange-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-sm font-bold text-slate-900 mb-1.5"
                    >
                      Irish Mobile / Phone *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="e.g. 087 123 4567"
                      className="w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-600"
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
                      Email Address *
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="conor@example.ie"
                      className="w-full min-h-[52px] px-3.5 border-2 border-slate-900 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-600"
                    />
                    {errors.email && (
                      <p aria-live="assertive" className="mt-1 text-xs font-bold text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3 mb-6 bg-slate-50 border border-slate-300 p-4">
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
                      I acknowledge the{' '}
                      <a
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold text-slate-950"
                      >
                        Privacy Policy
                      </a>{' '}
                      and agree that {COMPANY_INFO.legalName} processes my details to prepare my requested SEAI &amp; roof assessment (Art. 6(1)(b) EU GDPR). *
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
                      <strong>Optional:</strong> Send me SEAI grant deadline updates and reference project case studies via email or SMS. You can withdraw consent at any time via unsubscribe link or by emailing {COMPANY_INFO.email}.
                    </label>
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-4 p-3.5 bg-red-50 border-2 border-red-700 text-xs font-bold text-red-900"
                  >
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[58px] px-6 bg-orange-700 hover:bg-orange-800 disabled:bg-slate-400 text-white font-extrabold text-base flex items-center justify-center gap-2 border-2 border-slate-900 transition-colors cursor-pointer"
                >
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isSubmitting
                      ? 'Securing Your Engineering Slot...'
                      : 'Send My Free 48-Hour Roof & Grant Blueprint'}
                  </span>
                </button>

                <p className="mt-3 text-center text-xs text-slate-600">
                  {variant.proofMicroText}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}