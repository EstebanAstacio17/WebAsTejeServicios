import { SITE, NAV_ITEMS, whatsappLink } from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { makeUrlHelper } from '../lib/urls.mjs';

export function renderHeader(activePage = 'home', basePrefix = '') {
  const u = makeUrlHelper(basePrefix);

  const desktopLinks = NAV_ITEMS.map((item) => {
    const isActive = activePage === item.id;
    return `<a href="${u.page(item.href)}" class="nav-link whitespace-nowrap"${isActive ? ' aria-current="page"' : ''}>${item.label}</a>`;
  }).join('\n          ');

  const mobileLinks = [
    { id: 'home', label: 'Inicio', href: '/' },
    ...NAV_ITEMS,
    { id: 'contacto', label: 'Contacto', href: '/contacto' }
  ]
    .map((item) => {
      const isActive = activePage === item.id;
      const cls = isActive
        ? 'flex items-center justify-between px-4 py-3 rounded-lg text-[15px] font-semibold text-brand-navy bg-blue-50/80'
        : 'flex items-center justify-between px-4 py-3 rounded-lg text-[15px] font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-navy transition';
      return `<a href="${u.page(item.href)}" class="${cls}"${isActive ? ' aria-current="page"' : ''}><span>${item.label}</span>${icon('arrowRight', 'w-4 h-4 text-slate-400')}</a>`;
    })
    .join('\n          ');

  const waQuick = whatsappLink(
    'Hola AS-Teje Servicios, deseo coordinar una inspección técnica o recibir más información.'
  );

  return `<header class="sticky top-0 z-50 site-header">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between gap-2 xl:gap-4 h-[76px]">
        <!-- Marca oficial -->
        <a href="${u.page('/')}" class="flex items-center gap-2.5 sm:gap-3 shrink-0 rounded-lg py-1 focus-visible:outline-none group" aria-label="${SITE.brandName} — Ir al inicio">
          <picture>
            <source srcset="${u.asset('imgs/logo-as-servicios.webp')}" type="image/webp">
            <img src="${u.asset('imgs/logo-as-servicios.png')}" alt="Logotipo de ${SITE.brandName}" width="360" height="211" class="h-9 sm:h-10 w-auto object-contain" decoding="async">
          </picture>
          <span class="flex flex-col leading-tight">
            <span class="font-display font-bold text-[15px] sm:text-base xl:text-lg tracking-tight text-brand-navy group-hover:text-brand-teal transition-colors whitespace-nowrap">AS-Teje Servicios</span>
            <span class="hidden sm:inline lg:hidden xl:inline text-[12px] font-medium text-brand-muted">Control de plagas y bioseguridad</span>
          </span>
        </a>

        <!-- Navegación de escritorio -->
        <nav aria-label="Navegación principal" class="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          ${desktopLinks}
        </nav>

        <!-- Acciones directas de escritorio -->
        <div class="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          <a href="${SITE.phoneHref}" class="hidden xl:inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-navy px-2.5 py-2 rounded-lg transition-colors whitespace-nowrap" aria-label="Llamar al ${SITE.phoneDisplay}">
            ${icon('phone', 'w-4 h-4 text-brand-teal')}
            <span>${SITE.phoneDisplay}</span>
          </a>
          <a href="${u.page('/contacto')}" class="btn-primary !min-h-[40px] !py-2 !px-3.5 xl:!px-4 !text-[13px] xl:!text-sm whitespace-nowrap">
            <span>Solicitar inspección</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
        </div>

        <!-- Acciones móviles (llamada en 1 toque + menú) -->
        <div class="flex lg:hidden items-center gap-2 shrink-0">
          <a href="${SITE.phoneHref}" class="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-brand-navy hover:bg-slate-50 transition-colors" aria-label="Llamar a ${SITE.brandName} al ${SITE.phoneDisplay}">
            ${icon('phone', 'w-5 h-5')}
          </a>
          <button type="button" id="menu-button" class="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="mobile-menu">
            <span id="menu-icon-open">${icon('menu', 'w-5 h-5')}</span>
            <span id="menu-icon-close" class="hidden">${icon('close', 'w-5 h-5')}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Menú móvil accesible con scroll seguro -->
    <div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-slate-200 shadow-lg max-h-[calc(100dvh-76px)] overflow-y-auto" aria-label="Menú móvil">
      <div class="max-w-7xl mx-auto px-4 py-4 space-y-1">
        ${mobileLinks}
        <div class="pt-4 mt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a href="${u.page('/contacto')}" class="btn-primary w-full text-center">
            <span>Solicitar inspección</span>
          </a>
          <a href="${waQuick}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp w-full text-center">
            ${socialIcon('whatsapp', 'w-4 h-4')}
            <span>WhatsApp ${SITE.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  </header>`;
}
