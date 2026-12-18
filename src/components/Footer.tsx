import { ArrowUpRight, Instagram, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COLOR_THEMES, type ColorThemeId } from '../data/themes';
import { BUSINESS_INFO, type Language, type PageRoute, UI_COPY } from '../data/translations';
import { NatomasLogo } from './NatomasLogo';

interface FooterProps {
  language: Language;
  theme: ColorThemeId;
  onThemeChange: (theme: ColorThemeId) => void;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({
  language,
  theme,
  onThemeChange,
  onLanguageChange,
  onNavigate,
}: FooterProps) {
  return (
    <footer className="bg-[var(--brand-navy)] text-white border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column with New Larger Logo */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <NatomasLogo variant="dark" size="large" />
            </a>
            <p className="text-[#CBD5E1] text-[15px] leading-relaxed max-w-sm">
              {UI_COPY.footer.blurb[language]}
            </p>
            <div className="pt-1 flex items-center gap-4 text-sm font-display font-bold text-white">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--brand-accent-1)] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[var(--brand-accent-1)] mb-5">
              {UI_COPY.footer.navigationTitle[language]}
            </h3>
            <ul className="space-y-3 text-[15px] font-medium text-[#CBD5E1]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.home[language]}
                </a>
              </li>
              <li>
                <a
                  href="/plumbing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/plumbing');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.plumbing[language]}
                </a>
              </li>
              <li>
                <a
                  href="/drain-services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/drain-services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.drainServices[language]}
                </a>
              </li>
              <li>
                <a
                  href="/contact#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact', 'about');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.about[language]}
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.contact[language]}
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[var(--brand-accent-1)] mb-5">
              {UI_COPY.footer.servicesTitle[language]}
            </h3>
            <ul className="space-y-3 text-[15px] font-medium text-[#CBD5E1]">
              <li>
                <a
                  href="/plumbing#fixtures"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/plumbing', 'fixtures');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.plumbingDropdown.fixtures[language]}
                </a>
              </li>
              <li>
                <a
                  href="/plumbing#water-heaters"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/plumbing', 'water-heaters');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.plumbingDropdown.waterHeaters[language]}
                </a>
              </li>
              <li>
                <a
                  href="/drain-services#drain-cleaning"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/drain-services', 'drain-cleaning');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.drainDropdown.cleaning[language]}
                </a>
              </li>
              <li>
                <a
                  href="/drain-services#hydro-jetting"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/drain-services', 'hydro-jetting');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.drainDropdown.hydroJetting[language]}
                </a>
              </li>
              <li>
                <a
                  href="/drain-services#sewer-repair"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/drain-services', 'sewer-repair');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.nav.drainDropdown.sewerRepair[language]}
                </a>
              </li>
            </ul>
          </div>

          {/* Credentials & Direct Phone Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[var(--brand-accent-1)] mb-5">
              {UI_COPY.footer.credentialsTitle[language]}
            </h3>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 text-2xl font-display font-extrabold text-white hover:text-[var(--brand-accent-1)] transition-colors tabular-nums"
            >
              <Phone className="w-5 h-5 text-[var(--brand-accent-1)]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <div className="flex items-start gap-2.5 text-[14.5px] text-[#CBD5E1]">
              <MapPin className="w-4 h-4 text-[var(--brand-accent-3)] shrink-0 mt-1" aria-hidden="true" />
              <span>
                {BUSINESS_INFO.location}
                <br />
                {BUSINESS_INFO.hours[language]}
              </span>
            </div>

            <div className="flex items-start gap-2.5 text-[14.5px] text-[#CBD5E1]">
              <ShieldCheck className="w-4 h-4 text-[var(--brand-accent-1)] shrink-0 mt-1" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.cslbVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors underline decoration-[var(--brand-accent-1)] underline-offset-4"
              >
                {BUSINESS_INFO.licenseStatus[language]}
              </a>
            </div>
          </div>
        </div>

        {/* Theme & Language Preferences Bar */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              {language === 'en' ? 'Color Theme:' : 'Tema de Color:'}
            </span>
            {COLOR_THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onThemeChange(item.id)}
                aria-pressed={theme === item.id}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md font-display text-xs font-bold border transition-colors cursor-pointer ${
                  theme === item.id
                    ? 'bg-white text-[#0F2136] border-white'
                    : 'bg-white/5 text-[#CBD5E1] border-white/15 hover:border-white/40'
                }`}
              >
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  {item.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="w-2.5 h-2.5 rounded-xs"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
                <span>{item.label[language]}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#94A3B8]">
            <div className="inline-flex items-center gap-1 bg-white/10 rounded-md p-0.5">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded font-display text-xs font-bold cursor-pointer ${
                  language === 'en' ? 'bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)]' : 'text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('es')}
                className={`px-2.5 py-1 rounded font-display text-xs font-bold cursor-pointer ${
                  language === 'es' ? 'bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)]' : 'text-white'
                }`}
              >
                ES
              </button>
            </div>
            <p>
              © {new Date().getFullYear()} {UI_COPY.footer.copyright[language]}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
