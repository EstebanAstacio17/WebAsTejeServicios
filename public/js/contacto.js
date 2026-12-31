// Formulario de contacto empresarial con pre-llenado validado desde cotizador, validación accesible y envío AJAX sin innerHTML

(function () {
  'use strict';

  const form = document.getElementById('contacto-form');
  if (!form) return;

  const submitBtn = document.getElementById('contacto-submit');
  const submitLabel = document.getElementById('contacto-submit-label');
  const feedbackDiv = document.getElementById('contacto-feedback');
  const servicioSelect = document.getElementById('servicio-interes');
  const mensajeField = document.getElementById('mensaje');
  const prefillNotice = document.getElementById('cotizador-prefill-notice');
  const prefillText = document.getElementById('cotizador-prefill-text');

  function cleanText(value, maxLen) {
    return String(value || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
  }

  function applyPrefill() {
    const params = new URLSearchParams(window.location.search);
    const servicioParam = params.get('servicio');
    const desde = params.get('desde');

    if (servicioParam && servicioSelect) {
      const options = Array.from(servicioSelect.options);
      const match = options.find((opt) => opt.value.toLowerCase() === servicioParam.toLowerCase());
      if (match) {
        servicioSelect.value = match.value;
      }
    }

    if (desde === 'cotizador') {
      try {
        const raw = window.sessionStorage.getItem('as_quote_prefill');
        if (!raw) return;
        const data = JSON.parse(raw);
        const area = Number(data?.area);
        if (!Number.isFinite(area) || area < 50 || area > 50000) return;

        const servicio = cleanText(data.servicio, 120);
        const servicioLabel = cleanText(data.servicioLabel || servicio, 140);
        const frecuencia = cleanText(data.frecuencia, 80);
        const cliente = cleanText(data.cliente, 80);
        const rango = cleanText(data.rango, 60);

        if (servicio && servicioSelect) {
          const match = Array.from(servicioSelect.options).find((opt) => opt.value === servicio);
          if (match) servicioSelect.value = match.value;
        }
        if (mensajeField && !mensajeField.value.trim()) {
          mensajeField.value = [
            'Solicitud de cotización formal basada en el cotizador en línea:',
            `- Servicio: ${servicioLabel}`,
            `- Área estimada: ${area} m²`,
            `- Frecuencia: ${frecuencia}`,
            `- Sector / inmueble: ${cliente}`,
            `- Rango preliminar visto en web: ${rango}`
          ].join('\n');
        }
        if (prefillNotice && prefillText) {
          prefillText.textContent = `Cargamos su estimado preliminar (${area} m² · ${rango}). Complete sus datos para enviar la solicitud formal.`;
          prefillNotice.classList.remove('hidden');
        }
      } catch {
        // Ignorar si sessionStorage no está disponible o el JSON es inválido
      }
    }
  }

  function showFeedback(type, title, detail, whatsappUrl) {
    if (!feedbackDiv) return;
    feedbackDiv.replaceChildren();
    feedbackDiv.className =
      type === 'success'
        ? 'mt-4 p-4 rounded-xl bg-brand-eco-soft border border-emerald-900/20 text-slate-900 text-sm space-y-2'
        : 'mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm space-y-1.5';

    const strong = document.createElement('p');
    strong.className = 'font-semibold';
    strong.textContent = title;
    feedbackDiv.appendChild(strong);

    if (detail) {
      const p = document.createElement('p');
      p.className = 'text-slate-700 leading-relaxed';
      p.textContent = detail;
      feedbackDiv.appendChild(p);
    }

    if (whatsappUrl && /^https:\/\/wa\.me\//.test(whatsappUrl)) {
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className =
        'inline-flex items-center gap-1.5 text-brand-eco font-semibold underline underline-offset-4 mt-1';
      link.textContent = 'Si requiere atención urgente, continúe por WhatsApp (809) 232-3518';
      feedbackDiv.appendChild(link);
    }
  }

  function validateForm() {
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const telefono = document.getElementById('telefono');
    const privacidad = document.getElementById('privacidad');

    if (!nombre.value.trim()) {
      showFeedback('error', 'Falta su nombre completo', 'Por favor indique su nombre para dirigirle la respuesta.');
      nombre.focus();
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      showFeedback('error', 'Correo electrónico no válido', 'Verifique que el correo tenga formato válido (ej. nombre@empresa.com).');
      email.focus();
      return false;
    }

    const digits = telefono.value.replace(/\D/g, '');
    if (digits.length < 7) {
      showFeedback('error', 'Teléfono o WhatsApp incompleto', 'Indique un número de contacto válido para coordinar su inspección.');
      telefono.focus();
      return false;
    }

    if (!servicioSelect.value) {
      showFeedback('error', 'Seleccione el servicio de interés', 'Esto nos permite asignar el especialista correcto desde el primer contacto.');
      servicioSelect.focus();
      return false;
    }

    if (!mensajeField.value.trim() || mensajeField.value.trim().length < 8) {
      showFeedback('error', 'Agregue un breve detalle de su solicitud', 'Indique el tipo de plaga, área aproximada o fecha deseada.');
      mensajeField.focus();
      return false;
    }

    if (!privacidad.checked) {
      showFeedback(
        'error',
        'Aceptación de políticas requerida',
        'Debe aceptar la Política de Privacidad (Ley 172-13) y los Términos de Servicio antes de enviar.'
      );
      privacidad.focus();
      return false;
    }

    return true;
  }

  let isSubmitting = false;

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (isSubmitting) return;
    if (!validateForm()) return;

    isSubmitting = true;
    const originalLabel = submitLabel ? submitLabel.textContent : 'Enviar solicitud';
    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Enviando solicitud...';

    const nombreVal = document.getElementById('nombre').value.trim();
    const servicioVal = servicioSelect.value;
    const waFollowUp = `https://wa.me/18092323518?text=${encodeURIComponent(
      `Hola AS-Teje Servicios, acabo de enviar una solicitud en el sitio web a nombre de ${nombreVal} para: ${servicioVal}.`
    )}`;

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        showFeedback(
          'success',
          'Solicitud enviada correctamente.',
          'Nuestro equipo técnico revisará su requerimiento y responderá en menos de 24 horas hábiles.',
          waFollowUp
        );
        form.reset();
        try {
          window.sessionStorage.removeItem('as_quote_prefill');
        } catch {
          // ignore
        }
        if (prefillNotice) prefillNotice.classList.add('hidden');
      } else {
        let errDetail = 'No fue posible procesar el envío en este momento. Intente nuevamente o escríbanos por WhatsApp.';
        try {
          const data = await response.json();
          if (data && Array.isArray(data.errors) && data.errors[0]?.message) {
            errDetail = String(data.errors[0].message);
          }
        } catch {
          // fallback message
        }
        showFeedback('error', 'No se pudo enviar el formulario', errDetail, waFollowUp);
      }
    } catch {
      showFeedback(
        'error',
        'Error de conexión al enviar',
        'Verifique su conexión a internet o contáctenos directamente por teléfono o WhatsApp.',
        waFollowUp
      );
    } finally {
      isSubmitting = false;
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = originalLabel;
    }
  });

  applyPrefill();
})();
