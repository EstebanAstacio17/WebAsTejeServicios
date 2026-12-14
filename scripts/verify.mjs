import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');

const errors = [];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function resolveTarget(fromHtmlFile, rawRef) {
  const clean = rawRef.split('#')[0].split('?')[0];
  if (!clean) return true; // solo #anchor

  let candidateBase;
  if (clean.startsWith('/')) {
    candidateBase = clean === '/' ? path.join(PUBLIC, 'index.html') : path.join(PUBLIC, clean.replace(/^\/+/, ''));
  } else {
    candidateBase = path.resolve(path.dirname(fromHtmlFile), clean);
  }

  if (!candidateBase.startsWith(PUBLIC)) return false;
  if (await exists(candidateBase)) return true;
  if (await exists(`${candidateBase}.html`)) return true;
  if (await exists(path.join(candidateBase, 'index.html'))) return true;
  return false;
}

async function run() {
  const allFiles = await walk(PUBLIC);
  const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
  const jsFiles = allFiles.filter((f) => f.endsWith('.js'));

  if (htmlFiles.length < 10) {
    errors.push(`Se esperaban al menos 10 archivos HTML generados; encontrados: ${htmlFiles.length}`);
  }

  // 1. Verificar CSS compilado
  const cssPath = path.join(PUBLIC, 'css', 'main.min.css');
  if (!(await exists(cssPath))) {
    errors.push('Falta public/css/main.min.css compilado.');
  } else {
    const cssStat = await fs.stat(cssPath);
    if (cssStat.size < 4000) {
      errors.push(`public/css/main.min.css parece incompleto (${cssStat.size} bytes).`);
    }
  }

  // 2. Verificar firebase.json y CSP estricta
  const fb = JSON.parse(await fs.readFile(path.join(ROOT, 'firebase.json'), 'utf8'));
  const allHeaders = (fb.hosting?.headers || []).flatMap((h) => h.headers || []);
  const cspHeader = allHeaders.find((h) => h.key === 'Content-Security-Policy');
  if (!cspHeader) {
    errors.push('firebase.json no define Content-Security-Policy.');
  } else {
    if (cspHeader.value.includes('cdn.tailwindcss.com')) {
      errors.push('CSP todavía referencia cdn.tailwindcss.com.');
    }
    if (/script-src[^;]*unsafe-inline/.test(cspHeader.value)) {
      errors.push("CSP todavía contiene 'unsafe-inline' en script-src.");
    }
  }

  // 3. Verificar robots.txt
  const robots = await fs.readFile(path.join(PUBLIC, 'robots.txt'), 'utf8');
  if (/Disallow:\s*\/(pags\/js|js|css)/i.test(robots)) {
    errors.push('robots.txt está bloqueando recursos JS o CSS necesarios para Googlebot.');
  }

  // 4. Verificar site.webmanifest
  const manifest = JSON.parse(await fs.readFile(path.join(PUBLIC, 'site.webmanifest'), 'utf8'));
  for (const ic of manifest.icons || []) {
    if (!(await resolveTarget(path.join(PUBLIC, 'index.html'), ic.src))) {
      errors.push(`site.webmanifest apunta a icono inexistente: ${ic.src}`);
    }
  }

  // 5. Verificar sitemap.xml (sin #hash)
  const sitemap = await fs.readFile(path.join(PUBLIC, 'sitemap.xml'), 'utf8');
  if (sitemap.includes('#')) {
    errors.push('sitemap.xml contiene fragmentos #hash no válidos para indexación.');
  }

  const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

  // 6. Auditar cada página HTML
  for (const file of htmlFiles) {
    const rel = path.relative(PUBLIC, file);
    const html = await fs.readFile(file, 'utf8');
    const is404 = rel === '404.html';

    if (html.includes('cdn.tailwindcss.com')) {
      errors.push(`${rel}: contiene cdn.tailwindcss.com en producción.`);
    }
    if (html.includes('bootstrap@')) {
      errors.push(`${rel}: contiene Bootstrap legado.`);
    }

    const inlineHandlerMatch = html.match(/\son(?:click|submit|error|load|change|input)\s*=/i);
    if (inlineHandlerMatch) {
      errors.push(`${rel}: contiene manejador inline (${inlineHandlerMatch[0].trim()}).`);
    }

    const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    for (const [, attrs, body] of scriptTags) {
      const hasSrc = /\bsrc\s*=/.test(attrs);
      const isJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(attrs);
      if (!hasSrc && !isJsonLd) {
        errors.push(`${rel}: contiene <script> inline ejecutable prohibido por CSP.`);
      }
      if (isJsonLd) {
        try {
          JSON.parse(body);
        } catch (err) {
          errors.push(`${rel}: JSON-LD inválido (${err.message}).`);
        }
      }
    }

    const emojiMatch = html.match(emojiRegex);
    if (emojiMatch) {
      errors.push(`${rel}: contiene emoji nativo (${emojiMatch[0]}).`);
    }

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) {
      errors.push(`${rel}: debe tener exactamente 1 <h1> (encontrados: ${h1Count}).`);
    }

    if (!/<title>[^<]{10,}<\/title>/.test(html)) {
      errors.push(`${rel}: falta <title> descriptivo.`);
    }
    if (!/<meta\s+name="description"\s+content="[^"]{30,}"/i.test(html)) {
      errors.push(`${rel}: falta meta description.`);
    }
    if (!/<link\s+rel="canonical"\s+href="https:\/\/astejeservicios\.com/i.test(html)) {
      errors.push(`${rel}: falta canonical válido.`);
    }

    const iframes = [...html.matchAll(/<iframe\b([^>]*)>/gi)];
    for (const [, attrs] of iframes) {
      if (!/\btitle\s*=\s*"[^"]+"/i.test(attrs)) {
        errors.push(`${rel}: <iframe> sin atributo title accesible.`);
      }
    }

    const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
    for (const [, attrs] of imgs) {
      if (!/\balt\s*=\s*"[^"]+"/i.test(attrs)) {
        errors.push(`${rel}: <img> sin atributo alt descriptivo.`);
      }
      const srcMatch = attrs.match(/\bsrc\s*=\s*"([^"]+)"/i);
      if (srcMatch && !/^https?:|^data:/i.test(srcMatch[1])) {
        if (srcMatch[1].includes(' ')) {
          errors.push(`${rel}: ruta de imagen contiene espacios (${srcMatch[1]}).`);
        }
        if (!is404 && srcMatch[1].startsWith('/')) {
          errors.push(`${rel}: ruta absoluta '${srcMatch[1]}' rompe apertura por file:///`);
        }
        if (!(await resolveTarget(file, srcMatch[1]))) {
          errors.push(`${rel}: imagen no encontrada (${srcMatch[1]}).`);
        }
      }
    }

    // Verificar todos los enlaces locales (relativos y absolutos)
    const refs = [...html.matchAll(/\b(?:href|src|srcset|action)="([^"]+)"/gi)];
    for (const [, ref] of refs) {
      if (/^(https?:|mailto:|tel:|data:|#)/i.test(ref)) continue;
      if (!is404 && ref.startsWith('/')) {
        errors.push(`${rel}: referencia absoluta '${ref}' rompe apertura local por file:///`);
      }
      if (!(await resolveTarget(file, ref))) {
        errors.push(`${rel}: referencia local rota -> ${ref}`);
      }
    }
  }

  // 7. Verificar JS sin emojis ni enlaces rotos de LinkedIn
  for (const file of jsFiles) {
    const rel = path.relative(PUBLIC, file);
    const code = await fs.readFile(file, 'utf8');
    if (emojiRegex.test(code)) {
      errors.push(`${rel}: contiene emojis en mensajes JS.`);
    }
    if (code.includes('viewAsMember=true')) {
      errors.push(`${rel}: contiene enlace de administrador LinkedIn.`);
    }
  }

  if (errors.length > 0) {
    console.error(`\nFALLARON ${errors.length} validaciones:`);
    for (const e of errors) console.error('  -', e);
    process.exit(1);
  }

  const cssStat = await fs.stat(cssPath);
  console.log(`\nAUDITORÍA AUTOMATIZADA SUPERADA AL 100 %`);
  console.log(`  - Páginas HTML validadas: ${htmlFiles.length} (100 % compatibles con file:// y Firebase cleanUrls)`);
  console.log(`  - Scripts JS validados: ${jsFiles.length}`);
  console.log(`  - CSS compilado minificado: ${(cssStat.size / 1024).toFixed(1)} KB`);
  console.log(`  - CSP estricta sin 'unsafe-inline' ni Play CDN: OK`);
  console.log(`  - Enlaces internos, imágenes, JSON-LD, robots.txt y sitemap.xml: OK`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
