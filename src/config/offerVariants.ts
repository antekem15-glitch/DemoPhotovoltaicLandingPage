export type VariantKey = 'A' | 'B';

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

export const COMPANY_INFO = {
  brandName: 'Emerald Grid Solar',
  legalName: 'Emerald Grid Solar Engineering Ltd (Demo)',
  companyNumber: '748291 (Sample)',
  vatNumber: 'IE4189204H (Sample)',
  seaiRegNumber: 'SEAI Solar PV Reg. #PV-20489',
  safeElectricId: 'Safe Electric / RECI #R-88412',
  liabilityInsurance: '€6,500,000 Public Liability & €2,600,000 Professional Indemnity',
  registeredAddress: 'Unit 4, Ballymount Industrial Estate, Dublin 12, D12 V2K8, Ireland',
  directors: ['Liam O’Connor, B.Eng.', 'Aoife Byrne, M.Sc.'] as const,
  phoneDisplay: '+353 (0)1 555 0199',
  phoneHref: 'tel:+35315550199',
  email: 'enquiries@emeraldgridsolar-demo.ie',
  mainDomainUrl: 'https://demophotovoltaic.vercel.app',
  authoritySubline:
    'Solar PV · Battery Storage · EV Infrastructure (26 Counties, Ireland)',
  turnaroundGuarantee: 'Response within 4 business hours · 10-Year Workmanship Guarantee'
} as const;

export const OFFER_VARIANTS: Record<VariantKey, OfferVariant> = {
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
};

export const OFFER_STACK_ITEMS: readonly OfferStackItem[] = [
  {
    id: 'lidar',
    title: '1. Eircode Roof Orientation, Pitch & Shading Check',
    valueTag: 'Included',
    detail:
      'Remote orientation, roof-type assessment, and ESB grid-phase check using your Eircode before scheduling an engineer visit.'
  },
  {
    id: 'seai',
    title: '2. SEAI Grant & ESB Networks NC6 / NC7 Guidance',
    valueTag: 'Included',
    detail:
      'Support with SEAI grant steps, MPRN checks, and ESB Networks micro-generation (NC6) or mini-generation (NC7) notifications.'
  },
  {
    id: 'fixed-price',
    title: '3. On-Site Structural & Consumer Unit Audit',
    valueTag: 'Transparent Scope',
    detail:
      'Physical rafter/purlin inspection, fuse-board capacity check, and a written itemised proposal prior to installation.'
  },
  {
    id: 'ber',
    title: '4. Safe Electric Commissioning & Handover Pack',
    valueTag: 'RECI Certified',
    detail:
      'Turnkey mounting, hybrid inverter and battery commissioning, RECI certification, and SEAI documentation support.'
  }
];

export function resolveActiveVariant(): OfferVariant {
  if (typeof window === 'undefined') return OFFER_VARIANTS.A;

  const params = new URLSearchParams(window.location.search);
  const queryV = params.get('v');
  if (queryV === 'A' || queryV === 'B') {
    document.cookie = `eg_ab_variant=${queryV}; Path=/; Max-Age=2592000; SameSite=Lax`;
    return OFFER_VARIANTS[queryV];
  }

  const cookieMatch = document.cookie.match(/(?:^|;\s*)eg_ab_variant=(A|B)/);
  if (cookieMatch && (cookieMatch[1] === 'A' || cookieMatch[1] === 'B')) {
    return OFFER_VARIANTS[cookieMatch[1]];
  }

  const assigned: VariantKey = 'A';
  document.cookie = `eg_ab_variant=${assigned}; Path=/; Max-Age=2592000; SameSite=Lax`;
  return OFFER_VARIANTS[assigned];
}