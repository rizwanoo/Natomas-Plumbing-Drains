import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ResilientImage } from '../components/ResilientImage';
import { MEDIA_ASSETS, type MediaItem } from '../data/media';
import { BUSINESS_INFO, type Language, type PageRoute, UI_COPY } from '../data/translations';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface DrainServicesPageProps {
  language: Language;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type PortfolioFilter = 'all' | 'drain' | 'plumbing' | 'commercial';

interface PortfolioEntry {
  media: MediaItem;
  filter: Exclude<PortfolioFilter, 'all'>;
}

export function DrainServicesPage({ language, onNavigate }: DrainServicesPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<PortfolioFilter>('all');
  const [beforeAfterView, setBeforeAfterView] = useState<'slider' | 'split'>('slider');

  useGsapReveal(pageRef, `drain-${language}`);

  const capabilityMedia: MediaItem[] = [
    MEDIA_ASSETS.drainSnakeWallCleanout,
    MEDIA_ASSETS.igHydroJetting,
    MEDIA_ASSETS.excavatedVerticalStack,
  ];
  const capabilityAnchors = ['drain-cleaning', 'hydro-jetting', 'sewer-repair'];

  const portfolioEntries: PortfolioEntry[] = [
    { media: MEDIA_ASSETS.igTruckWrap, filter: 'drain' },
    { media: MEDIA_ASSETS.igJetterVan, filter: 'drain' },
    { media: MEDIA_ASSETS.undergroundTJoint, filter: 'drain' },
    { media: MEDIA_ASSETS.crawlspaceRepair, filter: 'drain' },
    { media: MEDIA_ASSETS.utilityFloorDrain, filter: 'commercial' },
    { media: MEDIA_ASSETS.underSinkService, filter: 'plumbing' },
    { media: MEDIA_ASSETS.showerPanRoughIn, filter: 'plumbing' },
    { media: MEDIA_ASSETS.outdoorShutoffValves, filter: 'plumbing' },
    { media: MEDIA_ASSETS.stoneWallValves, filter: 'commercial' },
  ];

  const visiblePortfolio =
    filter === 'all'
      ? portfolioEntries
      : portfolioEntries.filter((entry) => entry.filter === filter);

  return (
    <div ref={pageRef} className="w-full overflow-x-hidden">
      {/* Page 3 Cinematic Hero */}
      <section className="relative min-h-[68vh] flex items-end pb-16 sm:pb-20 pt-36 bg-[var(--brand-navy)] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.nightWorkDrainMachine.src}
            alt={MEDIA_ASSETS.nightWorkDrainMachine.alt[language]}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192B]/92 via-[#0B192B]/65 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="gsap-hero font-display text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--brand-accent-1)]">
              {UI_COPY.drainPage.kicker[language]}
            </p>
            <h1 className="gsap-hero font-display text-[clamp(2.4rem,4.5vw,4rem)] font-black leading-[1.03] tracking-[-0.025em] text-white uppercase">
              {language === 'en' ? (
                <>
                  When Your Drains Need{' '}
                  <span className="text-gradient-bold">Real Attention.</span>
                </>
              ) : (
                <>
                  Cuando Tus Drenajes{' '}
                  <span className="text-gradient-bold">Necesitan Solución.</span>
                </>
              )}
            </h1>
            <p className="gsap-hero text-[17px] sm:text-[18.5px] font-medium leading-[1.6] text-[#F1F5F9] max-w-2xl">
              {UI_COPY.drainPage.subheadline[language]}
            </p>
            <div className="gsap-hero pt-2 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="cta-arrow-slide inline-flex items-center gap-2.5 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[14.5px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-hover)] hover:-translate-y-0.5 shadow-xl transition-all"
              >
                <Phone className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                <span>{UI_COPY.drainPage.cta[language]}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </a>
              <a
                href="/contact#booking-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact', 'booking-form');
                }}
                className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-cta-alt-bg)] text-white font-display text-[14.5px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-alt-hover)] shadow-xl transition-all"
              >
                <span>
                  {language === 'en' ? 'Let’s take care of that drain' : 'Atendamos ese drenaje hoy'}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed Drain & Sewer Capabilities */}
      <section className="bg-[#F7F6F2] py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4 mb-16 gsap-reveal">
            <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-3)]">
              {language === 'en' ? 'Verified Drain Capabilities' : 'Servicios Confirmados de Drenaje'}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--brand-navy)] leading-[1.08]">
              {UI_COPY.drainPage.capabilitiesHeading[language]}
            </h2>
          </div>

          <div className="space-y-16">
            {UI_COPY.drainPage.capabilities.map((cap, idx) => {
              const img = capabilityMedia[idx];
              const reversed = idx % 2 === 1;
              return (
                <article
                  id={capabilityAnchors[idx]}
                  key={cap.num}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-12 border-t border-[#D9D5CD] gsap-reveal"
                >
                  <div className={`lg:col-span-5 space-y-4 ${reversed ? 'lg:order-2' : ''}`}>
                    <span className="font-display text-sm font-black text-[var(--brand-accent-2)] tabular-nums">
                      {cap.num}.
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)]">
                      {cap.title[language]}
                    </h3>
                    <p className="text-[15.5px] leading-[1.7] text-[#516170]">
                      {cap.body[language]}
                    </p>
                    <div className="pt-2">
                      <a
                        href="/contact#booking-form"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/contact', 'booking-form');
                        }}
                        className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-navy)] text-white font-display text-[13.5px] font-extrabold uppercase tracking-[0.04em] px-5 py-3 rounded-lg hover:bg-[var(--brand-slate)] transition-colors"
                      >
                        <span>{UI_COPY.nav.requestService[language]}</span>
                        <ArrowRight className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                    <figure className="bg-white rounded-xl overflow-hidden border border-[#D9D5CD] gsap-media">
                      <div className="aspect-[16/10] overflow-hidden">
                        <ResilientImage
                          src={img.src}
                          alt={img.alt[language]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="px-5 py-3.5 text-[13px] font-medium text-[#516170] border-t border-[#D9D5CD]/70 flex items-center justify-between gap-4">
                        <span>{img.caption[language]}</span>
                        {img.instagramUrl && (
                          <a
                            href={img.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-display font-bold text-[var(--brand-navy)] hover:text-[var(--brand-accent-2)] shrink-0"
                          >
                            <span>Instagram</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </figcaption>
                    </figure>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Before & After Trench Pipe Transformation */}
      <section className="bg-white py-20 sm:py-24 border-y border-[#D9D5CD]/70">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 gsap-reveal">
            <div className="max-w-2xl space-y-3">
              <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-2)]">
                {UI_COPY.drainPage.beforeAfterKicker[language]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--brand-navy)] leading-[1.12]">
                {UI_COPY.drainPage.beforeAfterHeading[language]}
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#F7F6F2] border border-[#D9D5CD] rounded-lg shrink-0">
              <button
                type="button"
                onClick={() => setBeforeAfterView('slider')}
                className={`px-4 py-2 rounded-md font-display text-xs font-extrabold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  beforeAfterView === 'slider'
                    ? 'bg-[var(--brand-navy)] text-white'
                    : 'text-[#516170] hover:text-[#0F2136]'
                }`}
              >
                {language === 'en' ? 'Interactive Slider' : 'Deslizador'}
              </button>
              <button
                type="button"
                onClick={() => setBeforeAfterView('split')}
                className={`px-4 py-2 rounded-md font-display text-xs font-extrabold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  beforeAfterView === 'split'
                    ? 'bg-[var(--brand-navy)] text-white'
                    : 'text-[#516170] hover:text-[#0F2136]'
                }`}
              >
                {language === 'en' ? 'Side by Side' : 'Comparación'}
              </button>
            </div>
          </div>

          {beforeAfterView === 'slider' ? (
            <div className="max-w-5xl">
              <BeforeAfterSlider
                beforeSrc={MEDIA_ASSETS.beforeTrenchMud.src}
                beforeAlt={MEDIA_ASSETS.beforeTrenchMud.alt[language]}
                beforeLabel={MEDIA_ASSETS.beforeTrenchMud.caption[language]}
                afterSrc={MEDIA_ASSETS.afterTrenchCouplings.src}
                afterAlt={MEDIA_ASSETS.afterTrenchCouplings.alt[language]}
                afterLabel={MEDIA_ASSETS.afterTrenchCouplings.caption[language]}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <figure className="bg-[#F7F6F2] rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={MEDIA_ASSETS.beforeTrenchMud.src}
                    alt={MEDIA_ASSETS.beforeTrenchMud.alt[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-6 space-y-1.5">
                  <p className="font-display text-xs font-extrabold uppercase text-[var(--brand-accent-2)]">
                    {MEDIA_ASSETS.beforeTrenchMud.category}
                  </p>
                  <p className="text-[15px] text-[#172536]">
                    {MEDIA_ASSETS.beforeTrenchMud.caption[language]}
                  </p>
                </figcaption>
              </figure>

              <figure className="bg-[#F7F6F2] rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={MEDIA_ASSETS.afterTrenchCouplings.src}
                    alt={MEDIA_ASSETS.afterTrenchCouplings.alt[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-6 space-y-1.5">
                  <p className="font-display text-xs font-extrabold uppercase text-[var(--brand-accent-3)]">
                    {MEDIA_ASSETS.afterTrenchCouplings.category}
                  </p>
                  <p className="text-[15px] text-[#172536]">
                    {MEDIA_ASSETS.afterTrenchCouplings.caption[language]}
                  </p>
                </figcaption>
              </figure>
            </div>
          )}
        </div>
      </section>

      {/* Filterable Authentic Project Portfolio */}
      <section id="portfolio" className="scroll-mt-28 bg-[#EEF2F4] py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 gsap-reveal">
            <div className="max-w-2xl space-y-3">
              <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-2)]">
                {UI_COPY.drainPage.portfolioKicker[language]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--brand-navy)] leading-[1.12]">
                {UI_COPY.drainPage.portfolioHeading[language]}
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#D9D5CD] rounded-lg shrink-0">
              {(['all', 'drain', 'plumbing', 'commercial'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-4 py-2 rounded-md font-display text-xs font-extrabold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    filter === key
                      ? 'bg-[var(--brand-navy)] text-white'
                      : 'text-[#516170] hover:text-[#0F2136]'
                  }`}
                >
                  {UI_COPY.drainPage.portfolioFilters[key][language]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visiblePortfolio.map(({ media }) => (
              <figure
                key={media.id}
                className="bg-white rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col shadow-xs"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[var(--brand-navy)]">
                  <ResilientImage
                    src={media.src}
                    alt={media.alt[language]}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <p className="font-display text-[12px] font-extrabold uppercase tracking-wider text-[var(--brand-accent-3)]">
                      {media.category}
                    </p>
                    <p className="text-[14.5px] leading-[1.55] text-[#172536]">
                      {media.caption[language]}
                    </p>
                  </div>
                  {media.instagramUrl && (
                    <a
                      href={media.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display text-[12.5px] font-bold text-[var(--brand-navy)] hover:text-[var(--brand-accent-2)]"
                    >
                      <span>{BUSINESS_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 bg-[var(--brand-navy)] text-white rounded-xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 gsap-reveal shadow-xl">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                {language === 'en' ? (
                  <>
                    Call your neighborhood plumber for{' '}
                    <span className="text-[var(--brand-accent-1)]">drain or sewer work.</span>
                  </>
                ) : (
                  <>
                    Llama a tu plomero local para{' '}
                    <span className="text-[var(--brand-accent-1)]">drenajes o alcantarillado.</span>
                  </>
                )}
              </h3>
              <p className="text-[#CBD5E1] text-[15.5px]">
                {language === 'en'
                  ? 'Serving Greater Sacramento daily · Hablamos Español.'
                  : 'Servicio diario en el Gran Sacramento · Hablamos Español.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="/contact#booking-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact', 'booking-form');
                }}
                className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[14.5px] font-extrabold uppercase tracking-[0.04em] px-6 py-4 rounded-lg hover:bg-[var(--brand-cta-hover)] transition-colors"
              >
                <span>{UI_COPY.nav.requestService[language]}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 bg-[var(--brand-cta-alt-bg)] text-white font-display text-[14.5px] font-extrabold px-6 py-4 rounded-lg hover:bg-[var(--brand-cta-alt-hover)] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
