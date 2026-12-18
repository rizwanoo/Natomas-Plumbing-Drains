import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Instagram, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { MEDIA_ASSETS, type MediaItem } from '../data/media';
import { COLOR_THEMES, type ColorThemeId } from '../data/themes';
import { BUSINESS_INFO, type Language, type PageRoute, UI_COPY } from '../data/translations';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface HomePageProps {
  language: Language;
  theme: ColorThemeId;
  onThemeChange: (theme: ColorThemeId) => void;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function HomePage({
  language,
  theme,
  onThemeChange,
  onLanguageChange,
  onNavigate,
}: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, `home-${language}`);

  const featuredIgPosts: MediaItem[] = [
    MEDIA_ASSETS.igTruckWrap,
    MEDIA_ASSETS.igHydroJetting,
    MEDIA_ASSETS.igJetterVan,
  ];

  return (
    <div ref={pageRef} className="w-full overflow-x-hidden">
      {/* 1. Full-Bleed Cinematic Hero (Zero Header Tint) */}
      <section className="relative min-h-[86vh] lg:min-h-[90vh] flex items-end pb-14 sm:pb-20 pt-36 overflow-hidden bg-[var(--brand-navy)]">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.heroOwnerVan.src}
            alt={MEDIA_ASSETS.heroOwnerVan.alt[language]}
            loading="eager"
            className="w-full h-full object-cover object-[center_26%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192B]/88 via-[#0B192B]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B192B]/85 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="gsap-hero font-display text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--brand-accent-1)]">
              {UI_COPY.hero.eyebrow[language]}
            </p>

            <h1 className="gsap-hero font-display text-[clamp(2.65rem,5vw,4.5rem)] font-black leading-[1.02] tracking-[-0.025em] text-white uppercase">
              {language === 'en' ? (
                <>
                  Your Local <span className="text-gradient-bold">Plumbing</span>
                  <br />
                  <span className="text-white">&amp; Drain </span>
                  <span className="text-[var(--brand-accent-3)]">Specialists.</span>
                </>
              ) : (
                <>
                  Tu Equipo <span className="text-gradient-bold">Experto</span>
                  <br />
                  <span className="text-white">en Plomería </span>
                  <span className="text-[var(--brand-accent-3)]">y Drenajes.</span>
                </>
              )}
            </h1>

            <p className="gsap-hero text-[17px] sm:text-[19px] font-medium leading-[1.55] text-[#F1F5F9] max-w-xl">
              {UI_COPY.hero.subheadline[language]}
            </p>

            <div className="gsap-hero pt-2 flex flex-wrap items-center gap-4">
              <a
                href="/contact#booking-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact', 'booking-form');
                }}
                className="cta-arrow-slide inline-flex items-center gap-2.5 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[15px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-hover)] hover:-translate-y-0.5 shadow-xl transition-all"
              >
                <span>{UI_COPY.hero.primaryCta[language]}</span>
                <ArrowRight className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="cta-arrow-slide inline-flex items-center gap-2.5 bg-[var(--brand-cta-alt-bg)] text-white font-display text-[15px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-alt-hover)] hover:-translate-y-0.5 shadow-xl transition-all tabular-nums"
              >
                <Phone className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                <span>{UI_COPY.hero.secondaryCta[language]}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. Control & Quick-Dispatch Strip (Theme Switcher + Bilingual Switch + Direct Call) */}
      <section className="bg-[var(--brand-navy)] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              {language === 'en' ? 'Color Theme:' : 'Tema:'}
            </span>
            <div className="inline-flex flex-wrap items-center gap-1.5">
              {COLOR_THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onThemeChange(item.id)}
                  aria-pressed={theme === item.id}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-display text-xs font-bold border transition-all cursor-pointer ${
                    theme === item.id
                      ? 'bg-white text-[#0F2136] border-white shadow-sm'
                      : 'bg-white/8 text-white/85 border-white/15 hover:border-white/40'
                  }`}
                >
                  <span className="inline-flex items-center gap-0.5" aria-hidden="true">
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
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center gap-1 bg-white/10 rounded-md p-1"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 rounded font-display text-xs font-bold transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('es')}
                className={`px-3 py-1 rounded font-display text-xs font-bold transition-colors cursor-pointer ${
                  language === 'es'
                    ? 'bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Español
              </button>
            </div>

            <span className="hidden sm:inline text-xs font-display font-bold text-[var(--brand-accent-1)] tracking-wide">
              CSLB #{BUSINESS_INFO.licenseNumber} · 24/7
            </span>
          </div>
        </div>
      </section>

      {/* 2. Business Introduction — Split Editorial Composition */}
      <section className="bg-[#F7F6F2] py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 gsap-reveal">
              <div className="space-y-5">
                <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-2)]">
                  {UI_COPY.home.introKicker[language]}
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--brand-navy)] leading-[1.08] tracking-[-0.02em]">
                  {language === 'en' ? (
                    <>
                      Good plumbing starts with{' '}
                      <span className="text-gradient-bold">the right people.</span>
                    </>
                  ) : (
                    <>
                      La buena plomería inicia con{' '}
                      <span className="text-gradient-bold">el equipo indicado.</span>
                    </>
                  )}
                </h2>
                <p className="text-[16px] leading-[1.7] text-[#172536]">
                  {UI_COPY.home.introBody1[language]}
                </p>
                <p className="text-[16px] leading-[1.7] text-[#516170]">
                  {UI_COPY.home.introBody2[language]}
                </p>
              </div>

              <div className="pt-5 border-t border-[#D9D5CD] space-y-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] font-display font-bold text-[var(--brand-navy)]">
                  <span>{BUSINESS_INFO.tagline[language]}</span>
                  <span aria-hidden="true" className="text-[var(--brand-accent-1)]">·</span>
                  <span className="tabular-nums">CSLB #{BUSINESS_INFO.licenseNumber}</span>
                  <span aria-hidden="true" className="text-[var(--brand-accent-3)]">·</span>
                  <span className="text-[var(--brand-accent-2)]">Hablamos Español</span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="/contact#booking-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact', 'booking-form');
                    }}
                    className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-navy)] text-white font-display text-[14px] font-extrabold uppercase tracking-[0.04em] px-6 py-3.5 rounded-lg hover:bg-[var(--brand-slate)] hover:-translate-y-0.5 transition-all"
                  >
                    <span>{UI_COPY.home.introCta[language]}</span>
                    <ArrowRight className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-8 rounded-xl overflow-hidden bg-white border border-[#D9D5CD] shadow-sm gsap-media flex flex-col">
                <div className="flex-1 min-h-[280px]">
                  <ResilientImage
                    src={MEDIA_ASSETS.supportingKitchen.src}
                    alt={MEDIA_ASSETS.supportingKitchen.alt[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-[12.5px] font-medium text-[#516170] bg-white border-t border-[#D9D5CD]/70">
                  {MEDIA_ASSETS.supportingKitchen.caption[language]}
                </p>
              </div>

              <div className="sm:col-span-4 rounded-xl overflow-hidden bg-white border border-[#D9D5CD] shadow-sm gsap-media flex flex-col">
                <div className="flex-1 min-h-[260px]">
                  <ResilientImage
                    src={MEDIA_ASSETS.brassValveAssembly.src}
                    alt={MEDIA_ASSETS.brassValveAssembly.alt[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-[12.5px] font-medium text-[#516170] bg-white border-t border-[#D9D5CD]/70">
                  {MEDIA_ASSETS.brassValveAssembly.caption[language]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Plumbing & Drain Services Overview */}
      <section className="bg-white py-20 sm:py-28 border-y border-[#D9D5CD]/70">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4 mb-14 gsap-reveal">
            <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-3)]">
              {UI_COPY.home.servicesKicker[language]}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--brand-navy)] leading-[1.08] tracking-[-0.02em]">
              {language === 'en' ? (
                <>
                  Complete plumbing &amp; drain solutions{' '}
                  <span className="text-gradient-dark">built to last.</span>
                </>
              ) : (
                <>
                  Soluciones completas de{' '}
                  <span className="text-gradient-dark">plomería y drenajes.</span>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <article className="group bg-[#F7F6F2] rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col gsap-reveal">
              <div className="aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.indoorWaterHeater.src}
                  alt={MEDIA_ASSETS.indoorWaterHeater.alt[language]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-[12.5px] font-display font-extrabold uppercase tracking-wider text-[var(--brand-accent-2)]">
                    {language === 'en' ? 'Residential & Commercial' : 'Residencial y Comercial'}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)]">
                    {UI_COPY.home.plumbingCardTitle[language]}
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-[#516170]">
                    {UI_COPY.home.plumbingCardBody[language]}
                  </p>
                </div>

                <div>
                  <a
                    href="/plumbing"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/plumbing');
                    }}
                    className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-navy)] text-white font-display text-[13.5px] font-extrabold uppercase tracking-[0.04em] px-5 py-3 rounded-lg hover:bg-[var(--brand-slate)] transition-colors"
                  >
                    <span>{UI_COPY.home.plumbingCardCta[language]}</span>
                    <ArrowRight className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            <article className="group bg-[#F7F6F2] rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col gsap-reveal">
              <div className="aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.trenchDrainJunction.src}
                  alt={MEDIA_ASSETS.trenchDrainJunction.alt[language]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-[12.5px] font-display font-extrabold uppercase tracking-wider text-[var(--brand-accent-3)]">
                    {language === 'en'
                      ? 'Drain Cleaning · Hydro Jetting · Sewer'
                      : 'Drenajes · Hidro-Jetting · Alcantarillado'}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)]">
                    {UI_COPY.home.drainCardTitle[language]}
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-[#516170]">
                    {UI_COPY.home.drainCardBody[language]}
                  </p>
                </div>

                <div>
                  <a
                    href="/drain-services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/drain-services');
                    }}
                    className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[13.5px] font-extrabold uppercase tracking-[0.04em] px-5 py-3 rounded-lg hover:bg-[var(--brand-cta-hover)] transition-colors"
                  >
                    <span>{UI_COPY.home.drainCardCta[language]}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Genuine Project & Instagram Showcase (All 3 Downloaded Instagram Posts) */}
      <section className="bg-[#EEF2F4] py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 gsap-reveal">
            <div className="max-w-2xl space-y-4">
              <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-2)]">
                {UI_COPY.home.workKicker[language]}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--brand-navy)] leading-[1.08] tracking-[-0.02em]">
                {language === 'en' ? (
                  <>
                    Real Sacramento jobsites,{' '}
                    <span className="text-gradient-bold">straight from the field.</span>
                  </>
                ) : (
                  <>
                    Proyectos reales en{' '}
                    <span className="text-gradient-bold">Sacramento.</span>
                  </>
                )}
              </h2>
            </div>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-[14px] font-extrabold text-[var(--brand-navy)] hover:text-[var(--brand-accent-2)] transition-colors shrink-0"
            >
              <Instagram className="w-4 h-4 text-[var(--brand-accent-2)]" aria-hidden="true" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredIgPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col gsap-reveal shadow-xs"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[var(--brand-navy)]">
                  <ResilientImage
                    src={post.src}
                    alt={post.alt[language]}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[12px] font-display font-extrabold uppercase tracking-wider text-[var(--brand-accent-3)]">
                      {post.category}
                    </p>
                    <p className="text-[14.5px] leading-[1.6] text-[#172536]">
                      {post.caption[language]}
                    </p>
                  </div>
                  {post.instagramUrl && (
                    <a
                      href={post.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-display text-[13px] font-bold text-[var(--brand-navy)] hover:text-[var(--brand-accent-2)] transition-colors"
                    >
                      <span>
                        {language === 'en' ? 'View original Instagram post' : 'Ver publicación en Instagram'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Natomas Plumbing */}
      <section className="bg-[#F7F6F2] py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4 gsap-reveal">
              <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-2)]">
                {UI_COPY.home.whyKicker[language]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--brand-navy)] leading-[1.1]">
                {UI_COPY.home.whyHeading[language]}
              </h2>
              <div className="pt-4">
                <a
                  href="/drain-services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/drain-services');
                  }}
                  className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-navy)] text-white font-display text-[13.5px] font-extrabold uppercase tracking-[0.04em] px-5 py-3 rounded-lg hover:bg-[var(--brand-slate)] transition-colors"
                >
                  <span>
                    {language === 'en' ? 'See completed work' : 'Ver proyectos realizados'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {UI_COPY.home.whyPoints.map((item, idx) => (
                <div
                  key={item.num}
                  className="pt-6 border-t border-[#D9D5CD] space-y-2.5 gsap-reveal"
                >
                  <span
                    className={`font-display text-sm font-black tabular-nums ${
                      idx % 2 === 0 ? 'text-[var(--brand-accent-2)]' : 'text-[var(--brand-accent-3)]'
                    }`}
                  >
                    {item.num}.
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[var(--brand-navy)]">
                    {item.title[language]}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#516170]">
                    {item.body[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bilingual Advantage Highlight (Rich Theme Navy Banner + Founder Portrait) */}
      <section className="bg-[var(--brand-navy)] text-white py-20 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-white/15 shadow-2xl gsap-media">
              <ResilientImage
                src={MEDIA_ASSETS.ownerPortrait.src}
                alt={MEDIA_ASSETS.ownerPortrait.alt[language]}
                className="w-full aspect-[4/3] object-cover object-top"
              />
            </div>

            <div className="lg:col-span-7 space-y-6 gsap-reveal">
              <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-1)]">
                {UI_COPY.home.bilingualBanner.kicker[language]}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.08]">
                <span className="text-[var(--brand-accent-1)]">Hablamos Español.</span>{' '}
                {language === 'en'
                  ? 'Clear communication in your preferred language.'
                  : 'Comunicación clara en el idioma que prefieras.'}
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#CBD5E1] max-w-2xl">
                {UI_COPY.home.bilingualBanner.body[language]}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/contact#booking-form"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact', 'booking-form');
                  }}
                  className="cta-arrow-slide inline-flex items-center gap-2.5 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[14.5px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-hover)] hover:-translate-y-0.5 transition-all"
                >
                  <span>{UI_COPY.home.bilingualBanner.cta[language]}</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS_INFO.cslbVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display text-[13.5px] font-bold text-[#F1F5F9] hover:text-[var(--brand-accent-1)] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.licenseStatus[language]}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Greater Sacramento Service Area & Hard Conversion CTA */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-6 gsap-reveal flex flex-col justify-between">
              <div className="space-y-4">
                <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-3)]">
                  {UI_COPY.home.areaKicker[language]}
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--brand-navy)] leading-[1.08]">
                  {language === 'en' ? (
                    <>
                      Serving <span className="text-gradient-bold">Greater Sacramento,</span> California.
                    </>
                  ) : (
                    <>
                      Sirviendo al <span className="text-gradient-bold">Gran Sacramento,</span> California.
                    </>
                  )}
                </h2>
                <p className="text-[16px] leading-[1.7] text-[#516170]">
                  {UI_COPY.home.areaBody[language]}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 pt-4 border-t border-[#D9D5CD]">
                {BUSINESS_INFO.serviceAreas.map((city) => (
                  <div
                    key={city}
                    className="flex items-center gap-2 font-display text-[14.5px] font-bold text-[#172536]"
                  >
                    <MapPin className="w-4 h-4 text-[var(--brand-accent-2)] shrink-0" aria-hidden="true" />
                    <span>{city}, CA</span>
                  </div>
                ))}
              </div>

              <div className="bg-[var(--brand-navy)] text-white rounded-xl p-8 space-y-5 shadow-lg">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                  {UI_COPY.home.finalCtaHeading[language]}
                </h3>
                <p className="text-[15px] text-[#CBD5E1]">
                  {UI_COPY.home.finalCtaBody[language]}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="/contact#booking-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact', 'booking-form');
                    }}
                    className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[14px] font-extrabold uppercase tracking-[0.04em] px-6 py-3.5 rounded-lg hover:bg-[var(--brand-cta-hover)] transition-colors"
                  >
                    <span>
                      {language === 'en' ? 'Request a Service Visit' : 'Solicitar Visita'}
                    </span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 bg-[var(--brand-cta-alt-bg)] text-white font-display text-[14.5px] font-extrabold px-6 py-3.5 rounded-lg hover:bg-[var(--brand-cta-alt-hover)] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              <div className="rounded-xl overflow-hidden border border-[#D9D5CD] gsap-media flex flex-col">
                <div className="flex-1 min-h-[260px]">
                  <ResilientImage
                    src={MEDIA_ASSETS.supportingBath.src}
                    alt={MEDIA_ASSETS.supportingBath.alt[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-[12.5px] font-medium text-[#516170] bg-[#F7F6F2] border-t border-[#D9D5CD]/70">
                  {MEDIA_ASSETS.supportingBath.caption[language]}
                </p>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#D9D5CD] gsap-media flex flex-col">
                <div className="flex-1 min-h-[260px]">
                  <ResilientImage
                    src={MEDIA_ASSETS.copperFaucetStucco.src}
                    alt={MEDIA_ASSETS.copperFaucetStucco.alt[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-[12.5px] font-medium text-[#516170] bg-[#F7F6F2] border-t border-[#D9D5CD]/70">
                  {MEDIA_ASSETS.copperFaucetStucco.caption[language]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
