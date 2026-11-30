// src/components/LegalFooter.tsx
import { COMPANY_INFO } from '../config/offerVariants';

interface LegalFooterProps {
  onOpenCookieSettings: () => void;
}

export default function LegalFooter({ onOpenCookieSettings }: LegalFooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t-2 border-slate-800 py-10 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-800">
          <div>
            <p className="font-extrabold text-white text-sm mb-1">{COMPANY_INFO.legalName}</p>
            <p className="leading-relaxed text-slate-300">
              Registered in Ireland (CRO No. {COMPANY_INFO.companyNumber}) · VAT Reg:{' '}
              {COMPANY_INFO.vatNumber}
              <br />
              Registered Office: {COMPANY_INFO.registeredAddress}
              <br />
              Directors: {COMPANY_INFO.directors.join(', ')}
            </p>
          </div>

          <div className="md:text-right flex flex-col md:items-end justify-between gap-3">
            <p className="text-slate-300">
              Tel:{' '}
              <a href={COMPANY_INFO.phoneHref} className="text-white underline font-semibold">
                {COMPANY_INFO.phoneDisplay}
              </a>{' '}
              · Email:{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-white underline font-semibold">
                {COMPANY_INFO.email}
              </a>
            </p>

            <nav
              aria-label="Legal and Privacy Links"
              className="flex flex-wrap gap-5 font-bold text-slate-200"
            >
              <a
                href="/legal-notice"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 underline"
              >
                Company Information &amp; Legal Notice
              </a>
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 underline"
              >
                Privacy Policy (EU GDPR)
              </a>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="hover:text-emerald-400 underline cursor-pointer"
              >
                Cookie Settings / Withdraw Consent
              </button>
            </nav>
          </div>
        </div>

        <p className="pt-5 text-slate-300">
          © {new Date().getFullYear()} {COMPANY_INFO.legalName}. SEAI Registered Contractor (
          {COMPANY_INFO.seaiRegNumber}) · Safe Electric ({COMPANY_INFO.safeElectricId}). Demo
          Prototype with Simulated Company Data.
        </p>
      </div>
    </footer>
  );
}