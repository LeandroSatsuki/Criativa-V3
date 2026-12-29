import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { brandAssets } from '../scripts/build-brand.mjs';

const shell = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('O acesso e as fotos não precisam carregar os recursos do supervisor', async () => {
  const files = await brandAssets(shell);
  const html = files.get('/index.html');
  assert.match(html, /name="theme-color" content="#0e0e0e"/);
  assert.match(html, /criativa-campo-.*\.css/);
  assert.match(html, /criativa-marca-.*\.svg/);
  assert.doesNotMatch(html, /criativa-(portal|operacao|regioes)-/);
  assert.equal(html.match(/data-criativa-brand/g)?.length, 1);
  await assert.rejects(brandAssets(html));
  await assert.rejects(brandAssets('<html></html>'));
});

test('O tema usa módulos locais versionados e carrega a malha sob demanda', async () => {
  const files = await brandAssets(shell);
  const text = (name: string, ext: string) => {
    const path = [...files.keys()].find(k => k.includes('/criativa-' + name + '-') && k.endsWith(ext));
    assert.ok(path);
    return files.get(path);
  };
  for (const [path, body] of files) {
    if (path !== '/index.html') assert.match(path, /^\/assets\/criativa-\w+-[0-9a-f]{14}\.(js|css|svg)$/);
    for (const match of body.matchAll(/\/assets\/criativa-[\w.-]+/g)) assert.ok(files.has(match[0]));
    assert.doesNotMatch(body, /(?:\.\/|\/brand\/)(?:portal-logo\.svg|regions\.(?:css|js))/);
  }
  assert.match(text('operacao', '.js'), /import\(['"]\/assets\/criativa-regioes-/);
  assert.match(text('regioes', '.js'), /new URL\(['"]\/assets\/criativa-regioes-/);
  for (const name of ['campo', 'portal']) {
    const css = text(name, '.css');
    for (const color of ['#0e0e0e','#ab1008','#e95959','#f4dbdb']) assert.ok(css.includes(color));
    assert.match(css, /\/assets\/criativa-marca-/);
  }
});
