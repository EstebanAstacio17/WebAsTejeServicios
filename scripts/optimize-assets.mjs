import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const LEGACY_IMGS = path.join(ROOT, 'public', 'imgs');
const SRC_ASSETS = path.join(ROOT, 'src', 'assets');
const OUT_IMGS = path.join(ROOT, 'public', 'imgs');
const OUT_CLIENTES = path.join(OUT_IMGS, 'clientes');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function ensureSourceMaster(legacyRelPath, srcRelPath) {
  const srcPath = path.join(SRC_ASSETS, srcRelPath);
  if (await exists(srcPath)) return srcPath;
  const legacyPath = path.join(LEGACY_IMGS, legacyRelPath);
  if (!(await exists(legacyPath))) {
    throw new Error(`No se encontró activo maestro: ${legacyPath} ni ${srcPath}`);
  }
  await fs.mkdir(path.dirname(srcPath), { recursive: true });
  await fs.copyFile(legacyPath, srcPath);
  return srcPath;
}

async function savePair(inputPath, outBaseName, { maxWidth, maxHeight, trim = false, quality = 90 }) {
  let pipeline = sharp(inputPath);
  if (trim) {
    pipeline = pipeline.trim({ threshold: 10 });
  }
  const resized = pipeline.resize({
    width: maxWidth,
    height: maxHeight,
    fit: 'inside',
    withoutEnlargement: true
  });

  const webpPath = `${outBaseName}.webp`;
  const pngPath = `${outBaseName}.png`;
  await resized.clone().webp({ quality, alphaQuality: 95 }).toFile(webpPath);
  await resized.clone().png({ compressionLevel: 9, palette: false }).toFile(pngPath);

  const meta = await sharp(pngPath).metadata();
  return { width: meta.width, height: meta.height };
}

async function generateFaviconIco(pngBuffers) {
  // Crea un ICO estándar (formato moderno con payloads PNG embebidos) de 16x16, 32x32 y 48x48.
  const count = pngBuffers.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;
  const dirEntries = [];

  for (const { size, buffer } of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size === 256 ? 0 : size, 0); // width
    entry.writeUInt8(size === 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // colors
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += buffer.length;
  }

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = icon
  header.writeUInt16LE(count, 4);

  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map((b) => b.buffer)]);
}

async function buildOgCover(logoWhitePath, outPath) {
  const logoBuf = await sharp(logoWhitePath)
    .trim({ threshold: 10 })
    .resize({ width: 220, height: 132, fit: 'inside' })
    .png()
    .toBuffer();

  const logoMeta = await sharp(logoBuf).metadata();

  const bgSvg = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#091633"/>
        <stop offset="55%" stop-color="#102A71"/>
        <stop offset="100%" stop-color="#0C2258"/>
      </linearGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0E9FB6"/>
        <stop offset="100%" stop-color="#2FA866"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <!-- Retícula arquitectónica sutil -->
    <g stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1">
      <line x1="88" y1="0" x2="88" y2="630"/>
      <line x1="1112" y1="0" x2="1112" y2="630"/>
      <line x1="0" y1="88" x2="1200" y2="88"/>
      <line x1="0" y1="542" x2="1200" y2="542"/>
      <line x1="780" y1="88" x2="780" y2="542"/>
    </g>
    <!-- Acento de marca superior -->
    <rect x="88" y="88" width="120" height="4" rx="2" fill="url(#accent)"/>
    <!-- Kicker -->
    <text x="88" y="275" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#7DD3FC" letter-spacing="3">
      AS-TEJE SERVICIOS · REPÚBLICA DOMINICANA
    </text>
    <!-- Titular principal -->
    <text x="88" y="340" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="700" fill="#FFFFFF">
      Control de plagas certificado y
    </text>
    <text x="88" y="400" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="700" fill="#FFFFFF">
      protección estructural anti-termitas
    </text>
    <!-- Subtítulo -->
    <text x="88" y="458" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="400" fill="#CBD5E1">
      Zapatas con garantía escrita de 5 a 15 años · Puertos NIMF-15 · MIP industrial y residencial
    </text>
    <!-- Franja de respaldo -->
    <text x="88" y="516" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#86EFAC">
      Lic. MSP #084  ·  Facturador Electrónico DGII (e-CF)  ·  Proveedor del Estado (DGCP)  ·  (809) 232-3518
    </text>
    <!-- Etiqueta lateral discreta -->
    <text x="1084" y="516" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#94A3B8">
      astejeservicios.com
    </text>
  </svg>`;

  await sharp(Buffer.from(bgSvg))
    .composite([
      {
        input: logoBuf,
        left: 88,
        top: Math.round(115 + (120 - (logoMeta.height || 100)) / 2)
      }
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(outPath);
}

async function run() {
  console.log('1. Preservando activos maestros originales en src/assets/...');
  const masters = {
    logoNavy: await ensureSourceMaster('Logo Sin Fondo.png', 'logo-navy.png'),
    logoWhite: await ensureSourceMaster('Logo Sin Fonfo Blanco.png', 'logo-white.png'),
    selloDgii: await ensureSourceMaster('Icono Facturador.png', 'sello-dgii.png'),
    selloDgcp: await ensureSourceMaster('logo_dgcp_completo.png', 'sello-dgcp.png'),
    jfortuna: await ensureSourceMaster('Clientes/jfortunaconstructora-removebg-preview.png', 'clientes/jfortuna.png'),
    camulogistics: await ensureSourceMaster('Clientes/camulogistics-removebg-preview.png', 'clientes/camulogistics.png'),
    conday: await ensureSourceMaster('Clientes/conday-removebg-preview.png', 'clientes/conday.png'),
    funjemar: await ensureSourceMaster('Clientes/funjemar-removebg-preview.png', 'clientes/funjemar.png'),
    montessorimanaen: await ensureSourceMaster('Clientes/montessorimanaen-removebg-preview.png', 'clientes/montessorimanaen.png')
  };

  console.log('2. Limpiando public/imgs/ de archivos duplicados, sin optimizar y basura...');
  await fs.rm(OUT_IMGS, { recursive: true, force: true });
  await fs.mkdir(OUT_CLIENTES, { recursive: true });

  console.log('3. Generando logotipos y sellos institucionales optimizados (WebP + PNG)...');
  const dims = {};
  dims.logoNavy = await savePair(masters.logoNavy, path.join(OUT_IMGS, 'logo-as-servicios'), {
    maxWidth: 360,
    maxHeight: 220,
    trim: true,
    quality: 92
  });
  dims.logoWhite = await savePair(masters.logoWhite, path.join(OUT_IMGS, 'logo-as-servicios-blanco'), {
    maxWidth: 360,
    maxHeight: 220,
    trim: true,
    quality: 92
  });
  dims.selloDgii = await savePair(masters.selloDgii, path.join(OUT_IMGS, 'sello-dgii-ecf'), {
    maxWidth: 320,
    maxHeight: 160,
    trim: true,
    quality: 92
  });
  dims.selloDgcp = await savePair(masters.selloDgcp, path.join(OUT_IMGS, 'sello-dgcp'), {
    maxWidth: 320,
    maxHeight: 160,
    trim: true,
    quality: 92
  });

  console.log('4. Optimizando logotipos de clientes (WebP + PNG transparentes)...');
  for (const key of ['jfortuna', 'camulogistics', 'conday', 'funjemar', 'montessorimanaen']) {
    dims[key] = await savePair(masters[key], path.join(OUT_CLIENTES, key), {
      maxWidth: 320,
      maxHeight: 180,
      trim: true,
      quality: 90
    });
  }

  console.log('5. Generando favicons a tamaño real exacto (adiós copias de 386 KB)...');
  const trimmedLogoBuf = await sharp(masters.logoNavy).trim({ threshold: 10 }).png().toBuffer();

  const iconSizes = [
    { size: 16, file: 'favicon-16x16.png', bg: { r: 255, g: 255, b: 255, alpha: 0 } },
    { size: 32, file: 'favicon-32x32.png', bg: { r: 255, g: 255, b: 255, alpha: 0 } },
    { size: 48, file: 'favicon-48x48.png', bg: { r: 255, g: 255, b: 255, alpha: 0 } },
    { size: 180, file: 'apple-touch-icon.png', bg: { r: 255, g: 255, b: 255, alpha: 1 } },
    { size: 192, file: 'favicon-192x192.png', bg: { r: 255, g: 255, b: 255, alpha: 1 } },
    { size: 512, file: 'favicon-512x512.png', bg: { r: 255, g: 255, b: 255, alpha: 1 } }
  ];

  const icoSources = [];
  for (const { size, file, bg } of iconSizes) {
    const pad = Math.round(size * 0.12);
    const inner = Math.max(8, size - pad * 2);
    const fitted = await sharp(trimmedLogoBuf)
      .resize({ width: inner, height: inner, fit: 'inside' })
      .png()
      .toBuffer();

    const outBuf = await sharp({
      create: { width: size, height: size, channels: 4, background: bg }
    })
      .composite([{ input: fitted, gravity: 'center' }])
      .png({ compressionLevel: 9 })
      .toBuffer();

    await fs.writeFile(path.join(OUT_IMGS, file), outBuf);
    if (size === 16 || size === 32 || size === 48) {
      icoSources.push({ size, buffer: outBuf });
    }
  }

  const icoBuf = await generateFaviconIco(icoSources);
  await fs.writeFile(path.join(OUT_IMGS, 'favicon.ico'), icoBuf);

  console.log('6. Generando imagen Open Graph oficial (1200x630)...');
  await buildOgCover(masters.logoWhite, path.join(OUT_IMGS, 'og-cover.jpg'));

  console.log('Activos optimizados con éxito:', dims);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
