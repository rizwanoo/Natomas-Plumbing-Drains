export interface MediaItem {
  id: string;
  src: string;
  category: string;
  isAuthenticWork: boolean;
  instagramUrl?: string;
  instagramCode?: string;
  alt: {
    en: string;
    es: string;
  };
  caption: {
    en: string;
    es: string;
  };
}

export const BRAND_LOGO = {
  src: '/assets/images/natomas-plumbing/original-logo/natomas-plumbing-drains-logo.webp',
  avatar: '/assets/images/natomas-plumbing/original-logo/ig-profile-avatar.jpg',
  alt: {
    en: 'Natomas Plumbing & Drains — Your Trusted Neighborhood Plumber',
    es: 'Natomas Plumbing & Drains — Tu Plomero de Confianza en el Vecindario',
  },
};

export const MEDIA_ASSETS = {
  // Hero & Brand Identity (Authentic Company Photography)
  heroOwnerVan: {
    id: 'hero-owner-van',
    src: '/assets/images/natomas-plumbing/original-brand-identity/natomas-service-vehicle-project.jpg',
    category: 'Brand Identity',
    isAuthenticWork: true,
    alt: {
      en: 'Ariel Hernandez standing beside the Natomas Plumbing & Drains service vehicle in Sacramento',
      es: 'Ariel Hernandez junto al vehículo de servicio de Natomas Plumbing & Drains en Sacramento',
    },
    caption: {
      en: 'Serving Greater Sacramento neighborhoods with licensed C-36 craftsmanship.',
      es: 'Sirviendo a los vecindarios del Gran Sacramento con licencia C-36.',
    },
  },
  ownerPortrait: {
    id: 'owner-portrait',
    src: '/assets/images/natomas-plumbing/owner-team/owner-beside-service-van.jpg',
    category: 'Founder',
    isAuthenticWork: true,
    alt: {
      en: 'Ariel Hernandez, Founder of Natomas Plumbing & Drains, beside company van',
      es: 'Ariel Hernandez, fundador de Natomas Plumbing & Drains, junto a la camioneta de servicio',
    },
    caption: {
      en: 'Ariel Hernandez — Founder & Licensed Plumber (CSLB #1124609)',
      es: 'Ariel Hernandez — Fundador y Plomero con Licencia (CSLB #1124609)',
    },
  },
  // 3 Supplied Instagram Posts (Downloaded locally)
  igTruckWrap: {
    id: 'ig-DUJllSTD7H5',
    src: '/assets/images/natomas-plumbing/original-brand-identity/ig-DUJllSTD7H5-brand-new-truck-wrap.jpg',
    category: 'Instagram · @natomasplumbinganddrains',
    isAuthenticWork: true,
    instagramUrl: 'https://www.instagram.com/p/DUJllSTD7H5/',
    instagramCode: 'DUJllSTD7H5',
    alt: {
      en: 'Natomas Plumbing & Drains wrapped service truck displaying 916-267-4295 and CSLB Lic. #1124609',
      es: 'Camioneta rotulada de Natomas Plumbing & Drains con teléfono 916-267-4295 y Licencia #1124609',
    },
    caption: {
      en: 'Our custom-wrapped service truck ready for toilet repairs, water leaks, water heaters, and drain cleaning.',
      es: 'Nuestra unidad de servicio lista para reparaciones de inodoros, fugas de agua, calentadores y limpieza de drenajes.',
    },
  },
  igHydroJetting: {
    id: 'ig-DhEPOUbTKIK',
    src: '/assets/images/natomas-plumbing/videos-thumbnails/ig-DhEPOUbTKIK-hydro-jetting-sewer-reel.jpg',
    category: 'Instagram · Hydro Jetting',
    isAuthenticWork: true,
    instagramUrl: 'https://www.instagram.com/p/DhEPOUbTKIK/',
    instagramCode: 'DhEPOUbTKIK',
    alt: {
      en: 'Natomas Plumbing technician clearing an underground sewer line using a high-pressure hydro jetting hose',
      es: 'Técnico de Natomas Plumbing despejando una línea de drenaje subterránea con equipo de hidro-jetting',
    },
    caption: {
      en: 'High-pressure hydro jetting clearing a stubborn residential sewer line backup.',
      es: 'Limpieza con agua a alta presión (hydro jetting) despejando una obstrucción difícil en el drenaje principal.',
    },
  },
  igJetterVan: {
    id: 'ig-Dg_g50bNGO4',
    src: '/assets/images/natomas-plumbing/videos-thumbnails/ig-Dg_g50bNGO4-arms-fatigued-plumber-reel.jpg',
    category: 'Instagram · Field Dispatch',
    isAuthenticWork: true,
    instagramUrl: 'https://www.instagram.com/p/Dg_g50bNGO4/',
    instagramCode: 'Dg_g50bNGO4',
    alt: {
      en: 'Natomas Plumbing technician operating commercial hydro jetting equipment directly from the service van',
      es: 'Plomero de Natomas Plumbing operando equipo de hidro-jetting directamente desde la camioneta de servicio',
    },
    caption: {
      en: 'On-site high-pressure drain clearing equipment rigged and working in Sacramento.',
      es: 'Equipo profesional de limpieza de drenajes operando en sitio en Sacramento.',
    },
  },

  // Supporting Architectural Environment Visuals (Clearly contextualized residential interiors)
  supportingKitchen: {
    id: 'supporting-kitchen',
    src: '/src/assets/images/sacramento_modern_kitchen_interior_1797594486760.jpg',
    category: 'Residential Environments',
    isAuthenticWork: false,
    alt: {
      en: 'Modern California residential kitchen sink and brass faucet environment',
      es: 'Cocina residencial moderna en California con grifería de latón y tarja integrada',
    },
    caption: {
      en: 'Residential kitchens, fixture upgrades, and under-sink piping served across Greater Sacramento.',
      es: 'Cocinas residenciales, actualización de grifería y tubería bajo tarja en el Gran Sacramento.',
    },
  },
  supportingBath: {
    id: 'supporting-bath',
    src: '/src/assets/images/sacramento_modern_bath_fixtures_1797594486469.jpg',
    category: 'Residential Environments',
    isAuthenticWork: false,
    alt: {
      en: 'Modern California residential bathroom limestone vanity and shower fixtures',
      es: 'Baño residencial moderno en California con lavabo de piedra y regadera contemporánea',
    },
    caption: {
      en: 'Clean bathroom fixture installations, shower valves, and leak-free supply connections.',
      es: 'Instalación limpia de accesorios de baño, válvulas de ducha y conexiones sin fugas.',
    },
  },

  // Authentic Plumbing Projects & Installations
  brassValveAssembly: {
    id: 'brass-valve-assembly',
    src: '/assets/images/natomas-plumbing/plumbing-projects/outdoor-brass-valve-pipe-assembly.jpg',
    category: 'Copper & Valve Assembly',
    isAuthenticWork: true,
    alt: {
      en: 'Newly soldered copper pipe, brass pressure assembly, and exterior hose bibb installation',
      es: 'Tubería de cobre soldada, válvula de latón y llave exterior instalada por Natomas Plumbing',
    },
    caption: {
      en: 'Custom copper riser, brass pressure regulator assembly, and exterior shutoff replacement.',
      es: 'Instalación de tubería de cobre, ensamblaje de latón y llave de cierre exterior.',
    },
  },
  copperFaucetStucco: {
    id: 'copper-faucet-stucco',
    src: '/assets/images/natomas-plumbing/plumbing-projects/outdoor-copper-pipe-faucet-stucco.jpg',
    category: 'Exterior Copper Piping',
    isAuthenticWork: true,
    alt: {
      en: 'Exterior copper water pipe and shutoff faucet mounted cleanly along a stucco wall',
      es: 'Tubería exterior de cobre y válvula de agua instalada en muro de estuco',
    },
    caption: {
      en: 'Clean exterior copper water line routing and hose bibb installation.',
      es: 'Tendido limpio de línea de cobre exterior y llave de jardín.',
    },
  },
  stoneWallValves: {
    id: 'stone-wall-valves',
    src: '/assets/images/natomas-plumbing/plumbing-projects/outdoor-stone-wall-pipes-valves.jpg',
    category: 'Valves & Supply Lines',
    isAuthenticWork: true,
    alt: {
      en: 'Exterior plumbing manifold with brass valves mounted on stone veneer wall',
      es: 'Sistema exterior de válvulas y tuberías montado sobre muro de piedra',
    },
    caption: {
      en: 'Outdoor main water supply valves and manifold inspection.',
      es: 'Válvulas exteriores de suministro principal e inspección de líneas.',
    },
  },
  exposedPexFraming: {
    id: 'exposed-pex-framing',
    src: '/assets/images/natomas-plumbing/plumbing-projects/exposed-pex-copper-wall-framing.webp',
    category: 'Repiping & Rough-In',
    isAuthenticWork: true,
    alt: {
      en: 'Exposed wall framing showing newly routed ABS drain and water supply lines',
      es: 'Estructura de pared abierta mostrando nueva tubería de drenaje ABS y suministro',
    },
    caption: {
      en: 'In-wall rough-in plumbing and drain stack replacement during home renovation.',
      es: 'Instalación de tubería interna y reemplazo de bajante durante remodelación.',
    },
  },
  openCeilingPex: {
    id: 'open-ceiling-pex',
    src: '/assets/images/natomas-plumbing/plumbing-projects/open-ceiling-blue-white-pex-lines.webp',
    category: 'Whole-Home Repiping',
    isAuthenticWork: true,
    alt: {
      en: 'Blue and white PEX water supply lines neatly installed through ceiling joists',
      es: 'Líneas de suministro PEX azul y blanco instaladas ordenadamente en techo',
    },
    caption: {
      en: 'Color-coded hot and cold PEX repiping routed cleanly through framing.',
      es: 'Reemplazo de tubería PEX para agua fría y caliente a través de estructura.',
    },
  },
  outdoorWaterHeater: {
    id: 'outdoor-water-heater',
    src: '/assets/images/natomas-plumbing/installations/outdoor-water-heater-utility-closet.jpg',
    category: 'Water Heaters',
    isAuthenticWork: true,
    alt: {
      en: 'Residential water heater installed inside an exterior utility closet with proper venting',
      es: 'Calentador de agua residencial instalado en gabinete exterior con ventilación',
    },
    caption: {
      en: 'Exterior utility enclosure water heater replacement and venting alignment.',
      es: 'Reemplazo de calentador de agua en gabinete exterior y ducto de ventilación.',
    },
  },
  indoorWaterHeater: {
    id: 'indoor-water-heater',
    src: '/assets/images/natomas-plumbing/installations/indoor-water-heater-ventilation-piping.jpg',
    category: 'Water Heaters',
    isAuthenticWork: true,
    alt: {
      en: 'Indoor water heater closet installation with new copper supply lines and exhaust ducting',
      es: 'Instalación de calentador de agua interior con líneas de cobre y ventilación',
    },
    caption: {
      en: 'Tank water heater installation with new shutoff valve, flex connectors, and flue venting.',
      es: 'Instalación de calentador de agua con válvula nueva, conectores y ventilación.',
    },
  },
  waterFiltrationTank: {
    id: 'water-filtration-tank',
    src: '/assets/images/natomas-plumbing/installations/water-softener-filtration-tank-exterior.webp',
    category: 'Water Filtration',
    isAuthenticWork: true,
    alt: {
      en: 'Whole-home water filtration and softener tank connected beside residential foundation',
      es: 'Sistema de filtración y suavizador de agua conectado junto a vivienda residencial',
    },
    caption: {
      en: 'Whole-home water filtration system installation and bypass piping.',
      es: 'Instalación de sistema de filtración para toda la casa y válvulas de derivación.',
    },
  },
  outdoorShutoffValves: {
    id: 'outdoor-shutoff-valves',
    src: '/assets/images/natomas-plumbing/installations/outdoor-shutoff-valves-stucco-wall.webp',
    category: 'Shutoff Valves',
    isAuthenticWork: true,
    alt: {
      en: 'Main water shutoff valves and piping mounted against exterior stucco wall',
      es: 'Válvulas principales de cierre de agua instaladas en muro exterior',
    },
    caption: {
      en: 'Accessible main shutoff ball valve upgrades for reliable emergency shutoff.',
      es: 'Actualización de válvulas principales de cierre para control rápido y seguro.',
    },
  },
  kitchenSinkService: {
    id: 'kitchen-sink-service',
    src: '/assets/images/natomas-plumbing/residential-plumbing/kitchen-sink-faucet-service.webp',
    category: 'Kitchen Plumbing',
    isAuthenticWork: true,
    alt: {
      en: 'Residential kitchen sink and gooseneck faucet inspected after fixture service',
      es: 'Tarja y llave de cocina residencial revisadas tras servicio de plomería',
    },
    caption: {
      en: 'Kitchen faucet replacement, supply stop upgrades, and drain trap servicing.',
      es: 'Reemplazo de llave de cocina, válvulas de paso y trampa de drenaje.',
    },
  },
  underSinkService: {
    id: 'under-sink-service',
    src: '/assets/images/natomas-plumbing/residential-plumbing/under-sink-cabinet-plumbing-service.webp',
    category: 'Under-Sink & Disposals',
    isAuthenticWork: true,
    alt: {
      en: 'Plumber working inside kitchen sink cabinet servicing drain piping and garbage disposal',
      es: 'Plomero trabajando debajo del fregadero en drenaje y triturador de basura',
    },
    caption: {
      en: 'Under-sink drain assembly, P-trap alignment, and garbage disposal servicing.',
      es: 'Ajuste de tubería bajo tarja, trampa P y servicio de triturador de alimentos.',
    },
  },
  showerValveTile: {
    id: 'shower-valve-tile',
    src: '/assets/images/natomas-plumbing/residential-plumbing/chrome-shower-valve-trim-tile.webp',
    category: 'Bathroom Fixtures',
    isAuthenticWork: true,
    alt: {
      en: 'Chrome pressure-balanced shower control handle installed on tiled bathroom wall',
      es: 'Válvula y maneral cromado de regadera instalado en pared con azulejo',
    },
    caption: {
      en: 'Shower cartridge replacement and trim installation.',
      es: 'Reemplazo de cartucho de regadera e instalación de acabado.',
    },
  },
  showerPanRoughIn: {
    id: 'shower-pan-rough-in',
    src: '/assets/images/natomas-plumbing/residential-plumbing/bathroom-shower-pan-drain-roughin.jpg',
    category: 'Bathroom Rough-In',
    isAuthenticWork: true,
    alt: {
      en: 'Freshly poured mortar shower pan and centered floor drain rough-in',
      es: 'Base de ducha recién colada con drenaje centrado y tubería expuesta',
    },
    caption: {
      en: 'Shower drain rough-in and pan slope preparation.',
      es: 'Preparación de drenaje de ducha y nivelación de base.',
    },
  },
  toiletService: {
    id: 'toilet-service',
    src: '/assets/images/natomas-plumbing/repairs/toilet-tank-internal-parts-repair.webp',
    category: 'Toilet Repair',
    isAuthenticWork: true,
    alt: {
      en: 'Toilet tank components, fill valve, and tools arranged cleanly during repair service',
      es: 'Componentes internos de tanque de inodoro y herramientas organizadas para reparación',
    },
    caption: {
      en: 'Toilet rebuilds, wax ring replacements, and complete fixture installations.',
      es: 'Reparación interna de sanitarios, reemplazo de sello y nueva instalación.',
    },
  },
  commercialUrinal: {
    id: 'commercial-urinal',
    src: '/assets/images/natomas-plumbing/commercial-plumbing/commercial-urinal-chrome-flush-valve.webp',
    category: 'Commercial Restrooms',
    isAuthenticWork: true,
    alt: {
      en: 'Commercial wall-mounted urinal with chrome flushometer valve on tiled restroom wall',
      es: 'Mingitorio comercial de pared con válvula cromada de descarga',
    },
    caption: {
      en: 'Commercial flushometer valve service and restroom fixture maintenance.',
      es: 'Servicio de válvulas comerciales y mantenimiento de baños para negocios.',
    },
  },
  commercialBoiler: {
    id: 'commercial-boiler',
    src: '/assets/images/natomas-plumbing/commercial-plumbing/commercial-boiler-water-tank-utility-room.webp',
    category: 'Commercial Utility Systems',
    isAuthenticWork: true,
    alt: {
      en: 'Commercial wall-mounted boiler and insulated storage tank in mechanical utility room',
      es: 'Caldera comercial de pared y tanque de almacenamiento en cuarto mecánico',
    },
    caption: {
      en: 'Commercial water heating and mechanical room piping service.',
      es: 'Servicio de sistemas comerciales de calentamiento de agua y cuarto técnico.',
    },
  },

  // Authentic Drain & Sewer Work
  trenchDrainJunction: {
    id: 'trench-drain-junction',
    src: '/assets/images/natomas-plumbing/drain-services/trench-black-pvc-drain-junction.jpg',
    category: 'Sewer & Drain Repair',
    isAuthenticWork: true,
    alt: {
      en: 'Excavated trench showing new black ABS wye junction and shielded stainless couplings',
      es: 'Zanja excavada mostrando nueva unión ABS en Y con coples reforzados de acero inoxidable',
    },
    caption: {
      en: 'Underground ABS drain wye installation with heavy-duty shielded couplings.',
      es: 'Instalación subterránea de ramal ABS con coples reforzados.',
    },
  },
  undergroundTJoint: {
    id: 'underground-t-joint',
    src: '/assets/images/natomas-plumbing/drain-services/underground-drain-trench-tjoint.webp',
    category: 'Underground Drain Line',
    isAuthenticWork: true,
    alt: {
      en: 'Black underground drain pipe and T-fitting installed cleanly inside dirt trench',
      es: 'Tubería negra de drenaje subterráneo y conexión en T instalada en zanja',
    },
    caption: {
      en: 'Exterior branch drain tie-in and cleanout preparation.',
      es: 'Conexión de línea de drenaje exterior y preparación de registro.',
    },
  },
  excavatedVerticalStack: {
    id: 'excavated-vertical-stack',
    src: '/assets/images/natomas-plumbing/drain-services/excavated-trench-vertical-drain-stack.webp',
    category: 'Sewer Cleanout & Stack',
    isAuthenticWork: true,
    alt: {
      en: 'Excavated trench with vertical ABS drain stack and horizontal sewer pipe connection',
      es: 'Excavación mostrando bajante vertical ABS conectado a línea horizontal de drenaje',
    },
    caption: {
      en: 'Deep sewer connection replacement and vertical stack alignment.',
      es: 'Reemplazo profundo de conexión sanitaria y alineación de bajante.',
    },
  },
  drainSnakeWallCleanout: {
    id: 'drain-snake-wall-cleanout',
    src: '/assets/images/natomas-plumbing/equipment-tools/drain-snake-cable-wall-cleanout.webp',
    category: 'Mechanical Drain Clearing',
    isAuthenticWork: true,
    alt: {
      en: 'Professional drum drain snake cable feeding through an exterior wall cleanout',
      es: 'Máquina destapacaños con cable ingresando por registro en muro exterior',
    },
    caption: {
      en: 'Mechanical cable drain clearing via exterior wall cleanout access.',
      es: 'Limpieza mecánica de drenaje mediante registro en pared exterior.',
    },
  },
  nightWorkDrainMachine: {
    id: 'night-work-drain-machine',
    src: '/assets/images/natomas-plumbing/owner-team/technician-night-work-light-drain-machine.webp',
    category: 'After-Hours Service',
    isAuthenticWork: true,
    alt: {
      en: 'Natomas Plumbing technician operating drain clearing machine outdoors under work lights',
      es: 'Técnico de Natomas Plumbing operando equipo de drenaje por la noche con luz de trabajo',
    },
    caption: {
      en: '24-hour urgent drain response when backups happen outside business hours.',
      es: 'Atención urgente las 24 horas cuando ocurre una obstrucción fuera de horario.',
    },
  },
  utilityFloorDrain: {
    id: 'utility-floor-drain',
    src: '/assets/images/natomas-plumbing/drain-services/utility-floor-drain-cleaning-setup.webp',
    category: 'Floor Drain Service',
    isAuthenticWork: true,
    alt: {
      en: 'Commercial utility floor drain access cleared with hose and protective gear',
      es: 'Registro de drenaje de piso en área de servicio despejado con equipo adecuado',
    },
    caption: {
      en: 'Utility and commercial floor drain blockage clearing.',
      es: 'Desazolve de drenajes de piso en cuartos de servicio y comercios.',
    },
  },
  crawlspaceRepair: {
    id: 'crawlspace-repair',
    src: '/assets/images/natomas-plumbing/repairs/crawlspace-abs-pipe-coupling-repair.jpg',
    category: 'Crawlspace Pipe Repair',
    isAuthenticWork: true,
    alt: {
      en: 'Replaced ABS drain pipe section and shielded couplings in residential crawlspace',
      es: 'Sección reemplazada de tubería ABS y coples en espacio bajo el piso',
    },
    caption: {
      en: 'Under-floor crawlspace drain section replacement eliminating persistent leaks.',
      es: 'Reemplazo de tramo dañado bajo el piso eliminando fugas recurrentes.',
    },
  },
  beforeTrenchMud: {
    id: 'before-trench-mud',
    src: '/assets/images/natomas-plumbing/before-after/trench-pipe-before-coupling-mud.webp',
    category: 'Before · Exposed Trench Leak',
    isAuthenticWork: true,
    alt: {
      en: 'Damaged underground drain pipe exposed in muddy trench with standing water before replacement',
      es: 'Tubería subterránea dañada expuesta en zanja con agua estancada antes de la reparación',
    },
    caption: {
      en: 'Before: Compromised underground drain section causing standing water in trench.',
      es: 'Antes: Tramo subterráneo comprometido provocando acumulación de agua.',
    },
  },
  afterTrenchCouplings: {
    id: 'after-trench-couplings',
    src: '/assets/images/natomas-plumbing/before-after/trench-pipe-after-dual-couplings.webp',
    category: 'After · Sealed Pipe Replacement',
    isAuthenticWork: true,
    alt: {
      en: 'Newly fitted black ABS pipe section secured cleanly with dual stainless couplings in trench',
      es: 'Nueva sección de tubería ABS asegurada con dobles coples metálicos en zanja',
    },
    caption: {
      en: 'After: New ABS section aligned and sealed with dual stainless-steel couplings.',
      es: 'Después: Nueva sección ABS alineada y sellada con dobles coples de acero.',
    },
  },
} as const;
