export type VariantKey = 'A' | 'B';
export type PresetId = 'solar-ie' | 'solar-dach' | 'clinic-dach';
export type ArchetypeKey = 'industrial-bento' | 'editorial-calm';

export interface ThemeTokens {
  primary: string;
  secondary: string;
  accent: string;
  accentHover: string;
  bg: string;
}

export interface OfferVariant {
  variantId: string;
  offerId: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaMicroCopy: string;
  proofMicroText: string;
}

export interface OfferStackItem {
  id: string;
  title: string;
  valueTag: string;
  detail: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  iconKey: 'compass' | 'fileCheck' | 'wrench';
  description: string;
}

export interface FunnelOptionItem {
  id: string;
  label: string;
  sub: string;
  iconKey?: 'home' | 'building' | 'sun' | 'battery' | 'flame' | 'layers';
}

export interface CompanyInfoConfig {
  brandName: string;
  legalName: string;
  companyNumber: string;
  vatNumber: string;
  seaiRegNumber: string;
  safeElectricId: string;
  liabilityInsurance: string;
  registeredAddress: string;
  directors: readonly string[];
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  mainDomainUrl: string;
  authoritySubline: string;
  turnaroundGuarantee: string;
}

export interface PresetConfig {
  id: PresetId;
  lang: 'en-IE' | 'de-AT' | 'de-DE';
  archetype: ArchetypeKey;
  theme: ThemeTokens;
  company: CompanyInfoConfig;
  variants: Record<VariantKey, OfferVariant>;
  hero: {
    badgeTag: string;
    eircodeLabel: string;
    eircodePlaceholder: string;
    eircodeRegexSource: string;
    eircodeMaxLength: number;
    eircodeError: string;
    credentialsTitle: string;
    credentialsBadge: string;
    credentialsList: readonly { bold: string; text: string }[];
    guaranteeLabel: string;
    guaranteeDetail: string;
    callAriaPrefix: string;
  };
  proofMatrix: {
    eyebrow: string;
    heading: string;
    subline: string;
    steps: readonly ProcessStepItem[];
    metrics: readonly { label: string; value: string; sub: string; isPlaceholder?: boolean }[];
  };
  offerStack: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly OfferStackItem[];
    admissionBadge: string;
    admissionHeading: string;
    admissionBody: string;
    admissionFooter: string;
    ctaBoxPrompt: string;
    ctaBoxButton: string;
    ctaBoxMicro: string;
  };
  funnel: {
    headerTitle: string;
    completeSuffix: string;
    progressAriaLabel: string;
    step1Title: string;
    step1Sub: string;
    propertyTypes: readonly FunnelOptionItem[];
    backLabel: string;
    step2Indicator: string;
    step2Title: string;
    upgradeLegend: string;
    upgradeSystems: readonly FunnelOptionItem[];
    upgradeError: string;
    buildEraLegend: string;
    buildEras: readonly FunnelOptionItem[];
    buildEraError: string;
    timelineLegend: string;
    timelines: readonly FunnelOptionItem[];
    timelineError: string;
    step2Button: string;
    step3Title: string;
    step3Sub: string;
    step4BannerTitle: string;
    step4BannerSub: string;
    step4Title: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    postalLabel: string;
    postalPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneRegexSource: string;
    phoneError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    privacyPrefix: string;
    privacyLinkText: string;
    privacySuffix: string;
    privacyError: string;
    marketingPrefix: string;
    marketingBody: string;
    submitLoading: string;
    submitButton: string;
    submitErrorTemplate: string;
    boundaryTitle: string;
    boundaryBody: string;
    boundaryCta: string;
  };
  thankYou: {
    channelMessages: Record<
      'cold_paid' | 'high_intent_search' | 'warm_outreach_qr' | 'organic_direct',
      { badge: string; headline: string; expectation: string }
    >;
    slotHeading: string;
    slotSub: string;
    timeSlots: readonly string[];
    slotConfirmPrefix: string;
    slotSelectPlaceholder: string;
    orCallPrefix: string;
    slotReservedPrefix: string;
    slotTimezoneNote: string;
    calendarInviteSentTo: string;
    smsReminderQueuedFor: string;
    checklistHeading: string;
    checklistItems: readonly { bold: string; text: string }[];
    triageHeader: string;
    dossierTitle: string;
    routingTitle: string;
    priorityA: string;
    priorityB: string;
    priorityC: string;
    systemLabels: Record<string, string>;
    eraLabels: Record<string, string>;
    manualLookupLabel: string;
    dbPersistedText: string;
    emailDispatchedText: string;
    smsHighIntentText: string;
    smsStandardText: string;
    prototypeNote: string;
  };
  legal: {
    footerDeskTitle: string;
    footerLegalTitle: string;
    legalNoticeLink: string;
    privacyLink: string;
    cookieSettingsLink: string;
    rightsReserved: string;
    footerBadgeLine: string;
    legalNoticeEyebrow: string;
    legalNoticeTitle: string;
    privacyEyebrow: string;
    privacyTitle: string;
    authorityName: string;
    authorityAddress: string;
    governanceText: string;
  };
  cookieBanner: {
    title: string;
    bodyPrefix: string;
    policyLinkText: string;
    necessaryLabel: string;
    analyticsLabel: string;
    marketingLabel: string;
    hideSettings: string;
    customise: string;
    saveSelection: string;
    rejectAll: string;
    acceptAll: string;
  };
}

export const ACTIVE_PRESET_ID: PresetId = 'solar-ie';

export const PRESET_CONFIGS: Record<PresetId, PresetConfig> = {
  'solar-ie': {
    id: 'solar-ie',
    lang: 'en-IE',
    archetype: 'industrial-bento',
    theme: {
      primary: '#0f172a',
      secondary: '#059669',
      accent: '#c2410c',
      accentHover: '#9a3412',
      bg: '#f8fafc'
    },
    company: {
      brandName: 'Emerald Grid Solar',
      legalName: 'Emerald Grid Solar Engineering Ltd (Demo)',
      companyNumber: '748291 (Sample)',
      vatNumber: 'IE4189204H (Sample)',
      seaiRegNumber: 'SEAI Solar PV Reg. #PV-20489',
      safeElectricId: 'Safe Electric / RECI #R-88412',
      liabilityInsurance: '€6,500,000 Public Liability & €2,600,000 Professional Indemnity',
      registeredAddress: 'Unit 4, Ballymount Industrial Estate, Dublin 12, D12 V2K8, Ireland',
      directors: ['Liam O’Connor, B.Eng.', 'Aoife Byrne, M.Sc.'],
      phoneDisplay: '+353 (0)1 555 0199',
      phoneHref: 'tel:+35315550199',
      email: 'enquiries@emeraldgridsolar-demo.ie',
      mainDomainUrl: 'https://demophotovoltaic.vercel.app',
      authoritySubline: 'Solar PV · Battery Storage · EV Infrastructure (26 Counties, Ireland)',
      turnaroundGuarantee: 'Response within 4 business hours · 10-Year Workmanship Guarantee'
    },
    variants: {
      A: {
        variantId: 'A_GRANT_DEDUCTED_UPFRONT',
        offerId: 'SEAI_FIXED_PRICE_BLUEPRINT_2026',
        eyebrow: 'RESIDENTIAL & COMMERCIAL SOLAR PV ACROSS IRELAND (26 COUNTIES)',
        headline: 'Cut Peak Grid Reliance with Engineered Solar PV & Battery Storage in Ireland',
        subheadline:
          'Turnkey residential and commercial solar installations delivered by Safe Electric certified electricians—including full ESB Networks NC6/NC7 grid notification and SEAI grant administration.',
        ctaText: 'Check Eircode & Quote',
        ctaMicroCopy: 'No-obligation technical assessment · Response within 4 business hours',
        proofMicroText: 'SEAI Solar PV Reg. #PV-20489 · Safe Electric / RECI #R-88412 · ESB NC6 / NC7'
      },
      B: {
        variantId: 'B_LIDAR_SAVINGS_AUDIT',
        offerId: 'SEAI_FIXED_PRICE_BLUEPRINT_2026',
        eyebrow: 'IN-HOUSE IRISH ENGINEERING & ROOFING CREW · DUBLIN 12 HUB',
        headline: 'Engineered Solar PV, Hybrid Battery Storage & EV Charging Across Ireland',
        subheadline:
          'Check your Eircode for roof and ESB grid suitability, review SEAI grant pathways, and request a clear written survey from our in-house Irish engineering team.',
        ctaText: 'Verify Eircode & Continue',
        ctaMicroCopy: 'Fixed-price written proposal · Zero unvetted subcontractors',
        proofMicroText: '€6,500,000 Public Liability · 10-Year Workmanship Guarantee · 26 Counties (ROI)'
      }
    },
    hero: {
      badgeTag: 'IE-COMPLIANT',
      eircodeLabel: 'Step 1 Trigger · Enter Your Eircode (Optional for Instant Roof Check)',
      eircodePlaceholder: 'e.g. D12 X8P4',
      eircodeRegexSource: '^[A-Z0-9]{3}\\s?[A-Z0-9]{4}$',
      eircodeMaxLength: 8,
      eircodeError: 'Please enter a valid 7-character Eircode (e.g. D12 X8P4) or leave blank.',
      credentialsTitle: 'Verified Contractor Credentials',
      credentialsBadge: 'IE-COMPLIANT',
      credentialsList: [
        { bold: 'SEAI Registered Contractor', text: '(SEAI Solar PV Reg. #PV-20489) — Individual & One-Stop-Shop grant pathways' },
        { bold: 'Safe Electric (RECI)', text: 'certified electrical & battery storage commissioning (#R-88412)' },
        { bold: 'ESB Networks NC6 Form', text: 'filed before installation day' },
        { bold: '€6,500,000 Public Liability', text: '& €2,600,000 Professional Indemnity cover' }
      ],
      guaranteeLabel: 'Service Guarantee',
      guaranteeDetail: 'Includes satellite LiDAR roof layout, shading loss calculation, and a line-by-line fixed price valid for 90 days.',
      callAriaPrefix: 'Call our Dublin engineering desk at'
    },
    proofMatrix: {
      eyebrow: 'HOW IT WORKS · ZERO-SURPRISE ENGINEERING',
      heading: 'From Eircode Check to Fixed-Price Installation in 3 Clear Steps',
      subline: 'Built for Irish weather and grid rules: no generic calculators, no high-pressure kitchen-table sales pitches.',
      steps: [
        {
          step: 'PHASE 01',
          title: '45-Second Eircode & Property Check',
          iconKey: 'compass',
          description: 'Select your home type and target upgrade below. Our Dublin desk runs a 3D LiDAR satellite check on your roof pitch, orientation, and chimney shading.'
        },
        {
          step: 'PHASE 02',
          title: 'SEAI Grant & ESB Networks Verification',
          iconKey: 'fileCheck',
          description: 'We verify your pre-2011 build status and MPRN eligibility so SEAI grants are factored into your written fixed-price proposal from day one.'
        },
        {
          step: 'PHASE 03',
          title: '1–2 Day Clean Installation & BER Sign-Off',
          iconKey: 'wrench',
          description: 'Our in-house Safe Electric and roofing teams complete installation, bird-proofing, and ESB NC6 notification—with zero subcontractor markups.'
        }
      ],
      metrics: [
        { label: 'Technical Report SLA', value: 'Within 48 Hours', sub: 'Delivered via email before any site visit' },
        { label: 'Quote Price Lock', value: '90 Calendar Days', sub: 'Includes scaffolding & consumer board check' },
        { label: 'Verified Regional Track Record', value: '[PLACEHOLDER: Verifizierte Anzahl installierter Anlagen & Google-Bewertungs-Score vor Launch ergänzen]', sub: '', isPlaceholder: true }
      ]
    },
    offerStack: {
      eyebrow: 'WHAT YOU RECEIVE FOR FREE · NO OBLIGATION',
      heading: 'Your Complete Home Energy & SEAI Grant Blueprint',
      intro: 'Before you spend a single euro on equipment, our engineering team prepares four concrete deliverables tailored to your Eircode:',
      items: [
        {
          id: 'lidar',
          title: '1. Eircode Roof Orientation, Pitch & Shading Check',
          valueTag: 'Included',
          detail: 'Remote orientation, roof-type assessment, and ESB grid-phase check using your Eircode before scheduling an engineer visit.'
        },
        {
          id: 'seai',
          title: '2. SEAI Grant & ESB Networks NC6 / NC7 Guidance',
          valueTag: 'Included',
          detail: 'Support with SEAI grant steps, MPRN checks, and ESB Networks micro-generation (NC6) or mini-generation (NC7) notifications.'
        },
        {
          id: 'fixed-price',
          title: '3. On-Site Structural & Consumer Unit Audit',
          valueTag: 'Transparent Scope',
          detail: 'Physical rafter/purlin inspection, fuse-board capacity check, and a written itemised proposal prior to installation.'
        },
        {
          id: 'ber',
          title: '4. Safe Electric Commissioning & Handover Pack',
          valueTag: 'RECI Certified',
          detail: 'Turnkey mounting, hybrid inverter and battery commissioning, RECI certification, and SEAI documentation support.'
        }
      ],
      admissionBadge: 'Honest Upfront Policy (Damaging Admission)',
      admissionHeading: 'We Will Tell You If Your Roof Is Not Suitable.',
      admissionBody: 'Not every Irish home is an ideal candidate for Solar PV or an Air-to-Water Heat Pump. If your roof suffers from heavy north-facing shading, fragile asbestos/natural slate constraints, or poor insulation that would make a heat pump expensive to run, we will flag it immediately in your report—and advise you not to proceed.',
      admissionFooter: 'Why? Because an honest “no” saves both of us wasted site visits and protects our SEAI contractor standing.',
      ctaBoxPrompt: 'Ready to see your roof’s real numbers?',
      ctaBoxButton: 'Start 45-Second Eligibility Check',
      ctaBoxMicro: 'Step 1 takes 1 click · No typing required until the final step'
    },
    funnel: {
      headerTitle: 'SEAI Grant & LiDAR Roof Eligibility Check',
      completeSuffix: '% Complete',
      progressAriaLabel: 'Eligibility check progress',
      step1Title: 'Step 1 of 3: Select Your Property Type',
      step1Sub: 'Tap your home type below to check SEAI grant rules and roof layout compatibility.',
      propertyTypes: [
        { id: 'detached', label: 'Detached House', sub: 'Full roof access', iconKey: 'home' },
        { id: 'semi_detached', label: 'Semi-Detached', sub: 'Standard 3–4 bed', iconKey: 'home' },
        { id: 'terraced_bungalow', label: 'Bungalow / Terraced', sub: 'Single or mid-terrace', iconKey: 'building' },
        { id: 'commercial_farm', label: 'Commercial / Agri', sub: 'Shed or business roof', iconKey: 'building' }
      ],
      backLabel: 'Back',
      step2Indicator: 'STEP 2 OF 3',
      step2Title: 'Step 2 of 3: System & SEAI Build Year Check',
      upgradeLegend: 'Which upgrade are you considering?',
      upgradeSystems: [
        { id: 'solar_pv', label: 'Solar PV Panels', sub: 'Cut daytime electricity bills', iconKey: 'sun' },
        { id: 'solar_battery', label: 'Solar PV + Hybrid Battery', sub: 'Store night-rate & solar power', iconKey: 'battery' },
        { id: 'heat_pump', label: 'Air-to-Water Heat Pump', sub: 'Replace oil or gas boiler', iconKey: 'flame' },
        { id: 'full_retrofit', label: 'Solar + Heat Pump Bundle', sub: 'Maximum BER uplift', iconKey: 'layers' }
      ],
      upgradeError: 'Please select your preferred energy upgrade.',
      buildEraLegend: 'When was your home built? (Determines SEAI Grant Tier)',
      buildEras: [
        { id: 'pre_2011', label: 'Built Before 2011', sub: 'Eligible for SEAI Solar & Heat Pump grants' },
        { id: '2011_2020', label: 'Built 2011 – 2020', sub: 'Eligible for SEAI Solar PV grant' },
        { id: 'post_2020', label: 'Built After 2020', sub: 'New build specification' }
      ],
      buildEraError: 'Please select when your property was built.',
      timelineLegend: 'Target installation window?',
      timelines: [
        { id: 'asap_1_2m', label: 'Within 1–2 Months', sub: 'Priority installation slot' },
        { id: '3_6m', label: 'In 3–6 Months', sub: 'Planning ahead' },
        { id: 'researching', label: 'Just Checking Grant Numbers', sub: 'Budgeting phase' }
      ],
      timelineError: 'Please select your target timeline.',
      step2Button: 'Verify SEAI Grant & Roof Slot',
      step3Title: 'Checking SEAI Grant Rules & Engineering Capacity...',
      step3Sub: 'Matching your property profile against Leinster installation slots.',
      step4BannerTitle: 'Preliminary Match Confirmed — Ready for Your 48-Hour Blueprint',
      step4BannerSub: 'Where should our Dublin engineering desk send your satellite roof layout and fixed-price SEAI breakdown?',
      step4Title: 'Step 3 of 3: Where Should We Send Your Blueprint?',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g. Conor Murphy',
      nameError: 'Please enter your full name.',
      postalLabel: 'Eircode (For Satellite LiDAR Roof Check)',
      postalPlaceholder: 'e.g. D12 X8P4',
      phoneLabel: 'Irish Mobile / Phone *',
      phonePlaceholder: 'e.g. 087 123 4567',
      phoneRegexSource: '^(\\+353|0)[0-9]{7,10}$',
      phoneError: 'Please enter a valid Irish mobile or landline number (e.g. 087 123 4567).',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'conor@example.ie',
      emailError: 'Please enter a valid email address for your 48-hour report.',
      privacyPrefix: 'I acknowledge the',
      privacyLinkText: 'Privacy Policy',
      privacySuffix: 'and agree that Emerald Grid Solar Engineering Ltd processes my details to prepare my requested SEAI & roof assessment (Art. 6(1)(b) EU GDPR). *',
      privacyError: 'Please confirm you have read our Privacy Policy so we can process your assessment.',
      marketingPrefix: 'Optional:',
      marketingBody: 'Send me SEAI grant deadline updates and reference project case studies via email or SMS. You can withdraw consent at any time via unsubscribe link or by emailing',
      submitLoading: 'Securing Your Engineering Slot...',
      submitButton: 'Send My Free 48-Hour Roof & Grant Blueprint',
      submitErrorTemplate: 'We encountered a temporary connection issue ({msg}). Please try again or call our Dublin engineering desk directly on {phone}.',
      boundaryTitle: 'Interactive Form Temporarily Unavailable',
      boundaryBody: 'Our online eligibility tool encountered a display error. You can still claim your free 48-hour SEAI & LiDAR roof assessment immediately by calling our Dublin engineering desk:',
      boundaryCta: 'Call Now:'
    },
    thankYou: {
      channelMessages: {
        cold_paid: {
          badge: 'PRIORITY CALLBACK QUEUED',
          headline: 'Your Roof & SEAI Grant Assessment Is Now With Our Dublin Desk.',
          expectation: 'Because you requested an express eligibility check, Senior Surveyor Liam O’Connor or a lead engineer will call you within 2 business hours to confirm your roof orientation before generating your 3D LiDAR layout.'
        },
        high_intent_search: {
          badge: 'TECHNICAL AUDIT CONFIRMED',
          headline: 'Assessment Logged. Your 48-Hour Fixed-Price Blueprint Is Underway.',
          expectation: 'We are running your Eircode through our satellite shading model and verifying your SEAI grant tier. You will receive your written fixed-price proposal by email within 48 hours, or you can lock in a 15-minute review slot below.'
        },
        warm_outreach_qr: {
          badge: 'DIRECT PARTNER / INVITATION PRIORITY',
          headline: 'Welcome — Your Property Assessment Has Been Fast-Tracked.',
          expectation: 'Your request is tagged for direct engineering review with zero middlemen. Pick a convenient 15-minute phone slot below or wait for your written 48-hour report.'
        },
        organic_direct: {
          badge: 'ASSESSMENT REQUEST RECEIVED',
          headline: 'Thank You — Your Home Energy Blueprint Is In Progress.',
          expectation: 'Our engineering team will review your property details and send your SEAI grant & fixed-price breakdown within 48 hours.'
        }
      },
      slotHeading: 'Lock In Your 15-Minute Engineering Review Call',
      slotSub: 'Select a preferred callback window—includes automated SMS & calendar reminder to prevent missed calls.',
      timeSlots: ['Tomorrow · 10:00 AM', 'Tomorrow · 2:30 PM', 'Thursday · 11:15 AM', 'Thursday · 4:00 PM'],
      slotConfirmPrefix: 'Confirm Slot:',
      slotSelectPlaceholder: 'Select a Time Slot Above',
      orCallPrefix: 'Or Call Now:',
      slotReservedPrefix: 'Callback Reserved:',
      slotTimezoneNote: '(Dublin Time)',
      calendarInviteSentTo: 'Calendar invite dispatched to',
      smsReminderQueuedFor: 'SMS reminder queued for',
      checklistHeading: 'How to Prepare for Your 15-Minute Engineering Review',
      checklistItems: [
        { bold: '1. Locate your MPRN (11-digit Meter Point Reference Number):', text: 'Found at the top of any recent electricity bill (starts with 10...). Needed for SEAI grant verification.' },
        { bold: '2. Check your annual kWh usage:', text: 'Listed on your annual electricity summary so we size your battery and panel array accurately.' },
        { bold: '3. Save our Dublin desk number:', text: '+353 (0)1 555 0199 so our surveyor’s call isn’t filtered as unknown.' }
      ],
      triageHeader: 'Behind-The-Scenes System Output · Automated Lead Triage & Routing',
      dossierTitle: '1. AI Qualification Dossier',
      routingTitle: '2. Real-Time Routing & Alerts',
      priorityA: 'PRIORITY A · HIGH-INTENT CLOSER ALERT',
      priorityB: 'PRIORITY B · STANDARD ENGINEERING QUEUE',
      priorityC: 'PRIORITY C · NURTURE SEQUENCE',
      systemLabels: {
        solar_pv: 'Solar PV Array (4.4 – 6.2 kWp)',
        solar_battery: 'Hybrid Solar PV + 5.2 kWh Battery',
        heat_pump: 'Air-to-Water Heat Pump Retrofit',
        full_retrofit: 'Full Solar PV + Battery + Heat Pump Bundle'
      },
      eraLabels: {
        pre_2011: 'Pre-2011 (Full SEAI Solar & Heat Pump Grant Tier)',
        '2011_2020': '2011–2020 (SEAI Solar PV Grant Tier)',
        post_2020: 'Post-2020 (Standard / Non-Grant Tier)'
      },
      manualLookupLabel: 'Manual Address Lookup',
      dbPersistedText: 'Fail-safe lead record persisted',
      emailDispatchedText: '48h blueprint confirmation & sales dossier dispatched',
      smsHighIntentText: 'Instant SMS high-intent alert triggered for Senior Closer',
      smsStandardText: 'Standard engineering desk queue assigned',
      prototypeNote: 'Prototype Preview: Shows the structured qualification payload, scoring, and multi-channel routing generated automatically upon form submission.'
    },
    legal: {
      footerDeskTitle: 'Dublin Engineering Desk',
      footerLegalTitle: 'Legal & Compliance',
      legalNoticeLink: 'Company Information & Legal Notice',
      privacyLink: 'Privacy Policy (EU GDPR)',
      cookieSettingsLink: 'Cookie Settings / Withdraw Consent',
      rightsReserved: 'All rights reserved.',
      footerBadgeLine: 'SEAI Registered (SEAI Solar PV Reg. #PV-20489) · Safe Electric (Safe Electric / RECI #R-88412) · Demo Prototype',
      legalNoticeEyebrow: 'COMPANIES ACT 2014 (IRELAND) DISCLOSURE',
      legalNoticeTitle: 'Company Information & Legal Notice',
      privacyEyebrow: 'EU GDPR & DATA PROTECTION ACT 2018 (IRELAND)',
      privacyTitle: 'Privacy Policy',
      authorityName: 'Data Protection Commission (DPC)',
      authorityAddress: '21 Fitzwilliam Square South, Dublin 2, D02 RD28, Ireland (www.dataprotection.ie)',
      governanceText: 'This website and any pre-contractual assessments are governed by the laws of Ireland. Consumers retain all statutory rights under the Consumer Rights Act 2022 (Ireland), including the 14-day statutory cooling-off period for distance contracts where applicable.'
    },
    cookieBanner: {
      title: 'Cookie & Privacy Settings (EU GDPR & Irish ePrivacy Regulations)',
      bodyPrefix: 'uses strictly necessary cookies to secure your assessment form and store your A/B test variant. With your explicit consent, we also use analytics and advertising measurement tags (Google Ads / Meta) to measure campaign performance. Read our',
      policyLinkText: 'Privacy Policy',
      necessaryLabel: 'Strictly Necessary (Always Active)',
      analyticsLabel: 'Analytics Measurement',
      marketingLabel: 'Marketing Attribution',
      hideSettings: 'Hide Settings',
      customise: 'Customise',
      saveSelection: 'Save Selection',
      rejectAll: 'Reject All (Necessary Only)',
      acceptAll: 'Accept All'
    }
  },

  'solar-dach': {
    id: 'solar-dach',
    lang: 'de-AT',
    archetype: 'industrial-bento',
    theme: {
      primary: '#0f172a',
      secondary: '#059669',
      accent: '#c2410c',
      accentHover: '#9a3412',
      bg: '#f8fafc'
    },
    company: {
      brandName: 'AlpenGrid Energietechnik',
      legalName: 'AlpenGrid Energietechnik GmbH (Demo)',
      companyNumber: 'FN 584920k (HG Wien)',
      vatNumber: 'ATU78492014',
      seaiRegNumber: 'E-Control / OeMAG Fachbetrieb #AT-4091',
      safeElectricId: 'Konzessionierter Elektrotechnik-Meisterbetrieb',
      liabilityInsurance: '€5.000.000 Betriebs- & Produkthaftpflichtversicherung',
      registeredAddress: 'Triester Straße 142, 1230 Wien, Österreich',
      directors: ['DI Markus Gruber', 'Ing. Lukas Steiner'],
      phoneDisplay: '+43 1 555 0194',
      phoneHref: 'tel:+4315550194',
      email: 'planung@alpengrid-demo.at',
      mainDomainUrl: 'https://www.alpengrid-demo.at/photovoltaik-foerderung',
      authoritySubline: 'Direktanfrage · Konzessionierter Meisterbetrieb für Photovoltaik & Speicher (Wien, NÖ & Burgenland)',
      turnaroundGuarantee: '3D-Dachanalyse & Fixpreis-Angebot in 48 Stunden'
    },
    variants: {
      A: {
        variantId: 'A_FIXPREIS_FOERDERUNG',
        offerId: 'PV_FIXPREIS_KONZEPT_2026',
        eyebrow: 'EIGENHEIMBESITZER IN WIEN, NIEDERÖSTERREICH & BURGENLAND',
        headline: 'Schluss mit hohen Stromkosten: Photovoltaik & Speicher zum schriftlichen 90-Tage-Fixpreis.',
        subheadline:
          'Prüfen Sie in 45 Sekunden Ihre Förderfähigkeit (USt-Befreiung & Landesförderung), erhalten Sie eine 3D-Dachbelegung und sichern Sie sich ein verbindliches Fixpreis-Angebot ohne versteckte Gerüst- oder Zählerkasten-Aufschläge.',
        ctaText: 'PLZ & Förder-Check starten',
        ctaMicroCopy: 'Kostenlose Ersteinschätzung in 3 Klicks · Dauer: 45 Sek. · Unverbindlich',
        proofMicroText: 'Meisterbetrieb (WKO) · 0 % USt-Abwicklung · Netzbetreiber-Anmeldung inklusive'
      },
      B: {
        variantId: 'B_3D_DACHAUDIT',
        offerId: 'PV_FIXPREIS_KONZEPT_2026',
        eyebrow: 'ZERTIFIZIERTE ENERGIEPLANER & ELEKTROTECHNIK · OSTÖSTERREICH',
        headline: 'Wissen Sie exakt, was Ihr Dach erzeugt — bevor Sie mit einem Verkäufer sprechen.',
        subheadline:
          'Unsere Techniker simulieren Dachneigung, Verschattung und Eigenverbrauchsquote auf Basis Ihrer PLZ und erstellen ein schriftliches Fixpreis-Konzept.',
        ctaText: 'Kostenlose Dach- & Förderanalyse',
        ctaMicroCopy: 'Sofort-Check in 45 Sekunden · Ingenieur-Bericht in 48 Stunden',
        proofMicroText: '€5 Mio. Haftpflicht · 90 Tage Fixpreis-Garantie · Eigene Montageteams'
      }
    },
    hero: {
      badgeTag: 'AT-MEISTERBETRIEB',
      eircodeLabel: 'Schritt 1 · Postleitzahl eingeben (Optional für sofortige Dach-Vorprüfung)',
      eircodePlaceholder: 'z. B. 1230 oder 2340',
      eircodeRegexSource: '^[0-9]{4,5}$',
      eircodeMaxLength: 5,
      eircodeError: 'Bitte geben Sie eine gültige 4- oder 5-stellige Postleitzahl ein.',
      credentialsTitle: 'Geprüfte Meisterbetrieb-Nachweise',
      credentialsBadge: 'AT-NORM',
      credentialsList: [
        { bold: 'Konzessionierter Elektrotechnik-Meisterbetrieb', text: 'inklusive OVE-Prüfbefund & Zählerkasten-Check' },
        { bold: 'Netzbetreiber-Abwicklung', text: '(Wiener Netze / Netz NÖ) komplett vor Montage erledigt' },
        { bold: 'Förder- & USt-Check', text: 'inklusive Einspeisetarif- & Landesförderungs-Prüfung' },
        { bold: '€5.000.000 Betriebshaftpflicht', text: 'und eigene festangestellte Dach-Montageteams' }
      ],
      guaranteeLabel: 'Planungs-Garantie',
      guaranteeDetail: 'Inklusive 3D-Satelliten-Belegungsplan, Verschattungsanalyse und schriftlichem Fixpreis (90 Tage gültig).',
      callAriaPrefix: 'Technische Planung Wien anrufen unter'
    },
    proofMatrix: {
      eyebrow: 'SO FUNKTIONIERT ES · PLANUNG OHNE ÜBERRASCHUNGEN',
      heading: 'In 3 klaren Schritten vom PLZ-Check zur schlüsselfertigen PV-Anlage',
      subline: 'Keine ungenauen Online-Rechner, keine aufdringlichen Vertreterbesuche am Küchentisch.',
      steps: [
        {
          step: 'PHASE 01',
          title: '45-Sekunden PLZ- & Gebäudecheck',
          iconKey: 'compass',
          description: 'Wählen Sie unten Haustyp und Wunschsystem. Unser Planungsbüro prüft Dachneigung, Ausrichtung und Verschattung per Satellitenmodell.'
        },
        {
          step: 'PHASE 02',
          title: 'Netzbetreiber- & Förder-Prüfung',
          iconKey: 'fileCheck',
          description: 'Wir klären Einspeiseleistung, Zählerkasten-Anforderungen und aktuelle Förder- bzw. Steuervorteile vorab für Ihr Fixpreis-Angebot.'
        },
        {
          step: 'PHASE 03',
          title: '1–2 Tage Montage & OVE-Abnahme',
          iconKey: 'wrench',
          description: 'Unsere eigenen Dach- und Elektroteams montieren Anlage, Speicher und Notstrom-Umschaltung inklusive offizieller Inbetriebnahme.'
        }
      ],
      metrics: [
        { label: 'Angebots- & Planungs-SLA', value: 'Innerhalb 48 Std.', sub: 'Schriftlich per E-Mail vor jedem Vor-Ort-Termin' },
        { label: 'Fixpreis-Bindung', value: '90 Kalendertage', sub: 'Inklusive Gerüst & Zählerkasten-Anpassung' },
        { label: 'Verifizierte Referenz-Bilanz', value: '[PLACEHOLDER: Verifizierte Anzahl installierter Anlagen & Google-Bewertungs-Score vor Launch ergänzen]', sub: '', isPlaceholder: true }
      ]
    },
    offerStack: {
      eyebrow: 'KOSTENLOSES PLANUNGSPAKET · OHNE VERPFLICHTUNG',
      heading: 'Ihr vollständiges Photovoltaik- & Förder-Dossier',
      intro: 'Bevor Sie einen einzigen Euro investieren, erstellt unser Ingenieurteam vier konkrete Unterlagen für Ihre Immobilie:',
      items: [
        {
          id: 'lidar',
          title: '1. 3D-Dachbelegung & Verschattungs-Simulation',
          valueTag: 'Inklusive (€290 Wert)',
          detail: 'Modulgenaue Ausrichtung, Kamin-/Gauben-Verschattung und realistischer Jahresertrag auf Basis regionaler Einstrahlungsdaten.'
        },
        {
          id: 'seai',
          title: '2. Netzbetreiber- & Förder-Check',
          valueTag: 'Inklusive (€190 Wert)',
          detail: 'Vorab-Klärung der Netzeinspeisung, Zählerpunkt-Anforderungen und optimaler Förder-/Steuer-Konstellation.'
        },
        {
          id: 'fixed-price',
          title: '3. Schriftliche 90-Tage-Fixpreis-Garantie',
          valueTag: 'Vertragsschutz',
          detail: 'Ihr Angebot enthält Gerüst, DC/AC-Überspannungsschutz, OVE-Prüfbefund und Zählerkasten-Umbau — garantiert ohne Nachträge.'
        },
        {
          id: 'ber',
          title: '4. Speicher- & Autarkie-Wirtschaftlichkeitsplan',
          valueTag: 'Inklusive (€150 Wert)',
          detail: 'Transparente Gegenüberstellung von Eigenverbrauch, Nachtstrom-Abdeckung und Amortisationszeit vor Ihrer Entscheidung.'
        }
      ],
      admissionBadge: 'Ehrliche Vorab-Prüfung (Klartext-Garantie)',
      admissionHeading: 'Wir sagen Ihnen offen, wenn sich Ihr Dach nicht rechnet.',
      admissionBody: 'Nicht jedes Dach ist für Photovoltaik wirtschaftlich sinnvoll. Bei starker Nord-Verschattung, sanierungsbedürftiger Eindeckung oder ungünstiger Statik weisen wir Sie im Bericht sofort darauf hin — und raten Ihnen von einer Investition ab.',
      admissionFooter: 'Warum? Weil ein ehrliches „Nein“ uns beiden unnötige Termine erspart und unsere Qualität als Meisterbetrieb sichert.',
      ctaBoxPrompt: 'Bereit für die echten Zahlen Ihres Daches?',
      ctaBoxButton: '45-Sekunden-Check jetzt starten',
      ctaBoxMicro: 'Schritt 1 dauert 1 Klick · Kontaktdaten erst ganz am Ende'
    },
    funnel: {
      headerTitle: 'PV-Eignungs- & Förder-Schnellcheck',
      completeSuffix: '% erledigt',
      progressAriaLabel: 'Fortschritt der Eignungsprüfung',
      step1Title: 'Schritt 1 von 3: Gebäudetyp wählen',
      step1Sub: 'Tippen Sie auf Ihren Gebäudetyp für die passende Dach- und Netzprüfung.',
      propertyTypes: [
        { id: 'detached', label: 'Einfamilienhaus', sub: 'Freistehendes Dach', iconKey: 'home' },
        { id: 'semi_detached', label: 'Doppelhaushälfte / Reihenhaus', sub: 'Standard-Dachfläche', iconKey: 'home' },
        { id: 'terraced_bungalow', label: 'Bungalow / Mehrparteienhaus', sub: 'Flach- oder Steildach', iconKey: 'building' },
        { id: 'commercial_farm', label: 'Gewerbe / Landwirtschaft', sub: 'Hallen- oder Betriebsdach', iconKey: 'building' }
      ],
      backLabel: 'Zurück',
      step2Indicator: 'SCHRITT 2 VON 3',
      step2Title: 'Schritt 2 von 3: Wunschsystem & Gebäudestatus',
      upgradeLegend: 'Welches System planen Sie?',
      upgradeSystems: [
        { id: 'solar_pv', label: 'Photovoltaik-Anlage', sub: 'Stromkosten tagsüber senken', iconKey: 'sun' },
        { id: 'solar_battery', label: 'PV-Anlage + Stromspeicher', sub: 'Eigenverbrauch & Notstrom maximieren', iconKey: 'battery' },
        { id: 'heat_pump', label: 'PV + Wärmepumpen-Kopplung', sub: 'Heizung & Warmwasser einbinden', iconKey: 'flame' },
        { id: 'full_retrofit', label: 'Komplettpaket (PV + Speicher + Wallbox)', sub: 'Maximale Unabhängigkeit', iconKey: 'layers' }
      ],
      upgradeError: 'Bitte wählen Sie Ihr gewünschtes System aus.',
      buildEraLegend: 'Wann wurde das Gebäude errichtet?',
      buildEras: [
        { id: 'pre_2011', label: 'Vor 2011 errichtet', sub: 'Sanierungs- & Förderfokus' },
        { id: '2011_2020', label: '2011 – 2020 errichtet', sub: 'Moderne Elektroinstallation' },
        { id: 'post_2020', label: 'Nach 2020 / Neubau', sub: 'Aktueller Baustandard' }
      ],
      buildEraError: 'Bitte wählen Sie das Baujahr aus.',
      timelineLegend: 'Geplanter Umsetzungszeitraum?',
      timelines: [
        { id: 'asap_1_2m', label: 'In 1–2 Monaten', sub: 'Bevorzugter Montagetermin' },
        { id: '3_6m', label: 'In 3–6 Monaten', sub: 'Vorausschauende Planung' },
        { id: 'researching', label: 'Nur Zahlen & Förderungen prüfen', sub: 'Orientierungsphase' }
      ],
      timelineError: 'Bitte wählen Sie Ihren Zeitraum aus.',
      step2Button: 'Verfügbarkeit & Fördercheck prüfen',
      step3Title: 'Prüfe Netz-Kapazität & Planungs-Slots...',
      step3Sub: 'Gleiche Ihre Gebäudedaten mit unseren regionalen Montageteams ab.',
      step4BannerTitle: 'Vorprüfung positiv — Ihr 48-Stunden-Konzept ist startklar',
      step4BannerSub: 'Wohin darf unser Planungsbüro Ihre 3D-Dachbelegung und Fixpreis-Kalkulation senden?',
      step4Title: 'Schritt 3 von 3: Wohin sollen wir Ihr Konzept senden?',
      nameLabel: 'Vor- und Nachname *',
      namePlaceholder: 'z. B. Thomas Berger',
      nameError: 'Bitte geben Sie Ihren vollständigen Namen ein.',
      postalLabel: 'Postleitzahl (für 3D-Satelliten-Dachcheck)',
      postalPlaceholder: 'z. B. 1230',
      phoneLabel: 'Telefonnummer (für Rückfragen) *',
      phonePlaceholder: 'z. B. 0664 123 4567',
      phoneRegexSource: '^(\\+43|\\+49|\\+41|0)[0-9]{6,12}$',
      phoneError: 'Bitte geben Sie eine gültige Telefonnummer ein (z. B. 0664 123 4567).',
      emailLabel: 'E-Mail-Adresse *',
      emailPlaceholder: 'thomas@beispiel.at',
      emailError: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      privacyPrefix: 'Ich habe die',
      privacyLinkText: 'Datenschutzerklärung',
      privacySuffix: 'zur Kenntnis genommen und bin einverstanden, dass AlpenGrid Energietechnik GmbH meine Angaben zur Erstellung der angeforderten PV-Einschätzung verarbeitet (Art. 6 Abs. 1 lit. b DSGVO). *',
      privacyError: 'Bitte bestätigen Sie die Kenntnisnahme der Datenschutzerklärung.',
      marketingPrefix: 'Freiwillig:',
      marketingBody: 'Ja, senden Sie mir Förder-Updates und Referenzprojekte per E-Mail oder SMS. Widerruf jederzeit per Abmeldelink oder per E-Mail an',
      submitLoading: 'Planungs-Slot wird reserviert...',
      submitButton: 'Kostenloses 48h-Dach- & Fixpreis-Konzept anfordern',
      submitErrorTemplate: 'Es ist ein Verbindungsfehler aufgetreten ({msg}). Bitte versuchen Sie es erneut oder rufen Sie uns direkt an unter {phone}.',
      boundaryTitle: 'Formular vorübergehend nicht verfügbar',
      boundaryBody: 'Bei der Anzeige ist ein technischer Fehler aufgetreten. Sie erreichen unsere technische Planung sofort telefonisch:',
      boundaryCta: 'Jetzt anrufen:'
    },
    thankYou: {
      channelMessages: {
        cold_paid: {
          badge: 'PRIORITÄTS-RÜCKRUF RESERVIERT',
          headline: 'Ihre Dach- & Förderanalyse liegt jetzt auf unserem Planungs-Desk.',
          expectation: 'Da Sie einen Schnellcheck angefordert haben, meldet sich Projektleiter DI Markus Gruber innerhalb von 2 Geschäftsstunden telefonisch, um Dachdetails vor der 3D-Simulation abzustimmen.'
        },
        high_intent_search: {
          badge: 'TECHNISCHE PRÜFUNG BESTÄTIGT',
          headline: 'Anfrage eingegangen. Ihr 48-Stunden-Fixpreis-Konzept wird erstellt.',
          expectation: 'Wir prüfen Ihre PLZ im Satelliten-Verschattungsmodell und erstellen Ihr schriftliches Fixpreis-Angebot innerhalb von 48 Stunden. Unten können Sie direkt einen 15-Minuten-Termin fixieren.'
        },
        warm_outreach_qr: {
          badge: 'DIREKT-EINLADUNG · BEVORZUGTE BEARBEITUNG',
          headline: 'Willkommen — Ihre Objektprüfung wurde priorisiert.',
          expectation: 'Ihre Anfrage läuft direkt über unsere Ingenieurplanung ohne Zwischenhändler. Wählen Sie unten ein passendes 15-Minuten-Zeitfenster.'
        },
        organic_direct: {
          badge: 'ANFRAGE ERFOLGREICH EINGEGANGEN',
          headline: 'Vielen Dank — Ihr Photovoltaik-Konzept ist in Arbeit.',
          expectation: 'Unser Planungsteam prüft Ihre Angaben und sendet Ihnen Ihre Fixpreis- & Förderübersicht innerhalb von 48 Stunden zu.'
        }
      },
      slotHeading: '15-Minuten-Planungsgespräch direkt reservieren',
      slotSub: 'Wählen Sie ein Wunsch-Zeitfenster — inklusive automatischer Kalender- & SMS-Erinnerung.',
      timeSlots: ['Morgen · 10:00 Uhr', 'Morgen · 14:30 Uhr', 'Donnerstag · 11:15 Uhr', 'Donnerstag · 16:00 Uhr'],
      slotConfirmPrefix: 'Termin bestätigen:',
      slotSelectPlaceholder: 'Bitte oben ein Zeitfenster wählen',
      orCallPrefix: 'Oder direkt anrufen:',
      slotReservedPrefix: 'Rückruf reserviert:',
      slotTimezoneNote: '(MEZ / Wien)',
      calendarInviteSentTo: 'Kalendereinladung gesendet an',
      smsReminderQueuedFor: 'SMS-Erinnerung vorgemerkt für',
      checklistHeading: 'So bereiten Sie sich optimal auf das 15-Minuten-Gespräch vor',
      checklistItems: [
        { bold: '1. Jahresstromverbrauch (kWh) bereithalten:', text: 'Steht auf Ihrer letzten Jahresabrechnung — wichtig für die optimale Speichergröße.' },
        { bold: '2. Zählpunktnummer & Zählerkasten-Standort:', text: 'Hilft uns, die Netzbetreiber-Anmeldung und eventuelle Umbauten sofort einzuschätzen.' },
        { bold: '3. Durchwahl speichern:', text: '+43 1 555 0194, damit unser Rückruf nicht als unbekannte Nummer untergeht.' }
      ],
      triageHeader: 'System-Vorschau im Hintergrund · Automatisierte KI-Lead-Triage & Routing',
      dossierTitle: '1. KI-Qualifizierungs-Dossier',
      routingTitle: '2. Echtzeit-Routing & Benachrichtigungen',
      priorityA: 'PRIORITÄT A · SOFORT-ALARM AN PROJEKTLEITER',
      priorityB: 'PRIORITÄT B · REGULÄRE INGENIEUR-QUEUE',
      priorityC: 'PRIORITÄT C · INFORMATIONSPFAD',
      systemLabels: {
        solar_pv: 'Photovoltaik-Anlage (6 – 10 kWp)',
        solar_battery: 'Hybrid-PV + 10 kWh Stromspeicher',
        heat_pump: 'PV + Wärmepumpen-Systemkopplung',
        full_retrofit: 'Komplettpaket (PV + Speicher + Wallbox)'
      },
      eraLabels: {
        pre_2011: 'Bestandsgebäude vor 2011 (Sanierungs- & Zählerkasten-Check)',
        '2011_2020': 'Baujahr 2011–2020 (Standard-Anschluss)',
        post_2020: 'Neubau ab 2020'
      },
      manualLookupLabel: 'Manuelle Adressprüfung',
      dbPersistedText: 'Ausfallsicher in Datenbank gespeichert',
      emailDispatchedText: '48h-Konzept-Bestätigung & Vertriebs-Dossier versendet',
      smsHighIntentText: 'Sofort-SMS-Eil-Alert an Projektleitung ausgelöst',
      smsStandardText: 'Planungs-Desk-Queue zugewiesen',
      prototypeNote: 'Prototyp-Vorschau: Zeigt die strukturierte KI-Bewertung und das Echtzeit-Routing, das automatisch beim Absenden erzeugt wird.'
    },
    legal: {
      footerDeskTitle: 'Technisches Planungsbüro',
      footerLegalTitle: 'Rechtliches & Datenschutz',
      legalNoticeLink: 'Impressum & Firmenbuchdaten',
      privacyLink: 'Datenschutzerklärung (DSGVO)',
      cookieSettingsLink: 'Cookie-Einstellungen / Widerruf',
      rightsReserved: 'Alle Rechte vorbehalten.',
      footerBadgeLine: 'Konzessionierter Meisterbetrieb · E-Control / OeMAG · Demo-Prototyp',
      legalNoticeEyebrow: 'OFFENLEGUNG GEMÄSS § 5 ECG & § 14 UGB',
      legalNoticeTitle: 'Impressum & Unternehmensangaben',
      privacyEyebrow: 'DSGVO & ÖSTERREICHISCHES DATENSCHUTZGESETZ (DSG)',
      privacyTitle: 'Datenschutzerklärung',
      authorityName: 'Österreichische Datenschutzbehörde (DSB)',
      authorityAddress: 'Barichgasse 40-42, 1030 Wien, Österreich (www.dsb.gv.at)',
      governanceText: 'Es gilt österreichisches Recht. Verbraucher behalten sämtliche gesetzlichen Rücktritts- und Gewährleistungsrechte nach dem FAGG und KSchG.'
    },
    cookieBanner: {
      title: 'Cookie- & Datenschutzeinstellungen (DSGVO & § 165 TKG 2021)',
      bodyPrefix: 'verwendet technisch notwendige Cookies zur Absicherung des Anfrageformulars. Nur mit Ihrer ausdrücklichen Einwilligung nutzen wir Analyse- und Kampagnen-Tags zur Erfolgsmessung. Details finden Sie in unserer',
      policyLinkText: 'Datenschutzerklärung',
      necessaryLabel: 'Technisch notwendig (Immer aktiv)',
      analyticsLabel: 'Analyse & Reichweitenmessung',
      marketingLabel: 'Kampagnen-Attribution',
      hideSettings: 'Optionen ausblenden',
      customise: 'Anpassen',
      saveSelection: 'Auswahl speichern',
      rejectAll: 'Alle ablehnen (Nur Notwendige)',
      acceptAll: 'Alle akzeptieren'
    }
  },

  'clinic-dach': {
    id: 'clinic-dach',
    lang: 'de-AT',
    archetype: 'editorial-calm',
    theme: {
      primary: '#134e4a',
      secondary: '#0f766e',
      accent: '#be123c',
      accentHover: '#9f1239',
      bg: '#fafafa'
    },
    company: {
      brandName: 'VenaCare Gefäß- & Laserzentrum',
      legalName: 'Dr. med. Elena Weber · Fachärztin für Chirurgie & Gefäßmedizin (Demo)',
      companyNumber: 'Ärztekammer-Nr. 48291-19',
      vatNumber: 'USt-befreit gem. § 6 Abs. 1 Z 19 UStG',
      seaiRegNumber: 'Mitglied der Österr. Gesellschaft für Gefäßchirurgie',
      safeElectricId: 'ISO-9001 zertifiziertes Eingriffs- & Laserzentrum',
      liabilityInsurance: 'Berufshaftpflichtversicherung über Ärztekammer für Wien',
      registeredAddress: 'Alser Straße 28/4, 1090 Wien, Österreich',
      directors: ['Dr. med. univ. Elena Weber'],
      phoneDisplay: '+43 1 555 0188',
      phoneHref: 'tel:+4315550188',
      email: 'ordination@venacare-demo.at',
      mainDomainUrl: 'https://www.venacare-demo.at/venenlaser-therapie',
      authoritySubline: 'Spezialambulanz für minimalinvasive Venen- & Lasertherapie · Alle Kassen & Privat (Wien 9)',
      turnaroundGuarantee: 'Facharzt-Ersteinschätzung & Terminvorschlag innerhalb 24 Stunden'
    },
    variants: {
      A: {
        variantId: 'A_SCHONENDE_THERAPIE',
        offerId: 'VENEN_CHECK_WIEN_2026',
        eyebrow: 'FACHÄRZTLICHES GEFÄSSZENTRUM · WIEN 9 (ALLE KASSEN & PRIVAT)',
        headline: 'Schwere Beine & sichtbare Krampfadern schonend behandeln — ohne Klinikaufenthalt.',
        subheadline:
          'Moderne endovenöse Laser- und Mikroschaum-Therapie in lokaler Betäubung: In 45 Minuten ambulant durchgeführt, sofort wieder gehfähig und ohne klassisches Venen-Stripping.',
        ctaText: 'Diskreten Vorab-Check starten',
        ctaMicroCopy: 'Vertrauliche Ersteinschätzung in 3 Klicks · Dauer: 45 Sek.',
        proofMicroText: 'Facharzt-Ordination Wien · Ambulant in 45 Min. · Alle Kassen & Privat'
      },
      B: {
        variantId: 'B_DUPLEX_DIAGNOSTIK',
        offerId: 'VENEN_CHECK_WIEN_2026',
        eyebrow: 'SPEZIALISTIN FÜR MINIMALINVASIVE GEFÄSSMEDIZIN · WIEN',
        headline: 'Schmerzfreie Ultraschall-Venenanalyse & individueller Therapieplan vom Facharzt.',
        subheadline:
          'Beantworten Sie 3 kurze Fragen zu Ihren Beschwerden — wir reservieren einen diskreten Untersuchungstermin ohne lange Wartezeit.',
        ctaText: 'Jetzt Beschwerde-Check starten',
        ctaMicroCopy: '100 % vertraulich · Rückmeldung binnen 24 Stunden',
        proofMicroText: 'Keine Vollnarkose · Sofort alltagstauglich · Direktabrechnung Wahlarzt/Kasse'
      }
    },
    hero: {
      badgeTag: 'FACHARZT-PRAXIS',
      eircodeLabel: 'Schritt 1 · Postleitzahl eingeben (Optional für Anfahrts- & Terminplanung)',
      eircodePlaceholder: 'z. B. 1090 Wien',
      eircodeRegexSource: '^[0-9]{4,5}$',
      eircodeMaxLength: 5,
      eircodeError: 'Bitte geben Sie eine gültige 4- oder 5-stellige Postleitzahl ein.',
      credentialsTitle: 'Medizinische Qualitäts- & Sicherheitsstandards',
      credentialsBadge: 'MED-CERT',
      credentialsList: [
        { bold: 'Fachärztliche Duplex-Sonographie', text: 'schmerzfreie Farbultraschall-Diagnostik beim Ersttermin' },
        { bold: 'Minimalinvasive Laser- & Mikroschaum-Verfahren', text: 'ohne Vollnarkose und ohne Narbenbildung' },
        { bold: 'Ambulant & sofort mobil', text: 'Sie verlassen die Ordination direkt nach dem Eingriff zu Fuß' },
        { bold: 'Transparente Kosten- & Kassenklärung', text: 'vor jeder Behandlung schriftlich aufgegliedert' }
      ],
      guaranteeLabel: 'Diskretions- & Terminzusage',
      guaranteeDetail: 'Persönliche Rückmeldung durch unser Ordinationsteam innerhalb von 24 Stunden — ohne Callcenter.',
      callAriaPrefix: 'Ordination Wien direkt anrufen unter'
    },
    proofMatrix: {
      eyebrow: 'BEHANDLUNGSABLAUF · SANFT & TRANSPARENT',
      heading: 'In 3 ruhigen Schritten zu spürbar leichteren Beinen',
      subline: 'Medizinische Aufklärung auf Augenhöhe — ohne Zeitdruck und ohne unnötige Operationen.',
      steps: [
        {
          step: 'SCHRITT 01',
          title: '45-Sekunden Symptom-Vorabcheck',
          iconKey: 'compass',
          description: 'Wählen Sie unten Ihre Beschwerden und gewünschte Behandlungsart. So bereitet Frau Dr. Weber Ihren Termin gezielt vor.'
        },
        {
          step: 'SCHRITT 02',
          title: 'Schmerzfreie Ultraschall-Untersuchung',
          iconKey: 'fileCheck',
          description: 'In der Ordination prüfen wir per hochauflösendem Farb-Duplex-Ultraschall Ihre Venenklappen — völlig schmerzfrei in 20 Minuten.'
        },
        {
          step: 'SCHRITT 03',
          title: 'Ambulante Therapie & Nachsorge',
          iconKey: 'wrench',
          description: 'Falls medizinisch sinnvoll, erfolgt die minimalinvasive Laser- oder Mikroschaum-Behandlung ambulant in lokaler Betäubung.'
        }
      ],
      metrics: [
        { label: 'Rückmeldung der Ordination', value: 'Innerhalb 24 Std.', sub: 'Diskret per Telefon oder E-Mail' },
        { label: 'Behandlungsdauer ambulant', value: 'ca. 45 Minuten', sub: 'Keine Vollnarkose, sofort wieder gehfähig' },
        { label: 'Patientenzufriedenheit', value: '[PLACEHOLDER: Verifizierte Anzahl durchgeführter Behandlungen & DocFinder-Score vor Launch ergänzen]', sub: '', isPlaceholder: true }
      ]
    },
    offerStack: {
      eyebrow: 'IHRE ERSTBERATUNG · KLAR & TRANSPARENT',
      heading: 'Was Sie beim Ersttermin in unserer Ordination erwartet',
      intro: 'Wir nehmen uns Zeit für eine gründliche Diagnostik, bevor wir eine Therapie empfehlen:',
      items: [
        {
          id: 'lidar',
          title: '1. Hochauflösender Farb-Duplex-Ultraschall',
          valueTag: 'Kassen- / Wahlarztleistung',
          detail: 'Exakte Darstellung des Blutflusses und der Venenklappen in beiden Beinen ohne Strahlenbelastung.'
        },
        {
          id: 'seai',
          title: '2. Individueller Therapie- & Stufenplan',
          valueTag: 'Facharzt-Befund',
          detail: 'Abwägung zwischen konservativer Kompression, Mikroschaum-Verödung und endovenösem Laserverfahren.'
        },
        {
          id: 'fixed-price',
          title: '3. Schriftliche Honorar- & Kostenerstattungs-Übersicht',
          valueTag: 'Volle Transparenz',
          detail: 'Sie erhalten vorab eine genaue Aufstellung über Kassenleistung, Privatversicherung und eventuellen Selbstbehalt.'
        },
        {
          id: 'ber',
          title: '4. Strukturierte Ultraschall-Nachkontrolle',
          valueTag: 'Inklusive',
          detail: 'Kontrolltermin nach der Behandlung zur Sicherstellung des medizinischen und ästhetischen Ergebnisses.'
        }
      ],
      admissionBadge: 'Ärztliche Sorgfaltspflicht',
      admissionHeading: 'Wir behandeln nur, wenn es medizinisch sinnvoll ist.',
      admissionBody: 'Nicht jede sichtbare Besenreiser-Vene erfordert sofort einen Lasereingriff. Wenn bei Ihnen eine konservative Maßnahme ausreicht oder zunächst eine andere Abklärung ratsam ist, sagen wir Ihnen das im Erstgespräch offen.',
      admissionFooter: 'Denn nachhaltige Gefäßmedizin basiert auf Vertrauen und einer ehrlichen Indikationsstellung.',
      ctaBoxPrompt: 'Möchten Sie Ihre Beschwerden fachärztlich abklären lassen?',
      ctaBoxButton: 'Vertraulichen Vorab-Check starten',
      ctaBoxMicro: 'Dauert 45 Sekunden · Kontaktdaten erst im letzten Schritt'
    },
    funnel: {
      headerTitle: 'Vertraulicher Venen- & Symptom-Check',
      completeSuffix: '% ausgefüllt',
      progressAriaLabel: 'Fortschritt des Vorab-Checks',
      step1Title: 'Schritt 1 von 3: Welches Anliegen führt Sie zu uns?',
      step1Sub: 'Wählen Sie den Bereich aus, der am besten auf Ihre Situation zutrifft.',
      propertyTypes: [
        { id: 'detached', label: 'Sichtbare Krampfadern', sub: 'Deutlich hervortretende Venen', iconKey: 'home' },
        { id: 'semi_detached', label: 'Schwere / geschwollene Beine', sub: 'Spannungsgefühl am Abend', iconKey: 'home' },
        { id: 'terraced_bungalow', label: 'Besenreiser (ästhetisch)', sub: 'Feine rote/blaue Äderchen', iconKey: 'building' },
        { id: 'commercial_farm', label: 'Zweitmeinung / Vorsorge', sub: 'Abklärung vor geplanter OP', iconKey: 'building' }
      ],
      backLabel: 'Zurück',
      step2Indicator: 'SCHRITT 2 VON 3',
      step2Title: 'Schritt 2 von 3: Gewünschte Methode & Versicherungsstatus',
      upgradeLegend: 'Welche Behandlungsrichtung interessiert Sie?',
      upgradeSystems: [
        { id: 'solar_pv', label: 'Ultraschall-Erstdiagnostik', sub: 'Ursache schmerzfrei abklären', iconKey: 'sun' },
        { id: 'solar_battery', label: 'Minimalinvasive Lasertherapie', sub: 'Ambulant ohne Stripping-OP', iconKey: 'battery' },
        { id: 'heat_pump', label: 'Mikroschaum-Verödung', sub: 'Schonend für Seitenäste & Besenreiser', iconKey: 'flame' },
        { id: 'full_retrofit', label: 'Kombinationstherapie (Funktion & Ästhetik)', sub: 'Umfassendes Behandlungskonzept', iconKey: 'layers' }
      ],
      upgradeError: 'Bitte wählen Sie eine Option aus.',
      buildEraLegend: 'Wie sind Sie versichert?',
      buildEras: [
        { id: 'pre_2011', label: 'ÖGK / SVS / BVAEB + Zusatzversicherung', sub: 'Direktabrechnung / Wahlarzt-Rückerstattung' },
        { id: '2011_2020', label: 'Gesetzliche Krankenkasse (ÖGK/SVS/BVAEB)', sub: 'Kassenleistung + Wahlarzt-Honorar' },
        { id: 'post_2020', label: 'Privatpatient / Selbstzahler', sub: 'Kurzfristige Wunschtermine' }
      ],
      buildEraError: 'Bitte wählen Sie Ihren Versicherungsstatus aus.',
      timelineLegend: 'Wann wünschen Sie Ihren Termin?',
      timelines: [
        { id: 'asap_1_2m', label: 'Möglichst rasch (nächste 2 Wochen)', sub: 'Akute Beschwerden' },
        { id: '3_6m', label: 'In den nächsten 1–2 Monaten', sub: 'Planbarer Wunschtermin' },
        { id: 'researching', label: 'Vorerst nur unverbindliche Rückfrage', sub: 'Informationsphase' }
      ],
      timelineError: 'Bitte wählen Sie Ihren Wunschzeitraum aus.',
      step2Button: 'Freie Ordinationstermine prüfen',
      step3Title: 'Prüfe freie Facharzt-Slots in der Ordination...',
      step3Sub: 'Stimme Ihre Angaben mit unserem Terminkalender in Wien 9 ab.',
      step4BannerTitle: 'Terminfenster verfügbar — Vertrauliche Anfrage bereit',
      step4BannerSub: 'Wie darf unser Ordinationsteam Sie für Ihren Terminvorschlag kontaktieren?',
      step4Title: 'Schritt 3 von 3: Ihre Kontaktdaten für die Terminvereinbarung',
      nameLabel: 'Vor- und Nachname *',
      namePlaceholder: 'z. B. Mag. Julia Hofstätter',
      nameError: 'Bitte geben Sie Ihren vollständigen Namen ein.',
      postalLabel: 'Postleitzahl (Optional)',
      postalPlaceholder: 'z. B. 1090',
      phoneLabel: 'Telefonnummer für Rückruf *',
      phonePlaceholder: 'z. B. 0664 123 4567',
      phoneRegexSource: '^(\\+43|\\+49|\\+41|0)[0-9]{6,12}$',
      phoneError: 'Bitte geben Sie eine gültige Telefonnummer ein.',
      emailLabel: 'E-Mail-Adresse *',
      emailPlaceholder: 'julia@beispiel.at',
      emailError: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      privacyPrefix: 'Ich habe die',
      privacyLinkText: 'Datenschutzerklärung',
      privacySuffix: 'zur Kenntnis genommen und willige ein, dass die Ordination Dr. Elena Weber meine Angaben zur Terminvereinbarung und medizinischen Vorab-Einschätzung verarbeitet (Art. 6 Abs. 1 lit. b & Art. 9 Abs. 2 lit. a DSGVO). *',
      privacyError: 'Bitte bestätigen Sie die Datenschutzerklärung für Ihre Terminanfrage.',
      marketingPrefix: 'Freiwillig:',
      marketingBody: 'Ja, ich möchte per SMS an meinen vereinbarten Ordinationstermin erinnert werden. Widerruf jederzeit möglich per E-Mail an',
      submitLoading: 'Terminvorschlag wird gesichert...',
      submitButton: 'Vertraulichen Terminvorschlag anfordern',
      submitErrorTemplate: 'Es ist ein Verbindungsfehler aufgetreten ({msg}). Bitte rufen Sie unsere Ordination direkt an unter {phone}.',
      boundaryTitle: 'Online-Terminanfrage vorübergehend nicht verfügbar',
      boundaryBody: 'Bei der Anzeige ist ein Fehler aufgetreten. Bitte kontaktieren Sie unsere Ordination direkt telefonisch:',
      boundaryCta: 'Ordination anrufen:'
    },
    thankYou: {
      channelMessages: {
        cold_paid: {
          badge: 'DISKRETER RÜCKRUF VORGEMERKT',
          headline: 'Ihre Terminanfrage liegt jetzt persönlich bei unserem Ordinationsteam.',
          expectation: 'Unsere Ordinationsassistenz meldet sich innerhalb von 24 Stunden telefonisch bei Ihnen, um einen ruhigen Untersuchungstermin ohne Wartezeit zu vereinbaren.'
        },
        high_intent_search: {
          badge: 'FACHARZT-ANFRAGE BESTÄTIGT',
          headline: 'Vielen Dank. Wir haben Ihre Angaben für die Erstuntersuchung vorbereitet.',
          expectation: 'Sie erhalten innerhalb von 24 Stunden unseren Terminvorschlag. Unten können Sie direkt ein bevorzugtes Rückruf-Zeitfenster reservieren.'
        },
        warm_outreach_qr: {
          badge: 'DIREKT-TERMINVERGABE',
          headline: 'Willkommen — Ihre Anfrage wird bevorzugt bearbeitet.',
          expectation: 'Wählen Sie unten ein passendes Zeitfenster für einen kurzen Rückruf durch unsere Ordination.'
        },
        organic_direct: {
          badge: 'ANFRAGE EINGEGANGEN',
          headline: 'Vielen Dank — Wir melden uns in Kürze mit Ihrem Terminvorschlag.',
          expectation: 'Unser Ordinationsteam setzt sich innerhalb von 24 Stunden vertraulich mit Ihnen in Verbindung.'
        }
      },
      slotHeading: 'Bevorzugtes Rückruf-Zeitfenster auswählen',
      slotSub: 'Wählen Sie eine Uhrzeit, zu der Sie ungestört telefonieren können.',
      timeSlots: ['Morgen · 09:30 Uhr', 'Morgen · 15:00 Uhr', 'Donnerstag · 10:30 Uhr', 'Donnerstag · 17:00 Uhr'],
      slotConfirmPrefix: 'Zeitfenster wählen:',
      slotSelectPlaceholder: 'Bitte oben ein Zeitfenster auswählen',
      orCallPrefix: 'Oder direkt anrufen:',
      slotReservedPrefix: 'Rückruf-Wunsch notiert:',
      slotTimezoneNote: '(Wien)',
      calendarInviteSentTo: 'Bestätigung gesendet an',
      smsReminderQueuedFor: 'SMS-Terminerinnerung vorgemerkt für',
      checklistHeading: 'Hinweise für Ihren ersten Ordinationsbesuch',
      checklistItems: [
        { bold: '1. E-Card & vorhandene Befunde mitbringen:', text: 'Falls bereits ältere Gefäßbefunde oder Medikamentenlisten vorliegen.' },
        { bold: '2. Bequeme Kleidung wählen:', text: 'Für die schmerzfreie Ultraschall-Untersuchung im Stehen und Liegen.' },
        { bold: '3. Ordinationsnummer speichern:', text: '+43 1 555 0188, damit Sie unseren Rückruf sofort zuordnen können.' }
      ],
      triageHeader: 'System-Vorschau im Hintergrund · Automatisierte Patienten-Triage & Termin-Routing',
      dossierTitle: '1. Medizinisches Vorab-Dossier',
      routingTitle: '2. Ordinations-Routing & Terminschutz',
      priorityA: 'PRIORITÄT A · KURZFRISTIGER AKUT-SLOT',
      priorityB: 'PRIORITÄT B · REGULÄRE FACHARZT-SPRECHSTUNDE',
      priorityC: 'PRIORITÄT C · BERATUNGSTERMIN',
      systemLabels: {
        solar_pv: 'Duplex-Ultraschall Erstdiagnostik',
        solar_battery: 'Endovenöse Lasertherapie (ambulant)',
        heat_pump: 'Mikroschaum-Sklerosierung',
        full_retrofit: 'Kombiniertes Venen- & Ästhetik-Konzept'
      },
      eraLabels: {
        pre_2011: 'Kasse + Zusatzversicherung (Wahlarzt-Einreichung)',
        '2011_2020': 'Gesetzliche Krankenkasse (ÖGK/SVS/BVAEB)',
        post_2020: 'Privatpatient / Selbstzahler'
      },
      manualLookupLabel: 'Wien / Umgebung',
      dbPersistedText: 'DSGVO-konform im Ordinationssystem erfasst',
      emailDispatchedText: 'Terminbestätigung & Checkliste versendet',
      smsHighIntentText: 'Prioritäts-Hinweis an Ordinationsleitung ausgelöst',
      smsStandardText: 'Terminkalender-Queue zugewiesen',
      prototypeNote: 'Prototyp-Vorschau: Zeigt die strukturierte Vorab-Triage und Termin-Automation für Arztpraxen & Kliniken.'
    },
    legal: {
      footerDeskTitle: 'Ordination & Terminvergabe',
      footerLegalTitle: 'Rechtliches & Datenschutz',
      legalNoticeLink: 'Impressum & Ärztekammer-Angaben',
      privacyLink: 'Datenschutzerklärung (DSGVO)',
      cookieSettingsLink: 'Cookie-Einstellungen / Widerruf',
      rightsReserved: 'Alle Rechte vorbehalten.',
      footerBadgeLine: 'Fachärztin für Chirurgie & Gefäßmedizin · Ärztekammer für Wien · Demo-Prototyp',
      legalNoticeEyebrow: 'OFFENLEGUNG GEMÄSS § 5 ECG & § 52 ÄRZTEG',
      legalNoticeTitle: 'Impressum & Berufsrechtliche Angaben',
      privacyEyebrow: 'DSGVO (ART. 6 & ART. 9 GESUNDHEITSDATEN) & DSG',
      privacyTitle: 'Datenschutzerklärung',
      authorityName: 'Österreichische Datenschutzbehörde (DSB)',
      authorityAddress: 'Barichgasse 40-42, 1030 Wien, Österreich (www.dsb.gv.at)',
      governanceText: 'Es gilt österreichisches Recht. Alle ärztlichen Leistungen unterliegen dem österreichischen Ärztegesetz 1998 und der ärztlichen Schweigepflicht.'
    },
    cookieBanner: {
      title: 'Cookie- & Datenschutzeinstellungen (DSGVO & § 165 TKG 2021)',
      bodyPrefix: 'verwendet technisch notwendige Cookies für die sichere Übermittlung Ihrer Terminanfrage. Analyse- und Kampagnen-Tags werden erst nach Ihrer ausdrücklichen Zustimmung geladen. Details finden Sie in unserer',
      policyLinkText: 'Datenschutzerklärung',
      necessaryLabel: 'Technisch notwendig (Immer aktiv)',
      analyticsLabel: 'Anonyme Reichweitenmessung',
      marketingLabel: 'Kampagnen-Zuordnung',
      hideSettings: 'Optionen ausblenden',
      customise: 'Anpassen',
      saveSelection: 'Auswahl speichern',
      rejectAll: 'Alle ablehnen (Nur Notwendige)',
      acceptAll: 'Alle akzeptieren'
    }
  }
};

export function resolveActivePreset(): PresetConfig {
  if (typeof window === 'undefined') return PRESET_CONFIGS[ACTIVE_PRESET_ID];
  const params = new URLSearchParams(window.location.search);
  const queryPreset = params.get('preset') as PresetId | null;
  if (queryPreset && queryPreset in PRESET_CONFIGS) {
    return PRESET_CONFIGS[queryPreset];
  }
  return PRESET_CONFIGS[ACTIVE_PRESET_ID];
}

export const ACTIVE_PRESET: PresetConfig = PRESET_CONFIGS[ACTIVE_PRESET_ID];
export const COMPANY_INFO = ACTIVE_PRESET.company;
export const OFFER_VARIANTS = ACTIVE_PRESET.variants;
export const OFFER_STACK_ITEMS = ACTIVE_PRESET.offerStack.items;

export function resolveActiveVariant(preset: PresetConfig = resolveActivePreset()): OfferVariant {
  if (typeof window === 'undefined') return preset.variants.A;

  const params = new URLSearchParams(window.location.search);
  const queryV = params.get('v');
  if (queryV === 'A' || queryV === 'B') {
    document.cookie = `eg_ab_variant=${queryV}; Path=/; Max-Age=2592000; SameSite=Lax`;
    return preset.variants[queryV];
  }

  const cookieMatch = document.cookie.match(/(?:^|;\s*)eg_ab_variant=(A|B)/);
  if (cookieMatch && (cookieMatch[1] === 'A' || cookieMatch[1] === 'B')) {
    return preset.variants[cookieMatch[1]];
  }

  const assigned: VariantKey = 'A';
  document.cookie = `eg_ab_variant=${assigned}; Path=/; Max-Age=2592000; SameSite=Lax`;
  return preset.variants[assigned];
}
