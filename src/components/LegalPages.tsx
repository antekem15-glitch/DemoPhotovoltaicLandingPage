import type { PresetConfig } from '../config/offerVariants';

interface LegalPageProps {
  preset: PresetConfig;
}

export function LegalNoticePage({ preset }: LegalPageProps) {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <p
        style={{ color: 'var(--theme-secondary)' }}
        className="text-xs font-bold uppercase tracking-wider mb-2"
      >
        {preset.legal.legalNoticeEyebrow}
      </p>
      <h1 className="text-3xl font-extrabold mb-6">{preset.legal.legalNoticeTitle}</h1>

      <div className="space-y-4 text-sm leading-relaxed bg-white border-2 border-slate-900 p-6">
        <p>
          <strong>Entity:</strong> {preset.company.legalName}
        </p>
        <p>
          <strong>Registration:</strong> {preset.company.companyNumber}
        </p>
        <p>
          <strong>Address:</strong> {preset.company.registeredAddress}
        </p>
        <p>
          <strong>Management / Directors:</strong> {preset.company.directors.join(', ')}
        </p>
        <p>
          <strong>VAT / Tax ID:</strong> {preset.company.vatNumber}
        </p>
        <p>
          <strong>Contact:</strong>{' '}
          <a href={preset.company.phoneHref} className="underline font-bold">
            {preset.company.phoneDisplay}
          </a>{' '}
          |{' '}
          <a href={`mailto:${preset.company.email}`} className="underline font-bold">
            {preset.company.email}
          </a>
        </p>
        <p>
          <strong>Accreditations:</strong> {preset.company.seaiRegNumber} ·{' '}
          {preset.company.safeElectricId}
        </p>
        <p>
          <strong>Liability Cover:</strong> {preset.company.liabilityInsurance}
        </p>
        <p>
          <strong>Governing Law:</strong> {preset.legal.governanceText}
        </p>
      </div>
    </main>
  );
}

export function PrivacyPolicyPage({ preset }: LegalPageProps) {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <p
        style={{ color: 'var(--theme-secondary)' }}
        className="text-xs font-bold uppercase tracking-wider mb-2"
      >
        {preset.legal.privacyEyebrow}
      </p>
      <h1 className="text-3xl font-extrabold mb-6">{preset.legal.privacyTitle}</h1>

      <div className="space-y-5 text-sm leading-relaxed bg-white border-2 border-slate-900 p-6">
        <section>
          <h2 className="font-extrabold text-base mb-1">1. Data Controller</h2>
          <p>
            <strong>{preset.company.legalName}</strong>, {preset.company.registeredAddress} (Email:{' '}
            {preset.company.email}).
          </p>
        </section>

        <section>
          <h2 className="font-extrabold text-base mb-1">2. Legal Basis (Art. 6 GDPR)</h2>
          <p>
            Pre-contractual assessment processing is based on Art. 6(1)(b) GDPR. Optional SMS/email
            follow-ups and analytics/marketing tags operate strictly on explicit prior consent under
            Art. 6(1)(a) GDPR and applicable ePrivacy laws.
          </p>
        </section>

        <section>
          <h2 className="font-extrabold text-base mb-1">3. Supervisory Authority</h2>
          <p>
            <strong>{preset.legal.authorityName}</strong>, {preset.legal.authorityAddress}.
          </p>
        </section>
      </div>
    </main>
  );
}
