# Criativa Reserva · laboratório local

## Teste individual de câmera · 22/12/2026

O caminho /camera/ utiliza a mesma origem da reserva. Uma chave temporária permite enviar o resultado do teste e outra permite consultar o resultado mais recente. Não reutilize os convites de visita. Compartilhe apenas a mensagem de teste. As chaves ficam no fragmento do link e no sessionStorage do Chrome. A função camera-check aceita apenas os estados de permissão, o resultado e a hora gerada pelo servidor. Nenhuma foto ou mídia é enviada. Cada teste substitui o registro anterior em reserva-camera-check-v1. A validade limita a leitura e a escrita pela função. O vencimento não apaga o último registro.

Para atualizar a reserva com essa ferramenta, execute addCameraTest de pilot/camera-test/build.mjs na pasta de saída após buildVisits. Forneça a validade em milissegundos e pares independentes de chaves aleatórias com 24 bytes em hexadecimal e prefixos t. e p. Instale @netlify/blobs 8.2.0 na saída privada do build. Use links.mjs fora do diretório publicado. Use apenas a conta qa em browser-test.mjs. O teste real da pessoa deve ficar em estado de espera. A permissão se aplica ao navegador e à origem utilizados e pode ser temporária.

## Visitas com roteiro real em homologação · 21/12/2026

Use o convite individual de visitas, no caminho /visitas/ do mesmo domínio de consulta. O painel privado Convites.html e os arquivos de texto ficam fora do repositório e do site. Procure pelo nome ou login e copie a mensagem para a conversa individual. O link funciona como credencial. Não publique o painel, não encaminhe a lista e não compartilhe links entre pessoas. Os links antigos de consulta mantêm acesso somente à leitura.

A reserva lê o roteiro, as indústrias e o cadastro pelo servidor. As lojas recebem um comprovante de atribuição vinculado ao convite e à data. A visita guarda esse comprovante para retomar o mesmo PDV após uma troca de dia. O servidor valida a atribuição e os comprovantes de foto antes de concluir. O envio usa exclusivamente a entrada do Google de homologação. O cadastro oficial não recebe escritas. A aba RELATORIO_VISITAS do laboratório ganhou nove colunas de E a M para os dois IDs, data do roteiro, início e fim em UTC, indústrias, estoque, trocas e quantidade de fotos.

Nas etapas com várias fotos, abra a câmera leve uma vez, toque em Tirar foto para cada imagem e finalize em Concluir fotos. Cada disparo é salvo na hora. O estoque é opcional e pode ser pulado abrindo Depois.

O armazenamento local é separado por convite. Ao sair ou trocar de conta, reabra o link original para continuar o rascunho ou a fila anterior. Mantenha o Chrome aberto até a confirmação. A execução em segundo plano depende do aparelho. Convites vencidos precisam de renovação antes de enviar. Preserve tokens, vínculos e a chave de assinatura da reserva ao renovar ou implantar. O acesso pode continuar offline com o roteiro já confirmado até a virada do dia ou o vencimento. Use somente imagens de teste. Registre as visitas oficiais no aplicativo de produção.

No Node 24, use buildVisits(dir,readAllow,allow,until) de pilot/build-visits.mjs. O mapa readAllow preserva os convites de consulta. O mapa allow vincula o digest do novo token pessoal com prefixo v. e 32 bytes aleatórios em hexadecimal ao mesmo binding de cadastro. Emita os arquivos com invitations em pilot/invitations.mjs, em uma pasta privada fora do site. Além da variável de leitura, configure RESERVA_FIELD_INGRESS e RESERVA_FIELD_SIGN exclusivamente nas funções da branch roteiros do laboratório. Obtenha a primeira credencial na origem de homologação e valide o acesso. Uma leitura da configuração do Netlify pode devolver valores mascarados. Confirme a separação da pasta, da planilha, do worker e da fila em relação à produção antes de testar o envio.

Execute node pilot/visits-check.mjs para validar vínculos sem tráfego externo. No teste de Chrome com escrita em homologação, defina RESERVA_VISITS_TEST=1, RESERVA_PREVIEW com a origem do domínio de consulta sem barra final e RESERVA_GOOGLE_TEST com o caminho da configuração de visitas privada. Use test.mjs com o caminho do Playwright. A execução gera uma visita sintética de sete fotos no Google de teste, com troca de perfil, recuperação do rascunho, recarga offline e falha simulada de rede.

## Consulta de roteiros reais · 21/12/2026

O endereço fixo da reserva para consultas é https://roteiros--criativa-reserva-7m42.netlify.app. Abra no Chrome com o convite pessoal. O acesso permite consultar apenas o roteiro diário daquele promotor e testar a prévia da câmera. Os PDVs são cartões informativos. Registre visitas no app oficial. O piloto anterior de envio fictício permanece em outra origem.

O primeiro acesso do dia exige internet e resposta datada de Brasília. O botão de atualização refaz a consulta. Apenas o último roteiro confirmado do convite permanece disponível offline no dia. O acesso offline não detecta desativação remota até a próxima verificação online ou vencimento. Use Sair da consulta em aparelho compartilhado. Quem tiver o convite poderá ver o roteiro correspondente até o vencimento, portanto não compartilhe a pasta de convites. A câmera só abre por toque. As permissões são geridas pelo navegador por origem.

Para montar a versão de consulta use Node 24, pilot/build-routes.mjs e buildRoutes(pastaNova,allow,until). O mapa allow relaciona digest('r.' + 32 bytes aleatórios em hexadecimal por pessoa) a binding(pessoa) do módulo pilot/roster.mjs. Use apenas pessoas elegíveis e IDs únicos. until é o vencimento do piloto em milissegundos. Guarde os convites fora do Git. O build inclui a regra de seleção do app oficial e somente uma função de leitura. A variável RESERVA_ROUTE_SOURCE deve estar no escopo de funções apenas da branch roteiros do site de laboratório. Publique public e functions do diretório gerado usando o alias roteiros, sem publicar no site principal. Atualize os vínculos após mudanças de equipe ou login.

Valide com node pilot/roster-check.mjs. O teste pilot/roster-test.mjs recebe o caminho do Playwright e a variável RESERVA_ROUTE_TEST apontando para um JSON privado com invite e tokens por vínculo. Usa Chrome temporário, duas consultas reais, câmera simulada e troca de identidade sem gravar no Google.

## Roteiro diário e retomada no piloto Google · 21/12/2026

Use o novo convite privado. Cada preview possui seu próprio armazenamento. Antes de trocar de endereço, confira o envio dos registros no endereço anterior. Os previews anteriores e o aplicativo oficial permanecem inalterados.

A primeira entrada de cada dia exige uma resposta autenticada do servidor com a data de Brasília e a lista de lojas do piloto. O servidor usa um catálogo de homologação com duas lojas e uma identidade de teste. O vínculo entre usuários e roteiros reais ainda precisa ser integrado. A resposta do dia é salva no IndexedDB por convite, separada de visitas e fotos. O navegador pode abrir offline após a confirmação e a instalação completa do cache. O relógio do aparelho precisa estar correto. A virada do dia bloqueia o roteiro anterior até a confirmação, inclusive com a tela aberta. É possível retomar o rascunho preservado mesmo se sua loja sair da lista.

O prazo da função para a consulta e o envio ao Google é de 22 segundos no total. A página limita cada rodada a 35 segundos e tenta novamente com espera crescente. O Chrome pode continuar em segundo plano se oferecer Background Sync e Web Locks. O sistema operacional decide quando essa tarefa pode rodar. Deixe a reserva aberta até receber a confirmação. Quando a página volta a ficar visível ou a conexão retorna, a fila retoma a partir dos recibos gravados.

Execute node pilot/queue-test.mjs para simular concorrência e TEST_COLD=1 com node pilot/check.mjs para simular a primeira consulta lenta. Com as variáveis privadas de teste descritas abaixo, node pilot/route-test.mjs caminho/para/playwright/index.mjs verifica a mudança de dia e de lojas em um perfil temporário do Chrome sem enviar fotos. No piloto Google, test.mjs simula uma primeira falha HTTP 502 e envia uma visita ao laboratório.

## Piloto Google com convite · 21/12/2026

O preview de integração é independente do simulador e requer convite temporário. Não versionar convites, arquivo de sessão, credenciais ou QR de acesso ao Google. Somente lojas de laboratório e imagens fictícias. Use o Google Chrome e mantenha a página aberta até a confirmação. O link do simulador abaixo continua sem integração.

O gerador pilot/build.mjs exporta build(pastaNova,hashDoConvite,expiracaoEmMilissegundos). Gera somente public e functions e configuração do laboratório. Usar exclusivamente um deploy de preview do site criativa-reserva-7m42 com variáveis de função RESERVA_INGRESS (somente homologação), RESERVA_SIGN, RESERVA_INVITE_HASH e RESERVA_UNTIL. A função valida convite e origem, aceita uma foto por vez, confere recibos e exige comprovantes assinados antes da linha final. Não usa a variável de planilha do preview antigo. O worker Google de homologação controla os destinos. Fila e destinos separados, projeto Google e cotas compartilhados.

As fotos de fachada e saída ficam em RESERVA - Visita, e as demais em RESERVA - Indústria, com data, PDV e subpasta DEVOLUCOES para trocas. A aba RELATORIO_VISITAS contém ID_VISITA, PROMOTOR, PDV, STATUS. Não inclui campos extras de estoque ou links. Fotos e linhas de homologação ficam no Google após o teste.

Execute node pilot/check.mjs para testes sintéticos. A execução de test.mjs com RESERVA_PREVIEW e RESERVA_GOOGLE_TEST (caminho de configuração local privada do convite) grava uma visita de sete fotos de teste no Google. Usar apenas com os destinos do worker e a fila de homologação previamente conferidos. O teste regular do simulador não usa RESERVA_GOOGLE_TEST.

## Piloto HTTPS no celular

[Abrir a reserva no Chrome](https://6b2972a063da1fe3b489feff--criativa-reserva-7m42.netlify.app/) ou escanear [o QR local](reserva-qr.png). Este preview é público e isolado. Nenhuma conta é necessária. Não utilize imagens reais. Não substitua o atalho oficial.

1. Aguarde “Pronto para uso offline” na primeira abertura.
2. Selecione uma loja fictícia, fotografe a fachada, confirme e percorra as etapas. A quantidade de estoque é obrigatória neste piloto.
3. Depois de salvar uma etapa, desligue a rede e reabra o mesmo endereço no mesmo navegador. Retome a visita e registre a saída. Ao reconectar, mantenha a página aberta para concluir a simulação.
4. As imagens de teste ficam só no navegador. O simulador relê e confere cada imagem, sem enviar arquivos. Registros confirmados na simulação tornam-se elegíveis para limpeza local após 24 h.

O projeto Netlify separado criativa-reserva-7m42 serve apenas os arquivos estáticos gerados por node mobile.mjs em uma pasta nova. O acesso público se aplica ao projeto de teste, sem associação com Git ou APIs reais. Não publique esta pasta de trabalho inteira. Um novo preview muda a origem e não herda os dados do anterior. Para validar a URL publicada use RESERVA_PREVIEW com o endereço sem barra final e execute o teste de navegador descrito abaixo.

## Ambiente de desenvolvimento local

Este protótipo atende uma pessoa fictícia no computador de desenvolvimento. Use apenas imagens de teste. Não aponte um instalador, domínio ou atalho de campo para esta versão.

## Iniciar

Na pasta reserva, execute `node server.mjs` com Node 24 e abra [o laboratório](http://127.0.0.1:4179/). Encerre com Ctrl+C. O processo escuta exclusivamente no endereço de loopback. Não há instalação de dependências de execução, proxy, leitura de .env ou uso de conta real. A página rejeita outros hosts. O endereço não funciona a partir de um telefone.

O receptor mantém as imagens de teste em `%LOCALAPPDATA%/CriativaReservaDados`, fora do diretório publicado e separado da aplicação oficial. Os arquivos recebidos não expiram neste protótipo. Use um perfil de navegador reservado a testes. Não há autenticação de produção ou criptografia de arquivos pelo aplicativo.

## Fluxo

- A reserva reproduz o layout de campo com cabeçalho e cartões da operação, barra lateral no computador, Minha Rota, Capturar Fachada e Progresso da visita. As opções do laboratório e o aviso de homologação diferenciam esta cópia do sistema oficial. Não há sessão real. O piloto usa etapas sequenciais e permite pular o estoque.
- A abertura consulta apenas o índice do rascunho. A fachada cria o rascunho. Toque em Confirmar e Iniciar para abrir o painel. Aguarde o retorno ao painel após salvar cada etapa. Escolha uma ou ambas as indústrias fictícias, registre antes, estoque, depois, trocas e saída. Voltar às lojas preserva o registro.
- Um JPEG por chave composta de visita e foto. A foto e a atualização de etapa são gravadas na mesma transação IndexedDB. O app confere o tamanho antes de concluir. Uma revisão e uma restrição de rascunho único protegem contra sobreposição. Nenhum texto base64 de imagem entra no rascunho.
- A câmera integrada tem limite de espera e libera as faixas de vídeo. A alternativa por arquivo fica na mesma tela. A versão de laboratório não altera automaticamente as permissões ou a escolha de câmera.
- Após o primeiro carregamento completo e instalação do service worker, a tela pode reabrir sem rede. Ao mudar os arquivos web, incremente a versão do cache em sw.mjs. Não há ativação forçada sobre abas abertas.
- O coordenador cede prioridade à câmera integrada e ao salvamento. Retoma com a página visível e conectada, usa uma foto por solicitação, repete com espera crescente e não espera concluir toda a fila para aceitar outra visita. Uma aba fechada não executa este envio.
- O receptor aceita apenas PUT da origem local. Grava arquivos imutáveis por identificador, confere os hashes e só emite o recibo final depois de verificar todos. Uma tentativa repetida com o mesmo conteúdo é idempotente. A limpeza de cópias no navegador exige confirmação completa e retenção de 24 horas pelo relógio local. Processa uma visita por transação e não depende de fila vazia.
- As consultas da fila usam índices de prazo. A tela não precisa carregar todas as fotos do dia para iniciar.

## Validação

Execute `node test.mjs caminho/para/playwright/index.mjs` com Chrome instalado. Se Playwright estiver disponível no projeto de testes, basta `node test.mjs`. Use a variável CHROME_FAKE_DEVICE=1 para substituir os quadros determinísticos pelo dispositivo virtual do Chrome. O teste usa perfil descartável, porta aleatória e pasta temporária própria.

Em 21/12/2026 o fluxo automatizado incluiu seis fotos, paginação de uma imagem por vez, recarga offline, reconexão, recebimento local, permissão negada com entrada por arquivo, gravação abortada, revisão obsoleta, recibo incompleto e resposta perdida. A simulação cobre 30 dias com 1.020 objetos binários de 100.000 bytes e recibos simulados, além de uma pendência de quatro fotos. O teste não mede a RAM total do aparelho. A câmera virtual do Chrome apresentou falhas intermitentes de abertura durante o desenvolvimento e passou na repetição. A causa ainda não está confirmada.

## Antes de um piloto

1. Validar captura, nitidez, retorno da câmera, espaço reduzido, interrupções, uso prolongado e picos de RAM em aparelhos Android de entrada. O decodificador por arquivo ainda depende do navegador.
2. Preparar ambiente HTTPS independente, contas de homologação e isolamento por identidade. Validar concorrência entre abas, contratos do servidor, falhas permanentes, diagnóstico e política de retenção no destino.
3. Completar paridade de regras, incluindo roteiro real, correção de fotos, encerramento automático, IA, supervisão e integração com o destino de homologação. Não usar o receptor de teste em produção.
4. Não migrar rascunhos nem alternar o endereço de quem está trabalhando. Uma origem diferente não lê a fila do aplicativo oficial. Só considerar liberação gradual após auditoria e plano de retorno.