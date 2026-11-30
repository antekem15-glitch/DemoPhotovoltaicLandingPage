import { COMPANY_INFO } from '../config/offerVariants';

interface LegalFooterProps {
  onOpenCookieSettings: () => void;
}

export default function LegalFooter({ onOpenCookieSettings }: LegalFooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t-2 border-slate-800 py-10 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-6">
            <p className="font-extrabold text-white text-sm mb-2">{COMPANY_INFO.legalName}</p>
            <p className="leading-relaxed text-slate-300">
              Registered in Ireland (CRO No. {COMPANY_INFO.companyNumber}) · VAT Reg:{' '}
              {COMPANY_INFO.vatNumber}
              <br />
              Registered Office: {COMPANY_INFO.registeredAddress}
              <br />
              Directors: {COMPANY_INFO.directors.join(', ')}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-extrabold text-white uppercase tracking-wider text-[11px] mb-2">
              Dublin Engineering Desk
            </p>
            <ul className="space-y-1.5 text-slate-300">
              <li>
                Tel:{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-white underline font-semibold hover:text-emerald-400"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                Email:{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-white underline font-semibold hover:text-emerald-400 break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-extrabold text-white uppercase tracking-wider text-[11px] mb-2">
              Legal &amp; Compliance
            </p>
            <nav aria-label="Legal and Privacy Links">
              <ul className="space-y-1.5 font-semibold text-slate-200">
                <li>
                  <a
                    href="/legal-notice"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 underline"
                  >
                    Company Information &amp; Legal Notice
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 underline"
                  >
                    Privacy Policy (EU GDPR)
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCookieSettings}
                    className="hover:text-emerald-400 underline cursor-pointer text-left"
                  >
                    Cookie Settings / Withdraw Consent
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-300">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p>
            SEAI Registered ({COMPANY_INFO.seaiRegNumber}) · Safe Electric (
            {COMPANY_INFO.safeElectricId}) · Demo Prototype
          </p>
        </div>
      </div>
    </footer>
  );
}
