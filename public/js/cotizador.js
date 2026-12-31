// Cotizador referencial transparente en RD$ con control estricto de estado válido y traspaso hacia Contacto/WhatsApp

(function () {
  'use strict';

  const form = document.getElementById('cotizador-form');
  if (!form) return;

  const servicioSelect = document.getElementById('servicio-tipo');
  const areaInput = document.getElementById('area');
  const frecuenciaSelect = document.getElementById('frecuencia');
  const tipoClienteSelect = document.getElementById('tipo-cliente');
  const errorBox = document.getElementById('cotizador-error');
  const rangoEl = document.getElementById('cotizacion-rango');
  const resumenEl = document.getElementById('cotizacion-resumen');
  const waBtn = document.getElementById('cotizar-whatsapp-btn');
  const contactBtn = document.getElementById('cotizar-contacto-btn');

  const RATES_M2 = {
    general: 60,
    termitas: 225,
    especial: 95,
    maritimo: 320
  };

  const FREQ_CONFIG = {
    unica: { factor: 1.0, base: 5000 },
    mensual: { factor: 0.85, base: 2500 },
    trimestral: { factor: 0.9, base: 3500 },
    anual: { factor: 0.8, base: 8000 }
  };

  const CLIENT_FACTOR = {
    general: 1.0,
    residencial: 1.0,
    educacion: 1.05,
    construccion: 1.15,
    naviera: 1.25
  };

  const SERVICE_TO_CONTACT = {
    general: 'Control de Plagas Comerciales y Residenciales',
    termitas: 'Protección Anti-Termitas Zapatas',
    especial: 'Control de Plagas Comerciales y Residenciales',
    maritimo: 'Fumigación Marítima NIMF-15'
  };

  const currencyFormatter = new Intl.NumberFormat('es-DO', {
    style: 'currency',
    currency: 'DOP',
    maximumFractionDigits: 0
  });

  function roundHundred(value) {
    return Math.round(value / 100) * 100;
  }

  function clearStoredQuote() {
    try {
      window.sessionStorage.removeItem('as_quote_prefill');
    } catch {
      // Silencioso si sessionStorage está restringido
    }
  }

  function setActionsEnabled(enabled) {
    [waBtn, contactBtn].forEach(function (btn) {
      if (!btn) return;
      btn.setAttribute('aria-disabled', String(!enabled));
      btn.classList.toggle('opacity-50', !enabled);
      btn.classList.toggle('pointer-events-none', !enabled);
      if (enabled) {
        btn.removeAttribute('tabindex');
      } else {
        btn.setAttribute('tabindex', '-1');
        btn.setAttribute('href', '#cotizador-form');
      }
    });
  }

  [waBtn, contactBtn].forEach(function (btn) {
    if (!btn) return;
    btn.addEventListener('click', function (event) {
      if (btn.getAttribute('aria-disabled') === 'true') {
        event.preventDefault();
        if (areaInput) areaInput.focus();
      }
    });
  });

  function applyQueryPreset() {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get('servicio');
    if (svc && RATES_M2[svc] && servicioSelect) {
      servicioSelect.value = svc;
      if (svc === 'termitas' && tipoClienteSelect) {
        tipoClienteSelect.value = 'construccion';
      } else if (svc === 'maritimo' && tipoClienteSelect) {
        tipoClienteSelect.value = 'naviera';
      }
    }
  }

  function updateCalculation() {
    const rawValue = areaInput ? areaInput.value.trim() : '';
    const area = Number(rawValue);
    const isValid = rawValue !== '' && Number.isFinite(area) && area >= 50 && area <= 50000;

    if (!isValid) {
      if (errorBox) errorBox.classList.remove('hidden');
      if (rangoEl) rangoEl.textContent = 'Área fuera de rango';
      if (resumenEl) resumenEl.textContent = 'Ingrese un valor entre 50 m² y 50,000 m².';
      clearStoredQuote();
      setActionsEnabled(false);
      return;
    }

    if (errorBox) errorBox.classList.add('hidden');

    const svcKey = servicioSelect.value;
    const freqKey = frecuenciaSelect.value;
    const clientKey = tipoClienteSelect.value;

    const rate = RATES_M2[svcKey] || 60;
    const freq = FREQ_CONFIG[freqKey] || FREQ_CONFIG.unica;
    const clientMult = CLIENT_FACTOR[clientKey] || 1.0;

    const baseTotal = area * rate * freq.factor * clientMult + freq.base;
    const low = roundHundred(baseTotal * 0.9);
    const high = roundHundred(baseTotal * 1.1);

    const rangeText = `${currencyFormatter.format(low)} – ${currencyFormatter.format(high)}`;
    const svcLabel = servicioSelect.selectedOptions[0]?.text || svcKey;
    const freqLabel = frecuenciaSelect.selectedOptions[0]?.text || freqKey;
    const clientLabel = tipoClienteSelect.selectedOptions[0]?.text || clientKey;

    if (rangoEl) rangoEl.textContent = rangeText;
    if (resumenEl) {
      resumenEl.textContent = `Referencia para ${area.toLocaleString('es-DO')} m² · ${freqLabel}`;
    }

    const waMessage = [
      'Hola AS-Teje Servicios, realicé una estimación en el cotizador web y deseo coordinar inspección técnica:',
      `- Servicio: ${svcLabel}`,
      `- Área estimada: ${area} m²`,
      `- Frecuencia: ${freqLabel}`,
      `- Sector / inmueble: ${clientLabel}`,
      `- Rango estimado en web: ${rangeText}`,
      '',
      '¿Qué disponibilidad tienen para una evaluación?'
    ].join('\n');

    if (waBtn) {
      waBtn.href = `https://wa.me/18092323518?text=${encodeURIComponent(waMessage)}`;
    }

    const contactPayload = {
      servicio: SERVICE_TO_CONTACT[svcKey] || '',
      servicioLabel: svcLabel,
      area,
      frecuencia: freqLabel,
      cliente: clientLabel,
      rango: rangeText
    };

    try {
      window.sessionStorage.setItem('as_quote_prefill', JSON.stringify(contactPayload));
    } catch {
      // Silencioso si sessionStorage está restringido
    }

    if (contactBtn) {
      const targetSvc = encodeURIComponent(contactPayload.servicio);
      const baseContact = window.location.protocol === 'file:' ? 'contacto.html' : '/contacto';
      contactBtn.href = `${baseContact}?desde=cotizador&servicio=${targetSvc}`;
    }

    setActionsEnabled(true);
  }

  document.querySelectorAll('[data-area-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const preset = btn.getAttribute('data-area-preset');
      if (preset && areaInput) {
        areaInput.value = preset;
        updateCalculation();
      }
    });
  });

  [servicioSelect, areaInput, frecuenciaSelect, tipoClienteSelect].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', updateCalculation);
    el.addEventListener('change', updateCalculation);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    updateCalculation();
  });

  applyQueryPreset();
  updateCalculation();
})();
