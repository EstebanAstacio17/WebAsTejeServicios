import { SITE, NAV_ITEMS, whatsappLink } from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { makeUrlHelper } from '../lib/urls.mjs';

export function renderFooter(basePrefix = '') {
  const u = makeUrlHelper(basePrefix);

  const waGeneral = whatsappLink(
    'Hola AS-Teje Servicios, deseo información o cotización sobre sus servicios de control de plagas.'
  );

  const navLinks = [
    { label: 'Inicio', href: '/' },
    ...NAV_ITEMS,
    { label: 'Contacto', href: '/contacto' }
  ]
    .map(
      (item) =>
        `<li><a href="${u.page(item.href)}" class="text-slate-300 hover:text-white transition-colors">${item.label}</a></li>`
    )
    .join('\n              ');

  return `<footer class="bg-brand-deep text-slate-300 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
        <!-- Identidad y credenciales -->
        <div class="sm:col-span-2 lg:col-span-4 space-y-4">
          <a href="${u.page('/')}" class="inline-flex items-center gap-3 text-white hover:opacity-90 transition-opacity">
            <picture>
              <source srcset="${u.asset('imgs/logo-as-servicios-blanco.webp')}" type="image/webp">
              <img src="${u.asset('imgs/logo-as-servicios-blanco.png')}" alt="Logotipo de ${SITE.brandName}" width="360" height="216" class="h-9 w-auto object-contain" loading="lazy" decoding="async">
            </picture>
            <span class="font-display font-bold text-lg tracking-tight text-white">AS-Teje Servicios</span>
          </a>

          <p class="text-sm text-slate-300 leading-relaxed max-w-sm">
            Prevención, control integral de plagas y tratamientos estructurales anti-termitas para empresas, obras civiles, terminales portuarias y hogares en República Dominicana.
          </p>

          <p class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            ${icon('leaf', 'w-4 h-4 shrink-0')}
            <span>${SITE.slogan}</span>
          </p>

          <div class="flex flex-wrap gap-2 pt-1">
            <span class="text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700 px-2.5 py-1 rounded-md">${SITE.mspLicense}</span>
            <span class="text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700 px-2.5 py-1 rounded-md">CIPF NIMF-15</span>
            <span class="text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700 px-2.5 py-1 rounded-md">DGII e-CF</span>
            <span class="text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700 px-2.5 py-1 rounded-md">DGCP</span>
          </div>

          <div class="flex items-center gap-2.5 pt-2">
            <a href="${waGeneral}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-emerald-500 hover:text-emerald-300 text-slate-300 flex items-center justify-center transition-colors" aria-label="WhatsApp oficial de AS-Teje Servicios">
              ${socialIcon('whatsapp', 'w-4 h-4')}
            </a>
            <a href="${SITE.social.instagram}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-sky-400 hover:text-white text-slate-300 flex items-center justify-center transition-colors" aria-label="Instagram ${SITE.social.instagramHandle}">
              ${socialIcon('instagram', 'w-4 h-4')}
            </a>
            <a href="${SITE.social.linkedin}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-sky-400 hover:text-white text-slate-300 flex items-center justify-center transition-colors" aria-label="LinkedIn de AS-Teje Servicios">
              ${socialIcon('linkedin', 'w-4 h-4')}
            </a>
          </div>
        </div>

        <!-- Navegación -->
        <div class="lg:col-span-2">
          <h3 class="text-xs uppercase tracking-wider font-semibold text-sky-300 mb-4">Navegación</h3>
          <ul class="space-y-2.5 text-sm">
            ${navLinks}
          </ul>
        </div>

        <!-- Especialidades -->
        <div class="lg:col-span-3">
          <h3 class="text-xs uppercase tracking-wider font-semibold text-sky-300 mb-4">Especialidades</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="${u.page('/servicios#construccion')}" class="text-slate-300 hover:text-white transition-colors">Barrera pre-vaciado en zapatas</a></li>
            <li><a href="${u.page('/servicios#portuario')}" class="text-slate-300 hover:text-white transition-colors">Fumigación portuaria NIMF-15</a></li>
            <li><a href="${u.page('/servicios#industrial')}" class="text-slate-300 hover:text-white transition-colors">Manejo Integrado de Plagas (MIP)</a></li>
            <li><a href="${u.page('/servicios#corporativo-residencial')}" class="text-slate-300 hover:text-white transition-colors">Control corporativo y residencial</a></li>
            <li><a href="${u.page('/blog/tratamiento-zapatas-termitas')}" class="text-slate-300 hover:text-white transition-colors">Guía: zapatas, carcoma y termitas</a></li>
          </ul>
        </div>

        <!-- Contacto directo -->
        <div class="lg:col-span-3">
          <h3 class="text-xs uppercase tracking-wider font-semibold text-sky-300 mb-4">Contacto directo</h3>
          <ul class="space-y-3.5 text-sm">
            <li class="flex items-start gap-2.5">
              ${icon('mapPin', 'w-4 h-4 text-sky-300 shrink-0 mt-1')}
              <a href="${SITE.mapsUrl}" target="_blank" rel="noopener noreferrer" class="text-slate-300 hover:text-white transition-colors leading-relaxed">
                ${SITE.address}
              </a>
            </li>
            <li class="flex items-center gap-2.5">
              ${icon('phone', 'w-4 h-4 text-emerald-300 shrink-0')}
              <a href="${SITE.phoneHref}" class="text-white font-semibold hover:text-emerald-300 transition-colors">
                ${SITE.phoneDisplay}
              </a>
            </li>
            <li class="flex items-center gap-2.5">
              ${icon('mail', 'w-4 h-4 text-sky-300 shrink-0')}
              <a href="mailto:${SITE.email}" class="text-slate-300 hover:text-white transition-colors break-all">
                ${SITE.email}
              </a>
            </li>
            <li class="flex items-start gap-2.5">
              ${icon('clock', 'w-4 h-4 text-slate-400 shrink-0 mt-1')}
              <span class="text-xs text-slate-300 leading-relaxed">
                ${SITE.hours.weekdaysLabel}: ${SITE.hours.weekdaysTime}<br>
                ${SITE.hours.saturdayLabel}: ${SITE.hours.saturdayTime}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Barra legal inferior (alto contraste legible) -->
      <div class="pt-8 pb-8 sm:pb-0 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
        <p class="text-center md:text-left">
          &copy; ${SITE.copyrightYear} ${SITE.legalName} · RNC ${SITE.rnc}. Todos los derechos reservados.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href="${u.page('/privacidad')}" class="hover:text-white transition-colors underline-offset-4 hover:underline">Política de privacidad</a>
          <span class="text-slate-600" aria-hidden="true">·</span>
          <a href="${u.page('/terminos')}" class="hover:text-white transition-colors underline-offset-4 hover:underline">Términos del servicio</a>
          <span class="text-slate-600" aria-hidden="true">·</span>
          <span>Desarrollado por <a href="${SITE.poweredBy.url}" target="_blank" rel="noopener noreferrer" class="text-sky-300 hover:text-white font-semibold transition-colors">${SITE.poweredBy.name}</a></span>
        </div>
      </div>
    </div>
  </footer>

  <!-- Acceso directo discreto de WhatsApp (sin parpadeos ni distracciones) -->
  <aside aria-label="Contacto rápido por WhatsApp" class="floating-wa no-print">
    <a href="${waGeneral}" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp a ${SITE.brandName}" class="inline-flex items-center gap-2 bg-brand-eco hover:bg-brand-eco-hover text-white h-11 px-3.5 sm:px-4 rounded-full shadow-lg border border-emerald-700/30 transition-colors">
      ${socialIcon('whatsapp', 'w-4 h-4 shrink-0')}
      <span class="hidden sm:inline text-[13px] font-semibold tracking-tight">WhatsApp</span>
    </a>
  </aside>`;
}
