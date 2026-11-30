// src/components/LegalPages.tsx
import { COMPANY_INFO } from '../config/offerVariants';

export function LegalNoticePage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
        COMPANIES ACT 2014 (IRELAND) DISCLOSURE
      </p>
      <h1 className="text-3xl font-extrabold mb-6">Company Information &amp; Legal Notice</h1>

      <div className="space-y-4 text-sm leading-relaxed bg-white border-2 border-slate-900 p-6">
        <p>
          <strong>Legal Entity Name:</strong> {COMPANY_INFO.legalName} (Private Company Limited by
          Shares)
        </p>
        <p>
          <strong>Companies Registration Office (CRO) Number:</strong> {COMPANY_INFO.companyNumber}{' '}
          (Registered in Ireland)
        </p>
        <p>
          <strong>Registered Office &amp; Place of Business:</strong>{' '}
          {COMPANY_INFO.registeredAddress}
        </p>
        <p>
          <strong>Board of Directors:</strong> {COMPANY_INFO.directors.join(', ')}
        </p>
        <p>
          <strong>VAT Registration Number:</strong> {COMPANY_INFO.vatNumber}
        </p>
        <p>
          <strong>Contact Details:</strong> Telephone:{' '}
          <a href={COMPANY_INFO.phoneHref} className="underline font-bold">
            {COMPANY_INFO.phoneDisplay}
          </a>{' '}
          | Email:{' '}
          <a href={`mailto:${COMPANY_INFO.email}`} className="underline font-bold">
            {COMPANY_INFO.email}
          </a>
        </p>
        <p>
          <strong>Regulatory &amp; Trade Registrations:</strong> SEAI Registered Solar PV &amp; Heat
          Pump Contractor ({COMPANY_INFO.seaiRegNumber}), Safe Electric / RECI Registered Electrical
          Contractor ({COMPANY_INFO.safeElectricId}).
        </p>
        <p>
          <strong>Professional &amp; Public Liability Insurance:</strong>{' '}
          {COMPANY_INFO.liabilityInsurance}, territorial scope: Republic of Ireland.
        </p>
        <p>
          <strong>Governing Law &amp; Jurisdiction:</strong> This website and any pre-contractual
          assessments are governed by the laws of Ireland. Consumers retain all statutory rights
          under the Consumer Rights Act 2022 (Ireland), including the 14-day statutory cooling-off
          period for distance contracts where applicable.
        </p>
      </div>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
        EU GDPR &amp; DATA PROTECTION ACT 2018 (IRELAND)
      </p>
      <h1 className="text-3xl font-extrabold mb-6">Privacy Policy</h1>

      <div className="space-y-5 text-sm leading-relaxed bg-white border-2 border-slate-900 p-6">
        <section>
          <h2 className="font-extrabold text-base mb-1">1. Data Controller</h2>
          <p>
            The data controller responsible for personal data collected on this campaign page is{' '}
            <strong>{COMPANY_INFO.legalName}</strong>, {COMPANY_INFO.registeredAddress} (Email:{' '}
            {COMPANY_INFO.email}).
          </p>
        </section>

        <section>
          <h2 className="font-extrabold text-base mb-1">
            2. Purpose &amp; Legal Basis of Processing
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Home Energy &amp; SEAI Grant Assessment (Art. 6(1)(b) EU GDPR):</strong> When
              you submit the eligibility funnel, we process your name, contact details, Eircode, and
              property parameters to take steps at your request prior to entering into a contract.
            </li>
            <li>
              <strong>Optional Marketing &amp; Grant Updates (Art. 6(1)(a) EU GDPR):</strong> Only
              if you tick the separate optional consent box will we send follow-up grant alerts via
              email or SMS. You may withdraw consent at any time without affecting the lawfulness of
              prior processing.
            </li>
            <li>
              <strong>Analytics &amp; Ad Attribution (Art. 6(1)(a) EU GDPR &amp; SI 336/2011):</strong>{' '}
              Measurement tags remain strictly blocked via Google Consent Mode v2 until you actively
              click &ldquo;Accept All&rdquo; or enable them in Cookie Settings.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-extrabold text-base mb-1">3. Data Retention &amp; Your Rights</h2>
          <p>
            Assessment records that do not result in a contract are deleted within 12 months. Under
            the EU GDPR and the Irish Data Protection Act 2018, you have the right to access,
            rectify, erase, restrict, or port your personal data, and to object to processing.
          </p>
        </section>

        <section>
          <h2 className="font-extrabold text-base mb-1">4. Supervisory Authority (Ireland)</h2>
          <p>
            You have the right to lodge a complaint with the Irish supervisory authority:{' '}
            <strong>Data Protection Commission (DPC)</strong>, 21 Fitzwilliam Square South, Dublin
            2, D02 RD28, Ireland (www.dataprotection.ie).
          </p>
        </section>
      </div>
    </main>
  );
}