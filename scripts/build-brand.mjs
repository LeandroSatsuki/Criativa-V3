import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const brand = name => readFile(new URL('../public/brand/' + name, import.meta.url), 'utf8');

// O painel é carregado pelo Vite somente para supervisores. Não observar
// fotos, listas ou cliques. Acompanhar apenas troca da raiz ou folha do painel.
function supervisorTheme(styleUrl, scriptUrl) {
  const root = document.getElementById('root');
  if (!root) return;
  const activate = () => {
    if (!root.querySelector('.portal')) return;
    watcher.disconnect();
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = styleUrl;
    document.head.appendChild(link);
    const script = document.createElement('script');
    script.type = 'module';
    script.src = scriptUrl;
    document.head.appendChild(script);
  };
  const watcher = new MutationObserver(activate);
  watcher.observe(root, {childList: true});
  watcher.observe(document.head, {childList: true});
  activate();
}

export async function brandAssets(html) {
  if (!html.includes('</head>') || !html.includes('id="root"') || html.includes('data-criativa-brand')) {
    throw new Error('Página incompatível ou tema já aplicado.');
  }
  const assets = new Map();
  function asset(name, ext, text) {
    const hash = createHash('sha256').update(text).digest('hex').slice(0, 14);
    const path = '/assets/criativa-' + name + '-' + hash + '.' + ext;
    assets.set(path, text);
    return path;
  }
  const logo = asset('marca','svg',await brand('portal-logo.svg'));
  const resolveLogo = css => css.replace(/(?:\.\/|\/brand\/)?portal-logo\.svg/g, logo);
  const field = asset('campo','css',resolveLogo(await brand('field.css')));
  const portal = asset('portal','css',resolveLogo(await brand('portal.css') + '\n' + await brand('operation.css')));
  const regionsCSS = asset('regioes','css',await brand('regions.css'));
  const regionsJS = asset('regioes','js',(await brand('regions.js')).replaceAll('./regions.css', regionsCSS));
  const operation = asset('operacao','js',(await brand('operation.js')).replaceAll('./regions.js', regionsJS));
  const loader = asset('tema','js','(' + supervisorTheme.toString() + ')(' + JSON.stringify(portal) + ',' + JSON.stringify(operation) + ');');
  // O service worker existente descobre os recursos do shell em /assets/.
  const tags = [
    '<link rel="preload" as="image" href="' + logo + '">',
    '<link data-criativa-brand rel="stylesheet" href="' + field + '">',
    '<script type="module" src="' + loader + '"></script>',
  ].join('\n    ');
  assets.set('/index.html',html.replace(/<meta name="theme-color" content="[^"]+"/, '<meta name="theme-color" content="#0e0e0e"')
    .replace('</head>', '  ' + tags + '\n  </head>'));
  return assets;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const dir = resolve(process.argv[2] || 'dist');
  const assets = await brandAssets(await readFile(join(dir,'index.html'), 'utf8'));
  await mkdir(join(dir,'assets'), {recursive:true});
  for (const [path, data] of assets) await writeFile(join(dir,path), data);
}
