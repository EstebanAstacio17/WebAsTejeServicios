import { SITE } from '../data/site.mjs';
import { icon } from '../lib/icons.mjs';
import { renderLayout, buildBreadcrumbSchema } from '../layouts/base.mjs';

function renderLegalTemplate({
  title,
  description,
  canonicalPath,
  heading,
  subtitle,
  updatedLabel,
  introNote,
  sections,
  crossLink
}) {
  const toc = sections
    .map(
      (s, i) =>
        `<li><a href="#sec-${i + 1}" class="text-sm text-brand-slate hover:text-brand-navy transition-colors block py-1">${i + 1}. ${s.title}</a></li>`
    )
    .join('');

  const body = sections
    .map(
      (s, i) => `
      <section id="sec-${i + 1}" class="scroll-mt-24 space-y-3 pb-7 border-b border-slate-100 last:border-b-0">
        <h2 class="font-display font-bold text-lg sm:text-xl text-brand-ink">${i + 1}. ${s.title}</h2>
        ${(s.paragraphs || [])
          .map((p) => `<p class="text-[15px] text-brand-slate leading-relaxed">${p}</p>`)
          .join('')}
        ${
          s.bullets
            ? `<ul class="space-y-2.5 pl-5 list-disc text-[15px] text-brand-slate leading-relaxed">
                ${s.bullets.map((b) => `<li>${b}</li>`).join('')}
              </ul>`
            : ''
        }
      </section>`
    )
    .join('');

  const content = `
    <section class="bg-surface border-b border-slate-200/80 py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">${heading}</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-2">Documentación oficial · ${SITE.legalName}</div>
          <h1 class="heading-page text-brand-ink">${heading}</h1>
          <p class="lead-copy mt-3">${subtitle}</p>
          <p class="text-xs text-brand-muted mt-3">RNC ${SITE.rnc} · ${SITE.mspLicense} · ${updatedLabel}</p>
        </div>
      </div>
    </section>

    <section class="bg-white py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside class="hidden lg:block lg:col-span-4 sticky top-24 space-y-4">
            <div class="surface-card p-6">
              <p class="text-xs font-semibold uppercase tracking-wider text-brand-teal mb-3">Índice del documento</p>
              <ul class="space-y-0.5">${toc}</ul>
            </div>
            ${
              crossLink
                ? `<div class="surface-card p-5 text-sm">
                    <p class="text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1.5">Documento complementario</p>
                    <a href="${crossLink.href}" class="font-semibold text-brand-navy hover:text-brand-teal transition-colors inline-flex items-center gap-1.5">
                      <span>${crossLink.label}</span>
                      ${icon('arrowRight', 'w-4 h-4')}
                    </a>
                  </div>`
                : ''
            }
          </aside>

          <div class="lg:col-span-8 surface-card p-6 sm:p-10 space-y-7 min-w-0">
            ${
              introNote
                ? `<div class="p-4 sm:p-5 rounded-xl bg-brand-teal-soft border border-cyan-900/15 text-sm text-brand-ink leading-relaxed">
                    ${introNote}
                  </div>`
                : ''
            }

            ${body}

            <div class="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
              <div class="text-xs text-brand-muted space-y-1">
                <p>¿Tiene alguna pregunta sobre este documento? Escríbanos a <a href="mailto:${SITE.email}" class="font-semibold text-brand-navy hover:underline">${SITE.email}</a> o llámenos al <a href="${SITE.phoneHref}" class="font-semibold text-brand-navy hover:underline">${SITE.phoneDisplay}</a>.</p>
                ${
                  crossLink
                    ? `<p class="lg:hidden">Consulte también: <a href="${crossLink.href}" class="font-semibold text-brand-teal hover:underline">${crossLink.label}</a>.</p>`
                    : ''
                }
              </div>
              <a href="/contacto" class="btn-secondary !min-h-[40px] !py-2 !text-sm shrink-0">
                <span>Contactar a la empresa</span>
                ${icon('arrowRight', 'w-4 h-4')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title,
    description,
    canonicalPath,
    activePage: '',
    schemaGraph: [
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: heading, path: canonicalPath }
      ])
    ],
    content
  });
}

export function renderPrivacidadPage() {
  return renderLegalTemplate({
    title: 'Política de Privacidad y Confidencialidad | AS-Teje Servicios',
    description:
      'Cómo protegemos los datos personales, expedientes técnicos, planos de obra y certificados de nuestros clientes bajo la Ley 172-13 en República Dominicana.',
    canonicalPath: '/privacidad',
    heading: 'Política de Privacidad y Confidencialidad',
    subtitle:
      'En el control de plagas la discreción es tan importante como el resultado técnico. Aquí le explicamos con claridad cómo cuidamos su información personal, comercial y de obra.',
    updatedLabel: 'Versión vigente: 2026',
    introNote:
      '<strong>Nuestro compromiso con usted:</strong> tratamos los datos de su familia, empresa, obra o auditoría con absoluta reserva. Nunca vendemos bases de datos ni publicamos fotografías o información de sus instalaciones sin su permiso escrito.',
    crossLink: {
      label: 'Términos y Condiciones de Servicio y Garantía',
      href: '/terminos'
    },
    sections: [
      {
        title: 'Quién es responsable de sus datos',
        paragraphs: [
          `Esta política aplica a la información recopilada a través de nuestro sitio web, formularios de cotización, WhatsApp corporativo, llamadas telefónicas y visitas técnicas realizadas por <strong>${SITE.legalName}</strong> (<strong>${SITE.brandName}</strong>), sociedad legalmente constituida en la República Dominicana con RNC <strong>${SITE.rnc}</strong>, ${SITE.mspLicense} y domicilio en ${SITE.address}`,
          'Al solicitar una inspección, recibir una cotización o contratar cualquiera de nuestros servicios, usted nos autoriza a tratar los datos estrictamente necesarios para atenderle conforme a lo explicado en este documento.'
        ]
      },
      {
        title: 'Marco legal que nos respalda',
        paragraphs: [
          'Nuestro manejo de información cumple las normas vigentes en la República Dominicana y las buenas prácticas de confidencialidad de la industria de bioseguridad y Manejo Integrado de Plagas:'
        ],
        bullets: [
          'Constitución de la República Dominicana (derecho a la intimidad y protección de datos).',
          'Ley No. 172-13 sobre Protección de Datos de Carácter Personal.',
          'Normativa del Ministerio de Salud Pública (MSP) sobre registros sanitarios y documentación de servicios.',
          'Ley No. 32-23 de Facturación Electrónica y normativa tributaria de la Dirección General de Impuestos Internos (DGII).',
          'Criterios de reserva documental exigidos en auditorías BPM, HACCP, fiduciarias y comercio exterior (NIMF-15).'
        ]
      },
      {
        title: 'Qué información recopilamos y con qué propósito',
        paragraphs: [
          'Solicitamos únicamente los datos necesarios para evaluar su caso correctamente, brindarle un servicio seguro y emitir su documentación oficial:'
        ],
        bullets: [
          '<strong>Datos de contacto e identificación:</strong> nombre completo, teléfono, correo electrónico, empresa o condominio, y RNC o cédula cuando se requiere comprobante fiscal electrónico (e-CF).',
          '<strong>Información técnica de la propiedad u obra:</strong> dirección, tipo de inmueble, metraje, planos de cimentación o planta, historial de plagas y condiciones particulares que ayuden a proteger a personas, mascotas, alimentos o equipos.',
          '<strong>Expediente técnico y de garantía:</strong> actas de visita, formulaciones y dosis aplicadas, registro sanitario MSP, lecturas de desgasificación, folios de garantía y calendario de seguimientos.',
          '<strong>Registro fotográfico estrictamente técnico:</strong> cuando una inspección, obra civil o auditoría requiere evidencia visual de áreas tratadas o puntos de vulnerabilidad, dichas fotografías se archivan solo como respaldo técnico del expediente del cliente.'
        ]
      },
      {
        title: 'Discreción comercial y confidencialidad del sector',
        paragraphs: [
          'Sabemos que para un restaurante, industria alimentaria, clínica, colegio, constructora o residencia la privacidad de sus inspecciones y tratamientos es fundamental. Por ello aplicamos una regla estricta de reserva:'
        ],
        bullets: [
          '<strong>Cero comercialización de datos:</strong> jamás vendemos, alquilamos ni intercambiamos listas de clientes o contactos con terceros.',
          '<strong>Verificación protegida de garantías:</strong> no publicamos listados abiertos de clientes, RNC ni direcciones de obras en el sitio web. La verificación de un folio se realiza únicamente por consulta directa con nuestra Dirección Técnica.',
          '<strong>Uso de marca y fotografías:</strong> nunca mostraremos el logotipo de una empresa cliente ni fotografías identificables de su obra o inmueble en nuestra web o redes sociales sin su autorización expresa.',
          '<strong>Entrega controlada a terceros autorizados:</strong> solo compartimos copias de certificados, carpetas MIP o confirmaciones de vigencia con bancos, fiduciarias, auditores de calidad, aduanas o autoridades competentes cuando el propio cliente lo solicita o cuando exista requerimiento legal formal.'
        ]
      },
      {
        title: 'Canales digitales, formularios y plataformas externas',
        paragraphs: [
          'Nuestro sitio web opera bajo conexión cifrada HTTPS y políticas estrictas de seguridad (CSP). Cuando usted decide enviarnos una solicitud mediante el formulario web, los datos viajan de forma cifrada a través de nuestro proveedor de recepción de formularios (Formspree) hacia nuestro correo corporativo oficial.',
          'Si prefiere comunicarse directamente por WhatsApp, correo electrónico o consultar nuestra ubicación en Google Maps, el tratamiento técnico dentro de esas aplicaciones se rige adicionalmente por las políticas de privacidad de cada plataforma.',
          '<strong>Sobre almacenamiento en el navegador:</strong> este sitio no instala rastreadores publicitarios invasivos. Únicamente utiliza almacenamiento temporal en su propio navegador (<em>sessionStorage</em>) para que, si usted calcula un estimado en nuestro cotizador y luego pasa a Contacto, no tenga que volver a escribir los datos.'
        ]
      },
      {
        title: 'Seguridad y tiempo de conservación de los expedientes',
        paragraphs: [
          'Mantenemos medidas administrativas y técnicas para que solo el personal autorizado de administración y dirección técnica acceda a su expediente.',
          'Conservamos los registros fiscales y técnicos durante los plazos establecidos por las leyes tributarias de la República Dominicana y durante toda la vigencia de las pólizas de garantía contratadas (por ejemplo, de 5 a 15 años en tratamientos preventivos de zapatas), de modo que siempre podamos respaldarle ante una auditoría, reventa de inmueble o solicitud de seguimiento.'
        ]
      },
      {
        title: 'Sus derechos como titular de los datos (Ley 172-13)',
        paragraphs: [
          'En cualquier momento usted puede ejercer sus derechos de forma directa y sencilla:'
        ],
        bullets: [
          '<strong>Acceso:</strong> conocer qué datos suyos y qué expedientes técnicos conservamos.',
          '<strong>Rectificación y actualización:</strong> corregir datos de contacto, razón social, dirección o RNC.',
          '<strong>Supresión o revocación:</strong> solicitar la eliminación de datos de contacto no esenciales o dejar de recibir comunicaciones comerciales, respetando únicamente los archivos que debamos conservar por obligación fiscal, sanitaria o por garantía vigente.'
        ],
        paragraphsAfter: [],
      },
      {
        title: 'Cómo contactarnos por temas de privacidad y actualizaciones',
        paragraphs: [
          `Para ejercer cualquiera de estos derechos o aclarar una duda sobre el manejo de su información, escríbanos a <a href="mailto:${SITE.email}" class="text-brand-navy font-semibold hover:underline">${SITE.email}</a> o comuníquese al <strong>${SITE.phoneDisplay}</strong>. Atenderemos su solicitud con prontitud tras verificar su identidad.`,
          'Si actualizamos esta política para adaptarla a nuevas normativas sanitarias o legales, publicaremos la versión actualizada en esta misma página indicando el año de vigencia.'
        ]
      }
    ]
  });
}

export function renderTerminosPage() {
  return renderLegalTemplate({
    title: 'Términos y Condiciones de Servicio y Garantía | AS-Teje Servicios',
    description:
      'Condiciones claras de contratación, preparación segura, alcance técnico por sector, garantías escritas de 5 a 15 años, pagos y uso de certificados de AS-Teje Servicios SRL.',
    canonicalPath: '/terminos',
    heading: 'Términos y Condiciones de Servicio y Garantía',
    subtitle:
      'Reglas claras que protegen la seguridad de su propiedad, definen nuestro compromiso técnico y respaldan cada garantía que emitimos.',
    updatedLabel: 'Versión vigente: 2026',
    introNote:
      '<strong>Por qué son importantes estas condiciones:</strong> un control de plagas efectivo y seguro es un trabajo en equipo. Aquí detallamos qué garantizamos desde nuestra Dirección Técnica, qué cuidados sencillos recomendamos en su propiedad y cómo respondemos ante cada servicio.',
    crossLink: {
      label: 'Política de Privacidad y Confidencialidad (Ley 172-13)',
      href: '/privacidad'
    },
    sections: [
      {
        title: 'Alcance general y formalidad de nuestros servicios',
        paragraphs: [
          `Estos términos regulan el uso de este sitio web y la prestación de servicios de <strong>${SITE.legalName}</strong>, empresa formalmente habilitada en República Dominicana (RNC ${SITE.rnc}, ${SITE.mspLicense}, Facturador Electrónico DGII y Proveedor del Estado DGCP).`,
          'Nuestros servicios incluyen prevención y control de plagas comercial y residencial, Manejo Integrado de Plagas (MIP), tratamientos preventivos y correctivos contra termitas subterráneas, comején y carcoma en cimientos, zapatas y maderas, fumigación portuaria NIMF-15, desgasificación y venta de equipos e insumos.'
        ]
      },
      {
        title: 'Cotizador web, inspecciones y contratación formal',
        paragraphs: [
          'El cotizador en línea ofrece un rango presupuestario preliminar para facilitarle la toma de decisiones; no constituye una oferta contractual definitiva. El precio final, el protocolo químico, el calendario de visitas y la cobertura de garantía quedan establecidos únicamente en la cotización escrita o contrato aprobado entre el cliente y AS-Teje Servicios tras evaluar las condiciones reales del inmueble, obra o carga.',
          'Cuando el entorno presente condiciones sanitarias, estructurales o de seguridad que impidan aplicar el tratamiento de forma segura para las personas o el ambiente, nuestra Dirección Técnica le informará los ajustes previos necesarios antes de iniciar.'
        ]
      },
      {
        title: 'Naturaleza biológica del control de plagas y expectativas claras',
        paragraphs: [
          'Las plagas son organismos vivos que interactúan con el clima tropical, la humedad, las propiedades vecinas y el movimiento diario de mercancías o mobiliario. Nuestros protocolos están diseñados para eliminar infestaciones activas, reducir poblaciones a niveles controlados y crear barreras preventivas de larga duración con productos aprobados por el Ministerio de Salud Pública.',
          'Con total honestidad técnica, ningún servicio profesional en la industria puede garantizar que nunca vuelvan a ingresar plagas desde el exterior si entran mercancías contaminadas, madera sin tratar, mudanzas o migraciones desde solares o inmuebles colindantes. Por eso combinamos cada aplicación con recomendaciones prácticas de exclusión, orden y mantenimiento preventivo.'
        ]
      },
      {
        title: 'Seguridad compartida: preparación, ejecución y reingreso',
        paragraphs: [
          'La salud de su familia, personal, clientes y mascotas es nuestra primera prioridad. Para lograr resultados seguros y efectivos:'
        ],
        bullets: [
          '<strong>Nuestro compromiso técnico:</strong> desplegamos personal capacitado con equipo de protección personal (EPP), aplicamos únicamente productos con registro sanitario vigente en las dosis indicadas en etiqueta y ponemos a su disposición las hojas de seguridad (MSDS) y recomendaciones de reingreso.',
          '<strong>Preparación y acceso:</strong> el cliente facilita el acceso oportuno a las áreas acordadas, resguarda alimentos expuestos, utensilios, peceras o artículos sensibles y respeta el tiempo de ventilación y reingreso indicado por el técnico.',
          '<strong>Información previa relevante:</strong> antes del servicio el cliente debe informarnos sobre personas con sensibilidad respiratoria o alergias, mujeres embarazadas, menores de edad, mascotas, áreas de almacenamiento de alimentos o cualquier condición especial del inmueble.',
          '<strong>Instalaciones ocultas en trabajos correctivos:</strong> cuando un tratamiento curativo contra termitas o plagas estructurales requiera perforar pisos, muros o piezas de madera para inyección, el cliente deberá señalar previamente la ubicación de tuberías hidráulicas, líneas de gas o cableado eléctrico empotrado no visible. Trabajamos con sumo cuidado técnico, pero no podemos asumir responsabilidad por conductos ocultos que no hayan sido advertidos ni identificados en plano.'
        ]
      },
      {
        title: 'Condiciones técnicas por especialidad (obras, maderas y puertos)',
        bullets: [
          '<strong>Barrera pre-vaciado en cimientos y zapatas (garantía de 5, 10 o 15 años):</strong> la continuidad de la barrera química exige que el terreno esté limpio de restos de madera, encofrados, raíces o cartón antes de la aplicación, y que el suelo tratado no sea removido, lavado por lluvias fuertes sin protección ni mezclado con relleno sin tratar antes del vaciado del hormigón. Si en el futuro el inmueble sufre excavaciones, ampliaciones, zanjas o roturas de losa, bastará coordinar con nosotros un refuerzo puntual de esa zona para conservar intacta la póliza.',
          '<strong>Prevención y curado de carcoma y termitas de madera seca:</strong> nuestros tratamientos detienen la actividad xilófaga en las maderas tratadas y protegen frente a nuevas colonizaciones. No sustituyen trabajos de carpintería ni refuerzo estructural en vigas, techos o muebles cuya resistencia ya estuviera comprometida antes de nuestra intervención.',
          '<strong>Fumigación portuaria NIMF-15 y desgasificación:</strong> requiere contenedores o cámaras en condiciones de hermeticidad y el respeto estricto de los tiempos de exposición y ventilación. Por seguridad ocupacional, ningún contenedor debe abrirse ni manipularse antes de que nuestro técnico emita el acta de desgasificación confirmando 0 ppm de gas residual.',
          '<strong>Programas MIP industriales y comerciales:</strong> las estaciones cebaderas, trampas de luz y dispositivos instalados en comodato o bajo contrato deben mantenerse en su posición numerada y sin manipulación por personal ajeno para garantizar la validez de las bitácoras ante auditorías BPM y HACCP.'
        ]
      },
      {
        title: 'Cómo funciona y cómo cuidar su garantía escrita',
        paragraphs: [
          'Cada garantía otorgada por AS-Teje Servicios se entrega por escrito con folio único, detalle técnico del servicio, vigencia exacta y plan de revisiones periódicas cuando corresponda. Si durante el periodo vigente se presenta actividad de la plaga cubierta dentro del alcance contratado, <strong>realizamos la inspección y el refuerzo técnico sin costo adicional</strong> conforme a los términos de su póliza.'
        ],
        bullets: [
          'Para mantener la garantía activa es necesario contar con los pagos al día, seguir las recomendaciones de prevención del informe técnico y avisarnos ante cualquier obra o modificación física que altere la zona tratada.',
          'Para claridad de ambas partes, la garantía cubre el retratamiento técnico del área protegida; no cubre daños estructurales, estéticos o económicos previos causados por la plaga antes del servicio, filtraciones de humedad no corregidas, ingreso de muebles o madera infestada, ni intervenciones químicas de terceros sobre la zona garantizada.'
        ]
      },
      {
        title: 'Pagos, facturación electrónica, reprogramaciones y créditos',
        bullets: [
          '<strong>Facturación formal:</strong> emitimos Comprobantes Fiscales Electrónicos (e-CF E31 / B01) conforme a la DGII.',
          '<strong>Modalidades de pago:</strong> los servicios puntuales se saldan por anticipado o según lo pactado en la propuesta formal; los contratos corporativos y recurrentes se rigen por el calendario acordado (plazo estándar de 5 a 15 días calendario tras la emisión de factura). Un balance vencido puede pausar temporalmente visitas programadas o coberturas de garantía hasta su regularización.',
          '<strong>Reprogramación flexible:</strong> entendemos que en obras civiles y operaciones logísticas los horarios cambian. Si necesita mover una visita, avísenos con al menos 24 horas de anticipación para reprogramar sin cargo. Cuando una cuadrilla ya se ha desplazado al sitio y no puede acceder al área, podrá aplicarse un cargo razonable de movilización.',
          '<strong>Devoluciones y créditos comerciales:</strong> procede devolución total si el servicio se cancela por escrito antes de iniciar ejecución o asignar costos operativos, y devolución parcial si ya se incurrieron gastos administrativos o materiales. Una vez ejecutado el servicio no aplican devoluciones, salvo incumplimiento técnico comprobado. Si un servicio ya iniciado reduce su alcance a solicitud del cliente, la diferencia se documenta como <strong>Constancia de Crédito Comercial</strong> aplicable íntegramente a futuros servicios con AS-Teje Servicios.'
        ]
      },
      {
        title: 'Responsabilidad equilibrada y situaciones de fuerza mayor',
        paragraphs: [
          'Respondemos con seriedad por la ejecución técnica de cada intervención conforme a los protocolos acordados. En caso de reclamación directa debidamente comprobada e imputable a nuestra ejecución, la responsabilidad económica máxima de AS-Teje Servicios SRL se circunscribe al valor del servicio específico contratado, excluyendo daños indirectos, lucro cesante, demoras logísticas o aduanales ajenas a nuestra operación, o daños preexistentes ocasionados por las propias plagas.',
          'Ante eventos de fuerza mayor (lluvias torrenciales que impidan fijar barreras en suelos a cielo abierto, tormentas, cierres portuarios o disposiciones oficiales), coordinaremos la nueva fecha con prioridad absoluta y sin penalidades para el cliente.'
        ]
      },
      {
        title: 'Uso legítimo de certificados, propiedad intelectual y cuidado de nuestra marca',
        paragraphs: [
          'Los certificados foliados, sellos, planos MIP, reportes técnicos y contenidos publicados en este sitio son propiedad de AS-Teje Servicios SRL y se emiten únicamente para respaldar el área, etapa o carga expresamente descrita en cada documento.',
          'Para proteger tanto a nuestros clientes como la integridad de las auditorías, no está permitida la alteración, edición ni reutilización de un certificado o de nuestro logotipo para amparar obras, lotes o instalaciones no tratadas por nuestro personal. Cualquier banco, fiduciaria, auditor o comprador puede confirmar la validez de un folio directamente con nuestra Dirección Técnica.'
        ]
      },
      {
        title: 'Atención directa de inquietudes y legislación aplicable',
        paragraphs: [
          `Si en algún momento surge una duda sobre un tratamiento, una recomendación del informe o una garantía, le invitamos a comunicarse primero con nuestra Dirección Técnica (${SITE.email} o ${SITE.phoneDisplay}). Revisamos cada caso con transparencia y criterio técnico para buscar una solución pronta y justa.`,
          'Estos términos se rigen por las leyes de la República Dominicana (incluyendo el Código Civil, la Ley No. 358-05 de Protección al Consumidor en lo aplicable y la normativa sanitaria vigente). De persistir cualquier controversia no resuelta de forma amistosa, será sometida a los tribunales competentes del Distrito Nacional.'
        ]
      }
    ]
  });
}

export function render404Page() {
  const content = `
    <section class="bg-white py-20 sm:py-28">
      <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-sm font-mono font-semibold text-brand-teal mb-3">Error 404</p>
        <h1 class="heading-page text-brand-ink">No encontramos la página que busca</h1>
        <p class="lead-copy mt-4">
          Es posible que el enlace haya cambiado al actualizar nuestro sitio. Puede regresar al inicio o pasar directo a nuestros servicios y canales de contacto.
        </p>
        <div class="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <a href="/" class="btn-primary">
            <span>Volver al inicio</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
          <a href="/contacto" class="btn-secondary">
            <span>Ir a contacto</span>
          </a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Página no encontrada (404) | AS-Teje Servicios',
    description: 'La página solicitada no existe. Explore los servicios de control de plagas y contacto de AS-Teje Servicios.',
    canonicalPath: '/404',
    activePage: '',
    basePrefix: '/',
    noindex: true,
    content
  });
}
