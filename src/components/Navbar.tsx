import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, type Language, type PageRoute, UI_COPY } from '../data/translations';
import { NatomasLogo } from './NatomasLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  language: Language;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onLanguageChange: (lang: Language) => void;
}

export function Navbar({
  currentRoute,
  language,
  onNavigate,
  onLanguageChange,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'plumbing' | 'drain' | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentRoute]);

  const handleDropdownEnter = (key: 'plumbing' | 'drain') => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(key);
  };

  const handleDropdownLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 160);
  };

  const isLightHeader = scrolled || mobileOpen;
  const navTextClass = isLightHeader
    ? 'text-[#0F2136] hover:text-[var(--brand-accent-2)]'
    : 'text-white hover:text-[var(--brand-accent-1)] drop-shadow-[0_1.5px_4px_rgba(0,0,0,0.75)]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-x-clip ${
        isLightHeader
          ? 'bg-white border-b border-[#D9D5CD] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-22 flex items-center justify-between gap-3 sm:gap-5 xl:gap-8">
        {/* Zone 1: Large Bold New Natomas Logo (Zero box/tint, zero mobile overflow) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          aria-label={BUSINESS_INFO.name}
          className="min-w-0 flex-1 lg:flex-initial shrink flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent-1)] rounded-md"
        >
          <NatomasLogo variant={isLightHeader ? 'light' : 'hero'} size="nav" />
        </a>

        {/* Zone 2: Clean Bold Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 font-display text-[14px] xl:text-[15px] font-bold tracking-[0.01em] shrink-0"
        >
          <a
            href="/"
            data-active={currentRoute === '/'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className={`nav-underline whitespace-nowrap shrink-0 transition-colors ${navTextClass}`}
          >
            {UI_COPY.nav.home[language]}
          </a>

          {/* Plumbing Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter('plumbing')}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'plumbing'}
              onClick={() => onNavigate('/plumbing')}
              data-active={currentRoute === '/plumbing'}
              className={`nav-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${navTextClass}`}
            >
              <span>{UI_COPY.nav.plumbing[language]}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === 'plumbing' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'plumbing' && (
              <div
                onMouseEnter={() => handleDropdownEnter('plumbing')}
                onMouseLeave={handleDropdownLeave}
                className="absolute left-0 top-full pt-3 w-68"
              >
                <div className="bg-white rounded-xl border border-[#D9D5CD] shadow-xl py-2 text-[#0F2136]">
                  <a
                    href="/plumbing#fixtures"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/plumbing', 'fixtures');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.plumbingDropdown.fixtures[language]}
                  </a>
                  <a
                    href="/plumbing#water-heaters"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/plumbing', 'water-heaters');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.plumbingDropdown.waterHeaters[language]}
                  </a>
                  <a
                    href="/plumbing#repiping"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/plumbing', 'repiping');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.plumbingDropdown.repiping[language]}
                  </a>
                  <a
                    href="/plumbing#commercial"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/plumbing', 'commercial');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.plumbingDropdown.commercial[language]}
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Drain Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter('drain')}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'drain'}
              onClick={() => onNavigate('/drain-services')}
              data-active={currentRoute === '/drain-services'}
              className={`nav-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${navTextClass}`}
            >
              <span>{UI_COPY.nav.drainServices[language]}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === 'drain' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'drain' && (
              <div
                onMouseEnter={() => handleDropdownEnter('drain')}
                onMouseLeave={handleDropdownLeave}
                className="absolute left-0 top-full pt-3 w-68"
              >
                <div className="bg-white rounded-xl border border-[#D9D5CD] shadow-xl py-2 text-[#0F2136]">
                  <a
                    href="/drain-services#drain-cleaning"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/drain-services', 'drain-cleaning');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.drainDropdown.cleaning[language]}
                  </a>
                  <a
                    href="/drain-services#hydro-jetting"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/drain-services', 'hydro-jetting');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.drainDropdown.hydroJetting[language]}
                  </a>
                  <a
                    href="/drain-services#sewer-repair"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/drain-services', 'sewer-repair');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.drainDropdown.sewerRepair[language]}
                  </a>
                  <a
                    href="/drain-services#portfolio"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/drain-services', 'portfolio');
                      setOpenDropdown(null);
                    }}
                    className="block px-4 py-2.5 text-[14px] font-semibold hover:bg-[#F7F6F2] hover:text-[var(--brand-accent-2)] transition-colors"
                  >
                    {UI_COPY.nav.drainDropdown.ourWork[language]}
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/contact#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact', 'about');
            }}
            className={`nav-underline whitespace-nowrap shrink-0 transition-colors ${navTextClass}`}
          >
            {UI_COPY.nav.about[language]}
          </a>

          <a
            href="/contact"
            data-active={currentRoute === '/contact'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className={`nav-underline whitespace-nowrap shrink-0 transition-colors ${navTextClass}`}
          >
            {UI_COPY.nav.contact[language]}
          </a>
        </nav>

        {/* Zone 3: Hard High-Contrast Action Button */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="/contact#booking-form"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact', 'booking-form');
            }}
            className="cta-arrow-slide inline-flex items-center gap-2 font-display text-[14px] font-extrabold uppercase tracking-[0.04em] px-6 py-3 rounded-lg bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] hover:bg-[var(--brand-cta-hover)] hover:-translate-y-0.5 shadow-md transition-all whitespace-nowrap shrink-0"
          >
            <span>{UI_COPY.nav.requestService[language]}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`w-11 h-11 inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
              isLightHeader
                ? 'text-[#0F2136] bg-[#F7F6F2]'
                : 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#D9D5CD] px-5 py-6 shadow-2xl">
          <nav className="flex flex-col gap-1 font-display text-base font-bold text-[#0F2136]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="py-3 px-3 rounded-md hover:bg-[#F7F6F2] flex items-center justify-between"
            >
              <span>{UI_COPY.nav.home[language]}</span>
              <ArrowRight className="w-4 h-4 text-[var(--brand-accent-2)]" aria-hidden="true" />
            </a>
            <a
              href="/plumbing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/plumbing');
              }}
              className="py-3 px-3 rounded-md hover:bg-[#F7F6F2] flex items-center justify-between"
            >
              <span>{UI_COPY.nav.plumbing[language]}</span>
              <ArrowRight className="w-4 h-4 text-[var(--brand-accent-2)]" aria-hidden="true" />
            </a>
            <a
              href="/drain-services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/drain-services');
              }}
              className="py-3 px-3 rounded-md hover:bg-[#F7F6F2] flex items-center justify-between"
            >
              <span>{UI_COPY.nav.drainServices[language]}</span>
              <ArrowRight className="w-4 h-4 text-[var(--brand-accent-2)]" aria-hidden="true" />
            </a>
            <a
              href="/contact#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact', 'about');
              }}
              className="py-3 px-3 rounded-md hover:bg-[#F7F6F2] flex items-center justify-between"
            >
              <span>{UI_COPY.nav.about[language]}</span>
              <ArrowRight className="w-4 h-4 text-[var(--brand-accent-2)]" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="py-3 px-3 rounded-md hover:bg-[#F7F6F2] flex items-center justify-between"
            >
              <span>{UI_COPY.nav.contact[language]}</span>
              <ArrowRight className="w-4 h-4 text-[var(--brand-accent-2)]" aria-hidden="true" />
            </a>
          </nav>

          <div className="mt-5 pt-5 border-t border-[#D9D5CD] flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`py-2.5 rounded-lg font-display text-sm font-bold border cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#0F2136] text-white border-[#0F2136]'
                    : 'bg-[#F7F6F2] text-[#0F2136] border-[#D9D5CD]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('es')}
                className={`py-2.5 rounded-lg font-display text-sm font-bold border cursor-pointer ${
                  language === 'es'
                    ? 'bg-[#0F2136] text-white border-[#0F2136]'
                    : 'bg-[#F7F6F2] text-[#0F2136] border-[#D9D5CD]'
                }`}
              >
                Español
              </button>
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full py-3.5 px-4 rounded-lg bg-[#0F2136] text-white font-display text-sm font-bold inline-flex items-center justify-center gap-2 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href="/contact#booking-form"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact', 'booking-form');
              }}
              className="w-full py-3.5 px-4 rounded-lg bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-sm font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-2"
            >
              <span>{UI_COPY.nav.requestService[language]}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
