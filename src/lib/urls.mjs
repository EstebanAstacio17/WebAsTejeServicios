// Utilidad de rutas relativas universales: funciona 100 % en file:/// (doble clic) y en Firebase Hosting (cleanUrls: true).

export function makeUrlHelper(basePrefix = '') {
  const cleanPrefix = basePrefix;
  return {
    asset(relPath) {
      const p = String(relPath).replace(/^\/+/, '');
      return `${cleanPrefix}${p}`;
    },
    page(route) {
      // Mantiene anchors (#id) y queries (?k=v) intactos
      const [pathAndQuery, hash = ''] = String(route).split('#');
      const [rawPath, query = ''] = pathAndQuery.split('?');
      const normalized = rawPath.replace(/^\/+/, '').replace(/\/+$/, '');

      let target;
      if (cleanPrefix === '/') {
        // Modo absoluto exclusivo para 404.html (puede servirse en cualquier profundidad)
        target = normalized ? `/${normalized}` : '/';
      } else if (!normalized || normalized === 'index' || normalized === 'index.html') {
        target = `${cleanPrefix}index.html`;
      } else if (normalized.endsWith('.html')) {
        target = `${cleanPrefix}${normalized}`;
      } else {
        target = `${cleanPrefix}${normalized}.html`;
      }

      const q = query ? `?${query}` : '';
      const h = hash ? `#${hash}` : '';
      return `${target}${q}${h}`;
    }
  };
}
