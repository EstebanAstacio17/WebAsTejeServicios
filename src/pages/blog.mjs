import { SITE, BLOG_POSTS } from '../data/site.mjs';
import { icon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema, buildBreadcrumbSchema } from '../layouts/base.mjs';

export function renderBlogIndexPage() {
  const featured = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  const others = BLOG_POSTS.filter((p) => p.slug !== featured.slug);

  const filters = [
    { id: 'all', label: 'Todos los artículos' },
    { id: 'construccion', label: 'Construcción y zapatas' },
    { id: 'portuario', label: 'Portuario y NIMF-15' },
    { id: 'fiscal', label: 'Normativa DGII (e-CF)' },
    { id: 'mip', label: 'MIP y auditorías BPM' }
  ];

  const filterButtons = filters
    .map(
      (f, i) => `
      <button type="button" data-blog-filter="${f.id}" class="blog-filter-btn px-3.5 py-2 rounded-lg text-sm font-medium border transition cursor-pointer ${
        i === 0
          ? 'bg-brand-navy text-white border-brand-navy'
          : 'bg-white text-slate-700 border-slate-200 hover:border-brand-navy hover:text-brand-navy'
      }" aria-pressed="${i === 0 ? 'true' : 'false'}">
        ${f.label}
      </button>`
    )
    .join('');

  const cardsHtml = others
    .map(
      (post) => `
      <article class="blog-card surface-card-interactive p-6 sm:p-7 flex flex-col justify-between min-w-0" data-category="${post.category}">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
            <span class="font-semibold text-brand-teal bg-brand-teal-soft px-2.5 py-1 rounded-md">${post.categoryLabel}</span>
            <time datetime="${post.dateISO}" class="text-brand-muted">${post.dateLabel} · ${post.readTime}</time>
          </div>
          <h2 class="heading-card text-brand-ink mb-3">
            <a href="/blog/${post.slug}" class="hover:text-brand-navy transition-colors">${post.title}</a>
          </h2>
          <p class="text-sm text-brand-slate leading-relaxed mb-5">${post.excerpt}</p>
        </div>

        <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div class="flex flex-wrap gap-1.5">
            ${post.tags
              .slice(0, 2)
              .map((t) => `<span class="text-xs text-brand-muted bg-slate-100 px-2 py-0.5 rounded">${t}</span>`)
              .join('')}
          </div>
          <a href="/blog/${post.slug}" class="inline-flex items-center gap-1 text-sm font-semibold text-brand-navy hover:text-brand-teal shrink-0 transition-colors">
            <span>Leer guía</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
        </div>
      </article>`
    )
    .join('');

  const content = `
    <!-- Encabezado del Blog -->
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Artículos técnicos</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Conocimiento técnico · Normativas RD</div>
          <h1 class="heading-page text-brand-ink">Artículos técnicos y criterios de la industria</h1>
          <p class="lead-copy mt-4">
            Guías prácticas sobre protección anti-termitas en cimentaciones, normativa portuaria NIMF-15, cumplimiento fiscal DGII y bioseguridad para directores de obra, operaciones y calidad.
          </p>
        </div>

        <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar artículos por categoría">
          ${filterButtons}
        </div>
      </div>
    </section>

    <!-- Artículo destacado + Listado -->
    <section class="bg-white py-14 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <!-- Guía destacada -->
        <article id="blog-featured" data-category="${featured.category}" class="surface-card overflow-hidden">
          <div class="bg-brand-deep text-white px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-semibold uppercase tracking-wider text-sky-300">Guía técnica destacada · ${featured.categoryLabel}</span>
            <time datetime="${featured.dateISO}" class="text-slate-300">${featured.dateLabel} · ${featured.readTime}</time>
          </div>
          <div class="p-6 sm:p-10">
            <h2 class="heading-section text-brand-ink max-w-4xl">
              <a href="/blog/${featured.slug}" class="hover:text-brand-navy transition-colors">${featured.title}</a>
            </h2>
            <p class="text-[15px] sm:text-base text-brand-slate leading-relaxed mt-4 max-w-3xl">${featured.excerpt}</p>
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <a href="/blog/${featured.slug}" class="btn-primary">
                <span>Leer artículo completo</span>
                ${icon('arrowRight', 'w-4 h-4')}
              </a>
              <a href="${featured.ctaHref}" class="btn-secondary">
                <span>${featured.ctaLabel}</span>
              </a>
            </div>
          </div>
        </article>

        <!-- Otros artículos -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="blog-grid">
          ${cardsHtml}
        </div>

        <div id="blog-empty" class="hidden surface-card p-8 text-center text-sm text-brand-slate">
          No hay artículos adicionales en esta categoría.
        </div>
      </div>
    </section>

    <!-- CTA asesoría -->
    <section class="bg-surface py-14 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="surface-card p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="max-w-2xl">
            <h2 class="heading-section text-brand-ink">¿Necesita asesoría normativa o una charla técnica para su equipo?</h2>
            <p class="text-[15px] text-brand-slate mt-2 leading-relaxed">
              Apoyamos a equipos de obra civil, seguridad industrial y calidad en la preparación de protocolos y documentación sanitaria.
            </p>
          </div>
          <a href="/contacto" class="btn-primary shrink-0">
            <span>Solicitar asesoría técnica</span>
            ${icon('arrowRight', 'w-4 h-4')}
          </a>
        </div>
      </div>
    </section>
  `;

  const blogSchema = {
    '@type': 'Blog',
    name: `Artículos técnicos | ${SITE.brandName}`,
    description:
      'Guías técnicas sobre protección contra termitas en zapatas, fumigación portuaria NIMF-15, e-CF DGII y programas MIP en República Dominicana.',
    url: `${SITE.domain}/blog`,
    publisher: { '@id': `${SITE.domain}/#business` }
  };

  return renderLayout({
    title: 'Artículos técnicos sobre control de plagas, termitas y NIMF-15 | AS Servicios',
    description:
      'Guías prácticas y criterios normativos sobre tratamiento de zapatas contra comején y termitas (5 a 15 años), norma portuaria NIMF-15 y Manejo Integrado de Plagas en RD.',
    canonicalPath: '/blog',
    activePage: 'blog',
    ogType: 'website',
    scripts: ['/js/blog.js'],
    schemaGraph: [
      buildBusinessSchema(),
      blogSchema,
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Artículos técnicos', path: '/blog' }
      ])
    ],
    content
  });
}

export function renderBlogArticlePage(post) {
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const sectionsHtml = post.sections
    .map(
      (sec) => `
      <section class="space-y-4">
        <h2 class="heading-section text-brand-ink !text-xl sm:!text-2xl">${sec.heading}</h2>
        ${(sec.paragraphs || [])
          .map((p) => `<p class="text-[15.5px] sm:text-base text-brand-slate leading-relaxed">${p}</p>`)
          .join('')}
        ${
          sec.bullets
            ? `<ul class="space-y-3 pt-1">
                ${sec.bullets
                  .map(
                    (b) => `
                  <li class="flex items-start gap-3 text-[15px] text-slate-700 leading-relaxed">
                    <span class="text-brand-eco mt-1 shrink-0">${icon('check', 'w-4 h-4')}</span>
                    <span>${b}</span>
                  </li>`
                  )
                  .join('')}
              </ul>`
            : ''
        }
      </section>`
    )
    .join('\n');

  const content = `
    <article>
      <header class="bg-surface border-b border-slate-200/80 py-12 sm:py-16">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-5">
            <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
            <span class="mx-2" aria-hidden="true">/</span>
            <a href="/blog" class="hover:text-brand-navy transition-colors">Artículos</a>
            <span class="mx-2" aria-hidden="true">/</span>
            <span class="text-brand-ink font-medium">${post.categoryLabel}</span>
          </nav>

          <div class="flex flex-wrap items-center gap-3 text-xs mb-4">
            <span class="font-semibold text-brand-teal bg-brand-teal-soft px-2.5 py-1 rounded-md">${post.categoryLabel}</span>
            <time datetime="${post.dateISO}" class="text-brand-muted">${post.dateLabel}</time>
            <span class="text-slate-300" aria-hidden="true">·</span>
            <span class="text-brand-muted">${post.readTime}</span>
          </div>

          <h1 class="heading-page text-brand-ink">${post.title}</h1>
          <p class="lead-copy mt-4">${post.excerpt}</p>
        </div>
      </header>

      <div class="bg-white py-12 sm:py-16 border-b border-slate-200/80">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          ${sectionsHtml}

          <!-- Bloque de respaldo técnico -->
          <div class="p-6 sm:p-8 rounded-2xl bg-surface border border-slate-200/90 space-y-4">
            <h2 class="heading-card text-brand-ink">¿Desea evaluar este protocolo en su proyecto o empresa?</h2>
            <p class="text-sm sm:text-[15px] text-brand-slate leading-relaxed">
              Nuestro equipo técnico realiza inspecciones in situ en Santo Domingo y a nivel nacional, entregando cotización formal con comprobante fiscal electrónico (e-CF) y respaldo de Licencia MSP #084.
            </p>
            <div class="flex flex-col sm:flex-row gap-3 pt-1">
              <a href="${post.ctaHref}" class="btn-primary">
                <span>${post.ctaLabel}</span>
                ${icon('arrowRight', 'w-4 h-4')}
              </a>
              <a href="/contacto" class="btn-secondary">
                <span>Hablar con un especialista</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Lecturas relacionadas -->
      <aside class="bg-surface py-12 sm:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between gap-4 mb-6">
            <h2 class="heading-card text-brand-ink">Otros artículos técnicos</h2>
            <a href="/blog" class="text-sm font-semibold text-brand-teal hover:underline">Ver todos</a>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            ${related
              .map(
                (r) => `
              <a href="/blog/${r.slug}" class="surface-card-interactive p-5 block">
                <span class="text-xs font-semibold text-brand-teal">${r.categoryLabel}</span>
                <h3 class="font-display font-bold text-base text-brand-ink mt-1.5 leading-snug">${r.title}</h3>
                <span class="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy mt-3">Leer guía ${icon('arrowRight', 'w-3.5 h-3.5')}</span>
              </a>`
              )
              .join('')}
          </div>
        </div>
      </aside>
    </article>
  `;

  const articleSchema = {
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    author: { '@id': `${SITE.domain}/#business` },
    publisher: { '@id': `${SITE.domain}/#business` },
    image: SITE.ogImage,
    mainEntityOfPage: `${SITE.domain}/blog/${post.slug}`
  };

  return renderLayout({
    title: `${post.title} | ${SITE.brandName}`,
    description: post.excerpt,
    canonicalPath: `/blog/${post.slug}`,
    activePage: 'blog',
    basePrefix: '../',
    ogType: 'article',
    schemaGraph: [
      buildBusinessSchema(),
      articleSchema,
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Artículos', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` }
      ])
    ],
    content
  });
}
