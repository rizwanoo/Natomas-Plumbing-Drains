import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { type ColorThemeId } from './data/themes';
import { BUSINESS_INFO, type Language, type PageRoute, UI_COPY } from './data/translations';
import { ContactPage } from './pages/ContactPage';
import { DrainServicesPage } from './pages/DrainServicesPage';
import { HomePage } from './pages/HomePage';
import { PlumbingPage } from './pages/PlumbingPage';

const PAGE_META: Record<
  PageRoute,
  { title: Record<Language, string>; description: Record<Language, string> }
> = {
  '/': {
    title: {
      en: 'Natomas Plumbing & Drains | Your Trusted Neighborhood Plumber in Greater Sacramento',
      es: 'Natomas Plumbing & Drains | Tu Plomero de Confianza en el Gran Sacramento',
    },
    description: {
      en: 'Licensed Greater Sacramento plumbing and drain services (CSLB #1124609). Drain cleaning, hydro jetting, water heaters, and repairs. Hablamos Español. Call 916-267-4295.',
      es: 'Servicios profesionales de plomería y drenajes en el Gran Sacramento (CSLB #1124609). Limpieza de drenajes, hidro-jetting, calentadores y reparaciones. Hablamos Español.',
    },
  },
  '/plumbing': {
    title: {
      en: 'Plumbing Services Sacramento | Natomas Plumbing & Drains',
      es: 'Servicios de Plomería en Sacramento | Natomas Plumbing & Drains',
    },
    description: {
      en: 'Residential and commercial plumbing services in Greater Sacramento: fixture repairs, water heaters, leak detection, copper/PEX repiping, and toilets. CSLB #1124609.',
      es: 'Plomería residencial y comercial en el Gran Sacramento: reparación de llaves, calentadores de agua, detección de fugas, retubería e inodoros. Licencia #1124609.',
    },
  },
  '/drain-services': {
    title: {
      en: 'Drain Services & Our Work | Natomas Plumbing & Drains',
      es: 'Servicios de Drenaje y Trabajos Realizados | Natomas Plumbing & Drains',
    },
    description: {
      en: 'Mechanical drain cleaning, high-pressure hydro jetting, and underground sewer repair across Greater Sacramento. View genuine field projects.',
      es: 'Limpieza mecánica de drenajes, hidro-jetting a alta presión y reparación subterránea de alcantarillado en el Gran Sacramento.',
    },
  },
  '/contact': {
    title: {
      en: 'About & Contact | Natomas Plumbing & Drains (916-267-4295)',
      es: 'Nosotros y Contacto | Natomas Plumbing & Drains (916-267-4295)',
    },
    description: {
      en: 'Contact Natomas Plumbing & Drains in Greater Sacramento. Call 916-267-4295 or request service online in English or Spanish. CSLB #1124609.',
      es: 'Contacta a Natomas Plumbing & Drains en el Gran Sacramento. Llama al 916-267-4295 o solicita servicio en línea en inglés o español.',
    },
  },
};

function parseRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/plumbing') return '/plumbing';
  if (clean === '/drain-services') return '/drain-services';
  if (clean === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.pathname));
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('natomas_lang');
      return saved === 'es' ? 'es' : 'en';
    } catch {
      return 'en';
    }
  });
  const [theme, setTheme] = useState<ColorThemeId>(() => {
    try {
      const saved = localStorage.getItem('natomas_theme');
      if (saved === 'teal-cobalt' || saved === 'americana-crimson' || saved === 'gold-navy') {
        return saved;
      }
      return 'gold-navy';
    } catch {
      return 'gold-navy';
    }
  });

  const handleLanguageChange = useCallback((lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('natomas_lang', lang);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleThemeChange = useCallback((nextTheme: ColorThemeId) => {
    setTheme(nextTheme);
    try {
      localStorage.setItem('natomas_theme', nextTheme);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    if (window.location.pathname !== nextRoute || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    const meta = PAGE_META[route];
    document.title = meta.title[language];
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description[language]);
    }
  }, [route, language]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#172536] pb-16 lg:pb-0">
      <Navbar
        currentRoute={route}
        language={language}
        onNavigate={handleNavigate}
        onLanguageChange={handleLanguageChange}
      />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            language={language}
            theme={theme}
            onThemeChange={handleThemeChange}
            onLanguageChange={handleLanguageChange}
            onNavigate={handleNavigate}
          />
        )}
        {route === '/plumbing' && <PlumbingPage language={language} onNavigate={handleNavigate} />}
        {route === '/drain-services' && (
          <DrainServicesPage language={language} onNavigate={handleNavigate} />
        )}
        {route === '/contact' && <ContactPage language={language} />}
      </main>

      <Footer
        language={language}
        theme={theme}
        onThemeChange={handleThemeChange}
        onLanguageChange={handleLanguageChange}
        onNavigate={handleNavigate}
      />

      {/* Compact Sticky Mobile Quick-Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--brand-navy)] border-t border-white/15 px-3 py-2 grid grid-cols-2 gap-2 shadow-2xl">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="h-11 rounded-md bg-[var(--brand-cta-alt-bg)] text-white font-display text-xs font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5 tabular-nums"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{BUSINESS_INFO.phoneDisplay}</span>
        </a>
        <a
          href="/contact#booking-form"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('/contact', 'booking-form');
          }}
          className="h-11 rounded-md bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-xs font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5"
        >
          <span>{UI_COPY.nav.requestService[language]}</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
