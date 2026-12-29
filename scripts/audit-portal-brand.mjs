import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { basename, resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { brandAssets, removeDeferredTheme } from './build-brand.mjs';

// O Chrome usa apenas o pacote local. Requisições de rede ficam bloqueadas.
// Argumentos: caminho do playwright/index.mjs e pasta do portal antes do tema.
if (!process.argv[2] || !process.argv[3]) throw Error('Informe o módulo Playwright e o diretório do portal.');
const { chromium } = await import(pathToFileURL(resolve(process.argv[2])).href);
const local = 'https://criativa.localhost';
const file = name => join(resolve(process.argv[3]), name);
const user = { id:'900', name:'Ivo Monteiro', user:'teste.local', role:'SUPERVISOR' };
const now = '2026-12-29T08:16:00-03:00';
const industries = ['Serra Verde', 'Estrela do Sul'];
const rows = [
  ['Ana Luísa Andrade','Cariacica',0,3,'Mercado Sol do Vale'],
  ['Clara Pinto Jardim','Cariacica',0,3,'Alimentos Vila Nova'],
  ['Talita Mendes Lima','Cariacica',0,2,'Mercado Jardim Verde'],
  ['Vanessa Sales Dias','Cariacica',1,3,'Empório Alto Lago'],
  ['Helena Alves Nunes','Cariacica',2,3,'Atacado Campo Azul'],
  ['Laura Gomes Figueiredo Teixeira','Cariacica',3,3,'Empório da Praça'],
  ['Marina Duarte','Cariacica',2,2,'Mercado Vila Sul'],
  ['Rafael Costa','Serra',1,2,'Estação Norte',true],
  ['Carla Farias','Vitória',2,4,'Empório Praia Nova'],
  ['Bernardo Rocha','Vila Velha',2,2,'Mercado Vale Azul'],
  ['Lívia Oliveira','Vitória',2,3,'Rede Avenida'],
  ['Sérgio Barros','Serra',1,3,'Mercadinho Horizonte'],
];
function dashboard(date) {
  const assignments = [];
  const durations=[93,183,110,166,124,152,101,175,96,180,123,153,115,161,102,174];
  let nextDuration=0;
  const promoters = rows.map(([name,region,completed,total,shop,sending],i) => {
    const id = String(101+i);
    const route = Array.from({length:total}, (_,j) => {
      const storeId = String(1001+i*10+j), done = j < completed, recorded = done || (sending && j===completed);
      const duration=done?durations[nextDuration++]:138;
      const start = new Date(date+'T07:00:00-03:00').valueOf() + (j*190+i*3)*60000;
      const stamp = minutes => new Date(start+minutes*60000).toISOString();
      return {date, storeId, storeName:shop+' '+(10+j), region, promoterId:id, promoterName:name,
        visitId:recorded?'demo-'+storeId:null, status:done?'CONCLUÍDO':'PENDENTE', photos:0,
        checkInTime:recorded?stamp(0):null, checkOutTime:recorded?stamp(duration):null,
        durationMinutes:done?duration:null, automaticCheckout:false, syncStatus:done?'enviado':recorded?'pendente':null};
    });
    assignments.push(...route);
    const last = route.filter(a=>a.visitId).at(-1);
    return {id,name,region,phone:'000000000'+String(i).padStart(2,'0'),user:'demo'+id,status:'ATIVO',
      activeToday:true,hasRouteToday:true,registered:true,registrationStatus:'ATIVO',
      pendingSyncVisits:sending?1:0,progress:Math.round(completed*100/total),
      lastSync:last?new Date(last.checkOutTime).toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'}):'--:--',
      lastVisitId:last?.visitId,store:last?.storeName??'Sem visita no dia',
      todayVisits:{completed,total,pending:total-completed,extra:0}};
  });
  const done = assignments.filter(a=>a.status==='CONCLUÍDO').length;
  return {date,historical:date!==now.slice(0,10),promoters,assignments,lastUpdated:now,timeline:[],
    summary:{activePromoters:promoters.length,plannedRoutes:promoters.length,completedRoutes:promoters.filter(p=>p.progress===100).length,
      plannedStores:assignments.length,plannedAssignments:assignments.length,completedStores:done,
      pendingStores:assignments.length-done,averageVisitTime:'02:18'}};
}
function mock(url) {
  const q=url.searchParams, path=url.pathname, date=q.get('date')||q.get('to')||now.slice(0,10);
  const data=dashboard(date), {promoters,assignments}=data;
  if(path==='/api/auth/session') return {user, token:'local-demo'};
  if(path==='/api/config') return {industries,timestamp:now};
  if(path==='/api/stores') return [];
  if(path==='/api/supervisor/dashboard') return data;
  if(path.startsWith('/api/supervisor/promoters/')) {
    const profile=promoters.find(p=>p.id===basename(path));
    const plannedRoute=assignments.filter(a=>a.promoterId===profile.id);
    return {date,profile,plannedRoute,route:plannedRoute.filter(a=>a.visitId),metrics:{pendingSyncVisits:profile.pendingSyncVisits}};
  }
  if(path==='/api/management') {
    const stores=assignments.map(a=>({id:a.storeId,name:a.storeName,region:a.region,state:'ES',address:'Rua das Flores',
      district:'Centro',number:'21',network:'Mercados',branch:a.storeId,cnpj:'',cep:'',phone:'',status:'ATIVO',
      responsible:a.promoterName,routePromoterIds:[a.promoterId],routePromoterId:a.promoterId,routeDays:[1,3,5]}));
    return {mode:'edit',promoters,regions:[...new Set(promoters.map(p=>p.region))],
      linkedCounts:Object.fromEntries(promoters.map(p=>[p.id,p.todayVisits.total])),page:1,pageSize:20,total:stores.length,stores:stores.slice(0,20)};
  }
  if(path==='/api/supervisor/reports') {
    return {from:q.get('from'),to:date,visits:assignments.filter(a=>a.status==='CONCLUÍDO').map((a,i)=>({
      ...a,industryNames:[industries[i%2]],industryPending:false,industries:[{industry:industries[i%2],before:0,after:0,stock:0,returns:0}],
    }))};
  }
  console.log('API local extra',path);
  return {};
}

const html = await readFile(file('index.html'), 'utf8');
const assets = await brandAssets(html.includes('criativa-tema-') ? removeDeferredTheme(html) : html,
  name => readFile(file('assets/' + name), 'utf8').catch(() => readFile(file(name), 'utf8')));
console.log('Recursos locais', [...assets.keys()]);
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
async function test(label,width,height){
  const errors=[];
  const page=await browser.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block',locale:'pt-BR',timezoneId:'America/Sao_Paulo'});
  page.setDefaultTimeout(9000);
  page.on('pageerror',e=>{console.error(e.stack?.slice(0,400));errors.push(e.message)});
  await page.clock.setFixedTime(new Date(now));
  // Observar a pintura, sem esperar a estabilização do painel ou os dados da equipe.
  await page.addInitScript(() => {
    function sample() {
      const header = document.querySelector('.portal-header');
      if (header?.getBoundingClientRect().height) {
        window.firstPortalColor = getComputedStyle(header).backgroundColor;
        return;
      }
      requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  });
  await page.addInitScript(({user,now})=>localStorage.setItem('criativa_session',JSON.stringify({user,token:'local-demo',issuedAt:now})),{user,now});
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url()), path=url.pathname;
    if(url.origin!==local) return route.abort();
    if(path.startsWith('/api/')) return route.fulfill({json:mock(url)});
    const name=path==='/'?'index.html':basename(path);
    if (name.endsWith('.css')) await new Promise(resolve => setTimeout(resolve, 450));
    const type={html:'text/html',css:'text/css',js:'application/javascript',svg:'image/svg+xml',woff2:'font/woff2'}[name.split('.').at(-1)];
    if(!type) return route.fulfill({status:204});
    const body = assets.get(path === '/' ? '/index.html' : path)
      ?? await readFile(file(name)).catch(() => null)
      ?? await readFile(file((path.startsWith('/icons/') ? 'icons/' : 'assets/') + name)).catch(() => null);
    if (!body && path.startsWith('/assets/')) errors.push('Recurso ausente '+path);
    return body?route.fulfill({body,contentType:type+'; charset=utf-8'}):route.fulfill({status:404});
  });
  const click=name=>page.getByRole('button',{name,exact:true}).first().click();
  const snapshot=async(name,fullPage=false)=>{
    await page.waitForTimeout(150);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    console.log(label,name,'overflow',overflow);
    await page.screenshot({path:file('auditoria-'+label+'-'+name+'.png'),fullPage,animations:'disabled'});
    if(overflow>0) errors.push(name+' overflow '+overflow);
  };
  try{
    await page.goto(local);
    await page.locator('.portal').waitFor();
    await page.waitForFunction(() => !!window.firstPortalColor);
    assert.equal(await page.evaluate(() => window.firstPortalColor), 'rgb(14, 14, 14)');
    await page.locator('.op-views').waitFor();const cards=page.locator('.sv-person');
    await cards.first().waitFor();
    await snapshot('today');
    await click('Ontem');
    await page.locator('.sv-planned').filter({hasText:'na data'}).waitFor();
    assert.equal(await cards.count(),12);
    for(const state of ['waiting','partial','sending','done']) assert.ok(await page.locator('.sv-person.'+state).count());
    await snapshot('operation');
    await snapshot('full',true);
    await page.getByLabel('Região do promotor',{exact:true}).selectOption({label:'Cariacica'});
    assert.equal(await cards.count(),7);
    await snapshot('reference');
    {
      assert.equal(await page.locator('.op-avatar').count(),7);
      assert.equal(await page.locator('.op-percent').textContent(),'48%');
      await click('Sobre a previsão de visitas');
      assert.ok(await page.locator('.op-forecast').isVisible());
      await page.keyboard.press('Escape');
      assert.ok(await page.locator('.op-forecast').isHidden());
      await click('Lista');
      await page.locator('.sv-team[data-op-view=list]').waitFor();
      await snapshot('list');
      await click('Grade');
      await page.getByRole('button',{name:'Mapa',exact:true}).focus();
      assert.ok(await page.locator('#op-map-note').isVisible());
      await page.keyboard.press('Escape');
      assert.ok(await page.locator('#op-map-note').isHidden());
      await click('Mapa'); await page.locator('.sv-team[data-op-view=map]').waitFor();await snapshot('map',true);await click('Grade');
    }
    const search=page.locator('.sv-search input');
    await search.fill('Clara');
    assert.equal(await cards.count(),1);
    await search.fill('SemResultadoLocal');
    assert.equal(await cards.count(),0);
    await search.fill('');
    assert.equal(await cards.count(),7);
    await click('Pendentes');
    assert.equal(await cards.count(),5);
    await click('Concluídos');
    assert.equal(await cards.count(),2);
    await click('Todos');
    await cards.first().click();
    await page.locator('dialog .sv-stop').first().waitFor();
    await snapshot('person');
    await click('Fechar');
    for(const metric of ['planned','stores','covered','average']){
      await page.locator('.sv-metric.sv-'+metric).click();
      await page.locator('dialog[open]').waitFor();
      if(metric==='average') await snapshot(metric);
      await click('Fechar');
    }
    await page.locator('.sv-metric.sv-active').click();
    await page.locator('.mg-list[aria-busy=false]').waitFor();
    await snapshot('promoters');
    await click('Operação');
    await cards.first().waitFor();
    await click('Gestão');
    await page.locator('.mg-list[aria-busy=false]').waitFor();
    await snapshot('management');
    await click('Análises');
    await page.locator('.mg-analytics').waitFor();
    await snapshot('analytics');
    assert.deepEqual(await page.locator('[role=alert]').allTextContents(),[]);
    assert.deepEqual(errors,[]);
  }catch(e){
    console.error(label,e.message.slice(0,480),(await page.locator('body').innerText()).slice(0,700));
    await snapshot('failed');
    process.exitCode=1;
  }finally{await page.close()}
}
try {await Promise.all([test('desktop',1344,756),test('mobile',390,844),test('mini',320,710),test('tablet',768,960)])} finally {await browser.close()}
