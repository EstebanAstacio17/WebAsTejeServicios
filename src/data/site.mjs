// Configuración centralizada de AS-Teje Servicios (AS-Teje Servicios SRL)
// Fuente única de verdad para datos de marca, contacto, horarios, credenciales, navegación y contenido editorial.

export const SITE = {
  brandName: 'AS-Teje Servicios',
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
    title: 'Licencia de Salud Pública',
    detail: 'Operamos con licencia sanitaria vigente y productos registrados en RD.',
    icon: 'shieldCheck'
  },
  {
    code: 'CIPF NIMF-15',
    title: 'Norma Portuaria',
    detail: 'Certificados fitosanitarios aceptados en aduanas y terminales de exportación.',
    icon: 'ship'
  },
  {
    code: 'DGII e-CF',
    title: 'Facturación Electrónica',
    detail: 'Emitimos comprobantes fiscales electrónicos con crédito fiscal (E31 / B01).',
    icon: 'receipt'
  },
  {
    code: 'DGCP / RNP',
    title: 'Proveedor del Estado',
    detail: 'Registro Nacional de Proveedores activo para instituciones y licitaciones.',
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
    title: 'Tratamiento preventivo en cimientos, zapatas y maderas',
    shortDesc:
      'Protegemos la obra antes del vaciado de hormigón contra termitas subterráneas y comején, e inmunizamos maderas estructurales frente a la carcoma con garantía escrita de 5 a 15 años.',
    fullDesc:
      'Trabajamos directo con ingenieros residentes, constructores y desarrolladores en la etapa de excavación y subbase. Aplicamos barreras químicas continuas en zapatas, plateas, dados de columna y pasos de tubería antes del vaciado, y asesoramos en sistemas de recarga pre-construcción e inmunización de techos y vigas de madera.',
    audience: 'Constructoras, ingenieros residentes, arquitectos, fiduciarias y propietarios',
    icon: 'building',
    bullets: [
      'Saturación uniforme en zapatas, plateas, vigas de amarre y pasos hidrosanitarios antes de vaciar hormigón.',
      'Uso de termiticidas no repelentes con registro de Salud Pública que cortan la colonia desde el subsuelo.',
      'Póliza de garantía escrita de 5, 10 o 15 años válida para bancos y fiduciarias, con inspecciones de seguimiento.'
    ],
    ctaLabel: 'Calcular metraje en cotizador',
    ctaHref: '/cotizador?servicio=termitas'
  },
  {
    id: 'portuario',
    tag: 'Comercio exterior y puertos',
    badge: 'Certificación CIPF / NIMF-15',
    title: 'Fumigación portuaria, contenedores y madera de exportación',
    shortDesc:
      'Atendemos despachos en DP World Caucedo, Río Haina y Santo Domingo con tratamientos NIMF-15, gasificación de carga y actas de desgasificación comprobadas en 0 ppm.',
    fullDesc:
      'Sabemos que un retraso en puerto cuesta tiempo y dinero. Coordinamos ventanas de trabajo junto a navieras, couriers y exportadores para fumigar embalajes de madera, paletas y contenedores, entregando documentación bilingüe clara y verificando la liberación segura de gases antes de manipular la carga.',
    audience: 'Navieras, operadores logísticos, agentes aduanales y exportadores',
    icon: 'ship',
    bullets: [
      'Tratamiento y sellado fitosanitario NIMF-15 para paletas, tarimas y cajas de madera de exportación.',
      'Gasificación de contenedores y desgasificación con lectura instrumental verificada en 0 ppm.',
      'Certificados bilingües emitidos con agilidad para cumplir el cierre documental (cut-off) en puerto.'
    ],
    ctaLabel: 'Cotizar operación portuaria',
    ctaHref: '/contacto?servicio=Fumigaci%C3%B3n%20Mar%C3%ADtima%20NIMF-15'
  },
  {
    id: 'industrial',
    tag: 'Industrias, almacenes y zonas francas',
    badge: 'Listo para auditorías BPM / HACCP',
    title: 'Manejo Integrado de Plagas (MIP)',
    shortDesc:
      'Planes preventivos mensuales o quincenales con estaciones cebaderas numeradas, rotación de productos, reportes de consumo y carpeta técnica lista para auditores sanitarios.',
    fullDesc:
      'Diseñamos programas de control continuo a la medida de naves industriales, centros de distribución, plantas de alimentos y zonas francas. En lugar de aplicar químicos a ciegas, combinamos monitoreo en puntos críticos, exclusión física y rotación planificada de principios activos.',
    audience: 'Zonas francas, centros logísticos, almacenes y plantas procesadoras',
    icon: 'factory',
    bullets: [
      'Cordón sanitario perimetral con estaciones cebaderas con llave, numeradas y ubicadas en plano.',
      'Carpeta auditable: bitácoras por visita, tendencias de actividad, registros sanitarios y hojas MSDS.',
      'Rotación programada de familias químicas para evitar resistencia en insectos y roedores.'
    ],
    ctaLabel: 'Solicitar diagnóstico MIP',
    ctaHref: '/contacto?servicio=Manejo%20Integrado%20de%20Plagas%20MIP'
  },
  {
    id: 'corporativo-residencial',
    tag: 'Oficinas, colegios, condominios y hogares',
    badge: 'Formulaciones inodoras y discretas',
    title: 'Control de plagas comercial y residencial',
    shortDesc:
      'Eliminamos y prevenimos cucarachas, hormigas, mosquitos, roedores, comején y carcoma en madera utilizando geles sin olor y horarios fuera de jornada.',
    fullDesc:
      'Protegemos edificios de oficinas, colegios, clínicas, condominios y viviendas cuidando a las personas, los muebles y las mascotas. Aplicamos geles inodoros, nebulizaciones en frío que no manchan y tratamientos profundos de curado de maderas contra carcoma y termita de madera seca.',
    audience: 'Administradores de condominios, colegios, oficinas, clínicas y familias',
    icon: 'home',
    bullets: [
      'Productos de baja toxicidad y geles inodoros que permiten operar sin olores molestos ni manchas.',
      'Curado de techos, vigas, puertas y closets afectados por carcoma o termita de madera seca.',
      'Turnos nocturnos o de fin de semana para no interrumpir clases, consultas ni jornadas laborales.'
    ],
    ctaLabel: 'Agendar visita técnica',
    ctaHref: '/contacto?servicio=Control%20de%20Plagas%20Comerciales%20y%20Residenciales'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Inspección en sitio',
    desc: 'Visitamos la obra, empresa o vivienda para identificar la plaga exacta, medir el área y ubicar por dónde está entrando o dónde puede anidar.'
  },
  {
    step: '02',
    title: 'Propuesta clara y formal',
    desc: 'Le enviamos un plan concreto con productos registrados ante Salud Pública, alcance por área, preparación recomendada y precio formal con e-CF.'
  },
  {
    step: '03',
    title: 'Aplicación cuidada',
    desc: 'Nuestro equipo llega puntual con equipo de protección personal (EPP), maquinaria calibrada y dosificación exacta para trabajar sin contratiempos.'
  },
  {
    step: '04',
    title: 'Certificado y seguimiento',
    desc: 'Entregamos su acta o póliza foliada por escrito, recomendaciones preventivas prácticas y fechas de revisión para sostener el resultado.'
  }
];

export const FAQS = [
  {
    q: '¿Por qué conviene hacer el tratamiento anti-termitas antes de vaciar el hormigón?',
    a: 'Porque en obra negra tenemos acceso directo al fondo de las zapatas, la subbase y los pasos de tubería antes de que queden sellados por la losa. Hacerlo en esa etapa crea una barrera continua mucho más económica y efectiva que perforar pisos terminados años después.'
  },
  {
    q: '¿Qué respalda la garantía escrita de 5, 10 o 15 años en zapatas?',
    a: 'Al finalizar la aplicación entregamos una póliza formal emitida por AS-Teje Servicios SRL con número de folio, principio activo utilizado, registro de Salud Pública y plan de inspecciones. Si apareciera actividad cubierta dentro de la vigencia, acudimos a reforzar sin costo adicional conforme a la póliza.'
  },
  {
    q: '¿Los productos son seguros donde hay niños, mascotas, oficinas o alimentos?',
    a: 'Sí. Trabajamos con formulaciones registradas ante el Ministerio de Salud Pública, priorizando geles sin olor y aplicaciones controladas en áreas sensibles. Antes de cada visita le indicamos las medidas sencillas de preparación y el tiempo exacto de reingreso.'
  },
  {
    q: '¿Cuál es la diferencia entre comején (termita) y carcoma en la madera?',
    a: 'La termita subterránea suele subir desde el suelo buscando humedad y madera, mientras la termita de madera seca y la carcoma atacan directamente vigas, techos, puertas o muebles. La carcoma deja agujeros redondos y polvillo muy fino, y la termita de madera seca expulsa bolitas secas uniformes. Cada una se trata con un protocolo específico.'
  },
  {
    q: '¿Entregan factura con crédito fiscal electrónico y carpeta para auditorías?',
    a: 'Sí. Somos Facturadores Electrónicos autorizados por la DGII (e-CF E31 / B01) y Proveedores del Estado (DGCP). Para empresas e industrias entregamos certificados foliados, hojas de seguridad MSDS, plano de estaciones y reportes por visita.'
  },
  {
    q: '¿Pueden fumigar de noche, en fin de semana o en ventanas de puerto?',
    a: 'Sí. Coordinamos cuadrillas en horarios nocturnos, fines de semana y despachos portuarios 24/7 con programación previa para que usted no tenga que detener su producción, su obra ni el horario de oficina o clases.'
  }
];

export const PRODUCTS = [
  {
    category: 'Equipo industrial',
    title: 'Nebulizadores eléctricos ULV',
    desc: 'Equipos de ultra bajo volumen (microgotas de 5 a 50 micras) para desinfección y control de insectos voladores en naves, clínicas, oficinas y bodegas.',
    specs: ['Cobertura pareja en espacios cerrados', 'Regulador de caudal fácil de ajustar', 'Funcionamiento eléctrico silencioso'],
    icon: 'wind',
    waText: 'Hola AS-Teje Servicios, deseo consultar disponibilidad de Nebulizadores Eléctricos ULV.'
  },
  {
    category: 'Control de roedores',
    title: 'Estaciones cebaderas de seguridad',
    desc: 'Cajas portacebo en polímero resistente al sol y la lluvia, con cierre de llave para mantener el cebo fuera del alcance de niños o mascotas y cumplir auditorías BPM.',
    specs: ['Cierre con llave universal incluida', 'Varillas internas que fijan el bloque', 'Preparadas para anclar en perímetros'],
    icon: 'shieldCheck',
    waText: 'Hola AS-Teje Servicios, deseo cotizar Estaciones Cebaderas de Seguridad.'
  },
  {
    category: 'Bioseguridad y EPP',
    title: 'Overoles de protección química',
    desc: 'Trajes micro-porosos con capucha elástica certificados Tipo 5/6 para proteger al aplicador frente a nieblas, polvos finos y salpicaduras.',
    specs: ['Certificación química Tipo 5/6', 'Tejido antiestático y respirable', 'Tallas M, L, XL y XXL'],
    icon: 'userCheck',
    waText: 'Hola AS-Teje Servicios, deseo cotizar Overoles de Protección Química EPP.'
  },
  {
    category: 'Aplicación focalizada',
    title: 'Aspersores de compresión 8L y 16L',
    desc: 'Pulverizadores manuales reforzados con lanza metálica y sellos Viton resistentes a solventes, pensados para zócalos, grietas y perímetros.',
    specs: ['Boquillas regulables de abanico y cono', 'Válvula de alivio de presión', 'Empaques Viton de larga vida útil'],
    icon: 'sliders',
    waText: 'Hola AS-Teje Servicios, deseo cotizar Aspersores de Presión 8L y 16L.'
  },
  {
    category: 'Alta capacidad',
    title: 'Fumigadoras estacionarias 6.5 HP',
    desc: 'Motor de 4 tiempos con bomba de triple pistón cerámico para mantener presión constante en tratamientos de zapatas, obras extensas y buques.',
    specs: ['Trabajo con manguera de hasta 100 m', 'Caudal regulable para alto rendimiento', 'Asesoría técnica en uso y cuidado'],
    icon: 'gauge',
    waText: 'Hola AS-Teje Servicios, deseo cotizar Fumigadora Estacionaria 6.5 HP.'
  },
  {
    category: 'Protección respiratoria',
    title: 'Respiradores media cara con filtros',
    desc: 'Mascarillas elastoméricas de ajuste cómodo con cartuchos dobles para vapores orgánicos y prefiltros P95/P100 de uso profesional.',
    specs: ['Arnés de sujeción en 4 puntos', 'Cartuchos recambiables certificados', 'Buen sellado para jornadas extendidas'],
    icon: 'shield',
    waText: 'Hola AS-Teje Servicios, deseo cotizar Respiradores Media Cara con Filtros.'
  }
];

export const BLOG_POSTS = [
  {
    slug: 'tratamiento-zapatas-termitas',
    category: 'construccion',
    categoryLabel: 'Construcción, cimientos y maderas',
    dateISO: '2026-03-04',
    dateLabel: 'Marzo 2026',
    readTime: '7 min de lectura',
    featured: true,
    title: 'Guía práctica: tratamiento preventivo en cimientos, zapatas y estructuras contra termitas y carcoma',
    excerpt:
      'Qué funciona de verdad en obra negra y en maderas estructurales en República Dominicana, cómo distinguir cada plaga y qué sistemas modernos permiten dar mantenimiento años después sin romper un solo piso.',
    tags: ['Cimientos y zapatas', 'Termitas y carcoma', 'Sistemas modernos'],
    sections: [
      {
        heading: 'Por qué prevenir en cimientos y obra negra marca toda la diferencia',
        paragraphs: [
          'En nuestro trabajo diario en obras de Santo Domingo, Punta Cana, Santiago y el resto del país vemos el mismo patrón una y otra vez: se invierte con cuidado en acero, hormigón, ventanas y terminaciones de madera, pero el suelo donde se apoya la edificación queda sin protección. Dos o tres años después de entregar el proyecto, aparecen túneles de tierra en una junta, un marco de puerta hueco o polvillo cayendo del techo.',
          'Una vez vaciada la losa e instalado el porcelanato, ya no existe acceso libre al subsuelo. Corregir una infestación activa en una propiedad habitada obliga a perforar pisos terminados, inyectar perímetros y reparar madera dañada, lo que suele costar varias veces más que hacer el tratamiento preventivo en el momento oportuno.'
        ]
      },
      {
        heading: 'No todas las plagas de la madera se atacan igual: termitas vs. carcoma',
        paragraphs: [
          'Uno de los errores más frecuentes en construcción y mantenimiento es asumir que una sola fumigación superficial protege contra todo. En la práctica hay tres enemigos distintos que requieren estrategias complementarias:'
        ],
        bullets: [
          '<strong>Termitas subterráneas (comején de suelo, como <em>Coptotermes</em> y <em>Heterotermes</em>):</strong> viven en colonias subterráneas muy numerosas y suben desde el terreno aprovechando juntas frías del hormigón, fisuras menores a un milímetro y pasos de tuberías sanitarias o eléctricas. Se frenan principalmente con barreras en cimientos, zapatas y subbase antes del vaciado.',
          '<strong>Termitas de madera seca (<em>Cryptotermes</em>):</strong> no necesitan tocar el suelo. Llegan en vuelos reproductivos (alados) o dentro de madera ya afectada y se instalan en techos, puertas, closets y pérgolas. Su señal típica son pequeños montoncitos de gránulos secos muy parejos.',
          '<strong>Carcomas (escarabajos xilófagos de la madera):</strong> sus larvas excavan galerías por dentro de vigas, pisos y mobiliario durante meses antes de salir dejando orificios circulares pequeños y polvillo fino tipo serrín. Contra ellas y contra la termita de madera seca la clave está en inmunizar la madera antes de colocarla o barnizarla.'
        ]
      },
      {
        heading: 'Buenas prácticas comprobadas en cimientos, zapatas y estructuras',
        paragraphs: [
          'Cuando un ingeniero residente o un propietario nos llama a tiempo, aplicamos una secuencia de campo sencilla y rigurosa que determina cuántos años durará la protección:'
        ],
        bullets: [
          '<strong>1. Limpieza real antes de rellenar:</strong> retirar estacas, restos de formaleta, raíces, cartón y madera de encofrado de las zanjas. Dejar madera enterrada debajo de la platea es literalmente instalar comida y humedad para que una colonia se establezca bajo la casa.',
          '<strong>2. Barrera química continua en zapatas y subbase:</strong> aplicamos emulsión termiticida en fondo y paredes de excavaciones, zapatas corridas y aisladas, dados de columna y terreno compactado justo antes de colocar el polietileno (barrera de vapor) y vaciar el hormigón, reforzando especialmente los pasos de tuberías hidrosanitarias y acometidas.',
          '<strong>3. Termiticidas no repelentes de nueva generación:</strong> a diferencia de productos antiguos que solo ahuyentaban a la termita y le permitían buscar cualquier hueco sin tratar, las moléculas no repelentes modernas aprobadas por Salud Pública (como fipronil o imidacloprid en formulaciones de fijación al suelo) pasan inadvertidas para las obreras; al cruzar la zona tratada llevan el ingrediente activo a la colonia por efecto transferencia.',
          '<strong>4. Inmunización preventiva de maderas contra carcoma y termita seca:</strong> antes de sellar, teñir o barnizar vigas, techos, puertas y marcos, se protegen las piezas secas con preservantes xilófagos registrados o sales de boro (boratos). Los boratos penetran la fibra, tienen muy baja toxicidad para las personas y ofrecen protección prolongada en maderas interiores protegidas de la lluvia directa.',
          '<strong>5. Control de humedad y drenajes:</strong> corregir pendientes exteriores para que el agua no se empoce contra los muros, sellar goteras en techos y ventilar entretechos reduce drásticamente el atractivo tanto para termitas como para carcoma.'
        ]
      },
      {
        heading: 'Implementaciones modernas que facilitan los tratamientos hoy y en el futuro',
        paragraphs: [
          'La protección estructural moderna ya no se limita a rociar el terreno y olvidarse del tema durante diez años. Hoy existen soluciones prácticas que se dejan previstas desde la construcción o el diseño del proyecto para que cualquier mantenimiento futuro sea limpio, rápido y sin obras invasivas:'
        ],
        bullets: [
          '<strong>Tuberías reticulares de recarga embebidas pre-construcción:</strong> antes de vaciar la losa se instalan conductos microperforados a lo largo de zapatas y perímetros críticos, conectados a discretas cajas de registro en el exterior. Cuando pasen los años y toque renovar la barrera química, nuestro técnico inyecta la emulsión desde el registro externo sin perforar porcelanato, mármol ni paredes.',
          '<strong>Estaciones perimetrales de monitoreo y cebado (sistema MIP con IGR):</strong> se colocan al ras del terreno en jardines y linderos con testigos de celulosa que revisamos periódicamente. Si se detecta actividad subterránea, se activa cebo con regulador de crecimiento de insectos (IGR) que interrumpe la muda de la colonia y la elimina con una carga química ambiental mínima.',
          '<strong>Barreras físicas integradas en obra:</strong> uso de mallas finas de acero inoxidable grado marino en juntas de dilatación y collares selladores alrededor de bajantes sanitarios y ductos, cerrando físicamente los caminos favoritos de ascenso de la termita subterránea.',
          '<strong>Inspección instrumental sin dañar terminaciones:</strong> durante las revisiones anuales empleamos medidores de humedad en madera y muros, lentes endoscópicos y apoyo térmico para ubicar humedad oculta o actividad interna sin tener que abrir drywall ni levantar zócalos innecesariamente.'
        ]
      },
      {
        heading: 'Qué exigir en la documentación para que la garantía valga de verdad',
        paragraphs: [
          'Más allá de la aplicación en campo, una obra bien protegida debe dejar constancia clara para el comprador, el banco o la fiduciaria. En AS-Teje Servicios entregamos con cada proyecto el acta de etapas tratadas, la ficha técnica y registro sanitario MSP del producto aplicado, la factura electrónica e-CF y la póliza de garantía escrita de 5, 10 o 15 años con calendario de revisiones.'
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
    title: 'Norma NIMF-15 en Caucedo y Río Haina: qué revisar antes de exportar madera o contenedores',
    excerpt:
      'Aspectos prácticos de la cuarentena fitosanitaria en embalajes de madera y el control de desgasificación 0 ppm para despachar sin retenciones ni sobrecostos en aduana.',
    tags: ['NIMF-15', 'Puertos RD', 'Exportación'],
    sections: [
      {
        heading: 'Por qué la norma NIMF-15 detiene embarques cuando se deja para último minuto',
        paragraphs: [
          'La Norma Internacional para Medidas Fitosanitarias N.º 15 (NIMF-15 / ISPM-15) regula todas las paletas, tarimas, huacales y madera de estiba que cruzan fronteras internacionales para evitar que plagas forestales viajen de un país a otro.',
          'Cuando un contenedor llega a destino sin el tratamiento reglamentario o sin su certificación en orden, la autoridad aduanal puede inmovilizar la mercancía, exigir re-tratamiento en puerto extranjero o devolver el embarque completo.'
        ]
      },
      {
        heading: 'Desgasificación medida y seguridad para quien abre el contenedor',
        paragraphs: [
          'En operaciones con gasificación de carga o bodegas, la seguridad de los operarios que recibirán el contenedor es igual de importante que el control de la plaga. Por eso nunca liberamos una unidad a ojo: ventilamos y medimos con equipo instrumental hasta comprobar 0 ppm de gas residual antes de emitir el acta de liberación.'
        ]
      },
      {
        heading: 'Tres pasos para despachar sin contratiempos en República Dominicana',
        bullets: [
          'Programar la fumigación con margen antes del cierre documental (cut-off) de la naviera en DP World Caucedo, Río Haina o Santo Domingo.',
          'Confirmar que el proveedor tenga licencia sanitaria MSP vigente y emita certificados bilingües listos para naviera y aduana.',
          'Conservar en el expediente de exportación tanto el certificado fitosanitario como el acta de desgasificación y la factura e-CF.'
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
    title: 'Facturación electrónica (e-CF) al contratar control de plagas: lo que revisan compras y auditoría',
    excerpt:
      'Por qué constructoras, zonas francas e industrias exigen proveedores formales con e-CF ante la DGII, licencia MSP y RNP activo antes de aprobar una orden de servicio.',
    tags: ['e-CF', 'DGII', 'Compras B2B'],
    sections: [
      {
        heading: 'Contratar formalidad protege el presupuesto y la garantía',
        paragraphs: [
          'Bajo la Ley 32-23 de Facturación Electrónica en República Dominicana, las empresas formales necesitan proveedores capaces de emitir Comprobantes Fiscales Electrónicos (e-CF E31 / B01) válidos ante la DGII para sustentar correctamente sus costos y gastos deducibles.',
          'Además del aspecto tributario, contratar una empresa formalmente constituida es la única forma real de contar con respaldo jurídico si dentro de cinco o diez años necesita hacer válida una garantía de obra.'
        ]
      },
      {
        heading: 'Documentos básicos que conviene pedir antes de contratar',
        bullets: [
          'RNC activo y constancia de Facturador Electrónico DGII (e-CF).',
          'Registro Nacional de Proveedores del Estado (DGCP) vigente si se trata de compras institucionales.',
          'Licencia del Ministerio de Salud Pública y hojas de seguridad (MSDS) de los productos que se aplicarán en sus instalaciones.'
        ]
      }
    ],
    ctaLabel: 'Solicitar cotización formal con e-CF',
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
    title: 'Cómo preparar su almacén o planta para aprobar auditorías BPM y HACCP sin sorpresas',
    excerpt:
      'Por qué rotar principios activos evita resistencia en plagas urbanas y qué documentos revisa un auditor de inocuidad en estaciones cebaderas y bitácoras MIP.',
    tags: ['MIP', 'HACCP', 'Auditorías'],
    sections: [
      {
        heading: 'Por qué aplicar siempre el mismo insecticida termina fallando',
        paragraphs: [
          'Cuando un almacén o cocina industrial se fumiga mes tras mes con el mismo producto, las plagas sobreviven cada vez más fácil y desarrollan resistencia. En un programa de Manejo Integrado de Plagas (MIP) bien llevado rotamos de forma planificada distintos modos de acción y combinamos geles, cebos y medidas físicas para mantener el control estable todo el año.'
        ]
      },
      {
        heading: 'Lo primero que pide un auditor durante la inspección',
        bullets: [
          'Plano actualizado de la planta con cada estación cebadera, trampa adhesiva y lámpara UV numerada e intacta.',
          'Bitácoras firmadas con historial de consumos, tendencias y acciones correctivas cuando algún punto presenta actividad.',
          'Carpeta vigente con licencia sanitaria del proveedor, registros de Salud Pública y hojas de seguridad MSDS de cada formulación.'
        ]
      }
    ],
    ctaLabel: 'Solicitar diagnóstico MIP para su planta',
    ctaHref: '/contacto?servicio=Manejo%20Integrado%20de%20Plagas%20MIP'
  }
];

// Espacio reservado para testimonios reales autorizados por clientes.
export const TESTIMONIALS = [];
