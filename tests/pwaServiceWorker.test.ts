import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

type ServiceWorkerPolicy = {
  staticCache: string;
  discoverShellAssets: (html: string) => string[];
  serveAppShell: (request: Request, refresh: Promise<Response | null> | null) => Promise<Response>;
  refreshShell: () => Promise<Response | null>;
  isCacheableStaticRequest: (
    request: { method: string },
    url: URL,
  ) => boolean;
  isSensitiveRequestPath: (pathname: string) => boolean;
};

const loadPolicy = async ({
  cachedShell,
  fetchResponse,
  failAssets,
}: {
  cachedShell?: Response | null;
  fetchResponse?: Response;
  failAssets?: boolean;
} = {}) => {
  const source = await readFile(new URL('../public/sw.js', import.meta.url), 'utf8');
  const listeners = new Map<string, (event: unknown) => void>();
  const self = {
    addEventListener: (name: string, listener: (event: unknown) => void) => {
      listeners.set(name, listener);
    },
    clients: { claim: () => Promise.resolve() },
    location: {
      href: 'https://criativa.example/sw.js?app-version=index-TEST123.js',
      origin: 'https://criativa.example',
    },
  };

  const stored = new Map<string, Response>();
  if (cachedShell) stored.set('/', cachedShell);
  const prepared: string[] = [];
  const context = vm.createContext({
    setTimeout, clearTimeout,
    URL,
    Request,
    caches: {
      open: () => Promise.resolve({
        match: async (key: string) => stored.get(key)?.clone(),
        put: async (key: string, response: Response) => { stored.set(key, response); },
        addAll: async (paths: string[]) => {
          if (failAssets) throw Error('Falha no carregamento do CSS');
          prepared.push(...paths);
        },
      }),
    },
    fetch: () => fetchResponse
      ? Promise.resolve(fetchResponse)
      : Promise.reject(new Error('fetch nao esperado neste teste')),
    self,
  });

  vm.runInContext(
    `${source}\nself.__policy = { staticCache: STATIC_CACHE, discoverShellAssets, refreshShell, serveAppShell, isCacheableStaticRequest, isSensitiveRequestPath };`,
    context,
  );

  return {
    listeners, stored, prepared,
    policy: (self as typeof self & { __policy: ServiceWorkerPolicy }).__policy,
    source,
  };
};

test('service worker nunca assume a nova versao durante uma visita aberta', async () => {
  const { listeners, policy, source } = await loadPolicy();

  assert.equal(listeners.has('install'), true);
  assert.equal(listeners.has('activate'), true);
  assert.equal(listeners.has('fetch'), true);
  assert.doesNotMatch(source, /skipWaiting\s*\(/);
  assert.equal(policy.staticCache, 'criativa-pwa-v3-index-TEST123.js-static');
});

test('rotas operacionais e autenticadas ficam fora do cache', async () => {
  const { policy } = await loadPolicy();

  for (const pathname of [
    '/lite-api',
    '/lite-api/auth/login',
    '/api',
    '/api/auth/login',
    '/api/auth/session',
    '/.netlify/functions',
    '/.netlify/functions/auth-login',
  ]) {
    assert.equal(policy.isSensitiveRequestPath(pathname), true, pathname);
    assert.equal(
      policy.isCacheableStaticRequest(
        { method: 'GET' },
        new URL(pathname, 'https://criativa.example'),
      ),
      false,
      pathname,
    );
  }
});

test('cache aceita apenas arquivos estaticos conhecidos da propria origem', async () => {
  const { policy } = await loadPolicy();

  assert.equal(
    policy.isCacheableStaticRequest(
      { method: 'GET' },
      new URL('/assets/index-ABC.js', 'https://criativa.example'),
    ),
    true,
  );
  assert.equal(
    policy.isCacheableStaticRequest(
      { method: 'GET' },
      new URL('/icons/icon-192.png', 'https://criativa.example'),
    ),
    true,
  );
  assert.equal(
    policy.isCacheableStaticRequest(
      { method: 'GET' },
      new URL('/visits/visit-1', 'https://criativa.example'),
    ),
    false,
  );
  assert.equal(
    policy.isCacheableStaticRequest(
      { method: 'GET' },
      new URL('/assets/index.js', 'https://outro.example'),
    ),
    false,
  );
});

test('instalacao descobre os arquivos versionados gerados pelo Vite', async () => {
  const { policy } = await loadPolicy();
  const html = `
    <link rel="stylesheet" href="/assets/index-CSS.css">
    <script type="module" src="/assets/index-JS.js"></script>
    <link rel="manifest" href="/manifest.webmanifest">
    <script src="https://outro.example/assets/external.js"></script>
  `;

  assert.deepEqual(
    [...policy.discoverShellAssets(html)].sort(),
    ['/assets/index-CSS.css', '/assets/index-JS.js'],
  );
});

const nav = new Request('https://criativa.example/');
const page = (name: string) => new Response(
  '<link href="/assets/app-' + name + '.css"><div id="root">' + name + '</div><script src="/assets/app-' + name + '.js"></script>',
  {headers: {'Content-Type':'text/html; charset=utf-8'}},
);

test('online já abre a nova versão sem precisar de uma segunda atualização', async () => {
  const { policy, stored, prepared } = await loadPolicy({cachedShell: page('antigo'), fetchResponse:page('novo')});
  const response = await policy.serveAppShell(nav, policy.refreshShell());
  assert.match(await response.text(), /novo/);
  assert.match(await stored.get('/')!.text(), /novo/);
  assert.deepEqual(prepared, ['/assets/app-novo.css', '/assets/app-novo.js']);
});

test('HTML sem mudanças não baixa todos os arquivos de novo', async () => {
  const {policy, prepared} = await loadPolicy({cachedShell: page('atual'),fetchResponse:page('atual')});
  assert.match(await (await policy.serveAppShell(nav, policy.refreshShell())).text(), /atual/);
  assert.deepEqual(prepared, []);
});

test('sem internet a página guardada continua disponível', async () => {
  const { policy } = await loadPolicy({ cachedShell: page('local') });
  assert.match(await (await policy.serveAppShell(nav, null)).text(), /local/);
  assert.match(await (await policy.serveAppShell(nav, policy.refreshShell())).text(), /local/);
});

test('falhas de atualização preservam a página completa mesmo em portal cativo e erro de CSS', async () => {
  for (const options of [
    {fetchResponse: new Response('sem acesso', {status: 503})},
    {fetchResponse: new Response('<html>WiFi</html>', {headers:{'content-type':'text/html'}})},
    {fetchResponse: page('nova'),failAssets: true},
  ]) {
    const {policy,stored} = await loadPolicy({cachedShell:page('anterior'),...options});
    assert.match(await (await policy.serveAppShell(nav, policy.refreshShell())).text(), /anterior/);
    assert.match(await stored.get('/')!.text(), /anterior/);
  }
});

test('a tela offline pode abrir mesmo quando a rede não responde', async () => {
  const {policy} = await loadPolicy({cachedShell:page('local')});
  const response = await policy.serveAppShell(nav, new Promise(() => {}));
  assert.match(await response.text(), /local/);
});

test('duas aberturas simultâneas compartilham a consulta e recebem respostas independentes', async () => {
  const {policy} = await loadPolicy({fetchResponse:page('primeira')});
  const refresh = policy.refreshShell();
  assert.equal(policy.refreshShell(), refresh);
  const results = await Promise.all([policy.serveAppShell(nav, refresh),policy.serveAppShell(nav, refresh)]);
  for(const result of results) assert.match(await result.text(), /primeira/);
});

test('Netlify entrega o manifesto com tipo reconhecido pelo iOS', async () => {
  const config = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');
  const manifestHeaders = config.match(
    /\[\[headers\]\]\s+for = "\/manifest\.webmanifest"[\s\S]*?(?=\[\[headers\]\]|$)/,
  )?.[0] || '';

  assert.match(manifestHeaders, /Content-Type = "application\/manifest\+json; charset=UTF-8"/);
});
