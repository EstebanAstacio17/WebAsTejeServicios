import { SITE, TESTIMONIALS } from '../data/site.mjs';
import { icon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema, buildBreadcrumbSchema } from '../layouts/base.mjs';

export function renderNosotrosPage() {
  const testimonialsSection =
    TESTIMONIALS.length > 0
      ? `
    <section class="bg-surface py-16 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="eyebrow mb-2">Testimonios</div>
          <h2 class="heading-section text-brand-ink">Lo que opinan nuestros clientes</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${TESTIMONIALS.map(
            (t) => `
            <blockquote class="surface-card p-6 flex flex-col justify-between">
              <p class="text-sm text-brand-slate leading-relaxed mb-5">“${t.quote}”</p>
              <footer class="pt-4 border-t border-slate-100">
                <div class="font-display font-bold text-sm text-brand-ink">${t.author}</div>
                <div class="text-xs text-brand-muted">${t.role} · ${t.company}</div>
              </footer>
            </blockquote>`
          ).join('')}
        </div>
      </div>
    </section>`
      : '';

  const content = `
    <!-- Encabezado -->
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Nosotros</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Trayectoria y respaldo desde ${SITE.foundedYear}</div>
          <h1 class="heading-page text-brand-ink">
            Formalidad técnica y compromiso ambiental en cada intervención
          </h1>
          <p class="lead-copy mt-4">
            ${SITE.brandName} (${SITE.legalName}) es una empresa dominicana dedicada a la prevención, control y manejo integral de plagas para obras civiles, operaciones portuarias, industrias, instituciones y hogares.
          </p>
        </div>
      </div>
    </section>

    <!-- Historia y cifras verificables -->
    <section class="bg-white py-14 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div class="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-brand-slate leading-relaxed min-w-0">
            <h2 class="heading-section text-brand-ink">Nuestro enfoque profesional</h2>
            <p>
              Desde ${SITE.foundedYear}, trabajamos con rigor técnico, capacitación continua y métodos certificados para ofrecer controles preventivos y correctivos adaptados a la realidad climática y estructural de la República Dominicana.
            </p>
            <p>
              Combinamos formulaciones aprobadas por el Ministerio de Salud Pública, dosificaciones precisas y acompañamiento posterior a la aplicación. Nuestro trabajo abarca desde tratamientos pre-vaciado en zapatas con garantías escritas de 5 a 15 años y fumigación fitosanitaria portuaria NIMF-15, hasta programas de Manejo Integrado de Plagas (MIP) para zonas francas, almacenes, colegios y condominios.
            </p>
            <p>
              Creemos en relaciones comerciales transparentes basadas en formalidad fiscal, cumplimiento normativo y educación preventiva. Cada certificado emitido refleja nuestra responsabilidad hacia la seguridad de las personas y el cuidado del entorno.
            </p>
          </div>

          <div class="lg:col-span-5 grid grid-cols-2 gap-4 min-w-0">
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">200+</div>
              <p class="text-sm text-brand-slate mt-1.5">Proyectos e instalaciones atendidas</p>
            </div>
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">5+</div>
              <p class="text-sm text-brand-slate mt-1.5">Años de trayectoria formal en RD</p>
            </div>
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">10+</div>
              <p class="text-sm text-brand-slate mt-1.5">Sectores productivos respaldados</p>
            </div>
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">5–15</div>
              <p class="text-sm text-brand-slate mt-1.5">Años de garantía escrita en zapatas</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Misión, Visión y Valores -->
    <section class="bg-surface py-16 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="eyebrow mb-2">Principios corporativos</div>
          <h2 class="heading-section text-brand-ink">Misión, visión y valores</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="surface-card p-6 sm:p-8 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-brand-teal-soft text-brand-teal flex items-center justify-center mb-5">
              ${icon('target', 'w-5 h-5')}
            </div>
            <h3 class="heading-card text-brand-ink mb-3">Misión</h3>
            <p class="text-sm text-brand-slate leading-relaxed">
              Diseñar e implementar sistemas efectivos de prevención y control de plagas con rigor técnico y seguimiento continuo, protegiendo la salud y el patrimonio de cada cliente mientras dejamos una huella ecológica responsable.
            </p>
          </div>

          <div class="surface-card p-6 sm:p-8 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-brand-eco-soft text-brand-eco flex items-center justify-center mb-5">
              ${icon('eye', 'w-5 h-5')}
            </div>
            <h3 class="heading-card text-brand-ink mb-3">Visión</h3>
            <p class="text-sm text-brand-slate leading-relaxed">
              Consolidarnos como referente en control de plagas y bioseguridad en República Dominicana por la calidad auditable de nuestros protocolos, la innovación en métodos ecológicos y la confianza de nuestros aliados.
            </p>
          </div>

          <div class="surface-card p-6 sm:p-8 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-blue-50 text-brand-navy flex items-center justify-center mb-5">
              ${icon('award', 'w-5 h-5')}
            </div>
            <h3 class="heading-card text-brand-ink mb-3">Valores</h3>
            <ul class="space-y-2.5 text-sm text-slate-700">
              <li class="flex items-start gap-2">
                <span class="text-brand-eco mt-0.5 shrink-0">${icon('check', 'w-4 h-4')}</span>
                <span><strong>Confianza:</strong> procesos transparentes respaldados por garantías documentadas.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-brand-eco mt-0.5 shrink-0">${icon('check', 'w-4 h-4')}</span>
                <span><strong>Responsabilidad:</strong> cuidado estricto de la salud ocupacional y ambiental.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-brand-eco mt-0.5 shrink-0">${icon('check', 'w-4 h-4')}</span>
                <span><strong>Integridad:</strong> cumplimiento exacto de dosificaciones y normativas oficiales.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Habilitaciones oficiales DGII y DGCP (grid limpio 100% responsive) -->
    <section class="bg-white py-16 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="eyebrow mb-2">Formalidad legal y tributaria</div>
          <h2 class="heading-section text-brand-ink">Empresa formalmente habilitada para operar</h2>
          <p class="text-[15px] text-brand-slate mt-2.5 leading-relaxed">
            Cumplimos los requisitos sanitarios, fiscales y de contratación pública exigidos por las instituciones y grandes empresas en República Dominicana.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <div class="surface-card p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left min-w-0">
            <div class="w-28 h-20 flex items-center justify-center shrink-0">
              <picture>
                <source srcset="/imgs/sello-dgii-ecf.webp" type="image/webp">
                <img src="/imgs/sello-dgii-ecf.png" alt="Sello de Facturador Electrónico autorizado por la DGII" width="185" height="160" class="max-h-16 max-w-full w-auto h-auto object-contain" loading="lazy" decoding="async">
              </picture>
            </div>
            <div class="min-w-0">
              <h3 class="heading-card text-brand-ink">Facturador Electrónico DGII</h3>
              <p class="text-sm text-brand-slate mt-1.5 leading-relaxed">
                Emisión de Comprobantes Fiscales Electrónicos con crédito fiscal (e-CF E31 / B01) bajo la Ley 32-23. RNC ${SITE.rnc}.
              </p>
            </div>
          </div>

          <div class="surface-card p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left min-w-0">
            <div class="w-28 h-20 flex items-center justify-center shrink-0">
              <picture>
                <source srcset="/imgs/sello-dgcp.webp" type="image/webp">
                <img src="/imgs/sello-dgcp.png" alt="Logotipo de la Dirección General de Contrataciones Públicas" width="224" height="160" class="max-h-16 max-w-full w-auto h-auto object-contain" loading="lazy" decoding="async">
              </picture>
            </div>
            <div class="min-w-0">
              <h3 class="heading-card text-brand-ink">Proveedor del Estado (DGCP)</h3>
              <p class="text-sm text-brand-slate mt-1.5 leading-relaxed">
                Registro Nacional de Proveedores (RNP) activo y habilitado para licitaciones y compras públicas institucionales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${testimonialsSection}

    <!-- CTA final -->
    <section class="bg-surface py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="arch-dark-band rounded-2xl px-6 py-10 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="max-w-2xl min-w-0">
            <h2 class="heading-section !text-white">Converse con nuestro equipo técnico</h2>
            <p class="text-slate-300 text-[15px] mt-2.5 leading-relaxed">
              Si está evaluando proveedores para una obra civil, almacén, condominio o proyecto institucional, podemos coordinar una reunión o visita técnica sin compromiso.
            </p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href="/contacto" class="btn-on-dark">
              <span>Ir a contacto</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </a>
            <a href="/blog" class="btn-ghost-dark">
              <span>Leer artículos técnicos</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Nosotros, trayectoria y habilitaciones oficiales | AS Servicios',
    description:
      'Conozca a AS Servicios (AS-Teje Servicios SRL): trayectoria desde 2021, Licencia MSP #084, Facturador Electrónico DGII (e-CF) y Proveedor del Estado (DGCP) en República Dominicana.',
    canonicalPath: '/nosotros',
    activePage: 'nosotros',
    schemaGraph: [
      buildBusinessSchema(),
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Nosotros', path: '/nosotros' }
      ])
    ],
    content
  });
}
