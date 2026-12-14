import { SITE } from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema, buildBreadcrumbSchema } from '../layouts/base.mjs';

export function renderCotizadorPage() {
  const content = `
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Cotizador en línea</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Estimado rápido · Pesos dominicanos (RD$)</div>
          <h1 class="heading-page text-brand-ink">Cotizador en línea</h1>
          <p class="lead-copy mt-4">
            Calcule un rango aproximado según el servicio y el metraje de su propiedad u obra. Al terminar puede enviarnos estos datos por formulario o WhatsApp para coordinar la visita y confirmar su propuesta formal.
          </p>
        </div>
      </div>
    </section>

    <section class="bg-white py-14 sm:py-20 pb-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div class="lg:col-span-7 surface-card p-6 sm:p-8 min-w-0">
            <form id="cotizador-form" class="space-y-6" novalidate>
              <div>
                <label for="servicio-tipo" class="block text-sm font-semibold text-brand-ink mb-2">
                  1. ¿Qué servicio necesita?
                </label>
                <div class="relative">
                  <select id="servicio-tipo" name="servicio-tipo" class="input-field appearance-none pr-10">
                    <option value="general">Control general de plagas (oficinas, locales, hogares)</option>
                    <option value="termitas">Tratamiento anti-termitas en zapatas y suelos (pre-vaciado)</option>
                    <option value="especial">Desinfección y nebulización ULV en frío</option>
                    <option value="maritimo">Fumigación portuaria NIMF-15 y desgasificación</option>
                  </select>
                  <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
                    ${icon('chevronDown', 'w-4 h-4')}
                  </span>
                </div>
              </div>

              <div>
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label for="area" class="block text-sm font-semibold text-brand-ink">
                    2. Área aproximada (en metros cuadrados m²)
                  </label>
                  <span class="text-xs text-brand-muted font-medium">Desde 50 m²</span>
                </div>
                <input type="number" id="area" name="area" min="50" max="50000" step="10" value="250" placeholder="Ej. 500" class="input-field font-semibold" inputmode="numeric">

                <div class="flex flex-wrap items-center gap-2 mt-3">
                  <span class="text-xs text-brand-muted">Tamaños comunes:</span>
                  <button type="button" data-area-preset="150" class="area-preset text-xs font-medium bg-slate-100 hover:bg-blue-50 hover:text-brand-navy text-slate-700 px-3 py-1.5 rounded-md border border-slate-200/80 transition cursor-pointer">
                    150 m² · Oficina / Casa
                  </button>
                  <button type="button" data-area-preset="600" class="area-preset text-xs font-medium bg-slate-100 hover:bg-blue-50 hover:text-brand-navy text-slate-700 px-3 py-1.5 rounded-md border border-slate-200/80 transition cursor-pointer">
                    600 m² · Nave / Obra
                  </button>
                  <button type="button" data-area-preset="1850" class="area-preset text-xs font-medium bg-slate-100 hover:bg-blue-50 hover:text-brand-navy text-slate-700 px-3 py-1.5 rounded-md border border-slate-200/80 transition cursor-pointer">
                    1,850 m² · Torre / Zapata
                  </button>
                </div>

                <div id="cotizador-error" role="alert" class="hidden mt-3 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5">
                  <span class="shrink-0 mt-0.5">${icon('alertCircle', 'w-4 h-4')}</span>
                  <span>Ingrese un área entre 50 m² y 50,000 m² para calcular su estimado.</span>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label for="frecuencia" class="block text-sm font-semibold text-brand-ink mb-2">
                    3. Frecuencia
                  </label>
                  <div class="relative">
                    <select id="frecuencia" name="frecuencia" class="input-field appearance-none pr-10">
                      <option value="unica">Visita única / puntual</option>
                      <option value="mensual">Plan mensual</option>
                      <option value="trimestral">Plan trimestral</option>
                      <option value="anual">Contrato anual</option>
                    </select>
                    <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
                      ${icon('chevronDown', 'w-4 h-4')}
                    </span>
                  </div>
                </div>

                <div>
                  <label for="tipo-cliente" class="block text-sm font-semibold text-brand-ink mb-2">
                    4. Tipo de inmueble
                  </label>
                  <div class="relative">
                    <select id="tipo-cliente" name="tipo-cliente" class="input-field appearance-none pr-10">
                      <option value="general">Empresa o comercio</option>
                      <option value="construccion">Obra en construcción</option>
                      <option value="naviera">Naviera o terminal portuaria</option>
                      <option value="educacion">Colegio o centro educativo</option>
                      <option value="residencial">Casa o condominio</option>
                    </select>
                    <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
                      ${icon('chevronDown', 'w-4 h-4')}
                    </span>
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div class="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
            <div id="resultado-cotizador" class="arch-dark-band text-white rounded-2xl p-6 sm:p-8 border border-slate-800">
              <div class="flex items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <span class="text-xs font-semibold uppercase tracking-wider text-sky-300">Rango estimado orientativo</span>
                <span class="text-xs font-medium text-emerald-300 bg-emerald-950/70 border border-emerald-700/50 px-2.5 py-0.5 rounded-md">
                  Sujeto a visita
                </span>
              </div>

              <div class="py-5">
                <p id="cotizacion-rango" class="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  RD$ 18,000 – RD$ 22,000
                </p>
                <p id="cotizacion-resumen" class="text-xs text-slate-300 mt-2 leading-relaxed">
                  Referencia para 250 m² · Visita única / puntual
                </p>
              </div>

              <div class="py-4 border-y border-slate-800 space-y-2 text-xs text-slate-300">
                <div class="flex items-start gap-2">
                  <span class="text-emerald-300 mt-0.5 shrink-0">${icon('check', 'w-3.5 h-3.5')}</span>
                  <span>Productos con registro del Ministerio de Salud Pública.</span>
                </div>
                <div class="flex items-start gap-2">
                  <span class="text-emerald-300 mt-0.5 shrink-0">${icon('check', 'w-3.5 h-3.5')}</span>
                  <span>Técnicos capacitados con equipo de protección personal (EPP).</span>
                </div>
                <div class="flex items-start gap-2">
                  <span class="text-emerald-300 mt-0.5 shrink-0">${icon('check', 'w-3.5 h-3.5')}</span>
                  <span>Certificado oficial y comprobante fiscal electrónico (e-CF).</span>
                </div>
              </div>

              <div class="pt-6 space-y-3">
                <a id="cotizar-contacto-btn" href="/contacto" class="btn-on-dark w-full">
                  <span>Solicitar cotización formal</span>
                  ${icon('arrowRight', 'w-4 h-4')}
                </a>
                <a id="cotizar-whatsapp-btn" href="${SITE.whatsappBase}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp w-full">
                  ${socialIcon('whatsapp', 'w-4 h-4')}
                  <span>Enviar estimado por WhatsApp</span>
                </a>
              </div>

              <p class="text-[12px] text-slate-400 mt-4 leading-relaxed">
                Confirmamos el monto definitivo tras verificar el acceso, el estado del terreno o inmueble y el nivel de infestación. Consulte nuestros <a href="/terminos" class="text-sky-300 hover:underline">Términos de Servicio</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Cotizador en línea de control de plagas y anti-termitas | AS-Teje Servicios',
    description:
      'Calcule un rango aproximado en pesos dominicanos (RD$) para control de plagas, tratamiento preventivo de zapatas contra termitas y fumigación portuaria NIMF-15.',
    canonicalPath: '/cotizador',
    activePage: 'cotizador',
    scripts: ['/js/cotizador.js'],
    schemaGraph: [
      buildBusinessSchema(),
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Cotizador', path: '/cotizador' }
      ])
    ],
    content
  });
}
