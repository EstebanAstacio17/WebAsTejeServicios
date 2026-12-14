import { SITE, SERVICES, PROCESS_STEPS, whatsappLink } from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema, buildBreadcrumbSchema } from '../layouts/base.mjs';

export function renderServiciosPage() {
  const waConsult = whatsappLink(
    'Hola AS Servicios, deseo coordinar una inspección técnica y recibir una propuesta formal.'
  );

  const jumpLinks = SERVICES.map(
    (s) =>
      `<a href="#${s.id}" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:border-brand-navy hover:text-brand-navy transition-colors">${icon(s.icon, 'w-4 h-4 text-brand-teal')}<span>${s.tag}</span></a>`
  ).join('');

  const serviceBlocks = SERVICES.map(
    (svc, idx) => `
      <article id="${svc.id}" class="scroll-mt-24 surface-card p-6 sm:p-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 min-w-0">
            <div class="flex flex-wrap items-center gap-3 mb-4">
              <span class="text-xs font-mono font-semibold text-brand-muted">0${idx + 1}</span>
              <span class="text-xs font-semibold uppercase tracking-wider text-brand-teal">${svc.tag}</span>
              <span class="text-xs font-semibold text-brand-eco bg-brand-eco-soft border border-emerald-900/10 px-2.5 py-0.5 rounded-md">${svc.badge}</span>
            </div>

            <h2 class="heading-section text-brand-ink mb-4">${svc.title}</h2>
            <p class="text-[15px] sm:text-base text-brand-slate leading-relaxed mb-6">${svc.fullDesc}</p>

            <div class="text-sm text-brand-muted">
              <span class="font-semibold text-brand-ink">Dirigido a:</span> ${svc.audience}.
            </div>
          </div>

          <div class="lg:col-span-5 bg-surface rounded-xl border border-slate-200/80 p-6 min-w-0">
            <h3 class="text-xs font-semibold uppercase tracking-wider text-brand-navy mb-4">Alcance técnico incluido</h3>
            <ul class="space-y-3 text-sm text-slate-700 mb-6">
              ${svc.bullets
                .map(
                  (b) => `
                <li class="flex items-start gap-2.5">
                  <span class="text-brand-eco mt-0.5 shrink-0">${icon('check', 'w-4 h-4')}</span>
                  <span class="leading-relaxed">${b}</span>
                </li>`
                )
                .join('')}
            </ul>
            <a href="${svc.ctaHref}" class="btn-primary w-full">
              <span>${svc.ctaLabel}</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </a>
          </div>
        </div>
      </article>`
  ).join('');

  const processHtml = PROCESS_STEPS.map(
    (step) => `
      <div class="surface-card p-6 min-w-0">
        <div class="text-sm font-mono font-semibold text-brand-teal mb-2">${step.step}</div>
        <h3 class="font-display font-bold text-base text-brand-ink mb-2">${step.title}</h3>
        <p class="text-sm text-brand-slate leading-relaxed">${step.desc}</p>
      </div>`
  ).join('');

  const content = `
    <!-- Encabezado de Servicios -->
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Servicios</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Portafolio técnico · Empresas y hogares</div>
          <h1 class="heading-page text-brand-ink">
            Servicios especializados de control de plagas y bioseguridad
          </h1>
          <p class="lead-copy mt-4">
            Intervenciones preventivas y correctivas ejecutadas por personal capacitado bajo licencia MSP #084, con formulaciones autorizadas, trazabilidad documental y facturación electrónica DGII.
          </p>
        </div>

        <div class="mt-8 flex flex-wrap gap-2.5">
          ${jumpLinks}
        </div>
      </div>
    </section>

    <!-- Detalle por vertical -->
    <section class="bg-white py-14 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        ${serviceBlocks}
      </div>
    </section>

    <!-- Metodología de ejecución -->
    <section class="bg-surface py-16 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="eyebrow mb-2">Estándar de ejecución</div>
          <h2 class="heading-section text-brand-ink">Protocolo operativo en 4 fases</h2>
          <p class="text-[15px] text-brand-slate mt-2.5 leading-relaxed">
            Cada servicio se planifica y documenta para cumplir requisitos de constructoras, auditores sanitarios y clientes residenciales exigentes.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${processHtml}
        </div>

        <div class="mt-8 surface-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div class="flex items-start gap-3.5 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-brand-eco-soft text-brand-eco flex items-center justify-center shrink-0">
              ${icon('shieldCheck', 'w-5 h-5')}
            </div>
            <div>
              <p class="font-display font-bold text-base text-brand-ink">¿Ya cuenta con un certificado emitido por AS Servicios?</p>
              <p class="text-sm text-brand-slate mt-0.5">Consulte o verifique el folio de su póliza de garantía directamente en nuestra sección oficial.</p>
            </div>
          </div>
          <a href="/certificados" class="btn-secondary shrink-0">
            <span>Ir a garantías</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
        </div>
      </div>
    </section>

    <!-- CTA final -->
    <section class="bg-white py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="arch-dark-band rounded-2xl px-6 py-10 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="max-w-2xl min-w-0">
            <h2 class="heading-section !text-white">¿Requiere una inspección in situ o propuesta formal?</h2>
            <p class="text-slate-300 text-[15px] mt-2.5 leading-relaxed">
              Coordinamos una evaluación técnica en sus instalaciones u obra para definir el protocolo adecuado y emitir cotización formal con crédito fiscal e-CF.
            </p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href="/contacto" class="btn-on-dark">
              <span>Solicitar inspección</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </a>
            <a href="${waConsult}" target="_blank" rel="noopener noreferrer" class="btn-ghost-dark">
              ${socialIcon('whatsapp', 'w-4 h-4 text-emerald-300')}
              <span>WhatsApp directo</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;

  const offerCatalogSchema = {
    '@type': 'Service',
    provider: { '@id': `${SITE.domain}/#business` },
    serviceType: 'Control de plagas, protección anti-termitas y bioseguridad',
    areaServed: 'República Dominicana',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de AS Servicios',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.shortDesc
        }
      }))
    }
  };

  return renderLayout({
    title: 'Servicios de control de plagas, zapatas anti-termitas y NIMF-15 | AS Servicios',
    description:
      'Barrera química pre-vaciado en zapatas (garantía 5 a 15 años), fumigación portuaria NIMF-15, Manejo Integrado de Plagas (MIP) y control corporativo y residencial en RD.',
    canonicalPath: '/servicios',
    activePage: 'servicios',
    schemaGraph: [
      buildBusinessSchema(),
      offerCatalogSchema,
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' }
      ])
    ],
    content
  });
}
