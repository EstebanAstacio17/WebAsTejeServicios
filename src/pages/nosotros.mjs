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
          <div class="eyebrow mb-2">Referencias</div>
          <h2 class="heading-section text-brand-ink">Lo que comparten nuestros clientes</h2>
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
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Nosotros</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Sobre AS-Teje Servicios · Desde ${SITE.foundedYear}</div>
          <h1 class="heading-page text-brand-ink">
            Trabajo bien hecho, formalidad legal y cuidado real del entorno
          </h1>
          <p class="lead-copy mt-4">
            ${SITE.legalName} es una empresa dominicana dedicada a la prevención, control integral de plagas y protección de estructuras para constructoras, puertos, industrias, instituciones y familias.
          </p>
        </div>
      </div>
    </section>

    <section class="bg-white py-14 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div class="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-brand-slate leading-relaxed min-w-0">
            <h2 class="heading-section text-brand-ink">Quiénes somos y cómo entendemos nuestro oficio</h2>
            <p>
              Nacimos en ${SITE.foundedYear} con una meta concreta: ofrecer en República Dominicana un servicio de control de plagas que responda con la seriedad que exigen una obra civil, una auditoría sanitaria o el cuidado de un hogar.
            </p>
            <p>
              No creemos en aplicar productos sin diagnóstico ni en desaparecer después de cobrar. En cada proyecto revisamos la estructura, elegimos formulaciones registradas ante el Ministerio de Salud Pública, dosificamos con exactitud y damos seguimiento real. Hoy respaldamos obras desde las zapatas con garantías de 5 a 15 años, operaciones portuarias NIMF-15, programas MIP en almacenes y servicios discretos para colegios, oficinas y condominios.
            </p>
            <p>
              Nuestro lema, <strong>“${SITE.slogan}”</strong>, resume lo que buscamos en cada visita: resolver el problema de raíz cuidando a las personas que habitan o trabajan en el lugar y reduciendo al mínimo el impacto ambiental.
            </p>
          </div>

          <div class="lg:col-span-5 grid grid-cols-2 gap-4 min-w-0">
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">200+</div>
              <p class="text-sm text-brand-slate mt-1.5">Proyectos e instalaciones atendidas</p>
            </div>
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">5+</div>
              <p class="text-sm text-brand-slate mt-1.5">Años de operación formal en RD</p>
            </div>
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">10+</div>
              <p class="text-sm text-brand-slate mt-1.5">Sectores atendidos en todo el país</p>
            </div>
            <div class="surface-card p-5 sm:p-6">
              <div class="font-display font-bold text-3xl text-brand-navy">5–15</div>
              <p class="text-sm text-brand-slate mt-1.5">Años de garantía escrita en zapatas</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-surface py-16 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="eyebrow mb-2">Principios de trabajo</div>
          <h2 class="heading-section text-brand-ink">Misión, visión y valores</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="surface-card p-6 sm:p-8 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-brand-teal-soft text-brand-teal flex items-center justify-center mb-5">
              ${icon('target', 'w-5 h-5')}
            </div>
            <h3 class="heading-card text-brand-ink mb-3">Misión</h3>
            <p class="text-sm text-brand-slate leading-relaxed">
              Proteger la salud y el patrimonio de nuestros clientes mediante controles de plagas bien diagnosticados, seguros y con seguimiento real, dejando una huella ecológica responsable en cada servicio.
            </p>
          </div>

          <div class="surface-card p-6 sm:p-8 min-w-0">
            <div class="w-10 h-10 rounded-lg bg-brand-eco-soft text-brand-eco flex items-center justify-center mb-5">
              ${icon('eye', 'w-5 h-5')}
            </div>
            <h3 class="heading-card text-brand-ink mb-3">Visión</h3>
            <p class="text-sm text-brand-slate leading-relaxed">
              Ser el aliado de referencia en República Dominicana en prevención estructural contra termitas, bioseguridad y Manejo Integrado de Plagas por la seriedad de nuestros resultados y el respaldo que ofrecemos.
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
                <span><strong>Palabra cumplida:</strong> respaldamos cada trabajo con pólizas claras y seguimiento real.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-brand-eco mt-0.5 shrink-0">${icon('check', 'w-4 h-4')}</span>
                <span><strong>Cuidado responsable:</strong> priorizamos la seguridad de las personas, mascotas y el ambiente.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-brand-eco mt-0.5 shrink-0">${icon('check', 'w-4 h-4')}</span>
                <span><strong>Transparencia:</strong> explicamos qué aplicamos, en qué dosis y por qué, sin letra pequeña.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white py-16 sm:py-20 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="eyebrow mb-2">Formalidad legal y tributaria</div>
          <h2 class="heading-section text-brand-ink">Habilitados ante las autoridades dominicanas</h2>
          <p class="text-[15px] text-brand-slate mt-2.5 leading-relaxed">
            Operamos con toda la documentación sanitaria, fiscal y de compras públicas al día para trabajar sin trabas con empresas, fiduciarias e instituciones del Estado.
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
                Comprobantes Fiscales Electrónicos con crédito fiscal (e-CF E31 / B01) bajo la Ley 32-23. RNC ${SITE.rnc}.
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
                Registro Nacional de Proveedores (RNP) vigente y habilitado para licitaciones y compras institucionales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${testimonialsSection}

    <section class="bg-surface py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="arch-dark-band rounded-2xl px-6 py-10 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="max-w-2xl min-w-0">
            <h2 class="heading-section !text-white">Converse directamente con nuestro equipo</h2>
            <p class="text-slate-300 text-[15px] mt-2.5 leading-relaxed">
              Si está evaluando proveedores para su constructora, almacén, condominio o proyecto institucional, con gusto coordinamos una reunión o visita técnica.
            </p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href="/contacto" class="btn-on-dark">
              <span>Ir a contacto</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </a>
            <a href="/blog" class="btn-ghost-dark">
              <span>Leer nuestras guías</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Nosotros, trayectoria y habilitaciones oficiales | AS-Teje Servicios',
    description:
      'Conozca a AS-Teje Servicios SRL: trayectoria desde 2021, Licencia MSP #084, Facturador Electrónico DGII (e-CF) y Proveedor del Estado (DGCP) en República Dominicana.',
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
