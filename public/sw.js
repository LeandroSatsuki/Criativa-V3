const CACHE_PREFIX = 'criativa-pwa-';
const serviceWorkerUrl = new URL(self.location.href);
const CACHE_VERSION = (serviceWorkerUrl.searchParams.get('app-version') || 'v2')
  .replace(/[^a-zA-Z0-9._-]/g, '-')
  .slice(0, 80);
const STATIC_CACHE = `${CACHE_PREFIX}v3-${CACHE_VERSION}-static`;
const APP_SHELL = [
  '/',
  '/manifest.webmanifest',
  '/icons/icon.svg',
  '/icons/criativa-original.svg',
  '/icons/criativa-white.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

const isSensitiveRequestPath = (pathname) =>
  pathname === '/lite-api' || pathname.startsWith('/lite-api/') ||
  pathname === '/api' ||
  pathname.startsWith('/api/') ||
  pathname === '/.netlify/functions' ||
  pathname.startsWith('/.netlify/functions/');

const isCacheableStaticRequest = (request, url) =>
  request.method === 'GET' &&
  url.origin === self.location.origin &&
  !isSensitiveRequestPath(url.pathname) &&
  (url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname === '/manifest.webmanifest');

const discoverShellAssets = (html) => {
  const assets = new Set();
  const attributePattern = /(?:src|href)=["']([^"']+)["']/g;

  for (const match of html.matchAll(attributePattern)) {
    const url = new URL(match[1], self.location.origin);
    if (url.origin === self.location.origin && url.pathname.startsWith('/assets/')) {
      assets.add(`${url.pathname}${url.search}`);
    }
  }

  return [...assets];
};

// Só o HTML precisa de revalidação na abertura. A versão local continua
// utilizável até que o novo HTML e todas as suas dependências estejam prontos.
const cacheAppShell = async (install = false) => {
  const response = await fetch(new Request(new URL('/', self.location.origin), {
    cache: 'no-store',
    redirect: 'error',
  }));
  if (response.status !== 200 || !response.headers.get('content-type')?.includes('text/html')) {
    throw new Error('Página do aplicativo indisponível.');
  }
  const html = await response.clone().text();
  const assets = discoverShellAssets(html);
  if (!html.includes('id="root"') || !assets.some(p => p.endsWith('.js')) || !assets.some(p => p.endsWith('.css'))) {
    throw new Error('Página do aplicativo incompleta.');
  }

  const cache = await caches.open(STATIC_CACHE);
  const previous = await cache.match('/');
  if (!install && previous && (await previous.text()) === html) return response;

  // Os nomes dos arquivos de /assets/ mudam junto com o conteúdo. Ícones
  // sem versão e manifesto são renovados durante a instalação.
  const missing = [];
  for (const path of assets) {
    if (!(await cache.match(path))) missing.push(path);
  }
  if (install || !previous) missing.push(...APP_SHELL.slice(1));
  if (missing.length) await cache.addAll(missing);
  await cache.put('/', response.clone());
  return response;
};

let updating;
const refreshShell = () => {
  if (!updating) {
    updating = cacheAppShell()
      .catch(() => null)
      .finally(() => { updating = undefined; });
  }
  return updating;
};

const serveAppShell = async (request, refresh) => {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match('/');
  if (!cached) return (await refresh)?.clone() ?? fetch(request);
  if (!refresh) return cached;

  // Uma conexão lenta não pode bloquear o início da visita. O event.waitUntil
  // mantém a atualização em curso sem recarregar a página que o usuário abriu.
  let timer;
  try {
    const latest = await Promise.race([
      refresh,
      new Promise(resolve => { timer = setTimeout(() => resolve(null), 1200); }),
    ]);
    return latest?.clone() ?? cached;
  } finally {
    clearTimeout(timer);
  }
};

self.addEventListener('install', (event) => {
  event.waitUntil(cacheAppShell(true));
  // A nova versao espera as telas abertas fecharem para nao interromper visitas.
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== STATIC_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    isSensitiveRequestPath(url.pathname)
  ) {
    return;
  }

  if (request.mode === 'navigate') {
    const refresh = self.navigator?.onLine === false ? null : refreshShell();
    if (refresh) event.waitUntil(refresh);
    event.respondWith(serveAppShell(request, refresh));
    return;
  }

  if (!isCacheableStaticRequest(request, url)) return;

  event.respondWith(
    caches.open(STATIC_CACHE).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) return cached;

      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    }),
  );
});
