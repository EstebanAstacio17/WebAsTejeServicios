// Verificación oficial de certificados construida 100 % con nodos DOM seguros (sin innerHTML) y protección Ley 172-13.
// Conector opcional same-origin preparado para Firebase Cloud Function / Firestore vía window.AS_CERT_API_URL (ej. '/api/certificados').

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
      'Ejemplo ilustrativo del formato oficial emitido por AS-Teje Servicios para auditorías fiduciarias, bancarias y técnicas. Los certificados reales se validan únicamente por folio exacto.'
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function makeFieldBlock(label, value, valueClass) {
    const wrap = el('div');
    wrap.appendChild(el('span', 'text-xs uppercase tracking-wider font-semibold text-brand-muted block', label));
    wrap.appendChild(el('p', valueClass || 'text-brand-slate mt-0.5', value || '—'));
    return wrap;
  }

  function isSameOriginApi(urlStr) {
    if (typeof urlStr !== 'string' || !urlStr.trim()) return false;
    if (urlStr.startsWith('/') && !urlStr.startsWith('//')) return true;
    try {
      const parsed = new URL(urlStr, window.location.origin);
      return parsed.origin === window.location.origin;
    } catch {
      return false;
    }
  }

  function renderCertificateCard(cert) {
    if (!resultContainer || !initialState) return;
    initialState.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    resultContainer.replaceChildren();

    const article = el('article', 'surface-card overflow-hidden print-area');

    if (cert.isSample) {
      const banner = el(
        'div',
        'bg-amber-50 border-b border-amber-200 px-6 py-3 text-xs font-semibold text-amber-900 flex flex-wrap items-center justify-between gap-2'
      );
      banner.appendChild(el('span', '', 'DOCUMENTO DE MUESTRA · Formato ilustrativo sin validez legal'));
      banner.appendChild(el('span', '', 'Datos reales protegidos conforme a la Ley 172-13'));
      article.appendChild(banner);
    }

    // Encabezado oficial
    const header = el(
      'div',
      'bg-brand-deep text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800'
    );
    const leftHead = el('div');
    leftHead.appendChild(el('p', 'text-xs font-semibold uppercase tracking-wider text-sky-300', 'Certificado oficial de servicio y garantía'));
    leftHead.appendChild(el('h2', 'font-display font-bold text-xl sm:text-2xl text-white mt-1', 'AS-Teje Servicios SRL'));
    leftHead.appendChild(
      el('p', 'text-xs text-slate-300 mt-1', 'RNC 1-32-47891-3 · Licencia MSP #084 · Facturador Electrónico DGII (e-CF)')
    );

    const rightHead = el('div', 'sm:text-right');
    rightHead.appendChild(el('span', 'text-xs text-slate-400 block', 'Folio asignado'));
    rightHead.appendChild(el('span', 'font-mono font-bold text-lg text-white', cert.codigo));
    const badgeWrap = el('div', 'mt-2');
    const isVigente = cert.estado === 'vigente';
    badgeWrap.appendChild(
      el(
        'span',
        isVigente
          ? 'inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-700/50'
          : 'inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-amber-950/70 text-amber-300 border border-amber-700/50',
        isVigente ? 'Vigente y verificable' : 'En revisión / renovación'
      )
    );
    rightHead.appendChild(badgeWrap);
    header.append(leftHead, rightHead);
    article.appendChild(header);

    // Cuerpo
    const body = el('div', 'p-6 sm:p-8 space-y-6');

    const topGrid = el('div', 'grid grid-cols-1 md:grid-cols-2 gap-5 p-5 rounded-xl bg-surface border border-slate-200/80');
    const beneficiaryCol = el('div');
    beneficiaryCol.appendChild(el('span', 'text-xs uppercase tracking-wider font-semibold text-brand-muted block', 'Beneficiario'));
    beneficiaryCol.appendChild(el('p', 'font-display font-bold text-base text-brand-ink mt-1', cert.cliente));
    const rncP = el('p', 'text-xs text-brand-slate mt-1');
    rncP.appendChild(el('strong', '', 'RNC / ID: '));
    rncP.appendChild(document.createTextNode(String(cert.rnc || '—')));
    beneficiaryCol.appendChild(rncP);

    const projectCol = el('div');
    projectCol.appendChild(el('span', 'text-xs uppercase tracking-wider font-semibold text-brand-muted block', 'Proyecto / ubicación'));
    projectCol.appendChild(el('p', 'font-display font-bold text-base text-brand-ink mt-1', cert.proyecto));
    const scopeP = el('p', 'text-xs text-brand-slate mt-1');
    scopeP.appendChild(el('strong', '', 'Alcance: '));
    scopeP.appendChild(document.createTextNode(String(cert.areaTratada || '—')));
    projectCol.appendChild(scopeP);

    topGrid.append(beneficiaryCol, projectCol);
    body.appendChild(topGrid);

    const detailsGrid = el('div', 'grid grid-cols-1 md:grid-cols-2 gap-6 text-sm');
    const colLeft = el('div', 'space-y-4');
    colLeft.appendChild(makeFieldBlock('Tratamiento ejecutado', cert.servicio, 'font-semibold text-brand-ink mt-0.5'));
    colLeft.appendChild(makeFieldBlock('Principio activo / formulación', cert.productoUtilizado));
    colLeft.appendChild(makeFieldBlock('Registro sanitario', cert.registroSaludPublica, 'font-mono text-xs font-semibold text-brand-ink mt-0.5'));

    const colRight = el('div', 'space-y-4');
    colRight.appendChild(makeFieldBlock('Cobertura y vigencia', cert.duracionGarantia, 'font-semibold text-brand-eco mt-0.5'));

    const datesGrid = el('div', 'grid grid-cols-2 gap-3 text-xs');
    const dateStart = el('div', 'p-3 rounded-lg bg-surface border border-slate-200/70');
    dateStart.appendChild(el('span', 'text-brand-muted block', 'Fecha de aplicación'));
    dateStart.appendChild(el('span', 'font-semibold text-brand-ink mt-0.5 block', cert.fechaServicio));
    const dateEnd = el('div', 'p-3 rounded-lg bg-surface border border-slate-200/70');
    dateEnd.appendChild(el('span', 'text-brand-muted block', 'Vencimiento póliza'));
    dateEnd.appendChild(el('span', 'font-semibold text-brand-ink mt-0.5 block', cert.vencimientoGarantia));
    datesGrid.append(dateStart, dateEnd);
    colRight.appendChild(datesGrid);
    colRight.appendChild(makeFieldBlock('Responsable técnico', cert.tecnicoResponsable));

    detailsGrid.append(colLeft, colRight);
    body.appendChild(detailsGrid);

    const notes = el('div', 'p-4 rounded-xl bg-brand-teal-soft border border-cyan-900/15 text-xs sm:text-sm text-brand-ink leading-relaxed');
    notes.appendChild(el('strong', '', 'Dictamen técnico: '));
    notes.appendChild(document.createTextNode(String(cert.observaciones || '')));
    body.appendChild(notes);

    const actions = el('div', 'pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 no-print');
    const printBtn = el('button', 'btn-primary');
    printBtn.type = 'button';
    printBtn.id = 'btn-print-cert';
    printBtn.appendChild(el('span', '', 'Imprimir formato'));
    printBtn.addEventListener('click', function () {
      window.print();
    });

    const contactLink = el('a', 'btn-secondary');
    const contactBase = window.location.protocol === 'file:' ? 'contacto.html' : '/contacto';
    contactLink.href = `${contactBase}?servicio=Asesor%C3%ADa%20o%20Verificaci%C3%B3n%20T%C3%A9cnica`;
    contactLink.appendChild(el('span', '', 'Solicitar tratamiento con garantía'));

    actions.append(printBtn, contactLink);
    body.appendChild(actions);

    article.appendChild(body);
    resultContainer.appendChild(article);
  }

  function renderAssistedVerification(folio) {
    if (!resultContainer || !initialState) return;
    initialState.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    resultContainer.replaceChildren();

    const waUrl = `https://wa.me/18092323518?text=${encodeURIComponent(
      `Hola AS-Teje Servicios, solicito confirmación oficial de vigencia y autenticidad del certificado con folio: ${folio}`
    )}`;
    const mailUrl = `mailto:contacto@astejeservicios.com?subject=${encodeURIComponent(
      `Verificación oficial de certificado — Folio ${folio}`
    )}&body=${encodeURIComponent(
      `Solicito confirmación oficial de vigencia del certificado con folio: ${folio}\nEntidad / Solicitante:\nTeléfono de retorno:`
    )}`;

    const card = el('div', 'surface-card p-6 sm:p-10 space-y-6');
    const head = el('div', 'flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200');
    const titleWrap = el('div');
    titleWrap.appendChild(el('p', 'text-xs font-semibold uppercase tracking-wider text-brand-teal', 'Verificación protegida por Dirección Técnica'));
    const h2 = el('h2', 'heading-card text-brand-ink mt-1');
    h2.appendChild(document.createTextNode('Folio consultado: '));
    h2.appendChild(el('span', 'font-mono text-brand-navy break-all', folio));
    titleWrap.appendChild(h2);

    const badge = el(
      'span',
      'text-xs font-semibold text-brand-eco bg-brand-eco-soft border border-emerald-900/15 px-3 py-1 rounded-md',
      'Protección Ley 172-13'
    );
    head.append(titleWrap, badge);
    card.appendChild(head);

    const desc = el('p', 'text-sm sm:text-[15px] text-brand-slate leading-relaxed');
    desc.appendChild(
      document.createTextNode(
        'Para proteger los datos confidenciales de proyectos, RNC y contratos de nuestros clientes, la confirmación oficial de vigencia y copia certificada del folio '
      )
    );
    desc.appendChild(el('strong', 'break-all', folio));
    desc.appendChild(
      document.createTextNode(' se entrega directamente por nuestra Dirección Técnica en respuesta rápida.')
    );
    card.appendChild(desc);

    const actions = el('div', 'flex flex-col sm:flex-row flex-wrap gap-3');
    const waLink = el('a', 'btn-whatsapp');
    waLink.href = waUrl;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.appendChild(el('span', '', 'Validar folio por WhatsApp'));

    const mailLink = el('a', 'btn-primary');
    mailLink.href = mailUrl;
    mailLink.appendChild(el('span', '', 'Solicitar confirmación por correo'));

    const inlineSampleBtn = el('button', 'btn-secondary');
    inlineSampleBtn.type = 'button';
    inlineSampleBtn.id = 'btn-inline-sample';
    inlineSampleBtn.appendChild(el('span', '', 'Ver certificado modelo'));
    inlineSampleBtn.addEventListener('click', function () {
      renderCertificateCard(SAMPLE_CERT);
    });

    actions.append(waLink, mailLink, inlineSampleBtn);
    card.appendChild(actions);
    resultContainer.appendChild(card);
  }

  async function handleLookup(rawQuery) {
    const folio = String(rawQuery || '').trim().slice(0, 80);
    if (!folio) {
      if (queryInput) queryInput.focus();
      return;
    }

    const upper = folio.toUpperCase();
    if (upper === 'MUESTRA' || upper === 'EJEMPLO' || upper === 'MUESTRA-AST-2026' || upper === 'EJEMPLO-2026') {
      renderCertificateCard(SAMPLE_CERT);
      return;
    }

    // Hook preparado para consulta same-origin (Firebase Cloud Function / rewrite /api/certificados)
    if (isSameOriginApi(window.AS_CERT_API_URL)) {
      try {
        const res = await fetch(`${window.AS_CERT_API_URL}?folio=${encodeURIComponent(folio)}`, {
          headers: { Accept: 'application/json' },
          credentials: 'same-origin'
        });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.codigo === 'string' && data.codigo.trim()) {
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
