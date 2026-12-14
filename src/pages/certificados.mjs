import { SITE, whatsappLink } from '../data/site.mjs';
import { icon, socialIcon } from '../lib/icons.mjs';
import { renderLayout, buildBusinessSchema, buildBreadcrumbSchema } from '../layouts/base.mjs';

export function renderCertificadosPage() {
  const waManual = whatsappLink(
    'Hola AS Servicios, solicito verificación oficial de un certificado de garantía emitido por su empresa.'
  );

  const content = `
    <!-- Encabezado -->
    <section class="bg-surface border-b border-slate-200/80 py-14 sm:py-20 no-print">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" class="text-xs text-brand-muted mb-4">
          <a href="/" class="hover:text-brand-navy transition-colors">Inicio</a>
          <span class="mx-2" aria-hidden="true">/</span>
          <span class="text-brand-ink font-medium">Verificación de garantías</span>
        </nav>

        <div class="max-w-3xl">
          <div class="eyebrow mb-3">Trazabilidad y privacidad · Ley 172-13</div>
          <h1 class="heading-page text-brand-ink">Verificación oficial de certificados de garantía</h1>
          <p class="lead-copy mt-4">
            Valide la autenticidad y cobertura de los certificados emitidos por ${SITE.brandName} (${SITE.legalName}) para fiduciarias, bancos, aduanas, constructoras y clientes residenciales.
          </p>
        </div>
      </div>
    </section>

    <!-- Formulario de consulta segura -->
    <section class="bg-white py-14 sm:py-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="surface-card p-6 sm:p-8 mb-8 no-print">
          <form id="cert-search-form" class="space-y-4" novalidate>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label for="cert-query" class="text-sm font-semibold text-brand-ink">
                Número de folio del certificado
              </label>
              <button type="button" id="btn-ver-muestra" class="text-xs font-semibold text-brand-teal hover:text-brand-teal-hover underline underline-offset-4 cursor-pointer">
                Ver formato de certificado modelo
              </button>
            </div>

            <div class="flex flex-col sm:flex-row gap-3">
              <div class="relative flex-1 min-w-0">
                <span class="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                  ${icon('search', 'w-4 h-4')}
                </span>
                <input type="text" id="cert-query" name="folio" placeholder="Ej. AST-2026-0148 o escriba MUESTRA" class="input-field !pl-10 font-mono" autocomplete="off">
              </div>
              <button type="submit" class="btn-primary shrink-0">
                <span>Verificar folio</span>
                ${icon('arrowRight', 'w-4 h-4')}
              </button>
            </div>

            <p class="text-xs text-brand-muted flex items-start gap-2 leading-relaxed">
              <span class="text-brand-teal shrink-0 mt-0.5">${icon('lock', 'w-3.5 h-3.5')}</span>
              <span>Por seguridad comercial y protección de datos personales (Ley 172-13), los registros de clientes no se exponen públicamente en el navegador. La confirmación de vigencia se gestiona únicamente mediante consulta por folio exacto con nuestra Dirección Técnica.</span>
            </p>
          </form>
        </div>

        <!-- Estado inicial informativo -->
        <div id="cert-estado-inicial" class="surface-card p-6 sm:p-10 no-print">
          <div class="max-w-2xl mb-8">
            <h2 class="heading-section text-brand-ink">¿Qué respalda un certificado oficial de AS Servicios?</h2>
            <p class="text-sm sm:text-[15px] text-brand-slate mt-2 leading-relaxed">
              Cada documento emitido incluye folio único, especificación del principio activo, número de registro del Ministerio de Salud Pública, vigencia exacta y firma del responsable técnico.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div class="p-5 rounded-xl bg-surface border border-slate-200/80">
              <div class="w-9 h-9 rounded-lg bg-white border border-slate-200 text-brand-navy flex items-center justify-center mb-3">
                ${icon('landmark', 'w-4 h-4')}
              </div>
              <h3 class="font-display font-bold text-sm text-brand-ink mb-1.5">Bancos y fiduciarias</h3>
              <p class="text-xs sm:text-sm text-brand-slate leading-relaxed">Aceptado en inspecciones de obra y desembolsos de proyectos inmobiliarios.</p>
            </div>

            <div class="p-5 rounded-xl bg-surface border border-slate-200/80">
              <div class="w-9 h-9 rounded-lg bg-white border border-slate-200 text-brand-navy flex items-center justify-center mb-3">
                ${icon('ship', 'w-4 h-4')}
              </div>
              <h3 class="font-display font-bold text-sm text-brand-ink mb-1.5">Aduanas y puertos</h3>
              <p class="text-xs sm:text-sm text-brand-slate leading-relaxed">Cumplimiento fitosanitario NIMF-15 y constancia de desgasificación 0 ppm.</p>
            </div>

            <div class="p-5 rounded-xl bg-surface border border-slate-200/80">
              <div class="w-9 h-9 rounded-lg bg-white border border-slate-200 text-brand-navy flex items-center justify-center mb-3">
                ${icon('fileText', 'w-4 h-4')}
              </div>
              <h3 class="font-display font-bold text-sm text-brand-ink mb-1.5">Auditorías BPM / HACCP</h3>
              <p class="text-xs sm:text-sm text-brand-slate leading-relaxed">Trazabilidad completa junto con hojas de seguridad MSDS y registros MSP.</p>
            </div>
          </div>
        </div>

        <!-- Resultado dinámico (Verificación asistida o Certificado Modelo auditable) -->
        <div id="cert-resultado-container" class="hidden" aria-live="polite"></div>

        <!-- Soporte para auditores -->
        <div class="mt-10 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
          <p class="text-sm text-brand-slate">
            ¿Es auditor, inspector aduanal o representante de fiduciaria y requiere validación directa de un folio histórico?
          </p>
          <a href="${waManual}" target="_blank" rel="noopener noreferrer" class="btn-secondary shrink-0">
            ${socialIcon('whatsapp', 'w-4 h-4 text-brand-eco')}
            <span>Contactar Dirección Técnica</span>
          </a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Verificación de certificados de garantía | AS Servicios',
    description:
      'Consulte y valide el folio de certificados de garantía emitidos por AS Servicios (AS-Teje Servicios SRL) para obras civiles, puertos NIMF-15 y auditorías sanitarias.',
    canonicalPath: '/certificados',
    activePage: 'certificados',
    scripts: ['/js/certificados.js'],
    schemaGraph: [
      buildBusinessSchema(),
      buildBreadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: 'Garantías y certificados', path: '/certificados' }
      ])
    ],
    content
  });
}
