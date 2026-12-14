// Comportamiento global accesible para AS-Teje Servicios (sin JS inline, compatible con CSP estricta)

(function () {
  'use strict';

  // 1. Compatibilidad con enlaces antiguos basados en #hash en la raíz
  const isFile = window.location.protocol === 'file:';
  const LEGACY_HASH_ROUTES = {
    '#servicios': isFile ? 'servicios.html' : '/servicios',
    '#nosotros': isFile ? 'nosotros.html' : '/nosotros',
    '#cotizador': isFile ? 'cotizador.html' : '/cotizador',
    '#productos': isFile ? 'productos.html' : '/productos',
    '#blog': isFile ? 'blog.html' : '/blog',
    '#alquiler': isFile ? 'blog.html' : '/blog',
    '#certificados': isFile ? 'certificados.html' : '/certificados',
    '#contacto': isFile ? 'contacto.html' : '/contacto'
  };

  if (
    window.location.pathname === '/' ||
    window.location.pathname.endsWith('/index.html')
  ) {
    const hash = window.location.hash.toLowerCase();
    if (LEGACY_HASH_ROUTES[hash]) {
      window.location.replace(LEGACY_HASH_ROUTES[hash]);
      return;
    }
  }

  // 2. Menú móvil accesible (toggle, Escape, clic fuera y cambio de icono)
  const menuButton = document.getElementById('menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  if (menuButton && mobileMenu) {
    function setMenuOpen(isOpen) {
      mobileMenu.classList.toggle('hidden', !isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      if (iconOpen) iconOpen.classList.toggle('hidden', isOpen);
      if (iconClose) iconClose.classList.toggle('hidden', !isOpen);
    }

    menuButton.addEventListener('click', function () {
      const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
      setMenuOpen(!isCurrentlyOpen);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (mobileMenu.classList.contains('hidden')) return;
      const target = event.target;
      if (target instanceof Node && !mobileMenu.contains(target) && !menuButton.contains(target)) {
        setMenuOpen(false);
      }
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
  }
})();
