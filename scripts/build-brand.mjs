import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const brand = async name => (await readFile(new URL('../public/brand/' + name, import.meta.url), 'utf8'))
  .replace(/\r\n/g, '\n');
const digest = (...parts) => createHash('sha256').update(parts.join('\0')).digest('hex').slice(0, 14);

function unique(text, expression) {
  const matches = [...text.matchAll(expression)];
  if (matches.length !== 1) throw Error('Pacote do portal incompatível com a aplicação da marca.');
  return matches[0][1];
}

// Na migração, remova somente as referências da versão que injetava o tema
// após a montagem. A entrada e o painel devem vir da mesma publicação.
export function removeDeferredTheme(html) {
  const tags = [
    /<link rel="preload" as="image" href="\/assets\/criativa-marca-[0-9a-f]+\.svg">/g,
    /<link data-criativa-brand rel="stylesheet" href="\/assets\/criativa-campo-[0-9a-f]+\.css">/g,
    /<script type="module" src="\/assets\/criativa-tema-[0-9a-f]+\.js"><\/script>/g,
  ];
  for (const tag of tags) {
    if (html.match(tag)?.length !== 1) throw Error('Versão anterior do tema não identificada.');
    html = html.replace(tag, '');
  }
  return html;
}

// O Vite aguarda o CSS do módulo assíncrono antes de montar o dashboard.
// Cada tela deve receber seu estilo completo nessa mesma requisição.
export async function brandAssets(html, readAsset) {
  if (!html.includes('</head>') || !html.includes('id="root"') || html.includes('data-criativa-brand')) {
    throw new Error('Página incompatível ou tema já aplicado.');
  }
  const entryName = unique(html, /src="\/assets\/(index-[\w-]+\.js)"/g);
  const cssName = unique(html, /href="\/assets\/(index-[\w-]+\.css)"/g);
  const entry = await readAsset(entryName);
  const panelName = unique(entry, /import\("\.\/(SupervisorDashboard-[\w-]+\.js)"\)/g);
  const panelStyle = unique(entry, /"assets\/(SupervisorDashboard-[\w-]+\.css)"/g);
  const [panel, css, panelCSS] = await Promise.all([panelName, cssName, panelStyle].map(readAsset));
  if (entry.split(panelName).length !== 3 || panel.split(entryName).length !== 2 ||
      !entry.includes('"assets/' + panelName + '"') || !panel.includes('"./' + entryName + '"')) {
    throw Error('Referências do portal e da entrada não correspondem.');
  }

  const assets = new Map();
  function asset(name, ext, text) {
    const path = '/assets/' + name + '-' + digest(text) + '.' + ext;
    assets.set(path, text);
    return path;
  }
  const logo = asset('criativa-marca', 'svg', await brand('portal-logo.svg'));
  const resolveLogo = text => text.replace(/(?:\.\/|\/brand\/)?portal-logo\.svg/g, logo);
  const field = asset('index', 'css', css + '\n' + resolveLogo(await brand('field.css')));
  const portal = asset('SupervisorDashboard', 'css', panelCSS + '\n' +
    resolveLogo(await brand('portal.css') + '\n' + await brand('operation.css')));
  const regionsCSS = asset('criativa-regioes', 'css', await brand('regions.css'));
  const regionsJS = asset('criativa-regioes', 'js', (await brand('regions.js')).replaceAll('./regions.css', regionsCSS));
  const operation = (await brand('operation.js')).replaceAll('./regions.js', regionsJS);

  // Os dois módulos se importam mutuamente. A versão identifica o par, o
  // visual e os recursos que o service worker deve preparar em conjunto.
  const version = digest(entry, panel, field, portal, operation);
  const nextEntry = 'index-' + version + '.js';
  const nextPanel = 'SupervisorDashboard-' + version + '.js';
  assets.set('/assets/' + nextEntry, entry.replaceAll(panelName, nextPanel)
    .replace('assets/' + panelStyle, portal.slice(1)));
  assets.set('/assets/' + nextPanel, panel.replace(entryName, nextEntry) +
    '\n;(() => {\n' + operation + '\n})();\n');
  const link = '<link data-criativa-brand rel="preload" as="image" href="' + logo + '">';
  assets.set('/index.html', html.replace(/<meta name="theme-color" content="[^"]+"/, '<meta name="theme-color" content="#0e0e0e"')
    .replace('/assets/' + cssName, field).replace(entryName, nextEntry)
    .replace(/\s*<\/head>/, '\n    ' + link + '\n  </head>'));
  return assets;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const dir = resolve(process.argv[2] || 'dist');
  const assets = await brandAssets(await readFile(join(dir, 'index.html'), 'utf8'),
    name => readFile(join(dir, 'assets', name), 'utf8'));
  await mkdir(join(dir, 'assets'), {recursive:true});
  for (const [path, data] of assets) await writeFile(join(dir,path), data);
}
