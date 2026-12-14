import { SITE, PRODUCTS, whatsappLink } from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema, buildBreadcrumbSchema } from '../layouts/base.mjs';

export function renderProductosPage() {
  const waBulk = whatsappLink(
    'Hola AS Servicios, deseo solicitar cotización corporativa / por volumen de equipos o insumos de bioseguridad.'
  );

  const cardsHtml = PRODUCTS.map(
    (prod) => `
      <article class="surface-card-interactive p-6 sm:p-7 flex flex-col justify-between min-w-0">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <span class="text-xs font-semibold text-brand-teal bg-brand-teal-soft border border-cyan-900/10 px-2.5 py-1 rounded-md">
              ${prod.category}
            </span>
            <div class="w-9 h-9 rounded-lg bg-slate-100 text-brand-navy flex items-center justify-center shrink-0">
              ${icon(prod.icon, 'w-4 h-4')}
            </div>
          </div>

          <h2 class="heading-card text-brand-ink mb-2.5">${prod.title}</h2>
          <p class="text-sm text-brand-slate leading-relaxed mb-5">${prod.desc}</p>

          <ul class="space-y-2 text-xs sm:text-sm text-slate-700 mb-6">
            ${prod.specs
              .map(
                (spec) => `
              <li class="flex items-start gap-2">
                <span class="text-brand-eco mt-0.5 shrink-0">${icon('check', 'w-4 h-4')}</span>
                <span>${spec}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>

        <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
          <a href="${whatsappLink(prod.waText)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp w-full !min-h-[42px] !py-2 !text-sm">
            ${socialIcon('whatsapp', 'w-4 h-4')}
            <span>Consultar disponibilidad</span>
          </a>
        </div>
      </article>`
  ).join('');

  const content = `
    <!-- Encabezado -->
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Productos y equipos</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Suministros profesionales · Facturación e-CF</div>
          <h1 class="heading-page text-brand-ink">Equipos e insumos de control de plagas y EPP</h1>
          <p class="lead-copy mt-4">
            Suministramos equipamiento industrial, estaciones de monitoreo y elementos de protección personal probados en nuestras propias operaciones, con entrega coordinada en Santo Domingo y envíos a todo el país.
          </p>
        </div>
      </div>
    </section>

    <!-- Catálogo -->
    <section class="bg-white py-14 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${cardsHtml}
        </div>
      </div>
    </section>

    <!-- Garantías de suministro -->
    <section class="bg-surface py-14 sm:py-16 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="surface-card p-6 flex items-start gap-4 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-brand-teal-soft text-brand-teal flex items-center justify-center shrink-0">
              ${icon('truck', 'w-5 h-5')}
            </div>
            <div>
              <h2 class="font-display font-bold text-base text-brand-ink">Entrega a nivel nacional</h2>
              <p class="text-sm text-brand-slate mt-1 leading-relaxed">Despacho coordinado en el Gran Santo Domingo y envíos seguros hacia el interior.</p>
            </div>
          </div>

          <div class="surface-card p-6 flex items-start gap-4 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-brand-eco-soft text-brand-eco flex items-center justify-center shrink-0">
              ${icon('shieldCheck', 'w-5 h-5')}
            </div>
            <div>
              <h2 class="font-display font-bold text-base text-brand-ink">Calidad probada en campo</h2>
              <p class="text-sm text-brand-slate mt-1 leading-relaxed">Equipos seleccionados por su durabilidad y compatibilidad con auditorías BPM.</p>
            </div>
          </div>

          <div class="surface-card p-6 flex items-start gap-4 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-blue-50 text-brand-navy flex items-center justify-center shrink-0">
              ${icon('receipt', 'w-5 h-5')}
            </div>
            <div>
              <h2 class="font-display font-bold text-base text-brand-ink">Facturación formal e-CF</h2>
              <p class="text-sm text-brand-slate mt-1 leading-relaxed">Comprobantes fiscales electrónicos válidos ante la DGII y cotizaciones por volumen.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA mayorista -->
    <section class="bg-white py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="arch-dark-band rounded-2xl px-6 py-10 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="max-w-2xl min-w-0">
            <h2 class="heading-section !text-white">¿Requiere un pedido por volumen o compra institucional?</h2>
            <p class="text-slate-300 text-[15px] mt-2.5 leading-relaxed">
              Preparamos propuestas corporativas para constructoras, condominios, zonas francas e instituciones públicas (RNP activo).
            </p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href="/contacto?servicio=Venta%20de%20Insumos%20y%20Equipos" class="btn-on-dark">
              <span>Solicitar cotización formal</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </a>
            <a href="${waBulk}" target="_blank" rel="noopener noreferrer" class="btn-ghost-dark">
              ${socialIcon('whatsapp', 'w-4 h-4 text-emerald-300')}
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Equipos, estaciones cebaderas y suministros EPP | AS Servicios',
    description:
      'Catálogo de equipos de fumigación ULV, fumigadoras estacionarias, estaciones cebaderas inviolables y EPP certificado con facturación electrónica DGII en RD.',
    canonicalPath: '/productos',
    activePage: 'productos',
    schemaGraph: [
      buildBusinessSchema(),
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Productos', path: '/productos' }
      ])
    ],
    content
  });
}
