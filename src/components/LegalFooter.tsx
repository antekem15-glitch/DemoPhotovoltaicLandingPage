import type { PresetConfig } from '../config/offerVariants';

interface LegalFooterProps {
  preset: PresetConfig;
  onOpenCookieSettings: () => void;
}

export default function LegalFooter({ preset, onOpenCookieSettings }: LegalFooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t-2 border-slate-800 py-10 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-6">
            <p className="font-extrabold text-white text-sm mb-2">{preset.company.legalName}</p>
            <p className="leading-relaxed text-slate-300">
              {preset.company.companyNumber} · {preset.company.vatNumber}
              <br />
              {preset.company.registeredAddress}
              <br />
              {preset.company.directors.join(', ')}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-extrabold text-white uppercase tracking-wider text-[11px] mb-2">
              {preset.legal.footerDeskTitle}
            </p>
            <ul className="space-y-1.5 text-slate-300">
              <li>
                Tel:{' '}
                <a
                  href={preset.company.phoneHref}
                  className="text-white underline font-semibold hover:text-emerald-400"
                >
                  {preset.company.phoneDisplay}
                </a>
              </li>
              <li>
                Email:{' '}
                <a
                  href={`mailto:${preset.company.email}`}
                  className="text-white underline font-semibold hover:text-emerald-400 break-all"
                >
                  {preset.company.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-extrabold text-white uppercase tracking-wider text-[11px] mb-2">
              {preset.legal.footerLegalTitle}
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
                    {preset.legal.legalNoticeLink}
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 underline"
                  >
                    {preset.legal.privacyLink}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCookieSettings}
                    className="hover:text-emerald-400 underline cursor-pointer text-left"
                  >
                    {preset.legal.cookieSettingsLink}
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-300">
          <p>
            © {new Date().getFullYear()} {preset.company.legalName}. {preset.legal.rightsReserved}
          </p>
          <p>{preset.legal.footerBadgeLine}</p>
        </div>
      </div>
    </footer>
  );
}
