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
  brandName: 'EmeraldGrid Energy',
  legalName: 'EmeraldGrid Renewables Limited',
  companyNumber: '718492',
  vatNumber: 'IE3948210KH',
  seaiRegNumber: 'SEAI-REG-10482',
  safeElectricId: 'RECI-88412',
  liabilityInsurance: '€6,500,000 Public & Employer Liability',
  registeredAddress: 'Unit 4B, Naas Road Business Park, Dublin 12, D12 X8P4, Ireland',
  directors: ['Liam O’Connor', 'Siobhán Byrne'] as const,
  phoneDisplay: '01 555 0194',
  phoneHref: 'tel:+35315550194',
  email: 'assessments@emeraldgrid-energy.ie',
  mainDomainUrl: 'https://www.emeraldgrid-energy.ie/solar-heat-pump-grants',
  authoritySubline:
    'Direct Grant Assessment · SEAI & Safe Electric Registered Contractor (Leinster & Dublin)',
  turnaroundGuarantee: '48-Hour Technical Roof & Grant Report'
} as const;

export const OFFER_VARIANTS: Record<VariantKey, OfferVariant> = {
  A: {
    variantId: 'A_GRANT_DEDUCTED_UPFRONT',
    offerId: 'SEAI_FIXED_PRICE_BLUEPRINT_2026',
    eyebrow: 'HOMEOWNERS IN DUBLIN, KILDARE, MEATH & WICKLOW (BUILT PRE-2011)',
    headline: 'Fixed-Price Solar PV & Heat Pumps — With SEAI Grants Deducted Upfront.',
    subheadline:
      'Find out in 45 seconds which SEAI grants your home qualifies for, see your exact LiDAR roof yield, and lock in a written 90-day fixed-price quote with zero hidden scaffolding or fuse-board extras.',
    ctaText: 'Check My Eircode & Grant Eligibility',
    ctaMicroCopy: 'Free 48-hour technical blueprint · Takes 45 seconds · Zero obligation',
    proofMicroText: 'SEAI Registered (#10482) · Safe Electric Certified · ESB NC6 Handled'
  },
  B: {
    variantId: 'B_LIDAR_SAVINGS_AUDIT',
    offerId: 'SEAI_FIXED_PRICE_BLUEPRINT_2026',
    eyebrow: 'SEAI-REGISTERED RETROFIT & SOLAR ENGINEERS · LEINSTER',
    headline: 'Stop Guessing What Your Roof Can Generate. Get a LiDAR Solar & SEAI Grant Audit.',
    subheadline:
      'Before you speak to a single salesperson, our engineers model your exact roof pitch, Irish cloud-cover yield, and BER upgrade path—backed by a written fixed-price installation guarantee.',
    ctaText: 'Get My Free Roof & Grant Audit',
    ctaMicroCopy: 'Instant eligibility check · 48-hour engineering report · No cold calls',
    proofMicroText: '€6.5M Insured · Written 90-Day Fixed Price · Full SEAI Paperwork Included'
  }
};

export const OFFER_STACK_ITEMS: readonly OfferStackItem[] = [
  {
    id: 'lidar',
    title: '1. Satellite 3D LiDAR Roof & Shading Simulation',
    valueTag: 'Included (€290 Value)',
    detail:
      'Panel-by-panel orientation, chimney shading, and annual kWh output calculated using Irish Met Éireann solar irradiance data.'
  },
  {
    id: 'seai',
    title: '2. SEAI Grant & ESB Networks NC6 Eligibility Audit',
    valueTag: 'Included (€190 Value)',
    detail:
      'Complete verification of your MPRN, pre-2011 build eligibility, and direct grant deduction paperwork handled by our compliance desk.'
  },
  {
    id: 'fixed-price',
    title: '3. Written 90-Day Fixed-Price Installation Guarantee',
    valueTag: 'Contractual Protection',
    detail:
      'Your quote includes scaffolding, Safe Electric certification, bird-proofing mesh, and consumer unit upgrades—guaranteed not to increase by €1.'
  },
  {
    id: 'ber',
    title: '4. Post-Works BER Rating Roadmap',
    valueTag: 'Included (€150 Value)',
    detail:
      'Clear projection of your Building Energy Rating (BER) uplift and Green Mortgage rate eligibility before you commit.'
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

  const assigned: VariantKey = Math.random() < 0.5 ? 'A' : 'B';
  document.cookie = `eg_ab_variant=${assigned}; Path=/; Max-Age=2592000; SameSite=Lax`;
  return OFFER_VARIANTS[assigned];
}