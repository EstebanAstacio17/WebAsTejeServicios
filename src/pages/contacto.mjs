import { SITE, whatsappLink } from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema, buildBreadcrumbSchema } from '../layouts/base.mjs';

export function renderContactoPage() {
  const waDirect = whatsappLink(
    'Hola AS Servicios, deseo solicitar una inspección técnica o cotización.'
  );

  const content = `
    <!-- Encabezado -->
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Contacto</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Atención técnica y comercial · Respuesta &lt; 24 h</div>
          <h1 class="heading-page text-brand-ink">Contacto y coordinación de inspecciones</h1>
          <p class="lead-copy mt-4">
            Complete el formulario para solicitar una propuesta formal con crédito fiscal e-CF o comuníquese directamente por teléfono o WhatsApp con nuestro equipo.
          </p>
        </div>
      </div>
    </section>

    <!-- Formulario + Canales directos -->
    <section class="bg-white py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <!-- Columna izquierda: Formulario -->
          <div class="lg:col-span-7 surface-card p-6 sm:p-10 min-w-0">
            <h2 class="heading-section text-brand-ink">Solicitar asesoría o visita técnica</h2>
            <p class="text-sm text-brand-slate mt-1.5 mb-6">
              Los campos marcados con <span class="text-brand-navy font-semibold">*</span> son obligatorios.
            </p>

            <!-- Banner dinámico si el usuario llega desde el Cotizador -->
            <div id="cotizador-prefill-notice" class="hidden mb-6 p-4 rounded-xl bg-brand-teal-soft border border-cyan-900/15 text-sm text-brand-ink flex items-start justify-between gap-3">
              <div class="flex items-start gap-2.5 min-w-0">
                <span class="text-brand-teal shrink-0 mt-0.5">${icon('checkCircle', 'w-4 h-4')}</span>
                <span id="cotizador-prefill-text">Hemos cargado automáticamente los datos de su estimación del cotizador.</span>
              </div>
            </div>

            <form id="contacto-form" action="${SITE.formspreeAction}" method="POST" class="space-y-5" novalidate>
              <input type="hidden" name="_subject" value="Nueva solicitud web — AS Servicios">
              <input type="text" name="_gotcha" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true">

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="nombre" class="block text-sm font-semibold text-brand-ink mb-1.5">Nombre completo *</label>
                  <input type="text" id="nombre" name="Nombre Completo" required autocomplete="name" placeholder="Ej. Ing. Carlos Ramírez" class="input-field">
                </div>
                <div>
                  <label for="empresa" class="block text-sm font-semibold text-brand-ink mb-1.5">Empresa, proyecto o condominio</label>
                  <input type="text" id="empresa" name="Empresa/Institución" autocomplete="organization" placeholder="Opcional para clientes residenciales" class="input-field">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="email" class="block text-sm font-semibold text-brand-ink mb-1.5">Correo electrónico *</label>
                  <input type="email" id="email" name="_replyto" required autocomplete="email" placeholder="nombre@empresa.com" class="input-field">
                </div>
                <div>
                  <label for="telefono" class="block text-sm font-semibold text-brand-ink mb-1.5">Teléfono o WhatsApp *</label>
                  <input type="tel" id="telefono" name="Teléfono" required autocomplete="tel" placeholder="(809) 000-0000" class="input-field">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="servicio-interes" class="block text-sm font-semibold text-brand-ink mb-1.5">Servicio de interés *</label>
                  <div class="relative">
                    <select id="servicio-interes" name="Servicio de Interés" required class="input-field appearance-none pr-10">
                      <option value="">Seleccione una opción</option>
                      <option value="Protección Anti-Termitas Zapatas">Barrera anti-termitas en zapatas (5 a 15 años)</option>
                      <option value="Fumigación Marítima NIMF-15">Fumigación portuaria NIMF-15 y desgasificación</option>
                      <option value="Manejo Integrado de Plagas MIP">Manejo Integrado de Plagas (MIP / BPM / HACCP)</option>
                      <option value="Control de Plagas Comerciales y Residenciales">Control de plagas comercial o residencial</option>
                      <option value="Venta de Insumos y Equipos">Equipos e insumos profesionales (EPP / estaciones)</option>
                      <option value="Asesoría o Verificación Técnica">Asesoría técnica o verificación de garantía</option>
                      <option value="Otro">Otro requerimiento</option>
                    </select>
                    <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
                      ${icon('chevronDown', 'w-4 h-4')}
                    </span>
                  </div>
                </div>

                <div>
                  <label for="ubicacion" class="block text-sm font-semibold text-brand-ink mb-1.5">Ubicación de la obra o inmueble</label>
                  <input type="text" id="ubicacion" name="Ubicación del Proyecto" placeholder="Ciudad, sector o terminal portuaria" class="input-field">
                </div>
              </div>

              <div>
                <label for="mensaje" class="block text-sm font-semibold text-brand-ink mb-1.5">Detalles de su necesidad *</label>
                <textarea id="mensaje" name="Mensaje/Problema" rows="4" required placeholder="Indique área aproximada (m²), tipo de plaga, etapa de construcción o fecha estimada..." class="input-field"></textarea>
              </div>

              <div class="flex items-start gap-3 pt-1">
                <input type="checkbox" id="privacidad" name="Acepta Política de Privacidad" value="Sí (versión 2026)" required class="mt-1 w-4 h-4 rounded border-slate-300 text-brand-navy focus:ring-brand-teal shrink-0">
                <label for="privacidad" class="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  He leído y acepto la <a href="/privacidad" class="font-semibold text-brand-navy underline underline-offset-2 hover:text-brand-teal">Política de Privacidad</a> (Ley 172-13) para el tratamiento de mis datos de contacto.
                </label>
              </div>

              <button type="submit" id="contacto-submit" class="btn-primary w-full sm:w-auto">
                <span>Enviar solicitud</span>
                ${icon('arrowRight', 'w-4 h-4')}
              </button>

              <div id="contacto-feedback" class="hidden" role="status" aria-live="polite"></div>
            </form>

            <div class="mt-6 pt-5 border-t border-slate-100 flex items-start gap-2.5 text-xs text-brand-muted">
              <span class="text-brand-teal shrink-0 mt-0.5">${icon('lock', 'w-4 h-4')}</span>
              <span>Sus datos se utilizan exclusivamente para elaborar su cotización y coordinar la atención técnica solicitada.</span>
            </div>
          </div>

          <!-- Columna derecha: Canales directos y mapa -->
          <div class="lg:col-span-5 space-y-6 min-w-0">
            <div class="arch-dark-band text-white rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
              <div class="pb-5 border-b border-slate-800">
                <p class="text-xs font-semibold uppercase tracking-wider text-sky-300">Canales directos</p>
                <h2 class="font-display font-bold text-xl text-white mt-1">${SITE.brandName}</h2>
                <p class="text-xs text-slate-300 mt-1">${SITE.legalName} · RNC ${SITE.rnc}</p>
              </div>

              <ul class="space-y-4 text-sm">
                <li class="flex items-start gap-3">
                  <span class="w-9 h-9 rounded-lg bg-slate-800 text-emerald-300 flex items-center justify-center shrink-0">
                    ${icon('phone', 'w-4 h-4')}
                  </span>
                  <div class="min-w-0">
                    <span class="block text-xs text-slate-400">Teléfono y WhatsApp</span>
                    <a href="${SITE.phoneHref}" class="font-semibold text-white hover:text-emerald-300 transition-colors">${SITE.phoneDisplay}</a>
                  </div>
                </li>

                <li class="flex items-start gap-3">
                  <span class="w-9 h-9 rounded-lg bg-slate-800 text-sky-300 flex items-center justify-center shrink-0">
                    ${icon('mail', 'w-4 h-4')}
                  </span>
                  <div class="min-w-0">
                    <span class="block text-xs text-slate-400">Correo oficial</span>
                    <a href="mailto:${SITE.email}" class="font-semibold text-white hover:text-sky-300 transition-colors break-all">${SITE.email}</a>
                  </div>
                </li>

                <li class="flex items-start gap-3">
                  <span class="w-9 h-9 rounded-lg bg-slate-800 text-sky-300 flex items-center justify-center shrink-0">
                    ${icon('mapPin', 'w-4 h-4')}
                  </span>
                  <div class="min-w-0">
                    <span class="block text-xs text-slate-400">Oficina principal</span>
                    <a href="${SITE.mapsUrl}" target="_blank" rel="noopener noreferrer" class="text-slate-200 hover:text-white transition-colors leading-relaxed block">
                      ${SITE.address}
                    </a>
                  </div>
                </li>
              </ul>

              <div class="pt-5 border-t border-slate-800 space-y-2 text-xs">
                <h3 class="font-semibold uppercase tracking-wider text-emerald-300 mb-2">Horarios de atención</h3>
                <div class="flex justify-between gap-3 text-slate-300">
                  <span>${SITE.hours.weekdaysLabel}</span>
                  <span class="font-semibold text-white text-right">${SITE.hours.weekdaysTime}</span>
                </div>
                <div class="flex justify-between gap-3 text-slate-300">
                  <span>${SITE.hours.saturdayLabel}</span>
                  <span class="font-semibold text-white text-right">${SITE.hours.saturdayTime}</span>
                </div>
                <div class="flex justify-between gap-3 text-slate-300 pt-1">
                  <span>Operaciones portuarias y obra</span>
                  <span class="font-semibold text-sky-300 text-right">24/7 programado</span>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3 pt-1">
                <a href="${SITE.phoneHref}" class="btn-on-dark !min-h-[42px] !py-2 !text-sm">
                  ${icon('phone', 'w-4 h-4')}
                  <span>Llamar</span>
                </a>
                <a href="${waDirect}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp !min-h-[42px] !py-2 !text-sm">
                  ${socialIcon('whatsapp', 'w-4 h-4')}
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <!-- Mapa con título accesible -->
            <div class="surface-card overflow-hidden">
              <div class="h-56 bg-slate-100">
                <iframe
                  src="${SITE.mapsEmbed}"
                  title="Ubicación de AS Servicios en Autopista Duarte Km. 13, Los Peralejos, Santo Domingo"
                  width="600"
                  height="224"
                  class="w-full h-full border-0"
                  allowfullscreen
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade">
                </iframe>
              </div>
              <div class="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span class="font-medium text-brand-slate">${SITE.addressShort}</span>
                <a href="${SITE.mapsUrl}" target="_blank" rel="noopener noreferrer" class="font-semibold text-brand-teal hover:underline inline-flex items-center gap-1">
                  <span>Abrir en Google Maps</span>
                  ${icon('arrowUpRight', 'w-3.5 h-3.5')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Contacto y solicitud de inspección técnica | AS Servicios',
    description:
      'Comuníquese con AS Servicios al (809) 232-3518 o solicite una inspección técnica y cotización formal en Santo Domingo y toda República Dominicana.',
    canonicalPath: '/contacto',
    activePage: 'contacto',
    scripts: ['/js/contacto.js'],
    schemaGraph: [
      buildBusinessSchema(),
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Contacto', path: '/contacto' }
      ])
    ],
    content
  });
}
