import fs from 'node:fs/promises';
import path from 'node:path';
import { SITE, BLOG_POSTS } from '../src/data/site.mjs';
import { renderHomePage } from '../src/pages/home.mjs';
import { renderServiciosPage } from '../src/pages/servicios.mjs';
import { renderNosotrosPage } from '../src/pages/nosotros.mjs';
import { renderCotizadorPage } from '../src/pages/cotizador.mjs';
import { renderProductosPage } from '../src/pages/productos.mjs';
import { renderCertificadosPage } from '../src/pages/certificados.mjs';
import { renderBlogIndexPage, renderBlogArticlePage } from '../src/pages/blog.mjs';
import { renderContactoPage } from '../src/pages/contacto.mjs';
import { renderPrivacidadPage, renderTerminosPage, render404Page } from '../src/pages/legal.mjs';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');

async function writePage(relFilePath, html) {
  const fullPath = path.join(PUBLIC, relFilePath);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, html, 'utf8');
}

function buildSitemap(entries) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = entries
    .map(
      ({ loc, changefreq, priority, lastmod }) => `  <url>
    <loc>${SITE.domain}${loc}</loc>
    <lastmod>${lastmod || today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobots() {
  return `User-agent: *
Allow: /
Disallow: /*?*

Sitemap: ${SITE.domain}/sitemap.xml
`;
}

function buildWebManifest() {
  return JSON.stringify(
    {
      name: `${SITE.brandName} (${SITE.legalName})`,
      short_name: SITE.brandName,
      description: 'Control de plagas certificado y protección estructural anti-termitas en República Dominicana.',
      start_url: '/',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#102a71',
      icons: [
        { src: 'imgs/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
        { src: 'imgs/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: 'imgs/favicon-512x512.png', sizes: '512x512', type: 'image/png' }
      ]
    },
    null,
    2
  ) + '\n';
}

async function cleanLegacyArtifacts() {
  const legacyPaths = [
    path.join(PUBLIC, 'css', 'style.css'),
    path.join(PUBLIC, 'pags'),
    path.join(PUBLIC, 'servicios'),
    path.join(PUBLIC, 'nosotros'),
    path.join(PUBLIC, 'cotizador'),
    path.join(PUBLIC, 'productos'),
    path.join(PUBLIC, 'certificados'),
    path.join(PUBLIC, 'contacto'),
    path.join(PUBLIC, 'privacidad'),
    path.join(PUBLIC, 'terminos'),
    path.join(PUBLIC, 'blog')
  ];
  for (const p of legacyPaths) {
    await fs.rm(p, { recursive: true, force: true });
  }
}

async function run() {
  await cleanLegacyArtifacts();

  // Archivos planos en public/*.html y public/blog/<slug>.html:
  // - 100 % navegables al abrir public/index.html directamente por file:///
  // - 100 % URLs limpias (/servicios, /blog/...) en Firebase Hosting con cleanUrls: true
  const pages = [
    { file: 'index.html', html: renderHomePage(), loc: '/', changefreq: 'weekly', priority: '1.0' },
    { file: 'servicios.html', html: renderServiciosPage(), loc: '/servicios', changefreq: 'weekly', priority: '0.9' },
    { file: 'nosotros.html', html: renderNosotrosPage(), loc: '/nosotros', changefreq: 'monthly', priority: '0.8' },
    { file: 'cotizador.html', html: renderCotizadorPage(), loc: '/cotizador', changefreq: 'monthly', priority: '0.9' },
    { file: 'productos.html', html: renderProductosPage(), loc: '/productos', changefreq: 'monthly', priority: '0.7' },
    { file: 'certificados.html', html: renderCertificadosPage(), loc: '/certificados', changefreq: 'monthly', priority: '0.7' },
    { file: 'blog.html', html: renderBlogIndexPage(), loc: '/blog', changefreq: 'weekly', priority: '0.8' },
    { file: 'contacto.html', html: renderContactoPage(), loc: '/contacto', changefreq: 'monthly', priority: '0.9' },
    { file: 'privacidad.html', html: renderPrivacidadPage(), loc: '/privacidad', changefreq: 'yearly', priority: '0.3' },
    { file: 'terminos.html', html: renderTerminosPage(), loc: '/terminos', changefreq: 'yearly', priority: '0.3' },
    { file: '404.html', html: render404Page(), loc: null }
  ];

  for (const post of BLOG_POSTS) {
    pages.push({
      file: `blog/${post.slug}.html`,
      html: renderBlogArticlePage(post),
      loc: `/blog/${post.slug}`,
      changefreq: 'monthly',
      priority: '0.75',
      lastmod: post.dateISO
    });
  }

  for (const page of pages) {
    await writePage(page.file, page.html);
  }

  const sitemapEntries = pages.filter((p) => p.loc !== null);
  await fs.writeFile(path.join(PUBLIC, 'sitemap.xml'), buildSitemap(sitemapEntries), 'utf8');
  await fs.writeFile(path.join(PUBLIC, 'robots.txt'), buildRobots(), 'utf8');
  await fs.writeFile(path.join(PUBLIC, 'site.webmanifest'), buildWebManifest(), 'utf8');

  console.log(`Generadas ${pages.length} páginas estáticas compatibles con file:// y Firebase cleanUrls, sitemap.xml (${sitemapEntries.length} URLs), robots.txt y site.webmanifest.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
