// Configuración centralizada de AS Servicios (AS-Teje Servicios SRL)
// Fuente única de verdad para datos de marca, contacto, horarios, credenciales, navegación y contenido SEO.

export const SITE = {
  brandName: 'AS Servicios',
  legalName: 'AS-Teje Servicios SRL',
  slogan: 'Dejamos huellas ecológicas',
  rnc: '1-32-47891-3',
  mspLicense: 'Licencia MSP #084',
  domain: 'https://astejeservicios.com',
  ogImage: 'https://astejeservicios.com/imgs/og-cover.jpg',
  phoneDisplay: '(809) 232-3518',
  phoneHref: 'tel:+18092323518',
  whatsappNumber: '18092323518',
  whatsappBase: 'https://wa.me/18092323518',
  email: 'contacto@astejeservicios.com',
  address: 'Autopista Duarte Km. 13, Los Peralejos, Santo Domingo, Distrito Nacional, República Dominicana.',
  addressShort: 'Autopista Duarte Km. 13, Los Peralejos, Santo Domingo',
  mapsUrl: 'https://maps.app.goo.gl/9wK1FJ3jBrNsmjCk6',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d60545.49134567066!2d-70.0302753!3d18.4794367!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf8b7813472ee7%3A0x8370b1e4fc739d89!2sAS-TEJE%20SERVICIOS%20SRL!5e0!3m2!1ses!2sdo!4v1762920039308!5m2!1ses!2sdo',
  formspreeAction: 'https://formspree.io/f/xblbvqga',
  foundedYear: 2021,
  copyrightYear: 2026,
  hours: {
    weekdaysLabel: 'Lunes a viernes',
    weekdaysTime: '8:00 a. m. – 5:00 p. m.',
    saturdayLabel: 'Sábados',
    saturdayTime: '8:30 a. m. – 12:30 p. m.',
    operationsLabel: 'Operaciones programadas y portuarias',
    operationsTime: 'Disponibilidad 24/7 con coordinación previa'
  },
  social: {
    instagram: 'https://www.instagram.com/astejeservicios/',
    instagramHandle: '@astejeservicios',
    linkedin: 'https://www.linkedin.com/company/as-teje-servicios/'
  },
  poweredBy: {
    name: 'Portaforza',
    url: 'https://portaforza.com/'
  }
};

export function whatsappLink(text) {
  return `${SITE.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export const NAV_ITEMS = [
  { id: 'servicios', label: 'Servicios', href: '/servicios' },
  { id: 'nosotros', label: 'Nosotros', href: '/nosotros' },
  { id: 'cotizador', label: 'Cotizador', href: '/cotizador' },
  { id: 'productos', label: 'Productos', href: '/productos' },
  { id: 'blog', label: 'Artículos', href: '/blog' },
  { id: 'certificados', label: 'Garantías', href: '/certificados' }
];

export const CREDENTIALS = [
  {
    code: 'MSP #084',
    title: 'Licencia Fitosanitaria',
    detail: 'Habilitación vigente del Ministerio de Salud Pública de RD.',
    icon: 'shieldCheck'
  },
  {
    code: 'CIPF NIMF-15',
    title: 'Estándar Portuario',
    detail: 'Tratamientos cuarentenarios válidos para exportación y aduanas.',
    icon: 'ship'
  },
  {
    code: 'DGII e-CF',
    title: 'Facturación Electrónica',
    detail: 'Comprobantes fiscales electrónicos con crédito fiscal (E31 / B01).',
    icon: 'receipt'
  },
  {
    code: 'DGCP / RNP',
    title: 'Proveedor del Estado',
    detail: 'Registro Nacional de Proveedores activo para licitaciones públicas.',
    icon: 'landmark'
  }
];

export const CLIENTS = [
  {
    name: 'J. Fortuna Constructora',
    sector: 'Construcción y obras civiles',
    url: 'https://jfortuna.com/',
    logoWebp: '/imgs/clientes/jfortuna.webp',
    logoFallback: '/imgs/clientes/jfortuna.png'
  },
  {
    name: 'CAMU Logistic Services',
    sector: 'Logística y comercio exterior',
    url: 'https://camulogisticsservices.com/',
    logoWebp: '/imgs/clientes/camulogistics.webp',
    logoFallback: '/imgs/clientes/camulogistics.png'
  },
  {
    name: 'Condominio Al Día (CONDAY)',
    sector: 'Administración de condominios',
    url: 'https://condominioaldia.com.do/',
    logoWebp: '/imgs/clientes/conday.webp',
    logoFallback: '/imgs/clientes/conday.png'
  },
  {
    name: 'FUNJEMAR',
    sector: 'Institución sin fines de lucro',
    url: 'https://funjemar.org.do/',
    logoWebp: '/imgs/clientes/funjemar.webp',
    logoFallback: '/imgs/clientes/funjemar.png'
  },
  {
    name: 'Montessori Manaen',
    sector: 'Centro educativo',
    url: 'https://www.instagram.com/montessorimanaen/',
    logoWebp: '/imgs/clientes/montessorimanaen.webp',
    logoFallback: '/imgs/clientes/montessorimanaen.png'
  }
];

export const SERVICES = [
  {
    id: 'construccion',
    tag: 'Construcción y obras civiles',
    badge: 'Garantía escrita de 5 a 15 años',
    title: 'Barrera anti-termitas en zapatas y suelos',
    shortDesc:
      'Saturación química pre-vaciado en cimentaciones, zapatas y plateas para impedir el ascenso de termitas subterráneas y comején durante la vida útil de la obra.',
    fullDesc:
      'Diseñamos y aplicamos barreras químicas continuas en suelo compactado, zapatas corridas, aisladas, dados de columna y pasos de tubería antes del vaciado de hormigón, utilizando termiticidas no repelentes con registro del Ministerio de Salud Pública.',
    audience: 'Constructoras, ingenieros residentes, desarrolladores y fiduciarias',
    icon: 'building',
    bullets: [
      'Aplicación de alta presión en zapatas, plateas, vigas de amarre y perímetros antes del vaciado.',
      'Termiticidas no repelentes de fijación al suelo que eliminan la colonia por transferencia.',
      'Póliza de garantía escrita de 5, 10 o 15 años válida para desembolsos fiduciarios y bancarios, con seguimiento programado.'
    ],
    ctaLabel: 'Calcular metraje en cotizador',
    ctaHref: '/cotizador?servicio=termitas'
  },
  {
    id: 'portuario',
    tag: 'Comercio exterior y logística',
    badge: 'Certificación CIPF / NIMF-15',
    title: 'Fumigación portuaria, contenedores y carga',
    shortDesc:
      'Tratamientos fitosanitarios cuarentenarios para embalajes de madera de exportación, contenedores y bodegas en terminales marítimas con medición de gas residual 0 ppm.',
    fullDesc:
      'Atendemos operaciones de importación y exportación en los puertos de DP World Caucedo, Río Haina y Santo Domingo, asegurando cumplimiento aduanal estricto, tiempos ágiles de despacho y seguridad ocupacional verificada.',
    audience: 'Navieras, operadores logísticos, couriers y exportadores',
    icon: 'ship',
    bullets: [
      'Tratamiento y sellado fitosanitario NIMF-15 para paletas, tarimas y cajas de madera de exportación.',
      'Gasificación de contenedores y desgasificación controlada con lectura certificada de 0 ppm residual.',
      'Documentación bilingüe auditable emitida con rapidez para evitar retrasos o demoras en puerto.'
    ],
    ctaLabel: 'Cotizar operación portuaria',
    ctaHref: '/contacto?servicio=Fumigaci%C3%B3n%20Mar%C3%ADtima%20NIMF-15'
  },
  {
    id: 'industrial',
    tag: 'Industrias, almacenes y zonas francas',
    badge: 'Cumplimiento BPM / HACCP',
    title: 'Manejo Integrado de Plagas (MIP)',
    shortDesc:
      'Programas preventivos continuos con cordones sanitarios numerados, rotación de moléculas, bitácoras de tendencia y fichas MSDS listos para auditorías sanitarias.',
    fullDesc:
      'Implementamos sistemas de control preventivo y monitoreo para naves industriales, plantas procesadoras, centros de distribución y almacenes logísticos que requieren trazabilidad auditable durante todo el año.',
    audience: 'Zonas francas, centros de distribución, industrias y farmacéuticas',
    icon: 'factory',
    bullets: [
      'Cordones sanitarios perimetrales con estaciones cebaderas inviolables, numeradas y mapeadas en plano.',
      'Carpeta técnica completa: bitácoras de visita, reportes de consumo, registros sanitarios y hojas MSDS.',
      'Rotación programada de principios activos para prevenir resistencia biológica y aprobar auditorías BPM, HACCP e ISO.'
    ],
    ctaLabel: 'Solicitar auditoría sanitaria',
    ctaHref: '/contacto?servicio=Manejo%20Integrado%20de%20Plagas%20MIP'
  },
  {
    id: 'corporativo-residencial',
    tag: 'Oficinas, colegios, condominios y hogares',
    badge: 'Formulaciones inodoras y seguras',
    title: 'Control de plagas corporativo y residencial',
    shortDesc:
      'Prevención y erradicación de insectos rastreros, voladores, roedores, comején y carcoma en maderas, con productos de baja toxicidad y horarios sin interrumpir su actividad.',
    fullDesc:
      'Protegemos torres corporativas, planteles educativos, clínicas, residenciales y viviendas particulares mediante geles inodoros, nebulizaciones ULV en frío y curado profundo de maderas contra carcoma y termitas de madera seca.',
    audience: 'Condominios, colegios, oficinas, clínicas y propietarios residenciales',
    icon: 'home',
    bullets: [
      'Formulaciones biodegradables, geles inodoros y aplicaciones que no manchan superficies ni equipos.',
      'Curado preventivo y correctivo contra carcoma y termitas en techos, vigas, closets y mobiliario de madera.',
      'Intervenciones discretas en horarios nocturnos o fines de semana para cero interrupción laboral o familiar.'
    ],
    ctaLabel: 'Agendar visita técnica',
    ctaHref: '/contacto?servicio=Control%20de%20Plagas%20Comerciales%20y%20Residenciales'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico técnico',
    desc: 'Inspección ocular en sitio, identificación precisa de la plaga, levantamiento métrico y detección de focos o vulnerabilidades estructurales.'
  },
  {
    step: '02',
    title: 'Propuesta y formulación',
    desc: 'Cotización formal transparente con crédito fiscal e-CF y selección de moléculas aprobadas por Salud Pública según riesgo y entorno.'
  },
  {
    step: '03',
    title: 'Ejecución certificada',
    desc: 'Despliegue de técnicos capacitados con equipo de protección personal (EPP), maquinaria calibrada y dosificación documentada.'
  },
  {
    step: '04',
    title: 'Certificado y seguimiento',
    desc: 'Entrega de acta o póliza foliada por escrito con registros MSP, recomendaciones preventivas y calendario de monitoreo.'
  }
];

export const FAQS = [
  {
    q: '¿Cómo funciona el tratamiento preventivo contra termitas y comején en zapatas?',
    a: 'Antes del vaciado del hormigón, saturamos el suelo nivelado, paredes de excavación, zapatas y pasos de tuberías con termiticida no repelente a alta presión. Esto crea una barrera química continua que impide que las colonias de termitas subterráneas asciendan a la edificación.'
  },
  {
    q: '¿Qué respaldo incluye la garantía escrita de 5 a 15 años?',
    a: 'Cada obra tratada recibe una póliza de garantía oficial emitida por AS-Teje Servicios SRL con número de folio único, detalle del principio activo, número de registro del Ministerio de Salud Pública y plan de inspecciones periódicas, aceptada por bancos y fiduciarias.'
  },
  {
    q: '¿Son seguros los tratamientos para niños, mascotas, oficinas y áreas de alimentos?',
    a: 'Sí. Seleccionamos formulaciones aprobadas por el Ministerio de Salud Pública con geles inodoros y aplicaciones dirigidas de baja residualidad tóxica. Antes de cada intervención indicamos claramente el protocolo de preparación y el tiempo exacto de reingreso.'
  },
  {
    q: '¿Cómo eliminan la carcoma en techos, vigas y muebles de madera?',
    a: 'Combinamos inyección localizada a presión dentro de las galerías activas con protección superficial penetrante de amplio espectro. El tratamiento erradica larvas e insectos adultos y deja protección residual contra reinfestaciones.'
  },
  {
    q: '¿Emiten factura con crédito fiscal electrónico y documentación para auditorías?',
    a: 'Sí. Somos Facturadores Electrónicos autorizados por la DGII (comprobantes e-CF E31/B01) y Proveedores del Estado (DGCP). Entregamos carpeta técnica con certificados foliados, fichas de seguridad MSDS, plano de estaciones y reportes para auditorías BPM, HACCP y Salud Pública.'
  },
  {
    q: '¿Pueden ejecutar fumigaciones fuera de horario laboral o en operaciones portuarias urgentes?',
    a: 'Sí. Coordinamos cuadrillas en horarios nocturnos, fines de semana y ventanas operativas portuarias 24/7 bajo programación previa para no detener líneas de producción, despachos de carga ni jornadas escolares o de oficina.'
  }
];

export const PRODUCTS = [
  {
    category: 'Equipo industrial',
    title: 'Nebulizadores eléctricos ULV',
    desc: 'Generación de microgotas de 5 a 50 micras para desinfección y control de vectores en naves, clínicas, oficinas y bodegas marítimas.',
    specs: ['Cobertura uniforme en espacios cerrados', 'Regulador de caudal de precisión', 'Operación eléctrica silenciosa'],
    icon: 'wind',
    waText: 'Hola AS Servicios, deseo cotizar Nebulizadores Eléctricos ULV.'
  },
  {
    category: 'Control de roedores',
    title: 'Estaciones cebaderas de seguridad',
    desc: 'Cajas portacebo de polímero industrial resistente a intemperie con cierre mediante llave para cumplimiento de auditorías BPM y HACCP.',
    specs: ['Cierre inviolable con llave incluida', 'Varillas internas de fijación de bloques', 'Apta para anclaje perimetral exterior'],
    icon: 'shieldCheck',
    waText: 'Hola AS Servicios, deseo cotizar Estaciones Cebaderas de Seguridad.'
  },
  {
    category: 'Bioseguridad y EPP',
    title: 'Overoles de protección química',
    desc: 'Trajes micro-porosos con capucha elástica certificados Tipo 5/6 como barrera frente a partículas finas, nieblas y plaguicidas.',
    specs: ['Certificación química Tipo 5/6', 'Material antiestático y transpirable', 'Disponibles en tallas M, L, XL y XXL'],
    icon: 'userCheck',
    waText: 'Hola AS Servicios, deseo cotizar Overoles de Protección Química EPP.'
  },
  {
    category: 'Aplicación focalizada',
    title: 'Aspersores de compresión 8L y 16L',
    desc: 'Tanques presurizables de polietileno reforzado con lanza metálica y sellos resistentes a solventes para zócalos, grietas y perímetros.',
    specs: ['Boquillas de abanico y cono regulable', 'Válvula de alivio de sobrepresión', 'Empaques Viton de alta durabilidad'],
    icon: 'sliders',
    waText: 'Hola AS Servicios, deseo cotizar Aspersores de Presión 8L y 16L.'
  },
  {
    category: 'Alta capacidad',
    title: 'Fumigadoras estacionarias 6.5 HP',
    desc: 'Motor a combustión de 4 tiempos con bomba de triple pistón cerámico para presión sostenida en grandes obras civiles y buques.',
    specs: ['Alcance de manguera de hasta 100 metros', 'Caudal regulable de alto rendimiento', 'Asesoría de uso y soporte técnico'],
    icon: 'gauge',
    waText: 'Hola AS Servicios, deseo cotizar Fumigadora Estacionaria 6.5 HP.'
  },
  {
    category: 'Protección respiratoria',
    title: 'Respiradores media cara con filtros',
    desc: 'Mascarillas elastoméricas ergonómicas con cartuchos dobles para vapores orgánicos y prefiltros P95/P100 de uso profesional.',
    specs: ['Arnés de ajuste seguro en 4 puntos', 'Cartuchos intercambiables certificados', 'Sellado facial cómodo para jornadas largas'],
    icon: 'shield',
    waText: 'Hola AS Servicios, deseo cotizar Respiradores Media Cara con Filtros.'
  }
];

export const BLOG_POSTS = [
  {
    slug: 'tratamiento-zapatas-termitas',
    category: 'construccion',
    categoryLabel: 'Construcción y obras civiles',
    dateISO: '2026-02-18',
    dateLabel: 'Febrero 2026',
    readTime: '5 min de lectura',
    featured: true,
    title: 'Tratamiento preventivo de suelos en zapatas: por qué evita daños estructurales y sobrecostos',
    excerpt:
      'En el clima tropical de República Dominicana, proteger la cimentación antes del vaciado cuesta una fracción de un tratamiento curativo posterior y respalda el proyecto con garantía escrita de 5 a 15 años.',
    tags: ['Zapatas', 'Termitas subterráneas', 'Garantía 5-15 años'],
    sections: [
      {
        heading: 'El riesgo silencioso bajo la cimentación',
        paragraphs: [
          'En República Dominicana, las colonias de termitas subterráneas (Coptotermes gestroi) y comejenes habitan de forma permanente en el subsuelo. Una vez terminada la obra, estos insectos xilófagos aprovechan juntas frías, microfisuras del hormigón y pasos de tuberías sanitarias o eléctricas para ingresar al interior.',
          'Cuando el daño se hace visible en marcos de puertas, closets, techos de madera o paneles de yeso, la colonia suele llevar meses activa dentro de muros y pisos.'
        ]
      },
      {
        heading: 'Preventivo pre-vaciado vs. correctivo post-construcción',
        paragraphs: [
          'Intervenir una edificación ya habitada exige perforar porcelanato o pisos terminados, inyectar perímetros y reparar acabados, elevando el costo total hasta en un 300 %–400 % frente al tratamiento preventivo en obra negra.',
          'La barrera química pre-vaciado se aplica directamente sobre el terreno excavado y compactado, formando una capa continua e ininterrumpida bajo la losa antes de colocar el polietileno y el hormigón.'
        ]
      },
      {
        heading: 'Protocolo técnico de aplicación en tres etapas',
        bullets: [
          'Fondo y paredes de excavación: aplicación de emulsión termiticida no repelente (4 a 5 litros por metro lineal) en zapatas corridas, aisladas y dados de columna antes del armado de acero.',
          'Barrera horizontal en suelo compactado: saturación uniforme de la superficie previo a la lámina de polietileno (vapor barrier) y vaciado de platea o losa de piso.',
          'Sellado perimetral y pasos de tubería: refuerzo focalizado en acometidas eléctricas, bajantes sanitarios y perímetro exterior.'
        ]
      },
      {
        heading: 'Documentación y respaldo para fiduciarias y compradores',
        paragraphs: [
          'En AS Servicios (AS-Teje Servicios SRL) emitimos una póliza de garantía escrita de 5, 10 o 15 años según especificación técnica del proyecto, junto con comprobante fiscal electrónico (e-CF) y registro de los principios activos aprobados por el Ministerio de Salud Pública.'
        ]
      }
    ],
    ctaLabel: 'Calcular metraje en el cotizador',
    ctaHref: '/cotizador?servicio=termitas'
  },
  {
    slug: 'norma-nimf-15-puertos-rd',
    category: 'portuario',
    categoryLabel: 'Sector portuario y aduanas',
    dateISO: '2026-02-05',
    dateLabel: 'Febrero 2026',
    readTime: '4 min de lectura',
    featured: false,
    title: 'Norma NIMF-15 en terminales de Caucedo y Río Haina: requisitos clave para carga de exportación',
    excerpt:
      'Lineamientos de la CIPF/FAO para embalajes de madera maciza, certificación fitosanitaria y control de desgasificación 0 ppm para evitar retenciones en aduanas internacionales.',
    tags: ['NIMF-15', 'Puertos RD', 'Comercio exterior'],
    sections: [
      {
        heading: '¿Por qué es obligatoria la norma NIMF-15?',
        paragraphs: [
          'La Norma Internacional para Medidas Fitosanitarias N.º 15 (NIMF-15 / ISPM-15) regula el tratamiento de paletas, tarimas, cajas y madera de estiba utilizada en el comercio internacional con el fin de prevenir la dispersión de plagas cuarentenarias entre países.',
          'Un embarque sin certificado válido o sin sellado conforme puede ser retenido, reexportado o destruido en puerto de destino, generando sobrecostos logísticos y penalidades contractuales.'
        ]
      },
      {
        heading: 'Control de gasificación y lectura de seguridad 0 ppm',
        paragraphs: [
          'Además del tratamiento cuarentenario de carga y contenedores, la seguridad de los operarios que abrirán el contenedor en destino exige protocolos documentados de ventilación y medición instrumental hasta comprobar 0 ppm de gas residual.'
        ]
      },
      {
        heading: 'Claves para despachos ágiles en terminales dominicanas',
        bullets: [
          'Coordinar la ventana de tratamiento con antelación al cierre documental (cut-off) de la naviera.',
          'Verificar que el proveedor cuente con licencia vigente del Ministerio de Salud Pública y emisión de certificados bilingües auditables.',
          'Exigir acta de liberación de gases y factura con comprobante fiscal electrónico (e-CF).'
        ]
      }
    ],
    ctaLabel: 'Coordinar operación portuaria',
    ctaHref: '/contacto?servicio=Fumigaci%C3%B3n%20Mar%C3%ADtima%20NIMF-15'
  },
  {
    slug: 'facturacion-electronica-dgii-fumigacion',
    category: 'fiscal',
    categoryLabel: 'Cumplimiento fiscal y DGII',
    dateISO: '2026-01-14',
    dateLabel: 'Enero 2026',
    readTime: '3 min de lectura',
    featured: false,
    title: 'Ley 32-23 de facturación electrónica (e-CF): qué verificar al contratar control de plagas corporativo',
    excerpt:
      'Por qué constructoras, zonas francas e industrias exigen proveedores habilitados como Facturadores Electrónicos ante la DGII y con RNP activo para blindar su deducibilidad fiscal.',
    tags: ['e-CF', 'DGII', 'Formalidad B2B'],
    sections: [
      {
        heading: 'Formalidad tributaria como criterio de selección de proveedores',
        paragraphs: [
          'Con la implementación progresiva de la Ley 32-23 en República Dominicana, los departamentos de compras y auditoría exigen que sus contratistas de mantenimiento y bioseguridad emitan Comprobantes Fiscales Electrónicos (e-CF) válidos y verificables en línea ante la DGII.',
          'Trabajar con proveedores informales expone a la empresa a rechazos de gastos deducibles, observaciones de auditoría y falta de cobertura legal en caso de reclamo de garantía.'
        ]
      },
      {
        heading: 'Checklist documental que debe entregar su proveedor',
        bullets: [
          'RNC activo y habilitación oficial como Facturador Electrónico DGII (E31 / B01).',
          'Registro Nacional de Proveedores del Estado (DGCP) vigente para proyectos institucionales.',
          'Licencia sanitaria del Ministerio de Salud Pública y hojas de seguridad (MSDS) de cada producto aplicado.'
        ]
      }
    ],
    ctaLabel: 'Solicitar propuesta formal con e-CF',
    ctaHref: '/contacto'
  },
  {
    slug: 'rotacion-moleculas-mip-auditorias-haccp',
    category: 'mip',
    categoryLabel: 'Manejo Integrado MIP y BPM',
    dateISO: '2025-12-09',
    dateLabel: 'Diciembre 2025',
    readTime: '4 min de lectura',
    featured: false,
    title: 'Rotación de principios activos y trazabilidad MIP para aprobar auditorías BPM y HACCP',
    excerpt:
      'Cómo estructurar cordones sanitarios, mapas de estaciones numeradas y alternancia de familias químicas en almacenes, industrias y centros educativos sin interrumpir la operación.',
    tags: ['MIP', 'HACCP', 'Bioseguridad'],
    sections: [
      {
        heading: 'Por qué fumigar siempre con el mismo producto deja de funcionar',
        paragraphs: [
          'La aplicación repetitiva de un solo principio activo selecciona poblaciones resistentes de insectos rastreros y roedores. Un programa de Manejo Integrado de Plagas (MIP) serio alterna de forma planificada distintos modos de acción (piretroides, neonicotinoides, cebos de nueva generación y reguladores de crecimiento).'
        ]
      },
      {
        heading: 'Qué revisan los auditores de inocuidad',
        bullets: [
          'Plano actualizado con ubicación numerada de estaciones cebaderas, lámparas UV y trampas de monitoreo.',
          'Histórico de tendencias de consumo y acciones correctivas cuando se detecta actividad en un punto crítico.',
          'Fichas técnicas (MSDS), registros sanitarios MSP y cronograma de visitas ejecutadas con firma técnica.'
        ]
      }
    ],
    ctaLabel: 'Solicitar diagnóstico MIP para su planta',
    ctaHref: '/contacto?servicio=Manejo%20Integrado%20de%20Plagas%20MIP'
  }
];

// Espacio estructurado listo para incorporar testimonios reales aprobados por clientes.
// Mantener vacío hasta contar con citas autorizadas para garantizar 100 % autenticidad.
export const TESTIMONIALS = [];
