# Sitio Web Corporativo — AS-Teje Servicios SRL

Sitio web estático multipágina de **AS-Teje Servicios** (`AS-Teje Servicios SRL`, RNC `1-32-47891-3`, Licencia MSP `#084`), orientado a control de plagas, protección estructural anti-termitas en zapatas y maderas, fumigación portuaria NIMF-15 y Manejo Integrado de Plagas (MIP) en República Dominicana.

Dominio en producción: `https://astejeservicios.com` (Firebase Hosting).

---

## Stack Tecnológico Real

- **Generación estática:** Node.js (`>= 20`, verificado en `v22.14.0`, módulos ESM) sin frameworks pesados ni dependencias JavaScript en producción (`0` dependencias runtime).
- **Estilos:** Tailwind CSS `v4` (`@tailwindcss/cli`) compilado y minificado en `public/css/main.min.css` (`~40.8 KB`). No utiliza Play CDN en producción.
- **Interactividad cliente:** JavaScript vanilla modular en `public/js/` construido exclusivamente con nodos DOM (`textContent`, sin `innerHTML` ni manejadores inline).
- **Optimización de activos:** `sharp` (`^0.35.6`, solo en desarrollo) para generar WebP/PNG optimizados, favicons exactos (`16px` a `512px`) y portada Open Graph (`1200×630`).
- **Hosting y seguridad:** Firebase Hosting (`firebase.json`) con `cleanUrls: true`, `trailingSlash: false`, cabeceras de seguridad HTTP y caché diferenciada.
- **Formulario de contacto:** envío AJAX hacia Formspree con validación cliente, protección anti-doble envío y campo honeypot (`_gotcha`).

---

## Estructura del Proyecto

```text
.
├── firebase.json                 # cleanUrls, redirecciones 301, CSP estricta y Cache-Control
├── package.json                  # Scripts de build, verificación, optimización y vista previa
├── scripts/
│   ├── optimize-assets.mjs       # Procesa src/assets/ -> public/imgs/ (WebP, PNG, ICO, OG 1200x630)
│   ├── build.mjs                 # Genera las 15 páginas HTML estáticas, sitemap.xml, robots.txt y manifest
│   ├── verify.mjs                # Auditoría estática, case-sensitivity (disco/Git), SEO y seguridad
│   └── preview.mjs               # Servidor HTTP local con soporte de cleanUrls y 404 real
├── src/
│   ├── assets/                   # Activos maestros originales (logotipos, sellos y clientes)
│   ├── data/site.mjs             # Fuente única de verdad (marca, horarios, servicios, FAQ, blog)
│   ├── layouts/base.mjs          # Plantilla HTML maestra, metadatos SEO/OG y Schema JSON-LD
│   ├── lib/
│   │   ├── icons.mjs             # Iconografía SVG técnica uniforme (sin emojis nativos)
│   │   └── urls.mjs              # Resolutor de rutas relativas compatibles con file:/// y cleanUrls
│   ├── pages/                    # Generadores de cada página (home, servicios, nosotros, etc.)
│   ├── partials/                 # Cabecera (header.mjs) y pie de página (footer.mjs) compartidos
│   └── styles/input.css          # Tokens de diseño WCAG AA, tipografía clamp() y estilos de impresión
└── public/                       # Carpeta de salida desplegada por Firebase Hosting
    ├── index.html ... terminos.html, 404.html
    ├── blog/*.html               # Artículos técnicos completos
    ├── css/main.min.css          # CSS compilado de producción
    ├── imgs/                     # Imágenes optimizadas, favicons y og-cover.jpg
    ├── js/                       # main.js, cotizador.js, contacto.js, certificados.js, blog.js
    ├── robots.txt
    ├── sitemap.xml
    └── site.webmanifest
```

---

## Compatibilidad Dual (`file:///` y Firebase Hosting)

Las 14 páginas principales (`public/*.html` y `public/blog/*.html`) se generan con **rutas relativas por nivel** mediante `src/lib/urls.mjs`:
- Abrir `public/index.html` directamente desde el explorador de archivos (`file:///`) carga estilos, imágenes, scripts y navegación interna sin requerir servidor.
- Al desplegar en Firebase Hosting (`cleanUrls: true`, `trailingSlash: false`), las rutas se sirven limpias (`/servicios`, `/cotizador`, `/blog/tratamiento-zapatas-termitas`) manteniendo los `canonical` y `sitemap.xml` en formato limpio.
- `public/404.html` utiliza rutas absolutas (`/`) para conservar estilos e imágenes sin importar la profundidad de la ruta inexistente solicitada.

---

## Comandos Principales

```bash
# Instalar dependencias de desarrollo
npm install

# Regenerar imágenes WebP/PNG, favicons y portada Open Graph desde src/assets/
npm run optimize:assets

# Compilar páginas HTML estáticas, SEO (sitemap/robots/manifest) y CSS minificado
npm run build

# Ejecutar auditoría automatizada de calidad, SEO, casing y seguridad
npm run verify

# Iniciar servidor de vista previa local en http://127.0.0.1:4173
npm run preview

# Publicar en Firebase Hosting (requiere autenticación en Firebase CLI)
firebase deploy
```

---

## Edición de Contenido (Fuente Única de Verdad)

Los datos corporativos, horarios, teléfonos, credenciales, clientes, servicios, preguntas frecuentes, catálogo de productos y artículos del blog se centralizan en `src/data/site.mjs`. Tras cualquier modificación:

1. Ejecutar `npm run build`
2. Ejecutar `npm run verify`
3. Revisar con `npm run preview` o abriendo `public/index.html`

---

## Seguridad, Privacidad y Contratos de Integración

- **Content Security Policy (CSP):** configurada en `firebase.json` con `script-src 'self'` (sin `'unsafe-inline'` ni CDNs de scripts), `object-src 'none'`, `base-uri 'self'`, `form-action 'self' https://formspree.io`, `frame-src` limitado a Google Maps y `frame-ancestors 'self'`.
- **Seguridad DOM cliente:** los 5 scripts de `public/js/` operan con `addEventListener` y nodos DOM (`document.createElement` / `textContent`), prohibiendo `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` y `eval` (verificado por `npm run verify`).
- **Protección de datos (Ley 172-13) en `/certificados`:** no se almacenan registros reales de clientes ni RNC en archivos estáticos públicos. El módulo `public/js/certificados.js` ofrece verificación asistida por folio y un certificado de muestra claramente etiquetado.
- **Contrato futuro para validación automatizada de folios:** `public/js/certificados.js` admite `window.AS_CERT_API_URL` únicamente sobre rutas **same-origin** (por ejemplo `/api/certificados` mediante rewrite de Firebase Hosting hacia una Cloud Function respaldada por Firestore), manteniendo intacta la directiva `connect-src 'self'`.

---

## Qué Valida `npm run verify`

- Existencia y tamaño válido de `public/css/main.min.css`.
- CSP estricta en `firebase.json` sin `'unsafe-inline'` ni `cdn.tailwindcss.com`.
- Ausencia de bloqueos a JS/CSS en `public/robots.txt`.
- Paridad 1:1 entre `public/sitemap.xml` y todas las páginas HTML indexables (sin fragmentos `#hash`).
- Integridad sensible a mayúsculas/minúsculas (`case-sensitive`) de todas las referencias locales en disco y coherencia con el índice de Git (`git ls-files public/`).
- Exactamente un `<h1>`, `<title>`, `<meta description>`, `<link rel="canonical">`, `alt` en imágenes, `title` en `<iframe>` y JSON-LD válido en cada página.
- Ausencia de scripts o manejadores inline, emojis nativos, `innerHTML` y `eval` en `public/js/`.

---

## Limitaciones Conocidas y Pendientes

- **Testimonios reales:** `TESTIMONIALS` en `src/data/site.mjs` permanece vacío intencionalmente hasta contar con citas autorizadas por clientes reales.
- **Backend de verificación automática de certificados:** actualmente opera en modo de verificación asistida por Dirección Técnica + certificado de muestra; la consulta automatizada en tiempo real requiere implementar y desplegar un endpoint same-origin (`/api/certificados`) con Firestore/Cloud Functions y control de acceso por folio exacto.
- **Formulario de contacto:** depende de la cuota y disponibilidad de la cuenta configurada en Formspree (`https://formspree.io/f/xblbvqga`).
