import { SITE } from '../data/site.mjs';
import { renderHeader } from '../partials/header.mjs';
import { renderFooter } from '../partials/footer.mjs';
import { makeUrlHelper } from '../lib/urls.mjs';

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildBusinessSchema() {
  return {
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE.domain}/#business`,
    name: `${SITE.brandName} (${SITE.legalName})`,
    alternateName: [SITE.brandName, SITE.legalName],
    description:
      'Empresa dominicana especializada en tratamiento preventivo contra termitas y comején en zapatas con garantía escrita de 5 a 15 años, fumigación portuaria NIMF-15 y Manejo Integrado de Plagas (MIP) comercial y residencial.',
    url: SITE.domain,
    telephone: '+1-809-232-3518',
    email: SITE.email,
    priceRange: '$$',
    image: SITE.ogImage,
    logo: `${SITE.domain}/imgs/logo-as-servicios.png`,
    sameAs: [SITE.social.instagram, SITE.social.linkedin],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Autopista Duarte Km. 13, Los Peralejos',
      addressLocality: 'Santo Domingo',
      addressRegion: 'Distrito Nacional',
      postalCode: '10500',
      addressCountry: 'DO'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.50854,
      longitude: -69.97232
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Santo Domingo' },
      { '@type': 'AdministrativeArea', name: 'Distrito Nacional' },
      { '@type': 'AdministrativeArea', name: 'Santiago de los Caballeros' },
      { '@type': 'AdministrativeArea', name: 'Punta Cana / Bávaro' },
      { '@type': 'AdministrativeArea', name: 'La Romana' },
      { '@type': 'Country', name: 'República Dominicana' }
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '08:30',
        closes: '12:30'
      }
    ]
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE.domain}${item.path}`
    }))
  };
}

function rewriteRootRelativeMarkup(html, basePrefix) {
  if (basePrefix === '/') return html;
  const u = makeUrlHelper(basePrefix);

  return html.replace(/\b(href|src|srcset|action)="(\/[^"]*)"/g, (match, attr, val) => {
    if (val.startsWith('//')) return match;
    if (attr === 'src' || attr === 'srcset') {
      return `${attr}="${u.asset(val)}"`;
    }
    if (attr === 'action') {
      return `${attr}="${u.page(val)}"`;
    }
    // href: si apunta a un archivo de recurso (imgs/, css/, js/) usar asset(), si es página usar page()
    if (/^\/(imgs|css|js)\//.test(val) || val === '/site.webmanifest') {
      return `${attr}="${u.asset(val)}"`;
    }
    return `${attr}="${u.page(val)}"`;
  });
}

export function renderLayout({
  title,
  description,
  canonicalPath = '/',
  activePage = 'home',
  basePrefix = '',
  ogType = 'website',
  noindex = false,
  schemaGraph = [],
  scripts = [],
  content
}) {
  const u = makeUrlHelper(basePrefix);
  const canonicalUrl = canonicalPath === '/' ? `${SITE.domain}/` : `${SITE.domain}${canonicalPath}`;
  const robotsContent = noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const jsonLd =
    schemaGraph.length > 0
      ? `\n  <script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': schemaGraph
        })}</script>`
      : '';

  const extraScripts = scripts
    .map((src) => `\n  <script src="${u.asset(src)}" defer></script>`)
    .join('');

  const resolvedContent = rewriteRootRelativeMarkup(content, basePrefix);

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeAttr(title)}</title>
  <meta name="description" content="${escapeAttr(description)}">
  <meta name="robots" content="${robotsContent}">
  <meta name="author" content="${SITE.brandName} (${SITE.legalName})">
  <meta name="geo.region" content="DO-01">
  <meta name="geo.placename" content="Santo Domingo, República Dominicana">
  <meta name="geo.position" content="18.50854;-69.97232">
  <meta name="theme-color" content="#102a71">

  <link rel="canonical" href="${canonicalUrl}">

  <!-- Open Graph / Redes Sociales -->
  <meta property="og:title" content="${escapeAttr(title)}">
  <meta property="og:description" content="${escapeAttr(description)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${SITE.ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${SITE.brandName} — Control de plagas certificado y protección anti-termitas en República Dominicana">
  <meta property="og:site_name" content="${SITE.brandName}">
  <meta property="og:locale" content="es_DO">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(title)}">
  <meta name="twitter:description" content="${escapeAttr(description)}">
  <meta name="twitter:image" content="${SITE.ogImage}">

  <!-- Favicons optimizados -->
  <link rel="icon" type="image/x-icon" href="${u.asset('imgs/favicon.ico')}">
  <link rel="icon" type="image/png" sizes="16x16" href="${u.asset('imgs/favicon-16x16.png')}">
  <link rel="icon" type="image/png" sizes="32x32" href="${u.asset('imgs/favicon-32x32.png')}">
  <link rel="icon" type="image/png" sizes="48x48" href="${u.asset('imgs/favicon-48x48.png')}">
  <link rel="apple-touch-icon" sizes="180x180" href="${u.asset('imgs/apple-touch-icon.png')}">
  <link rel="manifest" href="${u.asset('site.webmanifest')}">

  <!-- Tipografía corporativa optimizada -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&display=swap">

  <!-- Hoja de estilos compilada y minificada -->
  <link rel="stylesheet" href="${u.asset('css/main.min.css')}">${jsonLd}
</head>
<body class="bg-white text-brand-ink antialiased selection:bg-brand-navy selection:text-white">
  <a href="#contenido-principal" class="skip-link">Ir al contenido principal</a>

  ${renderHeader(activePage, basePrefix)}

  <main id="contenido-principal" class="min-h-[60vh]">
    ${resolvedContent}
  </main>

  ${renderFooter(basePrefix)}

  <script src="${u.asset('js/main.js')}" defer></script>${extraScripts}
</body>
</html>
`;
}
