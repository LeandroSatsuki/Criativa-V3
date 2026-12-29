// Integra o componente do repositório ao último painel disponível, enquanto
// o restante do fonte de Análises ainda está na outra máquina (GESTAO_PRODUCAO.md).
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { parse } from '@babel/parser';

const sha = text => createHash('sha256').update(text).digest('hex');
const entryName = 'index-b5377490014fc7.js';
const panelName = 'SupervisorDashboard-b5377490014fc7.js';
function replaceOnce(text, before, after) {
  if (text.split(before).length !== 2) throw Error('Contrato da galeria incompatível.');
  return text.replace(before, () => after);
}
function range(text, start, end, replacement) {
  const from = text.indexOf(start), to = text.indexOf(end, from);
  if (from < 0 || to <= from) throw Error('Trecho da galeria não localizado.');
  return replaceOnce(text, text.slice(from, to), replacement);
}

async function galleryModule() {
  const built = await build({
    stdin: {
      contents: 'export {SupervisorGallery} from "./src/components/SupervisorGallery";' +
        'export {readGalleryPage} from "./src/services/supervisorGallery";',
      resolveDir: fileURLToPath(new URL('../', import.meta.url)),
    },
    bundle: true, write: false, format: 'iife', globalName: 'CriativaGallery',
    minify: true, target: 'es2020', tsconfigRaw: { compilerOptions: { jsx: 'react' } },
    plugins: [{
      name: 'react-do-portal',
      setup(b) {
        b.onResolve({filter: /^react$/}, () => ({path: 'react', namespace: 'portal'}));
        b.onLoad({filter: /.*/, namespace: 'portal'}, () => ({contents: 'export default ut;'}));
      },
    }],
  });
  return built.outputFiles[0].text;
}

export async function galleryAssets(html, readAsset) {
  const [main, panel] = await Promise.all([entryName, panelName].map(readAsset));
  if (sha(main) !== '9706811ca85fc6e2db9035ab63130c9baafef327fbc545d4b4e41a5d1394bbe3' ||
      sha(panel) !== 'a638c3a7c58f4f718c7d5d18da99c279a76f135131c520c51788806b3d9d08de') {
    throw Error('A versão do portal mudou. Confira a integração antes de publicar.');
  }
  let next = replaceOnce(panel, ',qa=4,nv=e=>', ',nv=e=>');
  next = range(next, ',pR=e=>[...new Map(e.map(t=>[t.visitId,t]))', 'function Ki(', ';');
  // O visualizador conserva gestos, zoom, atalhos e cancelamento. O cache de
  // quatro fotos só vale para o intervalo exato retornado na etapa selecionada.
  next = replaceOnce(next, 'iv(z.photo)===m.offset', 'z.photo>=m.offset&&z.photo<m.offset+m.page.photos.length');
  next = replaceOnce(next, 'c.current=H;let F=z;try{for(let k=0;k<5;k++)',
    'c.current=H;const deadline=Date.now()+15000;let F=z;try{for(let k=0;k<5;k++)');
  next = range(next, 'const B=e[F.visit].visitId,U=iv(F.photo)', 'if(f.current.set(F.visit,R.total)',
    'const {offset:U,page:R}=await CriativaGallery.readGalleryPage(qr,e[F.visit],t,F.photo,H.signal,deadline);if(H.signal.aborted)return;');
  next = range(next, 'function jR({visits:e,industries:t,initialIndustry:r})', 'function PR(e,t,r)', await galleryModule());
  next = replaceOnce(next, 'function MR({industries:e,date:t,onPlanStore:r}){const n=OR()',
    'function MR({industries:e,date:t,onPlanStore:r}){const savedGallery=ut.useRef(null),n=OR()');
  next = replaceOnce(next, 'a==="gallery"&&d.jsx(jR,{visits:G,industries:xe,initialIndustry:p},B)',
    'a==="gallery"&&!m&&d.jsx(CriativaGallery.SupervisorGallery,{visits:G,industries:xe,initialIndustry:p,' +
      'saved:savedGallery,StoreFilter:xR,Player:wR,PhotoIcon:bv,report:U,read:qr,' +
      'onReport:report=>{M.current=[];j({key:B,report})}},B)');

  const version = sha(main + '\0' + next).slice(0, 14);
  const entry = 'index-' + version + '.js', dashboard = 'SupervisorDashboard-' + version + '.js';
  if (main.split(panelName).length !== 3) throw Error('Entrada incompatível.');
  const app = main.replaceAll(panelName, dashboard);
  next = replaceOnce(next, entryName, entry);
  parse(app, {sourceType:'module'});
  parse(next, {sourceType:'module'});
  return new Map([
    ['/index.html', replaceOnce(html, entryName, entry)],
    ['/assets/' + entry, app],
    ['/assets/' + dashboard, next],
  ]);
}
