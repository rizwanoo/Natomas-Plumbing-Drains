import { useRef } from 'react';
import { ArrowUpRight, Clock, Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { NatomasLogo } from '../components/NatomasLogo';
import { ResilientImage } from '../components/ResilientImage';
import { MEDIA_ASSETS } from '../data/media';
import { BUSINESS_INFO, type Language, UI_COPY } from '../data/translations';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({ language }: ContactPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, `contact-${language}`);

  return (
    <div ref={pageRef} className="w-full overflow-x-hidden">
      {/* Page 4 Cinematic Hero */}
      <section className="relative min-h-[62vh] flex items-end pb-16 sm:pb-20 pt-36 bg-[var(--brand-navy)] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.igTruckWrap.src}
            alt={MEDIA_ASSETS.igTruckWrap.alt[language]}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192B]/92 via-[#0B192B]/65 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="gsap-hero font-display text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--brand-accent-1)]">
              {UI_COPY.contactPage.kicker[language]}
            </p>
            <h1 className="gsap-hero font-display text-[clamp(2.4rem,4.5vw,4rem)] font-black leading-[1.03] tracking-[-0.025em] text-white uppercase">
              {language === 'en' ? (
                <>
                  Let’s Get Your Plumbing{' '}
                  <span className="text-gradient-bold">Sorted Today.</span>
                </>
              ) : (
                <>
                  Resolvamos Tu Plomería{' '}
                  <span className="text-gradient-bold">Hoy Mismo.</span>
                </>
              )}
            </h1>
            <p className="gsap-hero text-[17px] sm:text-[18.5px] font-medium leading-[1.6] text-[#F1F5F9] max-w-2xl">
              {UI_COPY.contactPage.subheadline[language]}
            </p>
            <div className="gsap-hero pt-2 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[15px] font-extrabold uppercase tracking-[0.04em] px-7 py-4 rounded-lg hover:bg-[var(--brand-cta-hover)] shadow-xl transition-all tabular-nums"
              >
                <Phone className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span className="font-display text-sm font-bold text-[#F1F5F9]">
                Hablamos Español · CSLB #{BUSINESS_INFO.licenseNumber}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About Founder & Verified Business Credentials */}
      <section id="about" className="scroll-mt-28 bg-[#F7F6F2] py-20 sm:py-24 border-b border-[#D9D5CD]/70">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 gsap-media">
              <figure className="bg-white rounded-xl overflow-hidden border border-[#D9D5CD] shadow-sm">
                <ResilientImage
                  src={MEDIA_ASSETS.ownerPortrait.src}
                  alt={MEDIA_ASSETS.ownerPortrait.alt[language]}
                  className="w-full aspect-[4/3] object-cover object-top"
                />
                <figcaption className="px-5 py-3.5 text-[13px] font-medium text-[#516170] border-t border-[#D9D5CD]/70">
                  {MEDIA_ASSETS.ownerPortrait.caption[language]}
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 space-y-6 gsap-reveal">
              <NatomasLogo variant="light" size="large" />

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--brand-navy)] leading-[1.12]">
                {language === 'en'
                  ? 'Hands-on trades experience serving Greater Sacramento.'
                  : 'Experiencia directa sirviendo al Gran Sacramento.'}
              </h2>

              <p className="text-[16px] leading-[1.7] text-[#172536]">
                {language === 'en'
                  ? 'Founded by Ariel Hernandez, Natomas Plumbing & Drains operates on straightforward diagnostic work, clear communication in English and Spanish, and durable plumbing and drain repairs for local homeowners and businesses.'
                  : 'Fundada por Ariel Hernandez, Natomas Plumbing & Drains trabaja bajo un principio claro: diagnóstico honesto, comunicación fluida en inglés y español, y reparaciones duraderas de plomería y drenajes para hogares y negocios locales.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="bg-white rounded-xl p-5 border border-[#D9D5CD] space-y-1.5">
                  <div className="flex items-center gap-2 font-display text-sm font-extrabold text-[var(--brand-navy)]">
                    <ShieldCheck className="w-4 h-4 text-[var(--brand-accent-1)]" aria-hidden="true" />
                    <span>
                      {language === 'en' ? 'California Contractor License' : 'Licencia de Contratista'}
                    </span>
                  </div>
                  <p className="text-sm text-[#516170] tabular-nums">
                    CSLB #{BUSINESS_INFO.licenseNumber} · {BUSINESS_INFO.licenseClassification} (Active)
                  </p>
                  <a
                    href={BUSINESS_INFO.cslbVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-display text-xs font-extrabold text-[var(--brand-navy)] hover:text-[var(--brand-accent-2)]"
                  >
                    <span>
                      {language === 'en' ? 'Verify on CSLB.ca.gov' : 'Verificar en CSLB.ca.gov'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="bg-white rounded-xl p-5 border border-[#D9D5CD] space-y-1.5">
                  <div className="flex items-center gap-2 font-display text-sm font-extrabold text-[var(--brand-navy)]">
                    <Clock className="w-4 h-4 text-[var(--brand-accent-3)]" aria-hidden="true" />
                    <span>{language === 'en' ? 'Service Hours' : 'Horario de Atención'}</span>
                  </div>
                  <p className="text-sm text-[#516170]">{BUSINESS_INFO.hours[language]}</p>
                  <p className="text-xs font-display font-bold text-[var(--brand-accent-2)]">
                    {language === 'en' ? 'English & Español' : 'Inglés y Español'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Booking Form + Direct Contact Sidebar */}
      <section id="booking-form" className="scroll-mt-28 bg-white py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-8 gsap-reveal">
              <div className="space-y-3">
                <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent-2)]">
                  {language === 'en' ? 'Direct Contact' : 'Contacto Directo'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)]">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="text-[15px] text-[#516170]">
                  {BUSINESS_INFO.tagline[language]}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-[#D9D5CD]">
                <a href={BUSINESS_INFO.phoneHref} className="flex items-start gap-3 group">
                  <Phone className="w-5 h-5 text-[var(--brand-accent-2)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-[#516170]">
                      {language === 'en' ? 'Phone (Click to Call)' : 'Teléfono (Toca para Llamar)'}
                    </p>
                    <p className="font-display text-2xl font-black text-[var(--brand-navy)] group-hover:text-[var(--brand-accent-2)] transition-colors tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[var(--brand-accent-3)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-[#516170]">
                      {language === 'en' ? 'Email' : 'Correo Electrónico'}
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-[15px] font-semibold text-[var(--brand-navy)] hover:text-[var(--brand-accent-2)] break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[var(--brand-accent-1)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-[#516170]">
                      {language === 'en' ? 'Service Area' : 'Área de Servicio'}
                    </p>
                    <p className="text-[15px] font-semibold text-[#172536]">
                      {BUSINESS_INFO.location}
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#516170] leading-relaxed">
                      {BUSINESS_INFO.serviceAreas.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-[var(--brand-accent-2)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-[#516170]">
                      Instagram
                    </p>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display text-[15px] font-extrabold text-[var(--brand-navy)] hover:text-[var(--brand-accent-2)]"
                    >
                      <span>{BUSINESS_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 gsap-reveal">
              <EnquiryForm language={language} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
