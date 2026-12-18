import { useRef } from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { MEDIA_ASSETS, type MediaItem } from '../data/media';
import { BUSINESS_INFO, type Language, type PageRoute, UI_COPY } from '../data/translations';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface PlumbingPageProps {
  language: Language;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function PlumbingPage({ language, onNavigate }: PlumbingPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, `plumbing-${language}`);

  const categoryMedia: MediaItem[][] = [
    [MEDIA_ASSETS.kitchenSinkService, MEDIA_ASSETS.showerValveTile],
    [MEDIA_ASSETS.outdoorWaterHeater],
    [MEDIA_ASSETS.openCeilingPex],
    [MEDIA_ASSETS.waterFiltrationTank, MEDIA_ASSETS.toiletService],
    [MEDIA_ASSETS.commercialBoiler, MEDIA_ASSETS.commercialUrinal],
  ];

  const categoryAnchors = ['fixtures', 'water-heaters', 'repiping', 'toilets-filtration', 'commercial'];

  return (
    <div ref={pageRef} className="w-full overflow-x-hidden">
      {/* Page 2 Cinematic Hero (Zero header tint) */}
      <section className="relative min-h-[68vh] flex items-end pb-16 sm:pb-20 pt-36 bg-[var(--brand-navy)] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.exposedPexFraming.src}
            alt={MEDIA_ASSETS.exposedPexFraming.alt[language]}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192B]/92 via-[#0B192B]/65 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="gsap-hero font-display text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--brand-accent-1)]">
              {UI_COPY.plumbingPage.kicker[language]}
            </p>
            <h1 className="gsap-hero font-display text-[clamp(2.4rem,4.5vw,4rem)] font-black leading-[1.03] tracking-[-0.025em] text-white uppercase">
              {language === 'en' ? (
                <>
                  Plumbing Solutions.{' '}
                  <span className="text-gradient-bold">Without the Guesswork.</span>
                </>
              ) : (
                <>
                  Soluciones de Plomería.{' '}
                  <span className="text-gradient-bold">Sin Complicaciones.</span>
                </>
              )}
            </h1>
            <p className="gsap-hero text-[17px] sm:text-[18.5px] font-medium leading-[1.6] text-[#F1F5F9] max-w-2xl">
              {UI_COPY.plumbingPage.subheadline[language]}
            </p>
            <div className="gsap-hero pt-2 flex flex-wrap items-center gap-4">
              <a
                href="/contact#booking-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact', 'booking-form');
                }}
                className="cta-arrow-slide inline-flex items-center gap-2.5 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[14.5px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-hover)] hover:-translate-y-0.5 shadow-xl transition-all"
              >
                <span>{UI_COPY.plumbingPage.cta[language]}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 bg-[var(--brand-cta-alt-bg)] text-white font-display text-[14.5px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-alt-hover)] shadow-xl transition-all tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Capability Showcase */}
      <section className="bg-[#F7F6F2] py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4 mb-16 gsap-reveal">
            <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-2)]">
              {UI_COPY.plumbingPage.capabilitiesKicker[language]}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--brand-navy)] leading-[1.08]">
              {UI_COPY.plumbingPage.capabilitiesHeading[language]}
            </h2>
          </div>

          <div className="space-y-20">
            {UI_COPY.plumbingPage.categories.map((cat, idx) => {
              const images = categoryMedia[idx] || [];
              const reversed = idx % 2 === 1;
              return (
                <article
                  id={categoryAnchors[idx]}
                  key={cat.num}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-12 border-t border-[#D9D5CD] gsap-reveal"
                >
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <span className="font-display text-sm font-black text-[var(--brand-accent-2)] tabular-nums">
                      {cat.num}.
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)]">
                      {cat.title[language]}
                    </h3>
                    <p className="text-[15.5px] leading-[1.7] text-[#516170]">
                      {cat.description[language]}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {cat.points[language].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14.5px] font-semibold text-[#172536]"
                        >
                          <Check
                            className="w-4 h-4 text-[var(--brand-accent-3)] shrink-0 mt-1 stroke-[2.5]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <a
                        href="/contact#booking-form"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/contact', 'booking-form');
                        }}
                        className="cta-arrow-slide inline-flex items-center gap-2 bg-[var(--brand-navy)] text-white font-display text-[13.5px] font-extrabold uppercase tracking-[0.04em] px-5 py-3 rounded-lg hover:bg-[var(--brand-slate)] transition-colors"
                      >
                        <span>{UI_COPY.plumbingPage.cta[language]}</span>
                        <ArrowRight className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {images.length === 2 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
                        {images.map((img) => (
                          <figure
                            key={img.id}
                            className="bg-white rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col gsap-media"
                          >
                            <div className="aspect-[4/3] overflow-hidden">
                              <ResilientImage
                                src={img.src}
                                alt={img.alt[language]}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <figcaption className="px-4 py-3 text-[12.5px] font-medium text-[#516170] border-t border-[#D9D5CD]/70">
                              {img.caption[language]}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : (
                      images[0] && (
                        <figure className="bg-white rounded-xl overflow-hidden border border-[#D9D5CD] flex flex-col gsap-media">
                          <div className="aspect-[16/10] overflow-hidden">
                            <ResilientImage
                              src={images[0].src}
                              alt={images[0].alt[language]}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <figcaption className="px-5 py-3.5 text-[13px] font-medium text-[#516170] border-t border-[#D9D5CD]/70">
                            {images[0].caption[language]}
                          </figcaption>
                        </figure>
                      )
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standard Plumbing Service Workflow & Hard CTA */}
      <section className="bg-white py-20 sm:py-24 border-t border-[#D9D5CD]/70">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4 mb-12 gsap-reveal">
            <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-3)]">
              {UI_COPY.plumbingPage.processKicker[language]}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--brand-navy)] leading-[1.12]">
              {UI_COPY.plumbingPage.processHeading[language]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {UI_COPY.plumbingPage.processSteps.map((step, idx) => (
              <div
                key={step.num}
                className="bg-[#F7F6F2] rounded-xl p-8 border border-[#D9D5CD] space-y-3 gsap-reveal"
              >
                <span
                  className={`font-display text-sm font-black tabular-nums ${
                    idx === 0
                      ? 'text-[var(--brand-accent-1)]'
                      : idx === 1
                      ? 'text-[var(--brand-accent-2)]'
                      : 'text-[var(--brand-accent-3)]'
                  }`}
                >
                  {step.num}.
                </span>
                <h3 className="font-display text-xl font-extrabold text-[var(--brand-navy)]">
                  {step.title[language]}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#516170]">
                  {step.body[language]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-[var(--brand-navy)] text-white rounded-xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 gsap-reveal shadow-xl">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                {language === 'en' ? (
                  <>
                    Your local plumber is here.{' '}
                    <span className="text-[var(--brand-accent-1)]">Get it sorted today.</span>
                  </>
                ) : (
                  <>
                    Tu plomero local está aquí.{' '}
                    <span className="text-[var(--brand-accent-1)]">Resolvamos hoy.</span>
                  </>
                )}
              </h3>
              <p className="text-[#CBD5E1] text-[15.5px]">
                {language === 'en'
                  ? 'Call 916-267-4295 or request service online — Hablamos Español.'
                  : 'Llama al 916-267-4295 o solicita tu cita en línea — Hablamos Español.'}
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
                <span>{UI_COPY.plumbingPage.cta[language]}</span>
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
