// Verificación oficial de certificados con protección de datos (Ley 172-13) y documento de muestra imprimible.
// Arquitectura preparada para conectar un endpoint seguro de Firebase Cloud Function / Firestore vía window.AS_CERT_API_URL.

(function () {
  'use strict';

  const form = document.getElementById('cert-search-form');
  if (!form) return;

  const queryInput = document.getElementById('cert-query');
  const initialState = document.getElementById('cert-estado-inicial');
  const resultContainer = document.getElementById('cert-resultado-container');
  const sampleBtn = document.getElementById('btn-ver-muestra');

  const SAMPLE_CERT = {
    isSample: true,
    codigo: 'MUESTRA-AST-2026',
    estado: 'vigente',
    cliente: 'Constructora Ejemplo SRL (Documento de muestra)',
    rnc: '1-00-00000-0',
    proyecto: 'Torre Residencial Modelo · Distrito Nacional',
    areaTratada: '1,250 m² en zapatas y platea pre-vaciado',
    servicio: 'Barrera química preventiva contra termitas subterráneas y comején',
    productoUtilizado: 'Termiticida no repelente de fijación al suelo (formulación aprobada MSP)',
    registroSaludPublica: 'Registro Sanitario MSP Vigente (Lic. #084)',
    duracionGarantia: '10 años por escrito con seguimiento periódico',
    fechaServicio: '15 de enero de 2026',
    vencimientoGarantia: '15 de enero de 2036',
    tecnicoResponsable: 'Dirección Técnica Fitosanitaria · AS-Teje Servicios SRL',
    observaciones:
      'Ejemplo ilustrativo del formato oficial emitido por AS Servicios para auditorías fiduciarias, bancarias y técnicas. Los certificados reales se validan únicamente por folio exacto.'
  };

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderCertificateCard(cert) {
    if (!resultContainer || !initialState) return;
    initialState.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    const sampleBanner = cert.isSample
      ? `<div class="bg-amber-50 border-b border-amber-200 px-6 py-3 text-xs font-semibold text-amber-900 flex flex-wrap items-center justify-between gap-2">
          <span>DOCUMENTO DE MUESTRA · Formato ilustrativo sin validez legal</span>
          <span>Datos reales protegidos conforme a la Ley 172-13</span>
        </div>`
      : '';

    const statusBadge =
      cert.estado === 'vigente'
        ? '<span class="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-700/50">Vigente y verificable</span>'
        : '<span class="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-amber-950/70 text-amber-300 border border-amber-700/50">En revisión / renovación</span>';

    resultContainer.innerHTML = `
      <article class="surface-card overflow-hidden print-area">
        ${sampleBanner}
        <div class="bg-brand-deep text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-sky-300">Certificado oficial de servicio y garantía</p>
            <h2 class="font-display font-bold text-xl sm:text-2xl text-white mt-1">AS Servicios · AS-Teje Servicios SRL</h2>
            <p class="text-xs text-slate-300 mt-1">RNC 1-32-47891-3 · Licencia MSP #084 · Facturador Electrónico DGII (e-CF)</p>
          </div>
          <div class="sm:text-right">
            <span class="text-xs text-slate-400 block">Folio asignado</span>
            <span class="font-mono font-bold text-lg text-white">${escapeHtml(cert.codigo)}</span>
            <div class="mt-2">${statusBadge}</div>
          </div>
        </div>

        <div class="p-6 sm:p-8 space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 rounded-xl bg-surface border border-slate-200/80">
            <div>
              <span class="text-xs uppercase tracking-wider font-semibold text-brand-muted block">Beneficiario</span>
              <p class="font-display font-bold text-base text-brand-ink mt-1">${escapeHtml(cert.cliente)}</p>
              <p class="text-xs text-brand-slate mt-1"><strong>RNC / ID:</strong> ${escapeHtml(cert.rnc)}</p>
            </div>
            <div>
              <span class="text-xs uppercase tracking-wider font-semibold text-brand-muted block">Proyecto / ubicación</span>
              <p class="font-display font-bold text-base text-brand-ink mt-1">${escapeHtml(cert.proyecto)}</p>
              <p class="text-xs text-brand-slate mt-1"><strong>Alcance:</strong> ${escapeHtml(cert.areaTratada)}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div class="space-y-4">
              <div>
                <span class="text-xs uppercase tracking-wider font-semibold text-brand-muted block">Tratamiento ejecutado</span>
                <p class="font-semibold text-brand-ink mt-0.5">${escapeHtml(cert.servicio)}</p>
              </div>
              <div>
                <span class="text-xs uppercase tracking-wider font-semibold text-brand-muted block">Principio activo / formulación</span>
                <p class="text-brand-slate mt-0.5">${escapeHtml(cert.productoUtilizado)}</p>
              </div>
              <div>
                <span class="text-xs uppercase tracking-wider font-semibold text-brand-muted block">Registro sanitario</span>
                <p class="font-mono text-xs font-semibold text-brand-ink mt-0.5">${escapeHtml(cert.registroSaludPublica)}</p>
              </div>
            </div>

            <div class="space-y-4">
              <div>
                <span class="text-xs uppercase tracking-wider font-semibold text-brand-muted block">Cobertura y vigencia</span>
                <p class="font-semibold text-brand-eco mt-0.5">${escapeHtml(cert.duracionGarantia)}</p>
              </div>
              <div class="grid grid-cols-2 gap-3 text-xs">
                <div class="p-3 rounded-lg bg-surface border border-slate-200/70">
                  <span class="text-brand-muted block">Fecha de aplicación</span>
                  <span class="font-semibold text-brand-ink mt-0.5 block">${escapeHtml(cert.fechaServicio)}</span>
                </div>
                <div class="p-3 rounded-lg bg-surface border border-slate-200/70">
                  <span class="text-brand-muted block">Vencimiento póliza</span>
                  <span class="font-semibold text-brand-ink mt-0.5 block">${escapeHtml(cert.vencimientoGarantia)}</span>
                </div>
              </div>
              <div>
                <span class="text-xs uppercase tracking-wider font-semibold text-brand-muted block">Responsable técnico</span>
                <p class="text-brand-slate mt-0.5">${escapeHtml(cert.tecnicoResponsable)}</p>
              </div>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-brand-teal-soft border border-cyan-900/15 text-xs sm:text-sm text-brand-ink leading-relaxed">
            <strong>Dictamen técnico:</strong> ${escapeHtml(cert.observaciones)}
          </div>

          <div class="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 no-print">
            <button type="button" id="btn-print-cert" class="btn-primary">
              <span>Imprimir formato</span>
            </button>
            <a href="${window.location.protocol === 'file:' ? 'contacto.html' : '/contacto'}?servicio=Asesor%C3%ADa%20o%20Verificaci%C3%B3n%20T%C3%A9cnica" class="btn-secondary">
              <span>Solicitar tratamiento con garantía</span>
            </a>
          </div>
        </div>
      </article>
    `;

    const printBtn = document.getElementById('btn-print-cert');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  function renderAssistedVerification(folio) {
    if (!resultContainer || !initialState) return;
    initialState.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    const safeFolio = escapeHtml(folio);
    const waUrl = `https://wa.me/18092323518?text=${encodeURIComponent(
      `Hola AS Servicios, solicito confirmación oficial de vigencia y autenticidad del certificado con folio: ${folio}`
    )}`;
    const mailUrl = `mailto:contacto@astejeservicios.com?subject=${encodeURIComponent(
      `Verificación oficial de certificado — Folio ${folio}`
    )}&body=${encodeURIComponent(
      `Solicito confirmación oficial de vigencia del certificado con folio: ${folio}\nEntidad / Solicitante:\nTeléfono de retorno:`
    )}`;

    resultContainer.innerHTML = `
      <div class="surface-card p-6 sm:p-10 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-brand-teal">Verificación protegida por Dirección Técnica</p>
            <h2 class="heading-card text-brand-ink mt-1">Folio consultado: <span class="font-mono text-brand-navy">${safeFolio}</span></h2>
          </div>
          <span class="text-xs font-semibold text-brand-eco bg-brand-eco-soft border border-emerald-900/15 px-3 py-1 rounded-md">
            Protección Ley 172-13
          </span>
        </div>

        <p class="text-sm sm:text-[15px] text-brand-slate leading-relaxed">
          Para proteger los datos confidenciales de proyectos, RNC y contratos de nuestros clientes, la confirmación oficial de vigencia y copia certificada del folio <strong>${safeFolio}</strong> se entrega directamente por nuestra Dirección Técnica en respuesta rápida.
        </p>

        <div class="flex flex-col sm:flex-row flex-wrap gap-3">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
            <span>Validar folio por WhatsApp</span>
          </a>
          <a href="${mailUrl}" class="btn-primary">
            <span>Solicitar confirmación por correo</span>
          </a>
          <button type="button" id="btn-inline-sample" class="btn-secondary">
            <span>Ver certificado modelo</span>
          </button>
        </div>
      </div>
    `;

    const inlineSampleBtn = document.getElementById('btn-inline-sample');
    if (inlineSampleBtn) {
      inlineSampleBtn.addEventListener('click', function () {
        renderCertificateCard(SAMPLE_CERT);
      });
    }
  }

  async function handleLookup(rawQuery) {
    const folio = String(rawQuery || '').trim();
    if (!folio) {
      if (queryInput) queryInput.focus();
      return;
    }

    const upper = folio.toUpperCase();
    if (upper === 'MUESTRA' || upper === 'EJEMPLO' || upper === 'MUESTRA-AST-2026' || upper === 'EJEMPLO-2026') {
      renderCertificateCard(SAMPLE_CERT);
      return;
    }

    // Hook preparado para consulta segura server-side (Firebase Cloud Function / Firestore)
    if (typeof window.AS_CERT_API_URL === 'string' && window.AS_CERT_API_URL.length > 0) {
      try {
        const res = await fetch(`${window.AS_CERT_API_URL}?folio=${encodeURIComponent(folio)}`, {
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.codigo) {
            renderCertificateCard(data);
            return;
          }
        }
      } catch {
        // Fallback seguro a verificación asistida oficial
      }
    }

    renderAssistedVerification(folio);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    handleLookup(queryInput ? queryInput.value : '');
  });

  if (sampleBtn) {
    sampleBtn.addEventListener('click', function () {
      if (queryInput) queryInput.value = SAMPLE_CERT.codigo;
      renderCertificateCard(SAMPLE_CERT);
    });
  }

  // Soporte de deep-link desde Home (/certificados?folio=... o /certificados?muestra=1)
  const params = new URLSearchParams(window.location.search);
  if (params.get('muestra') === '1') {
    if (queryInput) queryInput.value = SAMPLE_CERT.codigo;
    renderCertificateCard(SAMPLE_CERT);
  } else if (params.get('folio')) {
    const f = params.get('folio').trim();
    if (queryInput) queryInput.value = f;
    handleLookup(f);
  }
})();
