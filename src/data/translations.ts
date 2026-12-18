export type Language = 'en' | 'es';

export type PageRoute = '/' | '/plumbing' | '/drain-services' | '/contact';

export const BUSINESS_INFO = {
  name: 'Natomas Plumbing & Drains',
  tagline: {
    en: 'Your Trusted Neighborhood Plumber',
    es: 'Tu Plomero de Confianza en el Vecindario',
  },
  founder: 'Ariel Hernandez',
  phoneDisplay: '916-267-4295',
  phoneHref: 'tel:+19162674295',
  email: 'Natomasplumbinganddrains@gmail.com',
  licenseNumber: '1124609',
  licenseClassification: 'C-36 Plumbing',
  licenseStatus: {
    en: 'Active California CSLB License #1124609 (C-36 Plumbing)',
    es: 'Licencia Activa de California CSLB #1124609 (Plomería C-36)',
  },
  cslbVerifyUrl: 'https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=1124609',
  instagramHandle: '@natomasplumbinganddrains',
  instagramUrl: 'https://www.instagram.com/natomasplumbinganddrains/',
  location: 'Sacramento, CA 95834 · Greater Sacramento',
  hours: {
    en: 'Monday – Sunday · Open 24 Hours',
    es: 'Lunes – Domingo · Abierto 24 Horas',
  },
  serviceAreas: [
    'Natomas',
    'Sacramento',
    'Elk Grove',
    'Roseville',
    'Citrus Heights',
    'Folsom',
    'Rancho Cordova',
    'Woodland',
    'Davis',
  ],
};

export const UI_COPY = {
  nav: {
    home: { en: 'Home', es: 'Inicio' },
    plumbing: { en: 'Plumbing', es: 'Plomería' },
    drainServices: { en: 'Drain Services', es: 'Drenajes' },
    about: { en: 'About', es: 'Nosotros' },
    contact: { en: 'Contact', es: 'Contacto' },
    requestService: { en: 'Request Service', es: 'Solicitar Servicio' },
    plumbingDropdown: {
      fixtures: { en: 'Fixtures & Pipe Repairs', es: 'Reparación de Tuberías y Llaves' },
      waterHeaters: { en: 'Water Heaters & Filtration', es: 'Calentadores y Filtración' },
      repiping: { en: 'Leak Detection & Repiping', es: 'Detección de Fugas y Retubería' },
      commercial: { en: 'Commercial Plumbing', es: 'Plomería Comercial' },
    },
    drainDropdown: {
      cleaning: { en: 'Drain Cleaning', es: 'Limpieza de Drenajes' },
      hydroJetting: { en: 'Hydro Jetting', es: 'Hidro-Jetting' },
      sewerRepair: { en: 'Drain & Sewer Repair', es: 'Reparación de Drenaje y Alcantarillado' },
      ourWork: { en: 'Completed Project Gallery', es: 'Galería de Trabajos Realizados' },
    },
  },
  hero: {
    eyebrow: {
      en: 'Greater Sacramento, California · CSLB #1124609 · Hablamos Español',
      es: 'Gran Sacramento, California · Licencia CSLB #1124609 · Hablamos Español',
    },
    headlineLine1: {
      en: 'Your Local',
      es: 'Tu Socio Local',
    },
    headlineLine2: {
      en: 'Plumbing Partner.',
      es: 'en Plomería.',
    },
    subheadline: {
      en: 'Professional plumbing and drain services serving Greater Sacramento. Trusted neighborhood service, quality workmanship and clear communication.',
      es: 'Servicios profesionales de plomería y drenajes en el Gran Sacramento. Atención de confianza en tu vecindario, mano de obra de calidad y comunicación clara.',
    },
    primaryCta: {
      en: 'Request a Service',
      es: 'Solicitar Servicio',
    },
    secondaryCta: {
      en: 'Call 916-267-4295',
      es: 'Llamar 916-267-4295',
    },
  },
  home: {
    introKicker: {
      en: '01. Neighborhood Craftsmanship',
      es: '01. Oficio y Confianza Local',
    },
    introHeading: {
      en: 'Good plumbing starts with the right people.',
      es: 'La buena plomería comienza con las personas indicadas.',
    },
    introBody1: {
      en: 'Led by founder Ariel Hernandez, Natomas Plumbing & Drains brings hands-on diagnostic skill and straightforward communication to homes and businesses across Greater Sacramento.',
      es: 'Dirigida por su fundador Ariel Hernandez, Natomas Plumbing & Drains aporta diagnóstico preciso y comunicación honesta a hogares y negocios en todo el Gran Sacramento.',
    },
    introBody2: {
      en: 'From residential fixture repairs and water heater installations to underground sewer work and commercial maintenance, every job is handled directly by a licensed C-36 specialist—in English or Spanish.',
      es: 'Desde reparaciones residenciales e instalación de calentadores hasta drenajes subterráneos y mantenimiento comercial, cada trabajo es atendido directamente por un especialista con licencia C-36, en inglés o español.',
    },
    introCta: {
      en: 'Get in touch with Natomas Plumbing',
      es: 'Contacta a Natomas Plumbing',
    },
    servicesKicker: {
      en: '02. Verified Capabilities',
      es: '02. Servicios Verificados',
    },
    servicesHeading: {
      en: 'Complete residential and commercial plumbing, built around durable repairs.',
      es: 'Plomería residencial y comercial diseñada para durar.',
    },
    plumbingCardTitle: {
      en: 'Plumbing Services',
      es: 'Servicios de Plomería',
    },
    plumbingCardBody: {
      en: 'Leak detection, copper and PEX repiping, toilet repair and installation, water heaters, filtration systems, shutoff valves, and commercial fixtures.',
      es: 'Detección de fugas, reemplazo de tubería en cobre y PEX, reparación e instalación de sanitarios, calentadores de agua, filtración, válvulas y plomería comercial.',
    },
    plumbingCardCta: {
      en: 'Explore Plumbing Services',
      es: 'Ver Servicios de Plomería',
    },
    drainCardTitle: {
      en: 'Drain & Sewer Services',
      es: 'Servicios de Drenaje',
    },
    drainCardBody: {
      en: 'Mechanical drain cleaning, high-pressure hydro jetting, exterior cleanout clearing, crawlspace pipe repair, and underground ABS sewer line replacement.',
      es: 'Destape mecánico de drenajes, limpieza con hidro-jetting a alta presión, reparación bajo el piso y reemplazo subterráneo de líneas de alcantarillado.',
    },
    drainCardCta: {
      en: 'Explore Drain Services & Work',
      es: 'Ver Drenajes y Proyectos',
    },
    workKicker: {
      en: '03. From the Field · @natomasplumbinganddrains',
      es: '03. Trabajo Real en Campo · @natomasplumbinganddrains',
    },
    workHeading: {
      en: 'Actual Sacramento jobsites, documented directly from our service van.',
      es: 'Proyectos reales en Sacramento, documentados directamente desde nuestra unidad.',
    },
    whyKicker: {
      en: '04. Why Homeowners & Businesses Call Us',
      es: '04. Por Qué Nos Eligen en Sacramento',
    },
    whyHeading: {
      en: 'Clear standards on every service visit.',
      es: 'Estándares claros en cada visita de servicio.',
    },
    whyPoints: [
      {
        num: '01',
        title: { en: 'Active California C-36 License', es: 'Licencia Activa C-36 en California' },
        body: {
          en: 'Verified California Contractors State License Board credential #1124609 for residential and commercial plumbing.',
          es: 'Credencial verificada #1124609 ante la Junta Estatal de Contratistas de California (CSLB) para plomería residencial y comercial.',
        },
      },
      {
        num: '02',
        title: { en: '24-Hour Availability & Same-Day Dispatch', es: 'Disponibilidad las 24 Horas' },
        body: {
          en: 'Open Monday through Sunday with direct phone contact at 916-267-4295 when urgent leaks or drain backups occur.',
          es: 'Atención de lunes a domingo con contacto directo al 916-267-4295 cuando surgen fugas urgentes o drenajes tapados.',
        },
      },
      {
        num: '03',
        title: { en: 'Root-Cause Troubleshooting', es: 'Diagnóstico Desde la Raíz' },
        body: {
          en: 'We locate why a pipe leaked or a drain backed up before repairing, avoiding quick patches that return weeks later.',
          es: 'Identificamos por qué falló una tubería o se tapó un drenaje antes de reparar, evitando arreglos temporales.',
        },
      },
      {
        num: '04',
        title: { en: 'Bilingual Service: Hablamos Español', es: 'Atención Bilingüe: Hablamos Español' },
        body: {
          en: 'Full Spanish-speaking customer communication from initial phone call through walkthrough and completion.',
          es: 'Comunicación completa en español desde la llamada inicial hasta la explicación final del trabajo.',
        },
      },
    ],
    bilingualBanner: {
      kicker: { en: 'Bilingual Service · Servicio en Español', es: 'Servicio Bilingüe · English & Español' },
      heading: {
        en: 'Hablamos Español. Clear communication in your preferred language.',
        es: 'Hablamos Español. Comunicación clara en el idioma que prefieras.',
      },
      body: {
        en: 'Plumbing decisions are easier when every step, valve replacement, and repair option is explained clearly. Call or submit your service request in English or Spanish.',
        es: 'Tomar decisiones sobre tu hogar o negocio es más sencillo cuando cada paso y opción de reparación se explica con claridad. Llámanos o envía tu solicitud en inglés o español.',
      },
      cta: { en: 'Hablamos Español. Contact us today', es: 'Contáctanos hoy mismo' },
    },
    areaKicker: {
      en: '05. Service Territory',
      es: '05. Área de Cobertura',
    },
    areaHeading: {
      en: 'Serving Greater Sacramento, California.',
      es: 'Sirviendo al Gran Sacramento, California.',
    },
    areaBody: {
      en: 'Based in Sacramento (95834), our wrapped service vehicles travel daily across North and South Natomas and neighboring communities.',
      es: 'Con base en Sacramento (95834), nuestras unidades de servicio recorren diariamente Natomas Norte, Natomas Sur y ciudades vecinas.',
    },
    finalCtaHeading: {
      en: 'Need a plumber? Let’s talk.',
      es: '¿Necesitas un plomero? Hablemos.',
    },
    finalCtaBody: {
      en: 'Speak directly with Natomas Plumbing & Drains for straightforward scheduling across Greater Sacramento.',
      es: 'Comunícate directamente con Natomas Plumbing & Drains para agendar tu servicio en el Gran Sacramento.',
    },
  },
  plumbingPage: {
    kicker: { en: 'Licensed C-36 Plumbing · CSLB #1124609', es: 'Plomería con Licencia C-36 · CSLB #1124609' },
    headline: {
      en: 'Plumbing solutions. Without the guesswork.',
      es: 'Soluciones de plomería. Sin complicaciones.',
    },
    subheadline: {
      en: 'Repairs, installations, water heaters, leak detection, and commercial maintenance across Greater Sacramento.',
      es: 'Reparaciones, instalaciones, calentadores de agua, detección de fugas y mantenimiento comercial en el Gran Sacramento.',
    },
    cta: { en: 'Request Plumbing Service', es: 'Solicitar Servicio de Plomería' },
    capabilitiesKicker: { en: 'Verified Plumbing Capabilities', es: 'Capacidades de Plomería Verificadas' },
    capabilitiesHeading: {
      en: 'Thorough residential and commercial workmanship, built to code.',
      es: 'Mano de obra residencial y comercial realizada conforme a código.',
    },
    categories: [
      {
        num: '01',
        title: { en: 'General Plumbing & Fixture Repairs', es: 'Reparaciones Generales y Grifería' },
        description: {
          en: 'Diagnosis and repair for leaking kitchen faucets, shower control valves, supply lines, shutoff valves, and under-sink P-traps. We pair durable brass and copper fittings with clean workmanship.',
          es: 'Diagnóstico y reparación de llaves con fuga, válvulas de regadera, líneas de suministro, llaves de paso y trampas bajo tarja utilizando conexiones duraderas de latón y cobre.',
        },
        points: {
          en: ['Faucet & sink repair and replacement', 'Shower valve & cartridge service', 'Exterior hose bibbs & main shutoff valves'],
          es: ['Reparación y cambio de llaves y tarjas', 'Servicio a válvulas y cartuchos de ducha', 'Llaves de jardín y válvulas principales de cierre'],
        },
      },
      {
        num: '02',
        title: { en: 'Water Heater Services', es: 'Servicios de Calentadores de Agua' },
        description: {
          en: 'Troubleshooting, repair, and complete installation for residential and utility-closet tank and tankless water heaters, including proper exhaust venting, pan setup, and shutoff valve upgrades.',
          es: 'Diagnóstico, reparación e instalación completa de calentadores de agua de tanque y sin tanque (tankless), incluyendo ventilación correcta y válvulas nuevas.',
        },
        points: {
          en: ['Tank & tankless water heater repair', 'Full unit replacement & code venting', 'Shutoff valves & supply flex lines'],
          es: ['Reparación de calentadores de tanque y tankless', 'Reemplazo completo y ducto de ventilación', 'Válvulas de cierre y líneas de suministro'],
        },
      },
      {
        num: '03',
        title: { en: 'Leak Detection, Copper & PEX Repiping', es: 'Detección de Fugas y Retubería en Cobre y PEX' },
        description: {
          en: 'Targeted leak pinpointing and clean in-wall or overhead repiping using color-coded PEX or soldered copper lines to resolve recurring low pressure and concealed water damage.',
          es: 'Localización precisa de fugas y reemplazo de tubería en pared o techo con líneas PEX codificadas por color o cobre soldado para resolver fugas ocultas.',
        },
        points: {
          en: ['Concealed pipe leak locating', 'Copper riser & brass manifold upgrades', 'Whole-home PEX & rough-in piping'],
          es: ['Detección de fugas ocultas', 'Actualización de tuberías de cobre y latón', 'Instalación PEX y tubería en remodelaciones'],
        },
      },
      {
        num: '04',
        title: { en: 'Toilets, Garbage Disposals & Water Filtration', es: 'Inodoros, Trituradores y Filtración de Agua' },
        description: {
          en: 'Complete toilet rebuilds, wax ring seals, and new fixture installations, alongside garbage disposal replacements and whole-home exterior water filtration tank hookups.',
          es: 'Reconstrucción interna de inodoros, cambio de sello de cera e instalación de sanitarios nuevos, trituradores de cocina y sistemas de filtración para toda la casa.',
        },
        points: {
          en: ['Toilet repair, rebuilds & replacement', 'Garbage disposal installation', 'Whole-home water filtration systems'],
          es: ['Reparación y cambio de sanitarios', 'Instalación de trituradores de alimentos', 'Sistemas de filtración para toda la casa'],
        },
      },
      {
        num: '05',
        title: { en: 'Commercial Plumbing Services', es: 'Servicios de Plomería Comercial' },
        description: {
          en: 'Dependable plumbing maintenance and repair for Sacramento offices, retail spaces, and commercial utility rooms—including flushometer valves, urinals, and commercial boilers.',
          es: 'Mantenimiento y reparación confiable para oficinas, locales comerciales y cuartos mecánicos en Sacramento, incluyendo fluxómetros, mingitorios y calderas.',
        },
        points: {
          en: ['Commercial restroom & flushometer service', 'Utility room boilers & storage tanks', 'Fast response to minimize business downtime'],
          es: ['Servicio a baños comerciales y fluxómetros', 'Calderas y tanques en cuartos técnicos', 'Atención ágil para evitar paros en tu negocio'],
        },
      },
    ],
    processKicker: { en: 'How Every Visit Works', es: 'Cómo Funciona Cada Visita' },
    processHeading: { en: 'Transparent steps from first call to tested water flow.', es: 'Pasos claros desde tu llamada hasta comprobar el flujo.' },
    processSteps: [
      {
        num: '01',
        title: { en: 'Direct Assessment', es: 'Evaluación Directa' },
        body: { en: 'We inspect the fixture, valve, or supply line on-site to identify the exact failure point.', es: 'Revisamos en sitio la llave, válvula o línea para identificar la falla exacta.' },
      },
      {
        num: '02',
        title: { en: 'Clear Explanation', es: 'Explicación Clara' },
        body: { en: 'We explain repair vs. replacement options plainly in English or Spanish before work begins.', es: 'Te explicamos con claridad las opciones en inglés o español antes de iniciar.' },
      },
      {
        num: '03',
        title: { en: 'Clean Execution & Pressure Check', es: 'Ejecución Limpia y Prueba' },
        body: { en: 'Every joint, valve, and connection is tested under normal operating pressure before we wrap up.', es: 'Cada unión y válvula se prueba bajo presión normal antes de concluir la visita.' },
      },
    ],
  },
  drainPage: {
    kicker: { en: 'Drain Cleaning · Hydro Jetting · Sewer Repair', es: 'Limpieza de Drenajes · Hidro-Jetting · Alcantarillado' },
    headline: {
      en: 'When your drains need attention, we’re here to help.',
      es: 'Cuando tus drenajes necesitan atención, estamos aquí para ayudar.',
    },
    subheadline: {
      en: 'From slow sinks and stubborn grease blockages to hydro jetting and underground ABS sewer line replacement across Greater Sacramento.',
      es: 'Desde lavabos lentos y obstrucciones por grasa hasta hidro-jetting y reemplazo subterráneo de líneas de drenaje ABS en el Gran Sacramento.',
    },
    cta: { en: 'Call Your Local Plumber', es: 'Llama a Tu Plomero Local' },
    capabilitiesHeading: {
      en: 'Confirmed drain and sewer solutions backed by real field work.',
      es: 'Soluciones de drenaje y alcantarillado respaldadas por trabajo real.',
    },
    capabilities: [
      {
        num: '01',
        title: { en: 'Mechanical Drain Cleaning', es: 'Limpieza Mecánica de Drenajes' },
        body: {
          en: 'Clearing kitchen sinks, bathroom drains, floor drains, and exterior cleanouts using commercial drum cable machines to restore smooth flow without harsh chemical shortcuts.',
          es: 'Desazolve de tarjas, regaderas, drenajes de piso y registros exteriores con máquina de cable profesional sin dañar tus tuberías.',
        },
      },
      {
        num: '02',
        title: { en: 'High-Pressure Hydro Jetting', es: 'Hidro-Jetting a Alta Presión' },
        body: {
          en: 'High-pressure water jetting operated directly from our service van to scour heavy grease buildup, scale, and recurring sewer line blockages clean.',
          es: 'Limpieza con agua a alta presión desde nuestra unidad para remover grasa acumulada, sarro y bloqueos persistentes en la línea principal.',
        },
      },
      {
        num: '03',
        title: { en: 'Drain & Sewer Line Repair', es: 'Reparación de Drenaje y Alcantarillado' },
        body: {
          en: 'Targeted excavation, crawlspace pipe replacement, and new underground ABS wye junctions joined with heavy-duty shielded stainless couplings.',
          es: 'Excavación localizada, reemplazo de tubería en espacios bajo el piso y nuevas uniones subterráneas ABS con coples reforzados de acero inoxidable.',
        },
      },
    ],
    beforeAfterKicker: { en: 'Field Transformation', es: 'Antes y Después en Campo' },
    beforeAfterHeading: {
      en: 'Replacing compromised underground piping the right way.',
      es: 'Reemplazando tubería subterránea dañada de forma definitiva.',
    },
    portfolioKicker: { en: 'Our Work · Authentic Project Portfolio', es: 'Nuestro Trabajo · Portafolio Real de Proyectos' },
    portfolioHeading: {
      en: 'Genuine Sacramento plumbing and drain jobsites.',
      es: 'Proyectos reales de plomería y drenajes en Sacramento.',
    },
    portfolioFilters: {
      all: { en: 'All Projects', es: 'Todos' },
      drain: { en: 'Drains & Hydro Jetting', es: 'Drenajes e Hidro-Jetting' },
      plumbing: { en: 'Piping & Water Heaters', es: 'Tubería y Calentadores' },
      commercial: { en: 'Commercial & Repairs', es: 'Comercial y Reparaciones' },
    },
  },
  contactPage: {
    kicker: { en: 'About & Direct Booking · Greater Sacramento', es: 'Nosotros y Contacto Directo · Gran Sacramento' },
    headline: {
      en: 'Let’s get your plumbing sorted.',
      es: 'Resolvamos tu problema de plomería hoy.',
    },
    subheadline: {
      en: 'Reach Natomas Plumbing & Drains directly by phone or submit your project details below. Bilingual service available in English and Spanish.',
      es: 'Comunícate directamente por teléfono con Natomas Plumbing & Drains o envía los detalles de tu proyecto abajo. Atención en inglés y español.',
    },
    formTitle: { en: 'Request a Service Visit', es: 'Solicitar Visita de Servicio' },
    formSubtitle: {
      en: 'Share what you are experiencing and our team will follow up in your preferred language.',
      es: 'Cuéntanos qué sucede en tu propiedad y nuestro equipo te contactará en el idioma que prefieras.',
    },
    fields: {
      fullName: { en: 'Full Name', es: 'Nombre Completo' },
      phone: { en: 'Phone Number', es: 'Número de Teléfono' },
      email: { en: 'Email Address', es: 'Correo Electrónico' },
      preferredLanguage: { en: 'Preferred Language', es: 'Idioma Preferido' },
      serviceRequired: { en: 'Service Required', es: 'Servicio Requerido' },
      propertyLocation: { en: 'Property Location (City or Neighborhood)', es: 'Ubicación de la Propiedad (Ciudad o Vecindario)' },
      projectDescription: { en: 'Short Project Description', es: 'Breve Descripción del Problema o Proyecto' },
      preferredContactTime: { en: 'Preferred Contact Time', es: 'Horario Preferido de Contacto' },
    },
    serviceOptions: [
      { value: 'plumbing_repair', en: 'General Plumbing & Fixture Repair', es: 'Plomería General y Reparación de Llaves' },
      { value: 'drain_cleaning', en: 'Drain Cleaning & Unclogging', es: 'Limpieza y Destape de Drenajes' },
      { value: 'hydro_jetting', en: 'Hydro Jetting', es: 'Hidro-Jetting (Alta Presión)' },
      { value: 'water_heater', en: 'Water Heater Repair or Installation', es: 'Reparación o Instalación de Calentador' },
      { value: 'sewer_drain_repair', en: 'Drain & Sewer Line Repair', es: 'Reparación de Drenaje y Alcantarillado' },
      { value: 'leak_detection_repiping', en: 'Leak Detection & Repiping', es: 'Detección de Fugas y Retubería' },
      { value: 'toilet_fixture_install', en: 'Toilet Repair & Installation', es: 'Reparación e Instalación de Inodoros' },
      { value: 'commercial_plumbing', en: 'Commercial Plumbing Service', es: 'Servicio de Plomería Comercial' },
      { value: 'water_filtration_disposal', en: 'Water Filtration & Disposal Service', es: 'Filtración de Agua y Trituradores' },
    ],
    contactTimeOptions: [
      { value: 'asap', en: 'As soon as possible', es: 'Lo antes posible' },
      { value: 'morning', en: 'Morning (8:00 AM – 12:00 PM)', es: 'Mañana (8:00 AM – 12:00 PM)' },
      { value: 'afternoon', en: 'Afternoon (12:00 PM – 5:00 PM)', es: 'Tarde (12:00 PM – 5:00 PM)' },
      { value: 'evening', en: 'Evening (After 5:00 PM)', es: 'Noche (Después de 5:00 PM)' },
    ],
    submitBtn: { en: 'Request My Plumbing Service', es: 'Solicitar Mi Servicio de Plomería' },
    submittingBtn: { en: 'Sending Request...', es: 'Enviando Solicitud...' },
  },
  footer: {
    blurb: {
      en: 'Your trusted neighborhood plumber serving Greater Sacramento, California with licensed residential and commercial plumbing and drain services. Hablamos Español.',
      es: 'Tu plomero de confianza sirviendo al Gran Sacramento, California con servicios residenciales y comerciales de plomería y drenajes. Hablamos Español.',
    },
    navigationTitle: { en: 'Navigation', es: 'Navegación' },
    servicesTitle: { en: 'Verified Services', es: 'Servicios' },
    credentialsTitle: { en: 'Direct Contact & License', es: 'Contacto y Licencia' },
    copyright: {
      en: 'Natomas Plumbing & Drains. Greater Sacramento, California.',
      es: 'Natomas Plumbing & Drains. Gran Sacramento, California.',
    },
  },
} as const;
