import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { galleryAssets } from './gallery-portal.mjs';

// node scripts/audit-gallery.mjs <playwright/index.mjs> <pasta do painel ou URL publicada>
// As rotas de dados são simuladas e nenhuma sessão existente é usada.
const { chromium } = await import(pathToFileURL(resolve(process.argv[2])).href);
const target = process.argv[3], local = !target.startsWith('https:');
const origin = local ? 'https://criativa.localhost' : new URL(target).origin;
const file = path => readFile(resolve(target, '.' + path), 'utf8');
const assets = local && await galleryAssets(await file('/index.html'), name => file('/assets/' + name));
const user = { id:'900', name:'Supervisor Teste', user:'local', role:'SUPERVISOR' };
const now = new Date().toISOString();
const src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
const industries = ['Sol', 'Lua'];
const reports = date => [
  { visitId:'v1', storeId:'loja-1', storeName:'Mercado Um', promoterId:'1', promoterName:'Ana Teste',
    photos:12, industryNames:industries, industries:[{industry:'Sol',before:1,after:5,stock:0,returns:0},
      {industry:'Lua',before:1,after:1,stock:0,returns:2}] },
  { visitId:'v2', storeId:'loja-2', storeName:'Mercado Dois', promoterId:'2', promoterName:'Bia Teste',
    photos:4, industryNames:['Lua'], industries:[{industry:'Lua',before:0,after:2,stock:0,returns:0}] },
].map(item => ({ ...item, date, region:'Vitória', industryPending:false }));

const browser = await chromium.launch({channel:'chrome', headless:true, args:['--disable-background-networking']});
async function audit(width) {
  const page = await browser.newPage({ viewport:{width,height:860}, serviceWorkers:'block',
    locale:'pt-BR', timezoneId:'America/Sao_Paulo', isMobile:width<600, hasTouch:width<600 });
  const errors = [], calls = [];
  let delay = false, wrong = false, pending = 0;
  page.setDefaultTimeout(8000);
  page.on('pageerror', e => { errors.push(e.message); console.error(e.message); });
  await page.addInitScript(({user,now}) => localStorage.setItem('criativa_session',
    JSON.stringify({user,token:'test',issuedAt:now})), {user,now});
  await page.route('**/*', async route => {
    const url = new URL(route.request().url()), path = url.pathname, q = url.searchParams;
    if (url.origin !== origin) return route.abort();
    if (path.startsWith('/api/')) {
      const date = q.get('to') || q.get('date') || now.slice(0,10);
      if (path.startsWith('/api/supervisor/evidence/')) {
        const stage = q.get('stage'), industry = q.get('industry'), offset = Number(q.get('offset'));
        calls.push([path.split('/').at(-1), industry, stage, offset, Number(q.get('limit'))]);
        if (delay) await new Promise(r => setTimeout(r,650));
        const total = stage === 'ANTES' ? 1 : 5;
        return route.fulfill({ json:{visitId:'v1', total,
          photos:Array(Math.min(4,total-offset)).fill({src,stage,industry:wrong?'Lua':industry})} });
      }
      const visits = reports(date);
      const remaining = path === '/api/supervisor/reports' && pending > 0 ? pending-- : 0;
      for (const visit of visits.slice(0,remaining)) Object.assign(visit, {industryNames:[],industryPending:true,industries:[]});
      const data = {
        '/api/config':{industries,timestamp:now}, '/api/stores':[], '/api/auth/session':{user,token:'test'},
        '/api/supervisor/dashboard':{summary:{},promoters:[],assignments:[],lastUpdated:now,timeline:[],date},
        '/api/supervisor/reports':{from:q.get('from'),to:date,visits,pendingIndustryVisits:remaining,pendingSummaries:0},
      };
      return route.fulfill({json:data[path]??{}});
    }
    if (!local) return route.continue();
    const key = path === '/' ? '/index.html' : path;
    const contentType = {html:'text/html',css:'text/css',js:'application/javascript',svg:'image/svg+xml'}[key.split('.').at(-1)];
    if (!contentType || path.startsWith('/icons/')) return route.fulfill({status:204});
    return route.fulfill({body:assets.get(key) ?? await file(key),contentType:contentType+';charset=utf-8'});
  });
  const button = name => page.getByRole('button',{name,exact:true});
  const choose = (name,label) => page.getByRole('combobox',{name,exact:true}).selectOption({label});
  const wait = text => page.getByText(text,{exact:true}).waitFor();
  const show = button('Aplicar e ver fotos');
  await page.goto(origin);
  await button('Análises').click();
  await button('Galeria').click();
  await wait('16 fotos · 2 visitas');
  await choose('Indústria','Sol');
  await choose('Etapa','Trocas');
  await wait('Nenhuma foto disponível para esta seleção.');
  assert.ok(await show.isDisabled());
  await choose('Etapa','Todas as etapas');
  await choose('Promotor','Ana Teste');
  await page.getByRole('combobox',{name:'Loja'}).fill('Mercado Um');
  await page.getByRole('option',{name:/Mercado Um/}).click();
  await button('Ontem').click();
  await wait('6 fotos · 1 visita');
  await button('Atualizar').click();
  await wait('6 fotos · 1 visita');
  assert.equal(await page.getByRole('combobox',{name:'Promotor'}).inputValue(),'1');
  assert.match(await page.getByRole('combobox',{name:'Loja'}).inputValue(), /Mercado Um/);
  assert.equal(calls.length,0);
  await show.click();
  await wait('Foto 1 de 6');
  assert.deepEqual(calls,[['v1','Sol','ANTES',0,4]]);
  for (const index of [2,3,4,5,6]) {
    await button('Próxima foto').click();
    await wait('Foto '+index+' de 6');
  }
  assert.deepEqual(calls.slice(1),[['v1','Sol','DEPOIS',0,4],['v1','Sol','DEPOIS',4,4]]);
  await button('Foto anterior').click();
  await wait('Foto 5 de 6');
  assert.equal(await page.locator('.pg-frame img').count(),1);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await choose('Etapa','Antes');
  await wait('1 foto · 1 visita');
  delay = true;
  const loading = page.waitForRequest(/evidence/);
  await show.click();
  await loading;
  await choose('Etapa','Depois');
  delay = false;
  await show.click();
  await wait('Foto 1 de 5');
  await page.waitForTimeout(750);
  assert.match(await page.locator('.pg-frame img').getAttribute('alt'),/Depois · Sol/);
  await button('Fechar fotos').click();
  wrong = true;
  await show.click();
  await page.getByText(/não correspondem à seleção/).waitFor();
  assert.equal(await page.locator('.pg-frame img').count(),0);
  await button('Limpar filtros').click();
  await wait('16 fotos · 2 visitas');
  wrong = false;
  pending = 2;
  const previous = calls.length;
  await choose('Indústria','Sol');
  await button('Atualizar').click();
  await wait('Falta classificar 2 visitas.');
  assert.equal(calls.length, previous);
  await show.click();
  await wait('Foto 1 de 6');
  assert.equal(pending, 0);
  assert.deepEqual(calls.slice(previous),[['v1','Sol','ANTES',0,4]]);
  assert.deepEqual(errors,[]);
  console.log(width, 'OK. Sem downloads na edição. 6 fotos em 3 páginas. Troca rápida e resposta incompatível verificadas.');
  await page.close();
}
try { for (const width of [1344,360]) await audit(width); } finally { await browser.close(); }
