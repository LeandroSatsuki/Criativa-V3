import {writeFile} from 'node:fs/promises'
import {join} from 'node:path'

export async function links(dir,pair){
  const url='https://roteiros--criativa-reserva-7m42.netlify.app/camera/#'
  if(!/^t\.[a-f0-9]{48}$/.test(pair.send)||!/^p\.[a-f0-9]{48}$/.test(pair.read))throw Error('Invalid keys')
  const message='Lorena, abra este link no Chrome e toque em Testar câmera. Se aparecer a pergunta, escolha “Permitir ao acessar o site”. Quando aparecer “Resultado enviado à equipe”, pode fechar. Não precisa mandar foto nem print.\n\n'+url+pair.send
  await writeFile(join(dir,'Mensagem-Lorena.txt'),message+'\n')
  await writeFile(join(dir,'Camera-Lorena.html'),`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="referrer" content="no-referrer"><title>Lorena · Teste da câmera</title>
  <style>*{box-sizing:border-box}body{background:#f3f6fa;color:#132037;font:17px/1.5 system-ui,sans-serif;margin:36px auto;padding:0 18px;max-width:640px}
  main{background:white;border-radius:24px;padding:26px}h1{margin:0 0 20px;font-size:26px}textarea,button,a{display:block;width:100%;border-radius:14px;padding:14px;font:inherit}
  textarea{resize:vertical;border:1px solid #ccd4df;background:#fafbfd;font-size:16px}button,a{border:none;background:#142038;color:white;text-align:center;text-decoration:none;font-weight:700;cursor:pointer;margin:14px 0}
  a{background:#056653}p{font-size:15px}small{color:#056653;font-weight:bold}</style>
  <main><small>CRIATIVA · ACESSO PRIVADO</small><h1>Lorena · Teste da câmera</h1>
  <label for="text">1. Envie apenas a mensagem abaixo à Lorena.</label>
  <textarea id="text" readonly rows="8">${message}</textarea>
  <button>Copiar mensagem para o WhatsApp</button><p role="status"></p>
  2. Consulte o resultado no seu computador.
  <a href="${url+pair.read}" target="_blank" rel="noreferrer">Ver resultado da Lorena</a>
  <p>Não compartilhe este arquivo nem o endereço do painel. O resultado é do último teste feito pelo link individual. Não abra o link de teste no seu aparelho.</p></main>
  <script>document.querySelector('button').onclick=async()=>{
    const text=document.querySelector('textarea'),status=document.querySelector('p')
    try{await navigator.clipboard.writeText(text.value);status.textContent='Mensagem copiada. Cole na conversa da Lorena.'}
    catch{text.select();status.textContent='Pressione Ctrl + C e cole na conversa da Lorena.'}
  }</script></html>`)
}