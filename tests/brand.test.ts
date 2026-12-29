import test from 'node:test';
import assert from 'node:assert/strict';
import { brandAssets, removeDeferredTheme } from '../scripts/build-brand.mjs';

const html = '<head><script type="module" src="/assets/index-abc.js"></script>' +
  '<link rel="stylesheet" href="/assets/index-def.css"></head><div id="root"></div>';
const build = {
  'index-abc.js': 'const preload=["assets/SupervisorDashboard-123.js","assets/SupervisorDashboard-456.css"];' +
    'const load=()=>import("./SupervisorDashboard-123.js");',
  'index-def.css': '.app{display:block}',
  'SupervisorDashboard-123.js': 'import "./index-abc.js";export const view="Gestão";',
  'SupervisorDashboard-456.css': '.portal-header{background:white}',
};
const read = async (name: string) => build[name];

test('Login e campo têm os estilos da marca no CSS inicial, sem baixar o painel', async () => {
  const files = await brandAssets(html, read);
  const shell = files.get('/index.html');
  assert.equal(shell.match(/rel="stylesheet"/g)?.length, 1);
  assert.match(shell, /criativa-marca-.*\.svg/);
  assert.doesNotMatch(shell, /SupervisorDashboard|criativa-(tema|portal|operacao|regioes)-/);
  const css = files.get(shell.match(/href="([^"]+\.css)"/)[1]);
  assert.ok(css.startsWith(build['index-def.css']));
  assert.match(css, /--campo-grafite: #0e0e0e/);
  assert.doesNotMatch(css, /\.sv-team/);
  await assert.rejects(brandAssets(shell, read));
  await assert.rejects(brandAssets('<html></html>', read));
});

test('A dependência de estilo do Vite inclui o tema antes da montagem e mantém o mapa sob demanda', async () => {
  const files = await brandAssets(html, read);
  const shell = files.get('/index.html');
  const entryPath = shell.match(/src="([^"]+)"/)[1];
  const entry = files.get(entryPath);
  const panel = files.get('/' + entry.match(/"(assets\/SupervisorDashboard-[\w-]+\.js)"/)[1]);
  assert.ok(panel.includes('import ".' + entryPath.slice(7) + '"'));
  assert.match(panel, /export const view="Gestão"/);
  assert.match(panel, /installViews/);
  const css = files.get('/' + entry.match(/"(assets\/SupervisorDashboard-[\w-]+\.css)"/)[1]);
  assert.ok(css.startsWith(build['SupervisorDashboard-456.css']));
  assert.match(css, /\.sv-team/);
  for (const color of ['#0e0e0e','#ab1008','#e95959','#f4dbdb']) assert.ok(css.includes(color));
  const regions = files.get(panel.match(/import\(['"](\/assets\/criativa-regioes-.*?\.js)/)[1]);
  assert.ok(files.has(regions.match(/new URL\(['"](\/assets\/criativa-regioes-.*?\.css)/)[1]));
  assert.doesNotMatch(entry, /criativa-regioes|criativa-tema/);
});

test('A migração conserva o módulo vigente da Gestão e rejeita pares incompatíveis', async () => {
  const deferred = html.replace('</head>', '<link rel="preload" as="image" href="/assets/criativa-marca-abc.svg">' +
    '<link data-criativa-brand rel="stylesheet" href="/assets/criativa-campo-def.css">' +
    '<script type="module" src="/assets/criativa-tema-012.js"></script></head>');
  assert.equal(removeDeferredTheme(deferred), html);
  assert.throws(() => removeDeferredTheme(html));
  await assert.rejects(brandAssets(html, async name =>
    name === 'SupervisorDashboard-123.js' ? 'import "./index-old.js"' : read(name)));
  const changed = await brandAssets(html, async name => name.endsWith('.css') ? '.changed{}' : read(name));
  assert.notEqual(changed.get('/index.html'), (await brandAssets(html, read)).get('/index.html'));
});
