import { SITE } from '../data/site.mjs';
import { icon } from '../lib/icons.mjs';
import { renderLayout, buildBreadcrumbSchema } from '../layouts/base.mjs';

function renderLegalTemplate({ title, description, canonicalPath, heading, subtitle, updatedLabel, sections }) {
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
            ? `<ul class="space-y-2 pl-5 list-disc text-[15px] text-brand-slate leading-relaxed">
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
          <p class="text-xs text-brand-muted mt-3">RNC ${SITE.rnc} · ${updatedLabel}</p>
        </div>
      </div>
    </section>

    <section class="bg-white py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside class="hidden lg:block lg:col-span-4 sticky top-24 surface-card p-6">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand-teal mb-3">Contenido del documento</p>
            <ul class="space-y-0.5">${toc}</ul>
          </aside>

          <div class="lg:col-span-8 surface-card p-6 sm:p-10 space-y-7 min-w-0">
            ${body}
            <div class="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
              <p class="text-xs text-brand-muted">
                Consultas legales o de protección de datos: <a href="mailto:${SITE.email}" class="font-semibold text-brand-navy hover:underline">${SITE.email}</a>
              </p>
              <a href="/contacto" class="btn-secondary !min-h-[40px] !py-2 !text-sm">
                <span>Ir a contacto</span>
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
    title: 'Política de Privacidad y Condiciones Comerciales | AS Servicios',
    description:
      'Política de Privacidad conforme a la Ley 172-13 de República Dominicana y condiciones comerciales aplicables a los servicios de AS-Teje Servicios SRL.',
    canonicalPath: '/privacidad',
    heading: 'Política de Privacidad y Condiciones Comerciales',
    subtitle: 'Protección de datos personales (Ley 172-13), confidencialidad, pagos, devoluciones y créditos.',
    updatedLabel: 'Última actualización: 2026',
    sections: [
      {
        title: 'Identidad y alcance',
        paragraphs: [
          '<strong>AS-Teje Servicios SRL (AS Servicios)</strong> presta servicios profesionales de fumigación, control integral de plagas, desinfección, Manejo Integrado de Plagas (MIP) y tratamientos preventivos y correctivos contra termitas, comején, carcoma y roedores en República Dominicana.',
          'Esta política regula el tratamiento de datos personales y las condiciones comerciales aplicables a todas las cotizaciones y servicios contratados.'
        ]
      },
      {
        title: 'Marco legal',
        bullets: [
          'Constitución de la República Dominicana.',
          'Ley No. 172-13 sobre Protección de Datos de Carácter Personal.',
          'Normativa civil, comercial, sanitaria y tributaria vigente (incluyendo Ley 32-23 de Facturación Electrónica).'
        ]
      },
      {
        title: 'Información recopilada',
        bullets: [
          'Datos de identificación y contacto del cliente o representante autorizado.',
          'Ubicación e información técnica del inmueble, obra civil, nave o carga a intervenir.',
          'Datos fiscales y de facturación requeridos para emisión de comprobantes electrónicos (e-CF).',
          'Historial técnico, actas de servicio, certificados foliados y garantías vigentes.'
        ]
      },
      {
        title: 'Finalidad del tratamiento',
        bullets: [
          'Evaluar solicitudes técnicas, programar inspecciones y ejecutar los servicios contratados.',
          'Emitir cotizaciones, contratos, comprobantes fiscales electrónicos y pólizas de garantía.',
          'Gestionar renovaciones, seguimientos preventivos, facturación y atención al cliente.',
          'Cumplir obligaciones legales, sanitarias y tributarias ante autoridades competentes.'
        ]
      },
      {
        title: 'Confidencialidad y seguridad de la información',
        paragraphs: [
          'AS-Teje Servicios SRL garantiza la estricta confidencialidad de los datos suministrados. No vendemos, alquilamos ni cedemos bases de datos a terceros sin autorización expresa, salvo mandato legal.',
          'Por seguridad y privacidad, los folios y registros de clientes no se publican abiertamente en el sitio web y su verificación se restringe a personal autorizado.'
        ]
      },
      {
        title: 'Derechos del titular de los datos',
        bullets: [
          'Acceso, rectificación o actualización de su información personal.',
          'Eliminación de datos cuando legalmente proceda.',
          'Revocación del consentimiento para comunicaciones no esenciales.'
        ],
        paragraphs: [
          `Las solicitudes pueden enviarse por escrito a <a href="mailto:${SITE.email}" class="text-brand-navy font-semibold hover:underline">${SITE.email}</a> indicando nombre completo y medio de verificación.`
        ]
      },
      {
        title: 'Condiciones de pago, plazos y mora',
        bullets: [
          'Servicios puntuales: pago anticipado del 100 %, salvo acuerdo comercial escrito distinto.',
          'Contratos recurrentes o corporativos: pagos según el cronograma pactado en la propuesta (plazo habitual de 5 a 15 días calendario tras emisión de factura).',
          'El incumplimiento de pago faculta a suspender o diferir el inicio del servicio y puede afectar la vigencia de garantías activas.'
        ]
      },
      {
        title: 'Devoluciones y créditos comerciales',
        bullets: [
          'Devolución total: únicamente cuando el servicio se cancele por escrito antes de su ejecución sin haberse incurrido en costos operativos.',
          'Devolución parcial: cuando existan gastos administrativos, de movilización o de materiales ya asignados.',
          'Una vez ejecutado el servicio no proceden devoluciones, salvo incumplimiento técnico debidamente comprobado.',
          'Si un servicio ya iniciado se reduce en alcance por solicitud del cliente, la diferencia se reconocerá como crédito comercial documentado aplicable a futuros servicios con AS-Teje Servicios SRL.'
        ]
      },
      {
        title: 'Conservación y modificaciones',
        paragraphs: [
          'Conservamos los registros técnicos y fiscales durante el tiempo requerido por las leyes tributarias y la vigencia de las pólizas de garantía emitidas. AS-Teje Servicios SRL podrá actualizar esta política publicando la versión vigente en este mismo enlace.'
        ]
      }
    ]
  });
}

export function renderTerminosPage() {
  return renderLegalTemplate({
    title: 'Términos y Condiciones de Servicio | AS Servicios',
    description:
      'Términos y Condiciones aplicables al uso del sitio web y a la contratación de servicios profesionales de control de plagas con AS-Teje Servicios SRL.',
    canonicalPath: '/terminos',
    heading: 'Términos y Condiciones de Servicio',
    subtitle: 'Alcance técnico, contratación, obligaciones del cliente, garantías y jurisdicción aplicable.',
    updatedLabel: 'Última actualización: 2026',
    sections: [
      {
        title: 'Aceptación de los términos',
        paragraphs: [
          'El acceso a este sitio web y la contratación de servicios con <strong>AS-Teje Servicios SRL (AS Servicios)</strong> implican la aceptación de los presentes Términos y Condiciones.'
        ]
      },
      {
        title: 'Descripción de los servicios',
        bullets: [
          'Tratamientos preventivos pre-vaciado en zapatas y suelos contra termitas subterráneas y comején.',
          'Fumigación fitosanitaria portuaria NIMF-15, gasificación y desgasificación certificada.',
          'Manejo Integrado de Plagas (MIP) para industrias, zonas francas, almacenes y comercios.',
          'Control corporativo y residencial de insectos rastreros, voladores, roedores y carcoma en maderas.',
          'Suministro de equipos e insumos profesionales de bioseguridad.'
        ]
      },
      {
        title: 'Cotizaciones y contratación',
        paragraphs: [
          'Las cifras generadas por el cotizador en línea constituyen estimaciones preliminares sujetas a inspección técnica ocular. Los precios definitivos, cronogramas y alcances se formalizan mediante cotización escrita o contrato aprobado por ambas partes.'
        ]
      },
      {
        title: 'Obligaciones del cliente',
        bullets: [
          'Garantizar acceso oportuno y seguro a las áreas u obras a intervenir.',
          'Cumplir las recomendaciones técnicas de preparación y los tiempos de reingreso indicados antes y después del servicio.',
          'Informar previamente condiciones particulares del espacio (personas sensibles, mascotas, alimentos expuestos, humedad estructural o intervenciones de terceros).'
        ]
      },
      {
        title: 'Alcance y validez de las garantías',
        paragraphs: [
          'Las garantías escritas (incluyendo pólizas de 5, 10 o 15 años en tratamientos de zapatas) aplican exclusivamente bajo las condiciones técnicas y de mantenimiento estipuladas en el certificado oficial correspondiente.'
        ],
        bullets: [
          'No cubren reinfestaciones originadas por obras posteriores que rompan la barrera química tratada, humedad persistente no corregida o incumplimiento de recomendaciones técnicas.',
          'La mora o falta de pago deja en suspenso la vigencia de la garantía hasta su regularización.'
        ]
      },
      {
        title: 'Propiedad intelectual',
        paragraphs: [
          'Los textos, logotipos, documentos técnicos, certificados y elementos gráficos de este sitio son propiedad de AS-Teje Servicios SRL y están protegidos por la legislación vigente.'
        ]
      },
      {
        title: 'Legislación aplicable y jurisdicción',
        paragraphs: [
          'Estos términos se rigen por las leyes de la República Dominicana. Cualquier controversia se someterá a los tribunales competentes del Distrito Nacional.'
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
          Es posible que el enlace haya cambiado tras nuestra actualización del sitio. Puede volver al inicio o ir directamente a nuestros servicios y contacto.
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
    title: 'Página no encontrada (404) | AS Servicios',
    description: 'La página solicitada no existe. Explore los servicios de control de plagas y contacto de AS Servicios.',
    canonicalPath: '/404',
    activePage: '',
    basePrefix: '/',
    noindex: true,
    content
  });
}
