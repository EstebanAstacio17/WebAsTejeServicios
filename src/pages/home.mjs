import {
  SITE,
  CREDENTIALS,
  CLIENTS,
  SERVICES,
  PROCESS_STEPS,
  FAQS,
  whatsappLink
} from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema } from '../layouts/base.mjs';

export function renderHomePage() {
  const waHero = whatsappLink(
    'Hola AS-Teje Servicios, deseo coordinar una inspección técnica o recibir una cotización.'
  );

  const credentialsHtml = CREDENTIALS.map(
    (c) => `
      <div class="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200/90 min-w-0">
        <div class="w-10 h-10 rounded-lg bg-brand-teal-soft text-brand-teal flex items-center justify-center shrink-0">
          ${icon(c.icon, 'w-5 h-5')}
        </div>
        <div class="min-w-0">
          <div class="text-xs font-semibold uppercase tracking-wider text-brand-teal">${c.code}</div>
          <div class="font-display font-bold text-[15px] text-brand-ink mt-0.5">${c.title}</div>
          <p class="text-xs text-brand-muted mt-1 leading-relaxed">${c.detail}</p>
        </div>
      </div>`
  ).join('');

  const clientsHtml = CLIENTS.map(
    (client) => `
      <a href="${client.url}" target="_blank" rel="noopener noreferrer" class="group flex flex-col items-center justify-center p-5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-sm transition text-center min-w-0">
        <div class="h-14 w-full flex items-center justify-center mb-3">
          <picture>
            <source srcset="${client.logoWebp}" type="image/webp">
            <img src="${client.logoFallback}" alt="Logotipo de ${client.name}" width="240" height="120" class="max-h-12 max-w-[140px] w-auto h-auto object-contain grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition duration-200" loading="lazy" decoding="async">
          </picture>
        </div>
        <span class="text-xs font-semibold text-slate-800 leading-tight">${client.name}</span>
        <span class="text-[12px] text-brand-muted mt-0.5 leading-tight">${client.sector}</span>
      </a>`
  ).join('');

  const servicesHtml = SERVICES.map(
    (svc) => `
      <article class="surface-card-interactive p-6 sm:p-8 flex flex-col justify-between min-w-0">
        <div>
          <div class="flex items-start justify-between gap-4 mb-5">
            <div class="w-11 h-11 rounded-lg bg-brand-teal-soft text-brand-navy flex items-center justify-center shrink-0">
              ${icon(svc.icon, 'w-5 h-5')}
            </div>
            <span class="text-xs font-semibold text-brand-teal bg-brand-teal-soft border border-cyan-900/10 px-3 py-1 rounded-md">
              ${svc.badge}
            </span>
          </div>

          <p class="text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1.5">${svc.tag}</p>
          <h3 class="heading-card text-brand-ink mb-3">${svc.title}</h3>
          <p class="text-[15px] text-brand-slate leading-relaxed mb-5">${svc.shortDesc}</p>

          <ul class="space-y-2.5 text-sm text-slate-700 mb-6">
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
        </div>

        <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <a href="/servicios#${svc.id}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-teal transition-colors">
            <span>Ver detalles del servicio</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
          <a href="${svc.ctaHref}" class="text-sm font-semibold text-brand-teal hover:text-brand-teal-hover transition-colors">
            ${svc.ctaLabel}
          </a>
        </div>
      </article>`
  ).join('');

  const processHtml = PROCESS_STEPS.map(
    (step) => `
      <div class="pt-5 border-t-2 border-brand-navy/20 hover:border-brand-teal transition-colors min-w-0">
        <div class="text-sm font-semibold text-brand-teal font-mono mb-2">${step.step}</div>
        <h3 class="font-display font-bold text-base text-brand-ink mb-2">${step.title}</h3>
        <p class="text-sm text-brand-slate leading-relaxed">${step.desc}</p>
      </div>`
  ).join('');

  const faqHtml = FAQS.map(
    (item, idx) => `
      <details class="faq-item surface-card overflow-hidden"${idx === 0 ? ' open' : ''}>
        <summary class="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left font-display font-semibold text-[15px] sm:text-base text-brand-ink hover:bg-slate-50/80 transition-colors">
          <span>${item.q}</span>
          <span class="faq-chevron text-brand-muted shrink-0">${icon('chevronDown', 'w-5 h-5')}</span>
        </summary>
        <div class="px-5 sm:px-6 pb-5 pt-1 text-[15px] text-brand-slate leading-relaxed border-t border-slate-100">
          ${item.a}
        </div>
      </details>`
  ).join('');

  const content = `
    <!-- 1. HERO EDITORIAL MINIMALISTA -->
    <section class="bg-white border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-7 min-w-0">
            <div class="eyebrow mb-4">
              <span class="w-5 h-[2px] bg-brand-teal rounded-full" aria-hidden="true"></span>
              <span>Control de plagas y bioseguridad · República Dominicana</span>
            </div>

            <h1 class="heading-hero text-brand-ink max-w-2xl">
              Control de plagas certificado y protección de estructuras contra termitas
            </h1>

            <p class="lead-copy mt-5 max-w-2xl">
              En AS-Teje Servicios protegemos obras en construcción, terminales portuarias, industrias, negocios y hogares con tratamientos preventivos en cimientos garantizados de 5 a 15 años, planes MIP y formulaciones aprobadas por Salud Pública.
            </p>

            <div class="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <a href="/contacto" class="btn-primary">
                <span>Solicitar inspección técnica</span>
                ${icon('arrowRight', 'w-4 h-4')}
              </a>
              <a href="/cotizador" class="btn-secondary">
                ${icon('calculator', 'w-4 h-4 text-brand-teal')}
                <span>Calcular estimado en línea</span>
              </a>
            </div>

            <div class="mt-7 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-slate">
              <a href="${SITE.phoneHref}" class="inline-flex items-center gap-2 font-semibold text-brand-ink hover:text-brand-navy transition-colors">
                ${icon('phone', 'w-4 h-4 text-brand-teal')}
                <span>${SITE.phoneDisplay}</span>
              </a>
              <a href="${waHero}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-semibold text-brand-eco hover:text-brand-eco-hover transition-colors">
                ${socialIcon('whatsapp', 'w-4 h-4')}
                <span>Escribir por WhatsApp</span>
              </a>
              <span class="inline-flex items-center gap-2 text-brand-muted text-xs sm:text-sm">
                ${icon('clock', 'w-4 h-4 text-slate-400')}
                <span>Respondemos en menos de 24 horas</span>
              </span>
            </div>
          </div>

          <div class="lg:col-span-5 min-w-0">
            <div class="surface-card overflow-hidden">
              <div class="bg-brand-deep text-white px-5 sm:px-6 py-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-wider text-sky-300">Respaldo comprobable</p>
                  <p class="font-display font-bold text-lg text-white mt-0.5">${SITE.legalName}</p>
                </div>
                <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-950/70 border border-emerald-700/50 px-2.5 py-1 rounded-md shrink-0">
                  ${icon('shieldCheck', 'w-3.5 h-3.5')}
                  <span>${SITE.mspLicense}</span>
                </span>
              </div>

              <div class="p-6 grid grid-cols-2 gap-5">
                <div class="min-w-0">
                  <div class="font-display font-bold text-2xl sm:text-3xl text-brand-navy">5–15 años</div>
                  <p class="text-xs sm:text-sm text-brand-slate mt-1 leading-snug">Garantía escrita en tratamientos pre-vaciado de zapatas.</p>
                </div>
                <div class="min-w-0">
                  <div class="font-display font-bold text-2xl sm:text-3xl text-brand-navy">0 ppm</div>
                  <p class="text-xs sm:text-sm text-brand-slate mt-1 leading-snug">Desgasificación medida en carga y contenedores.</p>
                </div>
                <div class="min-w-0 pt-4 border-t border-slate-100">
                  <div class="font-display font-bold text-2xl sm:text-3xl text-brand-navy">e-CF</div>
                  <p class="text-xs sm:text-sm text-brand-slate mt-1 leading-snug">Facturador Electrónico DGII (E31 / B01) y DGCP.</p>
                </div>
                <div class="min-w-0 pt-4 border-t border-slate-100">
                  <div class="font-display font-bold text-2xl sm:text-3xl text-brand-navy">24/7</div>
                  <p class="text-xs sm:text-sm text-brand-slate mt-1 leading-snug">Horarios nocturnos y portuarios programados.</p>
                </div>
              </div>

              <div class="px-6 py-4 bg-surface border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-brand-muted">
                <span class="inline-flex items-center gap-1.5 font-semibold text-brand-eco">
                  ${icon('leaf', 'w-4 h-4')}
                  <span>${SITE.slogan}</span>
                </span>
                <span>RNC ${SITE.rnc}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. ACREDITACIONES OFICIALES -->
    <section class="bg-surface border-b border-slate-200/80 py-10 sm:py-12" aria-label="Habilitaciones y certificaciones oficiales">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${credentialsHtml}
        </div>
      </div>
    </section>

    <!-- 3. CLIENTES Y ALIANZAS -->
    <section class="bg-white py-14 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="eyebrow mb-2">Clientes y alianzas</div>
          <h2 class="heading-section text-brand-ink">
            Empresas e instituciones con las que trabajamos
          </h2>
          <p class="text-[15px] text-brand-slate mt-2.5 leading-relaxed">
            Respaldamos proyectos de construcción, operaciones logísticas, condominios y centros educativos con seguimiento técnico y documentación formal.
          </p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          ${clientsHtml}
        </div>
      </div>
    </section>

    <!-- 4. SERVICIOS POR SECTOR -->
    <section class="bg-surface py-16 sm:py-24 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            <div class="eyebrow mb-2">Nuestros servicios</div>
            <h2 class="heading-section text-brand-ink">
              Protección a la medida de cada propiedad y sector
            </h2>
            <p class="text-[15px] sm:text-base text-brand-slate mt-3 leading-relaxed">
              Atendemos desde cimentaciones en obra negra y despachos marítimos de exportación hasta oficinas, colegios y viviendas que buscan tratamientos seguros y sin olor.
            </p>
          </div>
          <a href="/servicios" class="btn-secondary shrink-0 self-start md:self-auto">
            <span>Ver todos los servicios</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${servicesHtml}
        </div>

        <!-- Acceso directo a nuestra guía principal de obra y maderas -->
        <div class="mt-8 surface-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div class="min-w-0 max-w-3xl">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand-teal mb-1.5">Guía recomendada para constructoras y propietarios</p>
            <h3 class="heading-card text-brand-ink">
              Prevención en cimientos, zapatas y estructuras contra termitas y carcoma
            </h3>
            <p class="text-sm text-brand-slate mt-1.5 leading-relaxed">
              Explicamos cómo diferenciar cada plaga, qué buenas prácticas funcionan en República Dominicana y qué sistemas modernos (como tuberías de recarga y estaciones de monitoreo) facilitan el mantenimiento futuro sin romper pisos.
            </p>
          </div>
          <a href="/blog/tratamiento-zapatas-termitas" class="btn-secondary shrink-0 self-start lg:self-auto">
            <span>Leer guía completa</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
        </div>
      </div>
    </section>

    <!-- 5. CÓMO TRABAJAMOS -->
    <section class="bg-white py-16 sm:py-24 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-12">
          <div class="eyebrow mb-2">Cómo trabajamos</div>
          <h2 class="heading-section text-brand-ink">
            Cuatro pasos claros desde la inspección hasta la garantía
          </h2>
          <p class="text-[15px] sm:text-base text-brand-slate mt-3 leading-relaxed">
            Sin improvisaciones: evaluamos el espacio, acordamos un plan transparente, aplicamos con cuidado y le entregamos su respaldo por escrito.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          ${processHtml}
        </div>
      </div>
    </section>

    <!-- 6. VERIFICACIÓN DE GARANTÍAS -->
    <section class="bg-surface py-14 sm:py-16 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="surface-card p-6 sm:p-8 lg:p-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div class="lg:col-span-7 min-w-0">
              <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-eco mb-2">
                ${icon('shieldCheck', 'w-4 h-4')}
                <span>Respaldo documental</span>
              </div>
              <h2 class="heading-section text-brand-ink">
                Verifique su certificado de garantía
              </h2>
              <p class="text-[15px] text-brand-slate mt-2.5 leading-relaxed">
                Cada tratamiento de zapatas, fumigación NIMF-15 o plan MIP lleva un folio único para respaldar desembolsos fiduciarios, auditorías o ventas de inmuebles, cuidando siempre la privacidad de sus datos conforme a la Ley 172-13.
              </p>
            </div>

            <div class="lg:col-span-5 min-w-0">
              <form action="/certificados" method="GET" class="flex flex-col sm:flex-row gap-3">
                <label for="home-folio" class="sr-only">Número de folio del certificado</label>
                <input type="text" id="home-folio" name="folio" placeholder="Ej. AST-2026-0148" class="input-field flex-1" autocomplete="off">
                <button type="submit" class="btn-primary shrink-0">
                  <span>Consultar folio</span>
                </button>
              </form>
              <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-brand-muted">
                <span>¿Quiere ver cómo entregamos nuestros certificados?</span>
                <a href="/certificados?muestra=1" class="font-semibold text-brand-teal hover:underline">
                  Ver certificado de muestra
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. PREGUNTAS FRECUENTES -->
    <section class="bg-white py-16 sm:py-24 border-b border-slate-200/80" id="preguntas-frecuentes">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-10">
          <div class="eyebrow mb-2">Dudas comunes</div>
          <h2 class="heading-section text-brand-ink">Preguntas frecuentes</h2>
          <p class="text-[15px] text-brand-slate mt-2.5 leading-relaxed">
            Respuestas directas sobre tratamientos en obra, seguridad para personas y mascotas, diferencia entre termita y carcoma y facturación formal.
          </p>
        </div>

        <div class="space-y-3">
          ${faqHtml}
        </div>
      </div>
    </section>

    <!-- 8. BLOQUE FINAL DE CONTACTO -->
    <section class="bg-surface py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="arch-dark-band rounded-2xl px-6 py-10 sm:p-12 lg:p-16 text-white border border-slate-800">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7 min-w-0">
              <p class="text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-3">
                Atención en Santo Domingo y todo el país
              </p>
              <h2 class="heading-section !text-white">
                ¿Tiene una obra en marcha o necesita controlar una plaga en su negocio u hogar?
              </h2>
              <p class="text-slate-300 text-[15px] sm:text-base mt-3 leading-relaxed max-w-2xl">
                Coordine una inspección técnica con nuestro equipo y reciba una propuesta clara con comprobante fiscal electrónico (e-CF).
              </p>
            </div>

            <div class="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <a href="/contacto" class="btn-on-dark">
                <span>Solicitar inspección</span>
                ${icon('arrowRight', 'w-4 h-4')}
              </a>
              <a href="${waHero}" target="_blank" rel="noopener noreferrer" class="btn-ghost-dark">
                ${socialIcon('whatsapp', 'w-4 h-4 text-emerald-300')}
                <span>WhatsApp ${SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const faqSchema = {
    '@type': 'FAQPage',
    '@id': `${SITE.domain}/#faq`,
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  return renderLayout({
    title: 'AS-Teje Servicios | Control de plagas certificado y protección anti-termitas en RD',
    description:
      'En AS-Teje Servicios protegemos obras en construcción, puertos, industrias y hogares en República Dominicana: barrera pre-vaciado en zapatas (5 a 15 años), curado de carcoma, NIMF-15 y MIP.',
    canonicalPath: '/',
    activePage: 'home',
    schemaGraph: [buildBusinessSchema(), faqSchema],
    content
  });
}
