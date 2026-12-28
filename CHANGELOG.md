# CHANGELOG

## [2026-12-28] — Fotos em sequência no link individual de visitas

- A câmera leve da reserva permanece aberta para várias fotos da mesma etapa, salva uma por vez e libera a câmera ao tocar em Concluir fotos, ao trocar de aplicativo ou ao atingir 30 fotos. Fachada e saída continuam com uma foto cada.
- Estoque opcional. A tela libera Depois logo após salvar Antes. O envio em homologação preserva quantidades informadas e deixa a coluna vazia quando o estoque é pulado.

## [2026-12-22] — Teste de permissão e imagem na reserva

- Novo link individual e painel separado no mesmo domínio da reserva. Teste acionado por toque, sem salvar ou enviar mídia.
- O painel distingue bloqueio prévio, permissão observada durante o teste e exibição de imagem. As permissões do app oficial são independentes.
- Chrome com câmera simulada em perfil isolado. Validados bloqueio, recusa, câmera ocupada, sucesso, encerramento da câmera e separação das chaves. A produção permaneceu inalterada.

## [2026-12-21] — Visitas da reserva com roteiro real em homologação

- Nova área de visitas com convites pessoais por link e painel local para copiar a mensagem. Os convites anteriores mantêm acesso somente à consulta. A versão oficial ficou inalterada.
- Integração de PDV, roteiro, indústrias e promotor com a captura, o estoque, as trocas e a saída. Vínculo validado no servidor e rascunhos separados por convite. Destino exclusivo de homologação com nove campos adicionais na planilha.
- Correção da credencial mascarada do laboratório. O primeiro ensaio interrompido deixou seis imagens de teste sem linha de conclusão. No ensaio completo, sete arquivos com recibos válidos e uma linha na planilha em 40,9 s a partir do primeiro processamento no Google.
- Testes no Chrome com imagens sintéticas, mudança de perfil, modo offline e retomada automática. Teste físico do fluxo integrado ainda pendente.

## [2026-12-21] — Consulta individual de roteiros na reserva

- Endereço fixo de homologação com convites individuais temporários. Leitura de lojas e atribuições reais sem login no sistema oficial e sem registro de visitas, fotos ou alterações nas planilhas.
- Comparação de 29 perfis ativos em sete dias com a regra oficial, incluindo PDVs compartilhados. As 203 comparações coincidiram. Perfis inativos e de supervisão excluídos.
- Orientação de permissão junto ao teste de câmera. Prévia somente por toque e encerramento ao fechar. Chrome validado em perfil temporário com câmera simulada, autorização, bloqueio, recarga offline, mudança de dia e troca de perfil. Validação física desta versão pendente.

## [2026-12-21] — Roteiro diário e retomada da reserva Google

- Novo preview isolado. A primeira entrada do dia exige confirmação online do roteiro de teste pela data de Brasília. A reabertura offline no mesmo dia continua disponível. Rascunhos, fotos e envios ficam separados da atualização do roteiro.
- Corrigida a espera curta diante da primeira consulta lenta ao Google. Retomada automática com espera progressiva, progresso por foto e execução em segundo plano quando permitida pelo navegador.
- Teste físico anterior confirmado com cinco fotos e uma linha após reabrir. No novo preview o teste do Chrome com queda simulada, recarga offline e primeiro envio interrompido por um 502 resultou em sete arquivos distintos e uma única linha. A troca simulada de roteiro preservou o rascunho e a imagem.
- Roteiro real por promotor e teste físico da nova versão ainda pendentes. Operação oficial inalterada.

## [2026-12-21] — Integração Google da reserva em homologação

- Novo preview por convite no projeto separado. Simulador preservado. Nenhuma implantação no site oficial.
- Sete arquivos distintos conferidos no Drive de teste, incluindo devolução, e uma linha em RELATORIO_VISITAS!A3:D3. O processamento levou 72 s do primeiro job à planilha.
- Testes no Chrome com câmera simulada, recarga offline e reconexão. Teste físico do envio real e desempenho de visitas maiores ainda pendentes.

## [2026-12-21] — Preview HTTPS da reserva para celular

- Projeto Netlify de homologação separado, com lojas fictícias, câmera e abertura offline.
- Simulação de envio no navegador por conferência das imagens locais. Nenhum upload para a operação.
- Fluxo validado com câmera simulada no Chrome em viewport móvel, incluindo recarga offline e reconexão. Teste físico pendente.

## [2026-12-21] — Layout de campo na reserva

- Cabeçalho, rota, fachada, painel de etapas e saída seguem o visual do aplicativo oficial com HTML, CSS e ícones locais.
- Galeria paginada com uma prévia por vez. Validada a retomada offline após a conclusão da gravação.
- Roteiro de teste, etapas sequenciais e integrações isoladas permanecem próprios da homologação.

## [2026-12-21] — Reserva local em homologação

- Protótipo independente na pasta reserva, com roteiro fictício e receptor limitado a 127.0.0.1.
- Fotos individuais, gravação transacional, recuperação offline e limpeza por visita confirmada após 24 horas.
- Testes de interrupção, repetição de envio e 30 dias simulados. Validação em Android físico pendente.
- Nenhuma alteração nos endpoints, nos dados ou no endereço oficial.

## [2026-11-27] — Entrada na loja e troca de câmera no Android

- Se o Android interromper a câmera do aparelho antes de devolver a imagem, a próxima tentativa usa a câmera leve em aparelhos compatíveis. A pessoa pode escolher a câmera nas preferências durante a visita.
- A troca para a câmera do aparelho usa um seletor acionado pelo próprio toque e mantém a tela de captura disponível durante a passagem para o Android. Ao receber o arquivo, o aplicativo lembra a escolha nessa sessão e conta.
- A câmera leve solicita foco contínuo quando a lente oferece esse recurso e mantém os limites de resolução e de quadros. A permissão bloqueada tem mensagem própria.

## [2026-11-26] — Monitoramento da câmera em campo

- Todas as contas de campo enviam apenas sinais de tentativa, etapa, versão, abertura e resultado. A confirmação de foto salva acompanha a gravação do rascunho no aparelho.
- A fila de diagnóstico tem 64 posições por conta, usa lotes de até 12 e prioriza os registros recentes quando cheia. Fica separada das fotos e dos envios de visita. O envio de diagnóstico é oportunista; o painel apresenta os sinais recebidos nas últimas 24 horas.
- Supervisores podem buscar o promotor, conferir fotos de Antes salvas pela câmera leve e ver alertas por duas falhas na mesma etapa ou pela mesma falha e versão em três contas em 30 minutos. O painel visível atualiza a cada minuto. Os registros operacionais de câmera têm limpeza periódica após sete dias.

## [2026-11-26] — Câmera leve para Android

- O Modo Lite abria a câmera externa nas cinco entradas de foto. A redução de resolução só começava depois da devolução do arquivo. O Naamã relatou a interrupção antes da primeira foto de uma indústria. A memória disponível no aparelho no momento do erro é desconhecida.
- No Android compatível, o Modo Lite agora abre a câmera dentro da visita. Solicita somente vídeo, prefere a câmera traseira e limita a resolução e a taxa de quadros. A captura usa o mesmo carimbo, compressão e salvamento da visita. A câmera do aparelho continua disponível como alternativa.
- A câmera é liberada ao fotografar, cancelar, ocultar a página ou sair da etapa, inclusive se a permissão chegar depois do cancelamento. O encerramento automático aguarda a captura. Não houve migração nem limpeza de visitas ou fotos.
- Verificações locais: 205 testes passaram, TypeScript e build aprovados. O teste de navegador com câmera simulada verificou captura offline, cancelamento, saída de tela, permissão tardia ou negada, alternativa nativa e reabertura com as fotos salvas. Validação física com o Naamã pendente.
- Prevenção: o GitHub verifica propostas de alteração e atualizações da base de produção com dados sintéticos. Exercita câmera, registros com 100 fotos, visitas consecutivas, perda de conexão e retomada da fila. O teste usa um navegador isolado e não acessa contas de campo.

## [2026-11-25] - Resgate de fotos e protecao independente no piloto da Lorena

### Causa
- Outra visita, `VISIT-0746E8AE`, da conta `lorena.costa` (ID 101), apresentou 15 imagens acessiveis e 17 indisponiveis, em 32 referencias diferentes, no endereco oficial. Usuario confirmou ser visita de hoje; ainda nao sabe se a captura ocorreu na versao publicada ontem ou se existem originais na galeria.
- Consulta pontual nao encontrou visita/resumos nem fragmentos de upload do dono 101 no servidor. O hash integral exige ler todas as imagens antes da transmissao: uma referencia indisponivel bloqueia tambem o envio das fotos validas. Esse bloqueio foi reproduzido.
- Nao foi comprovado por que os 17 arquivos deixaram de ser acessiveis. Nao atribuir a falta de internet, RAM, limpeza automatica ou atualizacao sem evidencia do aparelho. Protecao de ontem nao equivale a resolucao comprovada deste novo incidente.

### Solucao aplicada
- Piloto restrito ao ID 101/papel FIELD_OPS. Endpoint autenticado mantem copias privadas por referencia/hash em armazenamento separado do servidor. Outras contas conservam fluxo e trafego atuais.
- Copia sequencial em segundo plano, ate quatro tentativas por rodada, depois da captura/reconexao e a cada 15 segundos com app visivel. Pausa ao iniciar captura; nao impede usar camera, rascunho, fila ou envio normal. Indices em memoria limitados a referencias, nunca imagens.
- Acao `Proteger fotos disponiveis` salva o que ainda pode ser lido, sem exigir que todas as imagens estejam presentes. Confere conteudo gravado no servidor e informa protegidas, ausentes, falhas e referencias ainda nao conferidas. Copia privada nao significa visita enviada ao Drive.
- Referencia ausente tenta recuperar somente copia verificada da mesma conta. Quando o banco permite, restaura o mesmo ID local sem substituir registros existentes; falha de regravacao local nao impede usar a copia valida online.
- Acao `Recuperar originais da galeria` lista apenas referencias ausentes por etapa/industria. Confirmacao individual permite fornecer o original da mesma visita; copia acessivel nao e substituida. IDs, aliases, outras imagens e horarios da visita permanecem iguais. Sem inventar datas de captura.
- Diagnostico registra versao, estado das referencias, persistencia concedida, uso/quota de armazenamento e informacoes de navegador/memoria quando disponibilizadas. Armazenamento nao e RAM e JS heap nao e a memoria total do Android. Campos sao filtrados, sem imagens ou credenciais no relatorio. Imagens ficam apenas no armazenamento privado de recuperacao. Novas fotos locais tambem registram hora/build de gravacao para rastrear a versao efetivamente usada.

### Checklist
- [x] 205 testes automatizados aprovados e TypeScript conferido.
- [x] Reproducao isolada de 15 disponiveis/17 ausentes, protecao e restauracao das copias, isolamento e controles de interface em 390 px.
- [x] Regressao de captura normal/Lite, restauracao, checkout/retomada e isolamento da excecao de descarte antigo aprovada. Build normal concluido.
- [x] Previa/publicacao final conferidas: login/health HTTP 200, provedor google-v1 e endpoint de recuperacao recusando acesso anonimo.
- [ ] Lorena abrir a versao de 25/11, proteger os arquivos reais e informar se possui os 17 originais na galeria. Nao afirmar que a visita real foi enviada ou que imagens ausentes foram recuperadas antes dessa verificacao.

### Seguranca
- Nenhuma limpeza de fila/fotos, descarte de visita, login operacional, alteracao de schema ou migracao de dados. A autorizacao de abandono do ID antigo nao se aplica a esta visita nova.
- Endpoint exige sessao valida, conta/papel piloto, referencias do mesmo dono, JPEG ate 120 KB, limites de requisicao, hash e releitura. Respostas no-store. Copias divergentes nao substituem bytes existentes.
- Recuperacao pela galeria exige referencia presente na fila do dono, ausencia confirmada e visita ainda nao recebida pelo servidor. Arquivo deve ser fornecido pela pessoa, nunca gerado. Se faltarem os originais e nao houver copia, bytes nao podem ser reconstruidos por reenvio.
- Copias do piloto nao recebem exclusao automatica nesta entrega; retencao e expansao para outras contas requerem acompanhamento. Existem chamadas/armazenamento adicionais no Netlify, sem acionar Make ou Drive nesta etapa.

### Testes realizados
- APIs isoladas: autenticacao/conta/papel, acesso a outra referencia, idempotencia, hash/corrupcao/divergencia, limite de imagem e exclusao de campos arbitrarios/credenciais do diagnostico.
- Navegador isolado sem trafego externo: proteger 15 e registrar 17 ausentes mantem todas as 32 referencias. Perda simulada das 15 copias primarias foi recuperada pelo servidor e regravada localmente. Nenhuma finalizacao ocorreu enquanto faltavam imagens.
- Originais sinteticos fornecidos separadamente pela galeria preencheram as 17 referencias; imagem acessivel foi recusada para substituicao. Envio integral voltou a ter 32 imagens e fila permaneceu preservada para confirmacao do servidor.
- Operacoes concorrentes de protecao mantiveram relatorios distintos e uma requisicao por vez. Troca de sessao bloqueou recuperacao remota.
- Rejeicao 401 da copia auxiliar preserva a sessao operacional; autenticacao Bearer continua obrigatoria no servidor. Renovacao/encerramento da sessao permanecem a cargo do fluxo principal. Caso conferido no navegador com rejeicao simulada.
- UI: cancelar a selecao preserva a lacuna; confirmar o original atualiza a auditoria e remove somente a pendencia daquela imagem. Nenhuma excecao JavaScript observada.
- Previa final `6b074ad5784e87674a73ecaa` e publicacao `6b074af5351754f6d2503e74` conferidas, bundle `index-BhSjb9b8.js`. Publicado em 25/11/2026 as 17:54:26 de Brasilia. Fontes `773e733` e `f5b4e43` enviadas ao GitHub na branch `agent/google-sync-production`.
- Conferencia publica sem login operacional: acesso/health HTTP 200, google-v1, nenhuma excecao JavaScript, POST anonimo recusado com 401/no-store e GET recusado com 405. Filtro Netlify warn/error/fatal dos ultimos dez minutos nao retornou ocorrencias; isso nao mede RAM de Android nem confirma o recebimento das fotos reais.
- Consulta apos a publicacao ainda encontrou zero copias reais no armazenamento novo e zero diagnosticos da `VISIT-0746E8AE`. A interface/protecao estao publicadas, mas a visita real permanece dependente da abertura no aparelho, da protecao das imagens acessiveis e da localizacao dos 17 originais. Nao afirmar recuperacao ou envio real concluido.
- Ensaio de recuperacao foi repetido com JPEGs do tamanho usado pelo app, nao apenas miniaturas. Camera/memoria nativas do Android da Lorena ainda precisam de observacao no aparelho.

## [2026-11-24] - Protecao da gravacao local de novas fotos e visitas

### Causa
- Foto indisponivel na visita antiga da Lorena nao revela quando/por que seus bytes deixaram de ser acessiveis. Sem o diagnostico do banco do aparelho, nao atribuir o incidente a falta de internet, limpeza automatica ou falta de RAM.
- Ensaio reproduziu uma lacuna: primeiro login nao solicitava persistencia do armazenamento; apenas reabertura autenticada fazia isso. Gravacoes criticas usavam durabilidade padrao, sem solicitar flush estrito. Referencia Lite era aceita depois do commit, mas sem releitura independente.
- Fila, rascunho e fotos continuam em bancos separados. Essa alteracao reduz janelas de risco, sem prometer atomicidade entre bancos ou protecao contra limpeza de dados, perda do aparelho ou falha fisica.

### Solucao aplicada
- Solicitar persistencia tambem no primeiro login, uma vez por carregamento da pagina, sem bloquear entrada/restauracao se o navegador negar ou demorar.
- Solicitar durabilidade estrita para novas fotos Lite, conteudo do rascunho e gravacao individual de visitas na fila. Navegadores que recusam a opcao seguem pela assinatura antiga; erros reais de quota, banco e interrupcao continuam sendo reportados.
- Foto Lite somente entrega referencia para a interface depois do commit e de releitura do mesmo dono com conteudo identico. Falha de verificacao rejeita a captura, preservando os dados existentes. Verificacao de uma foto por vez, sem carregar a visita inteira na RAM.
- Sem alteracao de schema, contratos, tamanho/qualidade das imagens, pastas do Drive, transporte, limpeza ou IDs ja existentes. Modo normal recebe a protecao do rascunho/fila; releitura individual refere-se ao cofre Lite.

### Checklist
- [x] 200 testes automatizados, TypeScript e build normal aprovados.
- [x] Primeiro login e reabertura solicitam persistencia; permissao negada nao bloqueia o trabalho.
- [x] 27 fotos de aproximadamente 100 KB cada preservadas em fila, rascunho e sem confirmacao, simulando 30 dias. Nenhuma excluida.
- [x] Captura normal/Lite, quota simulada, restauracao, checkout, reconexao e concorrencia revalidados em navegador isolado.
- [x] Previa e publicacao oficial conferidas, login/health HTTP 200 e filtro de logs apos atualizacao sem ocorrencias retornadas.

### Seguranca
- Nenhum login na conta operacional, upload de teste real, exclusao de imagem, limpeza de dados ou reinstalacao. Fila antiga nao e reescrita nem migrada.
- Confirmacao de recebimento do servidor continua obrigatoria antes de retirar uma visita da fila. Foto ausente nao e omitida para simular sucesso.
- Persistencia e durabilidade sao protecoes adicionais, nao garantia de backup. Chrome documenta durabilidade: https://developer.chrome.com/blog/indexeddb-durability-mode-now-defaults-to-relaxed . Eviccao normal atua na origem inteira, portanto nao explica isoladamente uma foto ausente com fila preservada: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria .

### Testes realizados
- Compatibilidade com navegadores que recusam opcoes de transacao; erros reais nao sao repetidos como fallback. Commit abortado e releitura ausente/divergente recusam referencia, sem excluir arquivo gravado.
- Ensaio de 100 fotos existentes por modo, oito capturas de 12/48 MP e 50 navegacoes de galeria; reabertura preserva evidencia, fontes/bitmaps liberados. Simulacao de armazenamento cheio preserva visita Lite.
- Sete cenarios de checkout/retomada, incluindo offline, reconexao automatica, visita ja recebida e uma foto ausente: fila removida somente apos confirmacao; 26 fotos restantes e pendencia preservadas no caso incompleto.
- Quinze eventos simultaneos continuam resultando em uma consulta de status e tres leituras completas da fila sintetica de 12 MB. Sem regressao observada na deduplicacao ou aumento de paralelismo.
- Ensaio em Chrome de computador nao reproduz energia/RAM/camera nativa de Android; nenhum teste de perda fisica de disco foi realizado.
- Auditoria adicional demonstrou que IDs novos truncados em oito caracteres podem colidir com UUIDs diferentes. Nao foi constatada colisao na visita de Lorena; mudanca de identidade foi separada deste reforco de armazenamento para manter escopo reduzido.
- Previa `6b057eab00b007744825c471` e publicacao oficial `6b057ef3f4f7dc14edcf5488` conferidas. Publicado em 24/11/2026 as 09:11:41 de Brasilia, bundle `index-CBOIgtNS.js`, fonte `ebf6295` enviada ao GitHub na branch `agent/google-sync-production`.
- Conferencia publica sem login operacional: pagina de acesso/health HTTP 200, provedor `google-v1` e nenhuma excecao JavaScript. Filtro Netlify warn/error/fatal dos ultimos dez minutos nao retornou ocorrencias; nao equivale a telemetria de RAM nem a garantia sobre todos os celulares.
- Ensaio do descarte autorizado antigo reconferido: cancelar preserva, confirmar afeta somente o ID permitido, e fila/rascunho novos continuam intactos. Confirmacao fisica da Lorena no aparelho continua pendente.

## [2026-11-24] - Abandono autorizado de uma unica pendencia antiga

### Causa
- Operador autorizou abrir mao da visita antiga `VISIT-9ADC2CA2`, da conta `lorena.costa` (ID 101), em BH PRAIA DA COSTA 539. Fotos locais indisponiveis impedem concluir o upload; Lorena ja consegue trabalhar em novas visitas.

### Solucao aplicada
- Acao `Remover envio antigo autorizado` aparece somente para esse ID, dono e login. Confirmacao explicita identifica visita/loja e informa que ela nao sera enviada. Nenhum botao de limpeza geral foi introduzido.
- Antes da remocao, o registro da fila e arquivado em chave separada do banco de rascunhos. Essa copia preserva o payload/referencias existentes, sem reconstruir imagens que ja estejam ausentes.
- Marcador local impede a versao atual de recriar ou reenviar o ID abandonado. Restauracao de tela antiga ignora somente esse rascunho; rascunho novo e demais filas permanecem intactos.
- Upload ativo impede a acao. Falha no arquivamento ou no marcador preserva a fila; falha na remocao permite repetir.

### Checklist
- [x] 196 testes automatizados aprovados; TypeScript e build normal concluidos.
- [x] Ensaio de interface: cancelar mantem a pendencia; confirmar remove apenas o ID autorizado, preservando uma fila nova e um rascunho novo em andamento.
- [x] Cópia local preservada e reabertura de rascunho antigo nao recria o envio. Regressao de checkout/retomada, fotos ausentes, sessao e concorrencia conferida.
- [ ] Lorena deve abrir a atualizacao e confirmar a acao no proprio aparelho. Nao afirmar que a fila fisica dela foi removida antes dessa confirmacao.

### Seguranca
- Nenhuma exclusao em Drive/planilha/servidor ou limpeza de fotos, cache ou dados do aplicativo. O arquivamento usa chave propria, sem alterar o schema do banco.
- Autorizacao restrita a uma visita especifica; outra conta, login ou ID sao recusados. Novas visitas nao recebem essa acao de descarte.
- Copia arquivada fica no armazenamento local, sem carregamento periodico na RAM. A remocao desta pendencia nao garante ausencia de falhas futuras de aparelho/rede; as protecoes de retomada e liberacao operacional continuam ativas.

### Testes realizados
- Isolamento de dono/ID, preservacao da visita ativa e de filas novas/outras contas, falha de backup, falha de marcador, tentativa durante upload e bloqueio de recriacao.
- Navegador em 390 px, dados sinteticos e APIs simuladas: confirmacao/cancelamento e reabertura aprovados sem excecao JavaScript. Nenhum login na conta operacional.
- Previa `6b057b4f481092791af05bcc` e publicacao oficial `6b057b7e2dbfe61d70014923` conferidas. Publicado em 24/11/2026 as 08:56:57 de Brasilia, bundle `index-CYpSLHoB.js`, fonte `80aba9c` enviada ao GitHub na branch `agent/google-sync-production`.
- Origem/login e health HTTP 200 com `google-v1`, sem excecao JavaScript no Chrome e sem warn/error/fatal retornados no filtro de dez minutos. Nenhum login na conta da promotora ou exclusao remota realizada.
- Remocao fisica da pendencia no celular continua dependente do clique e confirmacao de Lorena; o servidor nao tem acesso direto a essa fila local.

## [2026-11-24] - Conferencia local para foto indisponivel na fila da Lorena

### Causa
- Retorno do aparelho mostra `Foto local indisponivel` na `VISIT-9ADC2CA2`. A atualizacao de retomada passou a executar o transporte e identificou que pelo menos uma referencia Lite nao pode ser resolvida em imagem.
- Nova consulta nao encontrou a visita nos registros/resumos nem fragmentos de upload do dono 101. Nao existe copia remota recebida nesses armazenamentos para recuperar por esta via.
- A mensagem anterior de preparacao nao mostrava essa causa. O erro nao comprova que todas as 27 fotos estejam ausentes e nao determina por si so quando/por que a imagem deixou de ser acessivel.
- Revisao da limpeza atual: exige recibo de visita enviada, retencao minima de 24 horas, dono/visita correspondentes e ausencia de fila ou rascunho protegido. Testes confirmam que fila antiga nao e excluida por estar velha. Nao foi constatado acesso ao banco do aparelho para atribuir a origem da ausencia.

### Solucao aplicada
- Botao `Verificar fotos salvas` para a fila com erro local. Faz leitura sequencial das referencias, informa quantas possuem dados, quantas estao ausentes, quantas pertencem a outra conta e quantas nao puderam ser verificadas por erro do banco.
- A conferencia mostra o hostname em uso para verificar o endereco do aplicativo e nao guarda imagens em memoria nem faz upload. Conta imagens diferentes por referencia/conteudo, sem duplicar aliases no payload. Presenca de dados nao equivale a validacao visual do JPEG.
- Erros de foto tipados distinguem ausencia, proprietario e falha de leitura. O envio continua interrompido se faltar imagem: nao descarta fotos nem confirma visita incompleta como enviada.

### Checklist
- [x] 192 testes automatizados aprovados, TypeScript e build normal concluidos.
- [x] Ensaio sintetico com 27 referencias e uma foto ausente: 26 com dados e uma indisponivel; fila e 26 fotos mantidas, nenhuma finalizacao.
- [x] Regressao de seis cenarios de checkout/retomada, preservacao sem sessao e controle de consultas concorrentes revalidada.
- [ ] Obter os numeros reais da conferencia no aparelho da Lorena e confirmar se ela tem os originais na galeria. Ainda nao foi recuperada a imagem ausente.

### Seguranca
- Conferencia somente de leitura, uma imagem por vez, com verificacao de dono e interrupcao se a sessao mudar. Sem varrer filas de outras pessoas, alterar referencias ou substituir imagens por suposicao.
- Nenhuma mudanca na limpeza local, no schema do banco ou nos contratos de upload. Sem login em conta operacional, exclusao de dados ou testes com fotos reais.
- Promotora deve preservar o aplicativo/fila e a galeria. Nao reinstalar ou limpar dados. Repetir envio nao reconstroi bytes que estejam ausentes.

### Testes realizados
- Ausencia de uma referencia nao remove as demais; aliases sao contados uma vez; falha de banco e reportada como nao verificada, nao como arquivo apagado; outra conta nao e lida.
- Fila com mais de uma semana continua bloqueando limpeza; todos os 26 arquivos restantes permaneceram iguais apos conferencia.
- UI no Chrome isolado, 390 px, com report da falta de uma foto e hostname visivel. Os numeros do teste nao sao os numeros reais do aparelho da Lorena.
- Previa final `6b05795f2afe78722fb9d2e3` e publicacao oficial `6b057989294192faefc6ddd4` conferidas. Publicado em 24/11/2026 as 08:48:36 de Brasilia, bundle `index-BtkQuPgw.js`, fonte `23a4086` enviada ao GitHub na branch `agent/google-sync-production`.
- Origem/login e health HTTP 200, provedor `google-v1`, sem excecao JavaScript no Chrome de conferencia. Nenhum login na conta operacional realizado.
- Usuario confirmou que Lorena ja consegue trabalhar; nao sabe se os originais estao na galeria. Falta conferir as contagens reais usando o novo botao. O desbloqueio operacional esta confirmado, a recuperacao das fotos antigas ainda nao.

## [2026-11-24] - Controle de consultas concorrentes para reduzir picos de memoria

### Causa
- Relatos de funcionamento normal no inicio e insuficiencia de memoria apos uso continuado. O teste anterior de uma captura/visita nao cobria consultas lentas sobrepostas.
- `refreshSyncStatus` podia ser iniciado novamente por foco, retorno de conexao, atualizacao da fila e timer enquanto a consulta anterior ainda aguardava resposta.
- Quando varias consultas recebiam `enviado`, cada uma chamava a confirmacao e lia novamente o payload completo do IndexedDB. A confirmacao tambem podia concorrer com o envio automatico.
- Reproducao isolada com fila sintetica de 12 MB e 15 eventos: 16 consultas simultaneas, 33 leituras completas e pico amostrado de heap JavaScript de 212.059.180 bytes. Trata-se de pressao temporaria por concorrencia, nao prova de fotos permanentemente acumuladas nem medicao da RAM do Android.

### Solucao aplicada
- Consultas de status em andamento sao compartilhadas por conta; eventos adicionais aguardam a mesma operacao.
- Confirmacoes concorrentes compartilham a operacao por dono/visita. Continua obrigatorio `enviado`, recibo local Lite antes da remocao e verificacao de propriedade.
- A coordenacao nao guarda payloads/resultados apos concluir. Sucesso e erro liberam a chave para novas consultas; falha de transacao permite repetir sem perder registros.
- Respostas de uma conta anterior nao atualizam o painel nem confirmam a fila depois de trocar a sessao.

### Checklist
- [x] 189 testes da aplicacao aprovados, TypeScript e build normal concluidos.
- [x] Mesmo ensaio de rede lenta: uma consulta simultanea, tres leituras completas e pico amostrado de 29.065.296 bytes (86,3% menor nesse ensaio).
- [x] Uso continuo: oito visitas no normal e oito no Lite, 18 capturas por visita, 288 fotos no total, com transporte e confirmacao simulados.
- [x] Seis cenarios de finalizacao/recuperacao e restauracao sem sessao/login revalidados.
- [ ] Confirmar melhora nos Androids afetados apos receberem a atualizacao; ausencia total de avisos nao foi comprovada nos aparelhos.

### Seguranca
- Sem alteracao de qualidade, fluxo de pastas, autenticacao, formato da fila, armazenamento de fotos ou exclusao de dados reais. Limites de retencao Lite e regras de reenvio preservados.
- Sem login de promotora ou envio real de fotos nos testes. Nenhuma chamada de teste a Make/Drive/planilha. Publicacao nao forca recarga de telas abertas.

### Testes realizados
- `audit-sync-overlap.mjs`: eventos repetidos com resposta atrasada e payload local de 12 MB. Remove a fila somente apos confirmacao simulada. Pico varia conforme amostragem/coleta de lixo; nao representa memoria total do navegador ou aparelho.
- `audit-continuous-memory.mjs`: capturas, validacoes, saida, upload e confirmacao consecutivos sem recarga. Apos coleta de lixo, normal passou de 5.516.756 para 6.207.276 bytes entre primeira e oitava visita; Lite de 4.909.808 para 5.364.428. Buffers externos ficaram proximos de 467 KB; nos pontos de medicao, zero bitmaps, URLs temporarias de captura e conexoes IndexedDB abertas. Contagem de nos/listeners permaneceu estavel entre as visitas.
- Medicoes que usavam `setInputFiles` foram descartadas para analise de vazamento: retentores do DevTools mantinham inputs antigos. O ensaio valido injeta arquivo via DataTransfer e inspeciona recursos depois de terminar cada visita. As imagens sao sinteticas; camera nativa e RAM total do Android nao foram medidas.
- Testes de coordenacao cobrem chamadas simultaneas, isolamento de contas, liberacao apos erro e confirmacao interrompida sem perda de fotos. Regressao de visita antiga, offline, Lite, transacao abortada, visita nova e retomada automatica aprovadas.
- Achado adicional para acompanhamento separado: o indicador compartilhado de analise opcional pode manter o botao de validacao desabilitado enquanto uma analise anterior aguarda resposta. Esse caminho nao foi alterado nesta correcao focada em concorrencia de status/confirmacao.
- Previa `6b0571b76c4722e1d53e0b73` e publicacao oficial `6b057203c09c072e578f9f9f` conferidas. Publicado em 24/11/2026 as 08:16:29 de Brasilia, bundle `index-BqorOwwJ.js`, fonte `36d80ba` enviada ao GitHub na branch `agent/google-sync-production`.
- Apos publicar: origem/login e health HTTP 200, `google-v1`, sem erro JavaScript no Chrome isolado e filtro de logs dos dez minutos anteriores sem warn/error/fatal retornados. Isso nao fornece telemetria da RAM dos celulares.
- Consulta pontual da recuperacao anterior: `VISIT-9ADC2CA2` ainda ausente as 08:16:49 de Brasilia; continua pendente da retomada no aparelho da Lorena, sem novo login ou alteracao dessa conta.

## [2026-11-24] - Retomada da fila manual e desbloqueio seguro da saida

### Causa
- Relato da conta `lorena.costa`, visita `VISIT-9ADC2CA2`, loja BH PRAIA DA COSTA 539: telas mostram 27 fotos e uma fila local antiga. Na consulta, nao havia registro dessa visita nem fragmentos de upload do dono 101 no servidor; o conteudo permanecia no aparelho.
- Retomada automatica era restrita a filas `automaticCheckout` com status `pending`. Visitas manuais e uploads interrompidos em `syncing` dependiam de outro envio manual.
- Consulta HTTP 404 era exibida como preparacao indefinida, sem acao especifica para enviar o conteudo local. Atualizar status nao retomava o transporte.
- Uma saida ja registrada bloqueava o encerramento automatico das 18h; falhas de envio podiam deixar o rascunho concluido ocupando a visita ativa.
- O erro que interrompeu a primeira tentativa dessa promotora nao pode ser determinado pelos dados disponiveis no servidor. A causa da permanencia sem retomada foi confirmada no fluxo e reproduzida com dados sinteticos.

### Solucao aplicada
- Retomada automatica de filas manuais e automaticas `pending`/`syncing`, com intervalo minimo de um minuto por visita, duas por rodada e ordenacao pela ultima tentativa para evitar monopolio das primeiras entradas.
- Transporte consulta o status remoto primeiro: cria apenas em 404, nao sobrescreve visita existente e remove fila somente depois de `enviado`. Cliques manuais e retomada automatica da mesma visita compartilham a mesma operacao.
- HTTP 404 no painel identifica registro salvo no aparelho e oferece `Enviar visita salva`. Erros de rede/transitorios preservam a fila para retomada; erro remoto continua usando o retry controlado do servidor.
- Saidas manuais antigas com horario, tarefa de checkout e foto confirmados sao preservadas na fila antes de liberar a lista de lojas. Mantidos ID, fotos e horario original. Copia mais rica nao e reduzida; divergencias de fotos preservam ambas as copias e impedem a liberacao automatica.
- `Registro da Saida` agora confirma o salvamento local e libera a proxima loja; o envio corre separadamente. A tela Sync antiga continua atendida. Reenviar outra visita nao redefine o rascunho atual.

### Checklist
- [x] 185 testes automatizados aprovados, TypeScript e build normal concluidos.
- [x] Ensaio de navegador em seis cenarios: fila manual offline, Lite com `syncing` interrompido, registro ja enviado, falha de gravacao, nova finalizacao e retomada automatica online.
- [x] Mesmo ID, 27 fotos preservadas, nenhuma recriacao de visita ja enviada e remocao somente apos confirmacao simulada.
- [x] Regressao sem sessao/login, inicializacao com 100 fotos/fila antiga/offline, upload legado parcial e preferencias Lite verificadas.
- [ ] Confirmar recebimento real da `VISIT-9ADC2CA2` apos o aparelho abrir a atualizacao e retomar o envio. Nao afirmar resgate antes dessa confirmacao.

### Seguranca
- Sem login na conta operacional, exclusao de fotos/filas ou alteracao de Drive, planilha, credenciais, camera ou armazenamento do aparelho da promotora.
- Nenhum upload de teste real; testes usam APIs simuladas e bloqueiam conexoes externas. Atualizacao preserva os dados locais e nao forca recarga das telas em uso.
- O servidor nao consegue buscar fotos que continuam somente no celular: a promotora precisa abrir a versao atualizada com conexao. Nao reinstalar nem limpar dados.

### Testes realizados
- Fila manual em syncing e 404 remoto retoma com mesmo ID; concorrencia compartilha uma criacao; rede/502 preservam payload; troca de dono impede envio; erro remoto nao sobrescreve registro.
- Fila mais rica preservada, saida/horario original mantidos, divergencia recusada e transacao abortada nao libera nem apaga o rascunho.
- Chrome isolado em 390 px: seis cenarios aprovados sem erro JavaScript. Falha de gravacao mantem a visita ativa e a foto de saida intactas.
- Previa `6b056bf0aaa837020fc6353a` e publicacao oficial `6b056c1e2307e4fb89e75d24` conferidas. Publicado em 24/11/2026 as 07:51:20 de Brasilia, bundle `index-BLXEQdDT.js`, fonte `ca97322` enviada ao GitHub na branch `agent/google-sync-production`.
- Apos publicar: origem/login e health HTTP 200, provedor `google-v1`, nenhuma excecao JavaScript no Chrome isolado e filtro de logs de dez minutos sem warn/error/fatal retornados.
- As 07:51:45 de Brasilia, a visita `VISIT-9ADC2CA2` ainda nao havia chegado ao servidor. Usuario orientado a solicitar que Lorena reabra a atualizacao com internet e use `Enviar visita salva` caso necessario, sem sair da conta, reinstalar ou limpar dados. Recuperacao real permanece pendente dessa acao no aparelho.

## [2026-11-23] - Correcao urgente de preservacao, conciliacao e picos de memoria

### Causa
- A tela sem sessao podia substituir o rascunho persistido. A troca de conta usava um unico slot sem guardar a visita do dono anterior.
- Indices antigos de visitas ja enviadas ocupavam a selecao unica da conciliacao automatica.
- Fotos originais grandes chegavam ao canvas; envios legados grandes criavam o JSON inteiro, a lista de fragmentos e outro buffer para o hash.

### Solucao aplicada
- Tela sem sessao nao carrega as fotos nem grava estado vazio. Login restaura apenas o rascunho do mesmo dono.
- Troca de dono arquiva o rascunho anterior na mesma transacao IndexedDB e promove o rascunho do usuario atual. Conclusao/reset nao ressuscita arquivo antigo. Sem alteracao de versao do banco nem migracao em massa.
- Falha ao ler o banco bloqueia a substituicao por copia sem fotos e oferece nova tentativa. Arquivos locais por dono tambem bloqueiam a limpeza de suas fotos.
- Conciliacao confere o registro completo, atualiza somente os indices de visitas concluidas e procura a proxima elegivel, com ate oito verificacoes e um processamento por execucao. Mantido o agendamento a cada cinco minutos.
- JPEG/PNG com cabecalho reconhecido solicita bitmap reduzido no navegador, preservando aspecto e orientacao EXIF. Bitmap, URL temporaria e canvas sao liberados. Formatos/aparelhos incompativeis usam o caminho anterior.
- Envios grandes, inclusive antigos em base64, usam o transporte incremental ja utilizado no Lite. Para o legado, mantidas exatamente as fronteiras UTF-8 dos fragmentos da versao anterior; para o Lite, mantidas as fronteiras que ja utilizava. Mesmos IDs, hash, confirmacao e retomada; sem montar o JSON integral desses registros. Envio direto pequeno preservado.

### Checklist
- [x] 177 testes automatizados da aplicacao aprovados; TypeScript e build aprovados.
- [x] Navegador: rascunho sem sessao preservado em normal/Lite e retomado apos login do mesmo dono; falha de leitura e nova abertura preservam a visita.
- [x] Troca de conta, arquivamento interrompido, retorno do dono e nao ressuscitar visita encerrada testados.
- [x] Capturas de 12/48 MP, orientacao EXIF, arquivo invalido, falha de gravacao, recarga e galeria verificadas em perfis isolados.
- [x] Upload legado de 100 fotos, iniciado com fragmento da versao anterior, interrompido e retomado com mesmo hash: oito fragmentos, zero duplicacoes, zero serializacoes integrais e buffer codificado maximo de 1.572.864 bytes.
- [x] Inicializacao de 100 fotos, fila antiga, offline, captura/envio Lite e preferencias de aparelho aprovados.
- [x] Previa `6b046e70002ab57ede7de2ba`: login sem erros JavaScript, health HTTP 200 e `google-v1`.

### Seguranca
- Nenhuma limpeza de filas de promotores, exclusao de fotos, alteracao de credenciais ou login em conta operacional nos testes.
- Organizacao do Drive, qualidade/tamanho final de foto, manifestos e finalizacao da visita preservados.
- Modo normal/Lite escolhido no aparelho permanece. Atualizacao nao forca recarga de telas abertas.
- A reducao comprovada e do bitmap entregue ao canvas e das copias de envio. Memoria total e camera nativa do Android ainda dependem de confirmacao nos aparelhos afetados; nao ha garantia de eliminar todo aviso de memoria.

### Testes realizados
- Os dois cenarios que falhavam na auditoria agora preservam a visita. Falhas de gravacao/arquivamento revertem a transacao.
- No Chrome isolado, uma imagem 8000x6000 chegou ao canvas como bitmap 832x624; a foto com EXIF rotacionado chegou como 832x1110 e terminou em 624x832. Nenhum bitmap ou URL de captura ficou aberto no ensaio.
- Ensaios locais usam dados sinteticos e APIs simuladas; nao geraram fotos ou visitas de teste em producao nem trafego no Make.
- Primeira publicacao de protecao em `6b046f234dcbb8733c6c49ea`, as 13:52 de Brasilia. A execucao agendada seguinte normalizou automaticamente as duas entradas antigas; indice de pendencias com zero entradas na leitura de 13:55:56, sem alterar os registros completos enviados.
- Publicacao final em 23/11/2026 as 13:56:32 de Brasilia: deploy `6b047037992fe12250e6b2a7`, bundle `index-Ctv3zdaR.js`, fonte `dd86d16` enviada ao GitHub na branch `agent/google-sync-production`.
- Apos publicar: endereco oficial/login HTTP 200, sem erro JavaScript, health HTTP 200 com `google-v1`, 20 funcoes presentes e nenhum warn/error/fatal retornado na consulta de logs dos dez minutos anteriores. Sem login em conta de promotora. Pendencias ainda somente nos aparelhos nao fazem parte dessa consulta.

## [2026-11-23] - Auditoria de memoria e recuperacao, sem publicacao

### Causa
- Novos relatos de insuficiencia de memoria antes de abrir a camera e apos as fotos. Nao foi confirmado se os aparelhos afetados ativaram o Modo Lite.
- O modo normal continua padrao, mantem fotos em base64 no estado e serializa a visita inteira para enviar. Lite reduz esses caminhos para novas capturas; rascunhos antigos nao sao migrados automaticamente.
- Os dois modos abrem a imagem original com `Image` antes de desenhar o canvas de 832 px. Essa etapa pode pressionar a memoria nativa ao retornar da camera; o heap JavaScript do computador nao mede essa pressao nem a RAM do Android.

### Solucao aplicada
- Auditoria e roteiro reproduzivel `scripts/audit-browser-memory.mjs`, com APIs inteiramente simuladas e bloqueio de conexoes externas. Nenhuma correcao funcional publicada nesta etapa.
- Identificada falha critica de recuperacao: reabrir sem sessao local, com visita ainda nao enviada, sobrescreve `active-visit` com estado vazio. Reproduzido em normal e Lite. No Lite a foto individual permaneceu no cofre, mas o rascunho perdeu a referencia; no normal a evidencia estava no proprio rascunho substituido.
- Detectadas duas entradas antigas no indice remoto de pendencias cujos registros completos ja estao `enviado`. A rotina agendada seleciona uma entrada por vez e retorna se ela ja foi enviada, sem reparar o indice nem selecionar a seguinte. Isso pode impedir a recuperacao automatica de outra visita; nao significa que as duas visitas verificadas estejam sem envio.

### Checklist
- [x] 167 testes existentes da aplicacao e 22 do servico Google aprovados; TypeScript e build aprovados.
- [x] Build local reproduziu o bundle oficial `index-B6WUAAZV.js`; producao continua no deploy `6ae4ca435a610694913e6e34`.
- [x] Inicializacao com rascunho de 100 fotos, fila legada, login vazio e modo offline; captura Lite, recarga, falha de rede, retomada e confirmacao testados no Chrome isolado.
- [x] Preferencias em 320 px: troca de modo permitida sem pendencias e recusada com visita/fila.
- [x] Ensaio adicional em cada modo: 100 fotos iniciais, sete capturas de 12 MP e uma de 48 MP, imagem invalida, recarga e 50 mudancas da galeria. Falha de gravacao tambem injetada no Lite. Fotos anteriores preservadas nesses casos e nenhuma URL temporaria de captura permaneceu aberta.
- [x] Regressao sem sessao reproduzida duas vezes; roteiro encerra com falha intencional enquanto a preservacao nao for corrigida. A suite existente aprovada nao cobria esse cenario.
- [ ] Proteger a restauracao e a persistencia do rascunho quando faltar sessao; validar retorno do mesmo dono e isolamento entre contas antes de publicar.
- [ ] Reparar a selecao da conciliacao diante de indices desatualizados, com verificacao do registro completo.
- [ ] Validar camera nativa em Android afetado e confirmar versao/modo em uso; nao houve acesso a RAM desses aparelhos.

### Seguranca
- Sem deploy, login de promotora, alteracao de configuracao ou exclusao de dados reais. Nenhum upload de teste enviado a Make, Drive ou planilha.
- Consultas remotas limitadas a saude, metadados de deploy, logs e verificacao pontual das pendencias. Nenhuma fila de aparelho foi limpa.
- Nao orientar reinstalacao ou limpeza dos dados de aparelhos com registros pendentes. A falha sem sessao exige prioridade antes de orientar sair da conta com visita aberta.

### Testes realizados
- Com 100 fotos sinteticas validas: heap apos coleta de lixo de aproximadamente 20,4 MB no normal e 3,5 MB no Lite antes da captura. Apos oito capturas: 20,2 MB e 4,4 MB. Nao foi observado crescimento continuo no ensaio curto; esses numeros nao incluem camera nativa, imagens decodificadas, GPU ou memoria total do navegador.
- Ensaio independente de reinicio offline: 100 fotos preservadas em ambos os modos; heap JavaScript de 15.380.076 para 3.247.648 bytes (78,9% menor no Lite) com a mesma massa sintetica desse ensaio.
- Origem oficial e health responderam HTTP 200 com provedor `google-v1`. Consulta de logs de uma hora retornou 50 entradas `info`; filtro de 24 horas nao retornou `warn/error/fatal`. Isso nao fornece telemetria de encerramentos por memoria nos celulares nem prova ausencia de todos os erros HTTP.
- Uma visita real vista em processamento durante a consulta concluiu como `enviado`, sem erro, em leitura posterior. Dados ainda apenas no celular nao aparecem no indice do servidor.

## [2026-10-30] - Modo Lite por aparelho no endereco oficial

### Causa
- Disponibilizar o modo validado no Moto G84 sem trocar o link operacional nem migrar filas reais. O cofre de fotos do piloto ainda nao tinha coleta segura dos arquivos confirmados.

### Solucao aplicada
- Preferencias do aparelho com ativacao/desativacao local do Modo Lite; padrao normal preservado.
- Troca recusada durante visita, processamento de foto, envio automatico ou fila pendente. Estado salvo antes da recarga.
- Confirmacao remota registra recibo local antes de remover a fila. Limpeza somente apos 24 horas, sem fila ou evidencia de visita aberta, para fotos do mesmo dono/visita confirmada.
- Web Locks coordenam gravacoes locais e limpeza. Sem suporte, a limpeza e adiada. Transacao interrompida reverte exclusoes.
- Build normal usa `/api` e catalogos reais; flag de catalogo sintetico exige build de piloto explicito.

### Checklist
- [x] 167 testes e TypeScript aprovados; build normal concluido.
- [x] Modo normal com rascunho antigo, 100 fotos, fila antiga e falha de conexao verificado no Chrome.
- [x] Lite com captura, recarga, fila offline, retomada e confirmacao verificado com APIs simuladas.
- [x] Engrenagem testada em 320 px: ativar/desativar sem pendencia; bloquear com visita ou fila; sem erro JavaScript ou rolagem horizontal.
- [x] Preview `6ae4c9e798a4de4e3a20596f` e publicacao oficial `6ae4ca435a610694913e6e34` conferidos. Publicado em 30/10/2026 as 13:48 de Brasilia, bundle `index-B6WUAAZV.js`.

### Seguranca
- Sem exclusao de fotos do Drive, migracao de rascunhos antigos ou atualizacao forcada das telas abertas.
- Nenhuma limpeza remota da fila dos promotores; coleta local condicionada aos recibos e guardas de preservacao.
- Guia operacional em `LITE_USO_REAL.md`. Nao retornar a build anterior ao suporte de referencias enquanto houver dados Lite pendentes.

### Testes realizados
- Confirmacao obrigatoria, retencao, isolamento de dono, fila e rascunho bloqueando limpeza, orfaos preservados, falta de Web Locks e transacao de limpeza abortada.
- Os ensaios reais anteriores confirmaram quatro fotos automatizadas e cinco fotos do piloto Moto G84 ate Drive/planilha; nesta etapa, interface e guardas locais foram testadas em ambiente isolado.
- Apos publicar: login no endereco oficial e PWA sem erro JavaScript; health Google saudavel, 20 funcoes e agendamento de conciliacao preservados.

## [2026-10-30] - Piloto Lite confirmado no Moto G84

### Causa
- Validar em aparelho Android real a camera, a reabertura e o envio do modo Lite antes da liberacao operacional.

### Solucao aplicada
- Usuario executou o roteiro no Moto G84 e confirmou funcionamento sem aviso de memoria, demora ou travamento.
- Registro `VISIT-5F8E6908` conferido no backend: cinco fotos, cinco comprovantes e finalizacao concluida, sem erro.

### Checklist
- [x] Camera e reabertura confirmadas pelo usuario no aparelho.
- [x] FACHADA, ANTES, ESTOQUE, DEPOIS e CHECKOUT confirmados no manifesto.
- [x] Linha criada `RELATORIO_VISITAS!A2415:AD2415`, status enviado, sem lotes pendentes nem referencias locais no servidor.
- [ ] Limpeza segura de fotos locais, ativacao por aparelho no link oficial e tratamento de visitas antigas antes da liberacao ampla.

### Seguranca
- Nenhuma alteracao de producao ou exclusao de registros realizada nesta conferencia. Homologacao continua separada.
- Resultado valida um aparelho/fluxo; nao mede a RAM do Moto G84 nem garante comportamento identico em todos os dispositivos.

### Testes realizados
- Teste fisico executado pelo usuario, com confirmacao no chat.
- Conferencia somente de leitura do registro, manifesto, finalizacao, linha e indice de pendencias do servidor. Nao houve inspecao visual autenticada de cada foto no Drive.

## [2026-10-30] - Ensaio real Lite autorizado e acesso para Moto G84

### Causa
- O worker do preview inicial retornou HTTP 401 no Google; preview e producao possuem URLs Google diferentes. O envio pelo cliente Lite foi recebido, mas faltava confirmar Drive e planilha.

### Solucao aplicada
- Com autorizacao explicita, conta Lorena ID 101 usada para visita sintetica `VISIT-7C86A59C`, rotulada `HOMOLOGACAO LITE - NAO OPERACIONAL`.
- Mesmo registro retomado pelo worker oficial: quatro fotos com comprovantes e finalizacao, linha `RELATORIO_VISITAS!A2406:AD2406`, status enviado e indice de pendencias sem esse ID.
- Build separado `build:lite-preview`, em `dist-lite`, com catalogo somente de homologacao e proxy `/lite-api` para o backend oficial. Preview `6ae4ac537bda385b9deb0003`, sem publicacao na origem oficial.

### Checklist
- [x] 164 testes, TypeScript e build aprovados; APIs do proxy fora do cache da PWA.
- [x] Envio real do cliente Lite ate o servidor e quatro fotos/finalizacao Google confirmados apos retomada no worker oficial.
- [x] Login real via novo proxy e fluxo local simulado da compilacao nova aprovados.
- [ ] Camera real e fluxo completo pelo novo proxy no Moto G84; roteiro em `LITE_HOMOLOGACAO.md`.
- [ ] Limpeza automatica segura das fotos individuais continua pendente.

### Seguranca
- Nenhuma credencial ou configuracao de producao foi alterada. Producao mantida no deploy anterior e saudavel.
- Durante a segunda passagem de interface, a conta entrou em outro aparelho e a sessao foi encerrada. Logins automaticos interrompidos para nao disputar acesso.
- Fotos de teste permanecem identificadas no Drive/planilha. Nenhuma foto de promotora foi movida ou excluida.

### Testes realizados
- Manifesto e recibos da visita real conferidos: 4/4 e linha criada. Nao houve inspecao visual autenticada de cada imagem no Drive.
- Novo build em Chrome com APIs simuladas: captura, recarga, fila offline, retomada, hash e confirmacao; sem erros JavaScript.

## [2026-10-30] - Validacoes adicionais do piloto Lite

### Causa
- Necessidade de verificar persistencia apos reinicio real do navegador, funcionamento offline e consumo de memoria do rascunho Lite antes de qualquer piloto operacional.

### Solucao aplicada
- Validacoes executadas em perfis isolados e APIs simuladas, com novo teste para bloquear finalizacao se o conteudo mudar entre as duas leituras do envio.

### Checklist
- [x] 164 testes e TypeScript aprovados.
- [x] Fechamento e reabertura do Chrome com rede desativada: 100 fotos recuperadas.
- [x] Falha de rede pela interface preserva fila; nova abertura retoma envio; resposta simulada `enviado` retira somente a fila.
- [ ] Camera real Android e envio real Drive/planilha: dependem de aparelho e conta/PDV dedicados de homologacao, nao encontrados nesta maquina/cadastro.
- [ ] Limpeza automatica segura das fotos individuais ainda pendente.

### Seguranca
- Nenhum login de promotora ativa nem imagem enviada ao Drive real. Producao permaneceu no deploy `6ae1f58c3c646eebc5f8d7a6`, saudavel em `google-v1`.
- A remocao da fila foi testada com confirmacao simulada; fotos individuais permanecem preservadas nesta etapa.

### Testes realizados
- No ensaio sintetico de 100 fotos, rascunho passou de 12.121.420 para 5.247 bytes em referencias. Heap JavaScript do Chrome desktop apos GC: 15.139.208 para 3.011.100 bytes. Nao representa memoria total, pico nem medicao do Android.
- Procedimentos, limitacoes e resultados completos em `LITE_HOMOLOGACAO.md`.

## [2026-10-30] - Piloto Lite isolado da producao

### Causa
- A visita e a fila mantinham o conteudo de todas as fotos em strings grandes; reduzir gravacoes repetidas nao elimina essa carga durante a abertura.

### Solucao aplicada
- Piloto com flag de build, em branch e preview separados: novas fotos salvas individualmente no IndexedDB e referencias pequenas no rascunho/fila.
- Galeria com uma foto por pagina, sem IA e sem transicao animada entre secoes.
- Envio sequencial em fragmentos, com SHA-256 incremental e verificacao de integridade compativel com o servidor existente.

### Checklist
- [x] 163 testes, TypeScript, builds normal/Lite e fluxos simulados no Chrome aprovados.
- [x] Contrato de fotos e finalizacao Google comparado com o original.
- [x] Preview `6ae4a1fbdabad6722181e5c3` pronto, login/PWA sem erro JavaScript; deploy oficial `6ae1f58c3c646eebc5f8d7a6` mantido e health Google saudavel.
- [ ] Ensaio real no Android e no Drive com conta de teste dedicada.
- [ ] Coleta segura de fotos locais sem uso, migracao de rascunhos antigos e ativacao por aparelho antes de liberar amplamente.

### Seguranca
- Producao nao publicada nem filas reais migradas ou apagadas. Nenhum envio real ao Drive foi executado pelo piloto.
- Preview compartilha backend e sessoes; nao usar conta ativa da operacao. Orientacoes e limites em `LITE_HOMOLOGACAO.md`.
- O piloto ainda usa a camera nativa e nao permite garantir o fim do aviso no celular.

### Testes realizados
- Persistencia individual e restauracao por referencia, isolamento de dono, falha de gravacao, foto ausente e JSON misto antigo/novo.
- 100 fotos, hash reconstruido compativel, envio sequencial, interrupcao e retomada apenas dos fragmentos ausentes.
- Captura pela interface, recarga e finalizacao no backend simulado; modo normal preservado nos cenarios de abertura e offline.

## [2026-10-28] - Reducao de copias do rascunho durante abertura e navegacao

### Causa
- O salvamento observava o estado inteiro e a tela ativa: navegacao, renovacao da sessao e atualizacao de catalogos podiam serializar novamente todas as fotos sem alterar a visita.
- Esse trabalho acrescentava alocacoes temporarias; nao foi comprovado vazamento permanente nem medida a RAM do aparelho da Keutily.

### Solucao aplicada
- Restauracao IndexedDB passa a reconhecer o rascunho ja persistido, evitando regravacao quando o conteudo nao mudou.
- Troca de tela salva apenas uma posicao pequena no mesmo armazenamento. A restauracao confere dono e ID da visita antes de aplicar a posicao.
- Usuario com os mesmos dados e mudancas apenas nos catalogos nao provocam nova gravacao das fotos.
- Fotos, tarefas, quantidades, encerramento, mudanca de dono e demais alteracoes reais continuam gravando o rascunho integral; as gravacoes concorrentes continuam coalescidas.

### Checklist
- [x] Formato integral das fotos e rascunhos preservado, sem migracao ou mudanca de versao do IndexedDB.
- [x] Falha de transacao preserva a versao anterior e permite repetir a gravacao.
- [x] Leitura de rascunhos antigos, fila pendente e abertura sem conexao verificadas.
- [x] Publicado em 28/10/2026 as 10:16 de Brasilia, deploy `6ae1f58c3c646eebc5f8d7a6`, bundle `index-BxRpz8GC.js`; preview `6ae1f52f4b4e5a56e2a8556f` validado antes da publicacao.
- [ ] Confirmar no aparelho da Keutily apos receber a nova versao.

### Seguranca
- Nenhuma limpeza de dados, fila ou cache; sem atualizacao forcada de telas abertas.
- Backend, organizacao do Drive, autenticacao e envio de fotos permanecem nos contratos existentes.
- Este ajuste reduz copias de persistencia; nao elimina o carregamento integral do rascunho nem altera a camera nativa ou o formato da fila.

### Testes realizados
- 155 testes aprovados, TypeScript e build aprovados.
- Teste de rascunho de 4 MB: nenhuma regravacao integral em renovacao equivalente ou atualizacao de catalogo; navegacao grava somente a posicao; novas fotos e tarefas gravam integralmente.
- Transacao abortada e falha de compatibilidade simuladas: dados anteriores preservados e nova tentativa concluida.
- Chrome isolado em viewport movel: abertura com 100 fotos e tres filas antigas, renovacao e navegacao sem `put` integral do rascunho; fotos e devolucoes preservadas. Restauracao legada, login vazio e abertura com falha de conexao tambem aprovados.
- Producao apos publicacao: versao nova e login conferidos no Chrome sem erro JavaScript, health `google-v1`, 20 funcoes e conciliacao a cada cinco minutos. Sem erros nos logs consultados de config, health e conciliacao na janela de cinco minutos.

## [2026-09-30] - Menos alocacoes na abertura e preparacao dos envios

### Causa
- Relatos de aviso de memoria e bloqueio na logo em varios aparelhos; a causa especifica nesses dispositivos ainda depende do aviso exato e da versao instalada.
- Confirmado no codigo: o particionamento de um payload sintetico de 12 MB alocava cumulativamente 301.983.778 bytes em 182 buffers UTF-8 temporarios. Isso nao representa o pico de RAM do aparelho.
- O rascunho legado era lido antes da restauracao IndexedDB; consultas operacionais e retomadas podiam se sobrepor a abertura. Fotos de devolucao ainda eram serializadas na copia de compatibilidade.

### Solucao aplicada
- Contagem e divisao UTF-8 em leitura linear, sem buffers temporarios, mantendo limites, conteudo, hash de upload e compatibilidade dos fragmentos existentes.
- Restauracao unica pelo IndexedDB, com fallback legado preservado; carga operacional depois da restauracao, seguida de consultas e retomadas.
- Evitada a segunda consulta de lojas na renovacao inicial da sessao.
- Copia de compatibilidade sem fotos de devolucao; originais continuam integralmente no IndexedDB, gravados antes dessa copia.

### Checklist
- [x] Sem alteracao de esquema IndexedDB, IDs, qualidade das fotos ou contrato de upload.
- [x] Filas antigas e fotos preservadas nos testes de navegador.
- [x] Publicado no link oficial em `2026-09-30T20:37:26Z`, deploy `6abd72eed1b3b209bff98ad8`, bundle `index-CuofTeGC.js`.
- [ ] Confirmar abertura no aparelho do Alex e nos demais afetados apos receberem a versao atualizada.

### Seguranca
- Nenhuma limpeza de dados, desinstalacao, migracao de fila ou atualizacao forcada durante visitas.
- Backend Google, pastas e regras de confirmacao dos envios permanecem iguais.

### Testes realizados
- 152 testes aprovados; TypeScript e build aprovados.
- 19 comparacoes com o particionador anterior: mesmos bytes e fragmentos, incluindo Unicode e payload grande.
- Ensaio local de 12 MB: 1.077 ms antes e 122 ms depois; zero buffers UTF-8 no novo particionamento. Nao e uma medicao de RAM total nem garantia de desempenho em celulares.
- Chrome isolado, viewport movel: abertura sem sessao, restauracao legada e rascunho de 100 fotos com tres visitas pendentes. Fotos e devolucoes preservadas, uma consulta de lojas e nenhum erro JavaScript.
- Abertura com APIs sem conexao validada usando o cache operacional e preservando o rascunho local.
- Preview e producao: HTTP 200, health `google-v1`, login visivel sem erro JavaScript e registro da PWA com o bundle novo. Producao manteve 20 funcoes e o agendamento de conciliacao a cada cinco minutos.
- A tentativa inicial de deploy falhou no build do CLI sem substituir producao. Publicacao concluida com os arquivos ja compilados e validados (`--no-build`); logs consultados de health/config/conciliacao sem erro na janela verificada.

## [2026-09-30] - Recuperacao controlada de visita da Sirlene

### Causa
- O aparelho ainda exibiu uma versao antiga da PWA e manteve uma visita na fila local.
- A visita `VISIT-62A55D5A` estava no servidor com `Make retornou HTTP 400: Queue is full.`; o contexto antigo continuava encaminhando o envio ao Make.

### Solucao aplicada
- Registro integral preservado fora do repositorio antes do reprocessamento.
- Conferidos 46 eventos fotograficos com IDs unicos e dados da promotora e loja correspondentes ao registro original.
- Uma tarefa temporaria, restrita ao ID da visita, ao proprietario, a loja e ao hash do conjunto de fotos, retomou o registro pelo provedor Google de producao.
- A visita terminou com 46/46 comprovantes, `syncStatus=enviado`, linha criada e indice de pendencias do servidor vazio para esse ID.
- A tarefa temporaria foi retirada do codigo apos a conclusao. A fila local do aparelho nao foi alterada remotamente.

### Checklist
- [x] Copia integral criada antes de qualquer reenvio.
- [x] Comprovantes, finalizacao e resumo da visita verificados no servidor.
- [x] Nenhuma foto ou visita foi apagada; o Make nao foi chamado pela recuperacao.
- [ ] Confirmar no aparelho que `Atualizar status` retira a pendencia local antes de trocar o link.
- [ ] Corrigir a permanencia da versao antiga da PWA e restringir links antigos em etapa separada, sem eliminar filas locais.

### Seguranca
- A recuperacao usou o mesmo ID e os IDs idempotentes de foto do contrato existente.
- A tarefa validava o conjunto exato de 46 fotos a cada execucao e parava automaticamente apos `enviado`.
- O backup de 4,8 MB foi mantido fora do repositorio, sem expor fotos ou credenciais no GitHub.

### Testes realizados
- 149 testes, TypeScript e build aprovados antes da publicacao da tarefa.
- Preview com 21 funcoes e health `google-v1`; producao permaneceu disponivel durante o reenvio.
- Comparacao final entre o backup e o registro: mesmo ID, promotora e loja; 46 comprovantes sem lacunas nem links vazios; finalizacao e linha confirmadas.
- Resumo com `enviado` e ausencia da visita no indice de pendencias do servidor.

## [2026-09-29] - Provedor de sincronizacao explicito

### Causa
- O backend assumia Make quando `BACKEND_SYNC_PROVIDER` estava ausente ou invalido.
- No contexto Netlify `branch-deploy`, o provedor e as credenciais Google nao estao configurados, mas o webhook Make esta. Uma URL de branch existente ainda informou `provider=make`.
- Variaveis e funcoes dos deploys de branch antigos sao imutaveis; publicar o codigo atual em producao nao altera esses enderecos.

### Solucao aplicada
- O Make so e selecionado quando `BACKEND_SYNC_PROVIDER=make` e definido explicitamente.
- Provedor ausente ou invalido agora preserva a visita com erro de configuracao, sem chamar o webhook; o healthcheck informa `unconfigured` nesse caso.
- Correcao publicada no preview `6abb2a0edfa74a422f9c2bfa` e em producao `6abb2a9d8ea714b1ba24ed6b`.

### Checklist
- [x] Producao mantida em `google-v1` e rota de reenvio sem sessao em HTTP 401.
- [x] Nenhuma foto, visita, fila local, credencial ou webhook alterado pelo deploy.
- [ ] Confirmar a URL usada no aparelho afetado e retirar de circulacao o deploy antigo somente depois de verificar eventuais dados locais nessa origem.
- [ ] Revisar os demais deploys de branch publicados antes de declara-los corrigidos.

### Seguranca
- O fallback silencioso para Make foi removido de novos deploys; o rollback para Make continua possivel apenas por configuracao explicita.
- Links de branch ja publicados continuam com o comportamento antigo ate serem substituidos ou desativados de forma controlada.

### Testes realizados
- 148 testes, TypeScript e build de producao aprovados.
- Preview e producao responderam `google-v1`; rota de reenvio sem autenticacao retornou HTTP 401.
- Logs de erro das funcoes sem novas falhas na janela consultada apos a publicacao.

## [2026-09-28] - Recuperacao controlada de visitas pendentes

### Causa
- Onze visitas antigas permaneciam no servidor sem finalizacao: oito com erro de confirmacao de fotos e tres com `Make retornou HTTP 400: Queue is full.`
- Os registros nao estavam no indice consultado pela reconciliacao automatica; um resumo tambem divergia do registro completo.
- O contexto Netlify `branch-deploy` possui webhook Make, mas nao possui `BACKEND_SYNC_PROVIDER` nem credenciais Google. Nesse contexto, o codigo assume Make; uma URL de branch consultada confirmou `provider=make`. O endereco efetivamente usado no aparelho ainda precisa ser confirmado.

### Solucao aplicada
- Copias integrais dos onze registros foram gravadas e verificadas no armazenamento do projeto antes de qualquer reenvio.
- As visitas foram retomadas individualmente pela API autenticada do dominio produtivo, com verificacao de fotos, finalizacao e saida do indice de pendencias antes de avancar para a proxima.
- Onze visitas terminaram com 415 de 415 comprovantes; o painel passou a mostrar 32 de 32 visitas concluidas e zero pendencias para a promotora auditada.

### Checklist
- [x] Todos os registros antigos preservados e conciliados.
- [x] Nenhuma fila local, foto ou visita foi excluida manualmente.
- [x] Nenhum ambiente, webhook ou codigo produtivo foi alterado durante os reenvios.
- [ ] Confirmar o endereco usado no aparelho antes de orientar qualquer troca de atalho.
- [ ] Corrigir de forma planejada o fallback para Make nos deploys de branch.

### Seguranca
- Reenvio sequencial com IDs existentes e comprovacao do estado final; falhas interromperiam a sequencia.
- Backups foram mantidos em armazenamento separado, sem expor credenciais ou fotos no repositorio.
- Uma eventual duplicidade de arquivos legados no Drive nao deve ser removida sem auditoria individual.

### Testes realizados
- Onze registros completos relidos apos o processamento: `enviado`, manifesto completo, finalizacao confirmada, resumo atualizado e ausencia no indice de pendencias.
- Painel autenticado de producao respondeu HTTP 200 com zero pendencias da promotora.
- Health do dominio principal informou `google-v1`; uma URL de branch informou `make`.

## [2026-09-28] - Encerramento automatico e painel interativo

### Causa
- Visitas abertas podiam permanecer no aparelho depois do fim da jornada sem envio.
- O painel do supervisor exigia muita rolagem e nao oferecia filtro regional ou ordenacao por pendencias.

### Solucao aplicada
- Visitas iniciadas ate as 18h de Brasilia sao encerradas automaticamente, com o mesmo ID, sem exigir foto de saida e preservando fotos, estoque e etapas incompletas.
- O rascunho so e liberado depois da gravacao confirmada na fila local. Uma foto em processamento e aguardada antes do encerramento.
- Com o app fechado, o encerramento ocorre na reabertura e conserva as 18h do dia previsto. Entradas excepcionais apos as 18h pertencem ao proximo ciclo de encerramento, evitando saida anterior a entrada.
- O envio automatico consulta o status antes de criar a visita, retoma ao recuperar conexao e respeita intervalo minimo de um minuto entre tentativas. Erros transitorios do servidor permanecem pendentes para retomada.
- O supervisor identifica a saida automatica no detalhe da visita. A confirmacao das fotos e a finalizacao no Google continuam no fluxo existente.
- Painel com indicadores compactos, abas Equipe/Evolucao, busca, filtro de regiao e ordenacao por pendencias, nome ou cumprimento do roteiro.
- Falha em uma atualizacao do painel preserva a ultima consulta e mostra o erro. Dados de datas diferentes nao sao misturados.

### Checklist
- [x] Fila existente, IDs e contratos do Google preservados; metadados novos sao opcionais.
- [x] Nenhum registro antigo no servidor foi regravado ou removido.
- [x] Alerta de 24h mantido sem bloqueio do trabalho offline.
- [x] Encerramento manual existente e foto de saida mantidos no fluxo normal.

### Seguranca
- Falha de armazenamento mantem o rascunho aberto; a fila so e removida depois de o servidor confirmar envio completo.
- Encerramento nao marca tarefas incompletas nem inventa foto de saida. Horario previsto e horario efetivo do salvamento ficam registrados separadamente.
- Envio automatico valida o dono da sessao a cada chamada e nao substitui payload que ja existe no servidor.
- O app precisa estar aberto ou ser reaberto para acessar fotos locais; nenhuma tarefa em nuvem pode recuperar um aparelho fechado e offline.

### Testes realizados
- Testes unitarios de horario, retomada no dia seguinte, preservacao de dados e idempotencia.
- Chrome com dados ficticios em 320, 390 e 1366 px: filtros, busca, calendario, grafico, detalhe, Escape e ausencia de rolagem horizontal.
- Falha HTTP 502 no painel preservou a consulta anterior.
- Fluxos completos simulados: encerramento offline, reabertura no dia seguinte, falha de armazenamento e captura de foto em processamento no limite das 18h.
- Preview `6abb0c5098d4e4a2822b5b23`: fluxos simulados aprovados no Chrome, sem envio de dados ficticios ao Google.
- App, health, manifesto e service worker do preview HTTP 200; painel sem autenticacao HTTP 401.
- Contrato de finalizacao validado para visita parcial sem foto de saida: data original, saida 18:00, duracao correta e contagem exata de fotos.
- Suite completa: 147 testes aprovados; TypeScript e build de producao aprovados.
- Producao publicada no deploy `6abb0d115a501946919a2ac5`, codigo `4d341bf`, com o mesmo pacote validado no preview.
- Verificacao pos-deploy: app, health, manifesto e service worker HTTP 200; supervisor sem sessao HTTP 401; asset principal corresponde ao pacote publicado.
- Consulta de logs das funcoes sem erros na janela de cinco minutos verificada apos a publicacao. O primeiro encerramento real depende de uso do app atualizado pela equipe.

## [2026-09-28] - Consulta historica e acompanhamento do supervisor

### Causa
- O painel era fixo no dia atual e listava, por padrao, cadastros ativos, inativos e historicos misturados.
- O detalhe do promotor mostrava apenas registros recentes e nao separava lojas previstas, faltantes e tempo de permanencia na data consultada.
- Envios locais com mais de 24 horas nao tinham destaque especifico no aparelho.

### Solucao aplicada
- O supervisor pode selecionar um dia no calendario. O backend valida a data e mantem cache separado por dia.
- A lista inicial mostra promotores ativos. O atalho de consulta permite pesquisar tambem inativos e historicos.
- O detalhe apresenta a rota prevista, lojas sem registro, visitas daquele dia, fotos, tempo em loja e pendencias de sincronizacao.
- O painel apresenta o percentual de cumprimento de rota e identifica que rotas historicas usam o cadastro atual, pois nao existem retratos antigos da planilha.
- Envios locais com mais de 24 horas sao destacados na tela de sincronizacao, sem remover ou modificar a fila.
- A rota compartilhada por multiplos promotores ja era suportada e foi preservada.

### Checklist
- [x] Leitura por data e acesso de supervisor mantidos separados dos endpoints de gravacao.
- [x] Visitas, fotos, pastas do Drive e fila offline sem alteracao de formato.
- [x] Datas invalidas e futuras rejeitadas.
- [x] Uso offline preservado quando ha pendencia antiga.

### Seguranca
- As mudancas de painel sao somente de leitura; nenhuma visita antiga e regravada.
- O alerta de 24 horas nao bloqueia o aparelho sem conectividade.
- Check-out automatico sem o app aberto nao foi ativado: o servidor nao recebe rascunhos ainda salvos apenas no celular.

### Testes realizados
- Testes de data em Brasilia, rota prevista, lista inicial de ativos e idade da fila local.
- Suite completa com 137 testes aprovados, TypeScript e build de producao aprovados.
- Preview `6abafd51da675908e88dc4c0`: app, health, manifesto e service worker HTTP 200; API do supervisor sem sessao HTTP 401.
- Consultas autenticadas no preview responderam sem 502 em 6,6 s (hoje), 5,8 s (dia anterior) e 5,4 s (detalhe), com cache frio.
- Capturas com dados ficticios em 390 px e 1366 px confirmaram ausencia de rolagem horizontal, troca de data e abertura do detalhe.
- Correcao publicada no deploy produtivo `6abaffe3cd07cf7a7d3fd286`; app, health, manifesto e service worker HTTP 200, supervisor sem sessao HTTP 401.
- Logs de erro das funcoes sem novas falhas na janela consultada apos a publicacao. A primeira consulta real de supervisor no novo deploy ainda depende do uso da equipe.

## [2026-09-25] - Recuperacao de confirmacoes antigas de fotos

### Causa
- Duas visitas criadas antes da estabilizacao do provedor Google ficaram com um erro legado de confirmacao do Make e sem identificador de lote Google.
- O erro antigo nao era elegivel para nova tentativa nem para a reconciliacao agendada, embora as fotos permanecessem preservadas no registro local e no backend.

### Solucao aplicada
- As visitas `VISIT-BF2A106C` e `VISIT-9ECD3FE8` foram reprocessadas de forma controlada pelo provedor Google e concluidas com `44/44` e `38/38` fotos confirmadas.
- Erros historicos de confirmacao de foto agora podem ser reenviados mesmo sem identificador de lote Google anterior.
- A reconciliacao agendada passou a recuperar somente esses erros historicos conhecidos.
- Quando o provedor ativo e Google, a API substitui a referencia antiga ao Make na mensagem exibida ao usuario.

### Checklist
- [x] 82 fotos confirmadas e duas visitas finalizadas pelo Google.
- [x] Copia de seguranca dos dois registros criada antes do reprocessamento.
- [x] Nenhum contrato de foto, pasta, fila local ou autenticacao alterado.
- [x] Erros genericos continuam fora da recuperacao automatica.

### Seguranca
- A recuperacao usa os IDs idempotentes existentes e nao exclui fotos ou visitas.
- A politica automatica reconhece apenas as mensagens legadas de confirmacao de foto.
- O provedor produtivo permaneceu `google-v1` durante toda a operacao.

### Testes realizados
- Testes unitarios adicionados para erro legado sem lote, mensagem por provedor e selecao restrita da reconciliacao.
- Validacao produtiva confirmou `enviado`, sem erro, em ambas as visitas.

## [2026-09-14] - Liberacao imediata de memoria da camera

### Causa
- A imagem original selecionada da camera permanecia decodificada durante todas as tentativas de compactacao.
- Canvases temporarios de redimensionamento dependiam da coleta automatica de memoria do navegador.
- Em aparelhos com menos RAM, esses recursos podiam permanecer simultaneamente na memoria entre capturas.

### Solucao aplicada
- A imagem original agora e desconectada imediatamente depois de ser desenhada no canvas de trabalho.
- Canvases intermediarios agora sao liberados de forma deterministica ao trocar de resolucao e ao finalizar a compactacao.
- O caminho de erro tambem libera a imagem e os canvases temporarios.
- Correcao publicada no deploy produtivo `6aa82ff755d8dd780cb60766`.

### Checklist
- [x] Resolucao, qualidade, carimbo, formato JPEG e limite de 120 KB preservados.
- [x] Fachada, antes, estoque, depois, trocas e checkout usam o mesmo fluxo protegido.
- [x] Rascunho, fila offline, APIs, Google Drive e finalizacao sem alteracao.
- [x] Navegadores continuam com o mesmo caminho de captura, sem requisito novo de compatibilidade.

### Seguranca
- Nenhuma foto existente e modificada, migrada ou excluida.
- A liberacao ocorre somente depois que os pixels ja foram copiados para o canvas usado na compactacao.
- O canvas principal permanece sob responsabilidade da captura e tambem e liberado no bloco final existente.

### Testes realizados
- Suite completa com 128 testes aprovados.
- TypeScript, lint e build de producao aprovados.
- Teste de regressao confirma a liberacao antecipada da imagem e a limpeza final dos canvases temporarios.
- Preview `6aa82f75e40d4a28170fcc07` validado antes da publicacao.
- Aplicativo, health, manifesto, service worker e pacotes responderam HTTP 200 em producao.
- Artefato produtivo validado ate a tela de acesso e sem erros no console.

## [2026-09-14] - Reducao de memoria durante visitas

### Causa
- Galerias de antes, estoque e depois podiam manter ate 30 miniaturas decodificadas simultaneamente na tela.
- O painel supervisor e seus graficos eram incluidos no pacote inicial mesmo para promotores, aumentando a memoria usada ao abrir o aplicativo.
- As fotos continuavam protegidas no rascunho e na fila, mas a quantidade de elementos visuais montados elevava o pico de RAM em aparelhos com menos memoria.

### Solucao aplicada
- As galerias agora exibem paginas de ate seis miniaturas e iniciam pela pagina mais recente.
- Os controles permitem consultar todas as paginas e a exclusao preserva o indice original da foto.
- O painel supervisor passou a ser carregado sob demanda somente quando essa area e acessada.
- O pacote inicial do promotor foi reduzido de aproximadamente 798 KB para 420 KB sem alterar o formato das fotos.
- Correcao publicada no deploy produtivo `6aa82af62f76feff6bd2a644`.

### Checklist
- [x] Todas as fotos do rascunho continuam disponiveis e enviadas normalmente.
- [x] Limite, compressao, qualidade e ordem das fotos preservados.
- [x] Fila offline, APIs, Google Drive e finalizacao de visita sem alteracao.
- [x] Fachada e checkout permanecem visiveis como imagens individuais.
- [x] Painel supervisor preservado em um pacote carregado sob demanda.

### Seguranca
- A mudanca limita somente as miniaturas montadas no navegador; nao remove, migra nem regrava fotos existentes.
- Nenhum contrato de dados, endpoint ou mecanismo de sincronizacao foi alterado.
- A versao produtiva anterior permanece disponivel para reversao atomica no Netlify.

### Testes realizados
- Suite completa com 128 testes aprovados.
- TypeScript, lint e build de producao aprovados.
- Testes de regressao validam paginacao, indices originais e carregamento sob demanda.
- Em uma secao cheia, o limite visual caiu de 30 para seis miniaturas montadas por vez.
- Preview `6aa829f29ab5f56d7f348c4d` validado antes da publicacao.
- Aplicativo, health, manifesto, service worker e pacotes responderam HTTP 200 em producao.
- Dominio produtivo validado ate a tela de acesso e sem erros no console.

## [2026-09-12] - Reducao da espera entre capturas

### Causa
- Cada foto podia executar ate cinco buscas adicionais de qualidade JPEG mesmo depois de atingir a faixa segura de tamanho.
- O aplicativo permitia iniciar outra captura enquanto a foto anterior ainda estava sendo processada, elevando o pico de memoria em celulares.
- Canvas temporarios permaneciam alocados ate a coleta automatica de memoria e miniaturas eram decodificadas de forma imediata.
- A lentidao ocorre no processamento local; nenhuma API e chamada entre uma captura e outra e o cache do PWA nao armazena fotos.

### Solucao aplicada
- A busca de qualidade foi reduzida de cinco para duas etapas, preservando o alvo de 100 KB e o teto obrigatorio de 120 KB.
- Todas as telas de captura agora impedem compressoes simultaneas e exibem o estado `Processando foto`.
- O canvas e liberado imediatamente apos gerar a foto comprimida.
- Miniaturas usam carregamento tardio e decodificacao assincrona.
- O seletor da camera e limpo depois da escolha para permitir nova captura do mesmo nome de arquivo.
- Correcao publicada no deploy produtivo `6aa5efc12ef6300fe5973b25`.

### Checklist
- [x] Resolucao, limite de tamanho, carimbo e formato JPEG preservados.
- [x] Fachada, antes, estoque, depois, trocas e checkout protegidos contra processamento simultaneo.
- [x] Estrutura da fila offline e do rascunho IndexedDB mantida sem alteracao.
- [x] Upload, Google Drive, pastas e painel supervisor mantidos sem alteracao.

### Seguranca
- Nenhuma foto ou visita existente e migrada, removida ou regravada pelo deploy.
- A protecao atua somente enquanto uma nova foto esta sendo processada.
- O teto de 120 KB e a falha segura para imagens acima do limite permanecem ativos.

### Testes realizados
- Suite completa com 125 testes aprovados.
- TypeScript e build de producao aprovados.
- Testes de regressao verificam bloqueio concorrente, liberacao do canvas, recaptura e decodificacao assincrona.
- Preview `6aa5ef60fa364161ab84ecbd` validado antes da publicacao e sem erros no console.
- Aplicativo, health, manifesto e service worker responderam HTTP 200 em producao com o bundle `index-wQpzsITU.js`.
- Dominio produtivo validado ate a tela de acesso e sem erros no console.

## [2026-09-12] - Retomada de upload fragmentado

### Causa
- Em conexoes interrompidas, o envio de uma visita grande podia parar depois de gravar apenas os primeiros fragmentos.
- Uma nova tentativa recomecava no primeiro fragmento, aumentando o tempo e a chance de outra interrupcao antes da finalizacao.

### Solucao aplicada
- O servidor agora oferece uma consulta autenticada dos indices de fragmentos ja recebidos.
- O aplicativo retoma somente os fragmentos ausentes e repete cada gravacao idempotente em falhas transitorias.
- A visita continua sendo criada apenas depois da remontagem e verificacao criptografica do payload completo.
- Correcao publicada no deploy produtivo `6aa589429e2cb9e300a0a9fa`.

### Checklist
- [x] Fragmentos existentes sao preservados e reutilizados.
- [x] Fragmentos ausentes continuam obrigatorios antes da finalizacao.
- [x] Aplicativos anteriores permanecem compativeis com a rota.
- [x] Nenhuma estrutura de fotos, pastas ou filas foi alterada.

### Seguranca
- A consulta exige a sessao do promotor e usa o ID autenticado na chave do armazenamento.
- Um usuario nao consegue consultar nem reutilizar fragmentos pertencentes a outro usuario.
- A validacao SHA-256 integral permanece ativa antes de aceitar a visita.

### Testes realizados
- Suite completa com 123 testes aprovados.
- TypeScript e build de producao aprovados.
- Preview `6aa588e3875c3a3074f75ef0` validado antes da publicacao.
- Aplicativo, health, manifesto e service worker responderam HTTP 200 em producao com o bundle `index-qF5FnZ4C.js`.
- A rota de consulta recusou requisicao sem sessao com HTTP 401.

## [2026-09-04] - Data operacional preservada em reenvios offline

### Causa
- Visitas iniciadas em um dia e sincronizadas no dia seguinte priorizavam o horario do reenvio ao montar a data da planilha e das pastas no Drive.
- A visita permanecia idempotente, mas podia ser arquivada na data de sincronizacao em vez da data real do check-in.

### Solucao aplicada
- A data operacional agora prioriza `checkInTime` nos eventos de fotos, na finalizacao e no transformador legado.
- `timestamp` permanece como fallback somente quando a visita nao possui horario de entrada.
- Correcao publicada no deploy produtivo `6a9abbae2706936c8b103fd4`.

### Checklist
- [x] Visita offline reenviada no dia seguinte permanece na data do check-in.
- [x] Nome da pasta da visita e data da linha usam a mesma referencia.
- [x] Chave idempotente, fotos, fila local e processamento em segundo plano nao foram alterados.

### Seguranca
- Nenhum registro produtivo foi editado ou removido durante a auditoria.
- A alteracao e restrita a escolha de uma data ja presente no payload autenticado.
- O fallback anterior foi mantido para compatibilidade com registros legados sem check-in.

### Testes realizados
- Suite completa com 122 testes aprovados, incluindo regressao de envio no dia seguinte.
- TypeScript e build de producao aprovados.
- Preview `6a9abb52672d40f47b330a26` validado antes da publicacao.
- Aplicativo, health, manifesto e service worker responderam HTTP 200 em producao.

## [2026-09-04] - Visita iniciada somente pela foto de entrada

### Causa
- A selecao de um PDV criava imediatamente o ID e o horario da visita, antes de qualquer foto de entrada.
- Esse rascunho incompleto era restaurado como `Visita em andamento`, inclusive no dia seguinte.
- Como o cancelamento aparecia somente depois da entrada, um clique acidental podia bloquear outro PDV e levar o usuario a reinstalar o aplicativo.

### Solucao aplicada
- Selecionar um PDV agora apenas abre provisoriamente a tela da fachada, sem criar visita ou horario de entrada.
- O ID e o horario passam a ser criados somente depois que a foto de entrada e processada com sucesso.
- O retorno antes da foto volta diretamente para a lista de PDVs e permite escolher outra loja.
- Se a foto ja foi registrada, o retorno oferece preservar ou cancelar o registro tambem na tela da fachada.
- Rascunhos antigos que possuem apenas ID, loja ou horario, mas nenhuma foto de entrada nem check-in confirmado, sao liberados automaticamente.
- Correcao publicada no deploy produtivo `6a9ab5ac637396b153070a2b`.

### Checklist
- [x] Clique isolado no PDV nao cria uma visita em andamento.
- [x] Visitas reais com foto de entrada permanecem preservadas.
- [x] Rascunhos antigos sem foto sao recuperados sem reinstalacao.
- [x] Fila offline, uploads, Google Sync e painel supervisor nao foram alterados.

### Seguranca
- A recuperacao exige ausencia simultanea de foto de entrada, tarefa de check-in e confirmacao de entrada.
- Nenhuma visita enviada, foto registrada ou item da fila offline e removido.
- A atualizacao do PWA continua aguardando o fechamento das telas abertas, evitando interromper visitas em execucao.

### Testes realizados
- Suite completa com 121 testes aprovados.
- TypeScript e build de producao aprovados.
- Preview `6a9ab5159792795fa4c614dd` validado antes da publicacao e sem erros no console.
- Aplicativo, health, manifesto e service worker responderam HTTP 200 em producao com o bundle `index-B7eYqlu6.js`.

## [2026-09-01] - Retorno seguro durante visita ativa

### Causa
- Depois de confirmar a foto de entrada, o painel da visita nao oferecia uma forma segura de voltar para a lista de PDVs.
- Uma navegacao direta para outro PDV poderia substituir os dados identificadores da visita que ainda estava em andamento.

### Solucao aplicada
- O painel geral recebeu um botao `Voltar` no topo quando existe uma visita ativa.
- O botao abre uma escolha entre voltar mantendo todo o registro, cancelar o registro atual ou permanecer na visita.
- Ao voltar sem cancelar, o PDV atual aparece como `Registro em andamento` e pode ser retomado no ponto salvo.
- Outros PDVs nao podem substituir uma visita ativa; o usuario precisa retomar ou cancelar o registro primeiro.
- Correcao publicada no deploy produtivo `6a972a16ae93f44688b628d6`.

### Checklist
- [x] Fotos e progresso preservados na opcao de apenas voltar.
- [x] Cancelamento limitado ao rascunho atual.
- [x] Fila de visitas pendentes nao e removida nem alterada.
- [x] Fluxos de upload, Google Sync e painel supervisor mantidos sem alteracao.

### Seguranca
- O cancelamento reutiliza apenas a limpeza controlada do estado da visita atual.
- Nenhuma API de exclusao do servidor ou da fila offline e chamada pelo novo dialogo.
- A troca para outro PDV fica bloqueada enquanto existir um registro ativo.

### Testes realizados
- Suite completa com 117 testes aprovados.
- TypeScript e build de producao aprovados.
- Preview `6a9729c393021d4d6aa15520` validado antes da publicacao.
- Aplicativo, health, manifesto e service worker responderam HTTP 200 no dominio produtivo com o bundle `index-BLSBXHs5.js`.

## [2026-08-31] - Reducao de memoria da fila offline

### Causa
- A consulta executada a cada 15 segundos carregava todas as visitas pendentes com suas fotos em base64 apenas para montar contadores e status.
- Cada atualizacao de uma visita limpava e regravava a fila inteira no IndexedDB.
- Alteracoes rapidas no rascunho podiam manter varias copias completas da visita aguardando gravacao.

### Solucao aplicada
- O IndexedDB recebeu um indice leve por usuario, sem payload ou fotos, usado em contagens e consultas recorrentes.
- Filas existentes migram automaticamente para a versao nova, preservando os registros e todas as fotos.
- O indice de filas antigas e criado uma visita por vez, cedendo processamento entre registros para evitar bloquear celulares com muitos arquivos locais.
- Reenvios carregam apenas uma visita completa por vez.
- Inclusao, atualizacao e remocao alteram somente o registro selecionado, sem regravar a fila inteira.
- Salvamentos rapidos do rascunho sao consolidados e sempre preservam o estado mais recente.
- O deploy inicial `6a95c8bf81e5a1051d211cec` foi revertido preventivamente apos um relato de travamento, posteriormente confirmado como referente ao chat e nao ao aplicativo.
- A versao final, com migracao gradual adicional, foi publicada no deploy produtivo `6a95d327702381cb61133f58`.

### Checklist
- [x] Estrutura do payload e fotos offline preservadas.
- [x] Compatibilidade com filas antigas sem `ownerId` mantida.
- [x] Nenhum botao de exclusao ou limpeza de fila adicionado.
- [x] Fluxos de envio Google e painel supervisor mantidos sem alteracao.

### Seguranca
- O indice armazena somente ID, usuario, loja, status, erro e datas.
- A leitura completa valida o dono da visita antes de devolver o payload.
- Atualizacoes nao podem trocar o ID nem sobrescrever fila pertencente a outro usuario.

### Testes realizados
- Migracao real de IndexedDB v1 para v2 com quatro filas antigas e aproximadamente 1 MB de fotos preservadas.
- Contagem por usuario, atualizacao isolada, remocao isolada e reenvio unitario.
- Consolidacao de tres salvamentos rapidos com restauracao do ultimo rascunho.
- Suite completa com 116 testes, TypeScript e build de producao aprovados.
- Aplicativo, health, manifesto e service worker responderam HTTP 200 no preview `6a95d2540869cdd269103706` e no dominio produtivo.
- Tela de login carregada no navegador sem erros ou avisos no console.

## [2026-08-31] - Recuperacao automatica da sincronizacao Google

### Causa
- A credencial de producao do Netlify nao correspondia ao segredo ativo do servico Google Cloud, fazendo chamadas autenticadas retornarem HTTP 401.
- Uma visita podia ser gravada no Netlify Blobs sem iniciar a funcao de sincronizacao quando o celular perdia a resposta entre essas duas requisicoes.
- Jobs antigos que falharam no Google podiam continuar aparentando `processing`, impedindo a recuperacao de tarefas expiradas.

### Solucao aplicada
- A credencial permanente do Google Cloud foi alinhada no contexto de producao do Netlify e mantida como segredo restrito a Functions.
- O Cloud Run recebeu a revisao `criativa-sync-ingress-prod-00002-5jg`, com troca atomica e 100% do trafego somente depois de ficar pronta.
- Clientes compativeis solicitam o inicio da sincronizacao na mesma gravacao da visita; clientes antigos continuam usando o fluxo anterior.
- Foi adicionada reconciliacao programada a cada cinco minutos, limitada a uma visita antiga por execucao e somente para o provedor `google-v1`.
- Jobs Google pendentes ha mais de 30 minutos podem receber uma nova geracao idempotente durante a recuperacao autenticada.
- Foi criado um indice leve de visitas pendentes para evitar carregar fotos em base64 durante a reconciliacao.
- Correcao publicada no deploy produtivo `6a95b9bf404d46cc591294d2`.
- Treze visitas Google preservadas no servidor foram conciliadas e finalizadas; a auditoria terminou com 573 de 579 visitas enviadas.

### Checklist
- [x] Nenhuma fila local do celular e removida ou alterada automaticamente.
- [x] Visitas novas e sem fotos nao entram na reconciliacao.
- [x] Erros legados do Make ficam fora da recuperacao automatica.
- [x] Fluxo anterior permanece como fallback para versoes antigas do aplicativo.

### Seguranca
- A credencial permanece secreta, restrita a Functions e nao foi gravada no repositorio.
- A recuperacao reutiliza IDs e comprovantes para preservar a idempotencia no Google Drive.
- O reconciliador executa apenas uma etapa de uma visita por ciclo para limitar carga e impacto em producao.

### Testes realizados
- 111 testes automatizados, lint, TypeScript e build de producao aprovados.
- 22 testes do worker Google e respectivo build aprovados.
- Autenticacao entre Netlify e Google validada pela rota protegida sem expor o valor da credencial.
- Aplicativo e `/api/health` responderam HTTP 200 depois do deploy.
- As seis pendencias restantes foram confirmadas como falhas legadas do Make, entre julho e 17 de agosto, e nao foram alteradas.

## [2026-08-31] - Estabilidade do painel supervisor e leituras operacionais

### Causa
- O painel carregava centenas de resumos do Netlify Blobs em paralelo; com 559 visitas, execucoes chegaram a 20 segundos e ao limite de 1.024 MB de memoria.
- Eventos de foco, retorno da internet e `pageshow` podiam iniciar mais de uma atualizacao do painel ao mesmo tempo.
- A fila de sincronizacao consultava visitas completas, incluindo fotos em base64, embora precisasse apenas de status, loja e promotor.

### Solucao aplicada
- Leituras de resumos e visitas passaram a usar concorrencia limitada e preservar a ordem dos resultados.
- O painel ganhou cache autenticado de 60 segundos e reaproveitamento da mesma construcao em chamadas simultaneas no mesmo processo.
- O aplicativo impede uma segunda atualizacao enquanto a primeira ainda estiver em andamento.
- A fila de sincronizacao passou a usar somente o indice leve de resumos, sem carregar fotos.
- Correcao publicada de forma atomica no deploy produtivo `6a959a7dcf34d7c42fde4cac`.

### Checklist
- [x] Fluxos de fotos, visitas e Google Sync mantidos sem alteracao.
- [x] Painel, detalhe do promotor, saude operacional e fila validados com 559 registros.
- [x] Nenhum registro produtivo foi removido ou regravado durante os testes.
- [x] Rota legada `GET /api/visits` mantida compativel e com concorrencia limitada.

### Seguranca
- O cache continua protegido pela autenticacao e nao e enviado com cabecalhos publicos de cache.
- O cache expira em 60 segundos e rejeita datas invalidas ou futuras.
- A limitacao de concorrencia reduz picos de memoria sem alterar os dados retornados.

### Testes realizados
- 107 testes automatizados, TypeScript e build de producao aprovados.
- Preview `6a95995dccc035aee349a15a`: painel frio em 4,1 segundos e chamadas em cache entre 0,37 e 1,76 segundos.
- Detalhe do promotor, saude operacional e fila retornaram HTTP 200 no preview.

## [2026-08-27] - Recuperacao retrocompativel de lotes Google antigos

### Causa
- Lotes criados antes da reducao do tamanho de 20 para 5 fotos guardavam apenas o ID da tarefa, sem a lista exata de fotos.
- Ao consultar uma tarefa antiga concluida, o backend reconstruia a expectativa com o limite novo e rejeitava comprovantes validos ja gravados no Drive.
- A mensagem de erro ainda mencionava Make, embora o provedor ativo fosse o Google Cloud.

### Solucao aplicada
- Novos trabalhos agora persistem os IDs exatos das fotos enquanto estiverem pendentes.
- Trabalhos antigos sao conciliados pelos comprovantes retornados pelo Google, limitados a fotos ainda pendentes da mesma visita.
- Erros legados de confirmacao passam a permitir uma nova tentativa segura no aplicativo.
- A validacao continua exigindo IDs unicos, arquivo, URL e correspondencia integral do lote antes da finalizacao da visita.
- O hotfix foi publicado de forma atomica no deploy de producao `6a90984e140dd4a714264711`.
- Sete visitas antigas foram recuperadas e finalizadas, totalizando 172 fotos reconhecidas nos manifestos.

### Checklist
- [x] Fluxo novo de cinco fotos preservado.
- [x] Compatibilidade adicionada somente para trabalhos antigos sem composicao persistida.
- [x] Nenhuma fila ou foto e removida automaticamente.
- [x] Finalizacao continua condicionada a conciliacao integral das fotos.

### Seguranca
- Comprovantes de outra visita, desconhecidos, duplicados, parciais ou sem arquivo/URL sao rejeitados.
- O ID da tarefa deve pertencer a visita em processamento.
- A operacao permanece idempotente e nao recria fotos que ja existem no Google Drive.

### Testes realizados
- Testes automatizados de reconciliacao legada e composicao persistida.
- Testes negativos para duplicidade, foto desconhecida, resposta parcial e tarefa de outra visita.
- Suite completa com 103 testes, tipagem, build e deploy de preview `6a9097e448fd9a78fc22da98` executados antes da producao.
- Health check produtivo, protecao `401` sem sessao e auditoria de 482 visitas validados apos a publicacao.

## [2026-08-25] - Recuperacao manual de lotes Google

### Causa
- Lotes que atingiam cinco falhas no Cloud Tasks ficavam em `dead_letter` e o
  retry existente apenas consultava novamente o mesmo job terminal.
- O botao `Atualizar status` nao oferecia uma acao de recuperacao ao promotor,
  embora a visita permanecesse preservada na fila local e no backend.

### Solucao aplicada
- Foi implementado localmente o modo autenticado de recuperacao de
  `dead_letter`, criando uma nova geracao da tarefa e preservando os IDs das
  fotos para reutilizar a deduplicacao do Drive.
- A tela de envios passa a oferecer `Tentar novamente` apenas para esse erro,
  com limite de duas tentativas manuais por lote e intervalo de 60 segundos.
- Depois do limite, o aplicativo sinaliza `Necessita suporte` e nao cria loops
  automaticos. A recuperacao foi publicada em producao.
- Os logs mostraram `504` no limite de aproximadamente 300 segundos. O tamanho
  padrao foi reduzido de 20 para 10 fotos por lote na homologacao, preservando
  margem para variacoes de latencia do Google Drive.
- A homologacao confirmou lote de cinco fotos em 32 segundos. A producao foi
  configurada com lote 5 para manter margem do limite de 300 segundos.
- O aviso de fila pendente passou a permitir `Continuar trabalhando` sem
  remover os registros, e as duas opcoes de limpar a fila foram eliminadas.

### Checklist
- [x] Preservar o fluxo normal e o polling automatico existentes.
- [x] Exigir sessao e permissao de acesso a visita no endpoint de retry.
- [x] Limitar e espaçar as recuperacoes manuais por lote.
- [x] Manter IDs de foto estaveis para impedir duplicidade no Drive.
- [x] Adicionar testes unitarios, TypeScript e build.
- [x] Identificar o timeout real de 300 segundos nos logs do worker produtivo.
- [x] Publicar preview isolado com lote 10 e ingresso de homologacao.
- [x] Alinhar o token do ingresso no contexto `deploy-preview`.
- [x] Validar lote 10 e recuperacao idempotente em homologacao.
- [x] Validar lote 5 abaixo do limite operacional.
- [x] Remover da interface e do servico a exclusao integral da fila local.
- [x] Permitir abrir outro PDV mantendo os envios pendentes salvos.
- [x] Publicar a mitigacao produtiva de forma atomica no Netlify.

### Seguranca
- Nenhum job terminal e reaberto e nenhuma tarefa e apagada. Cada recuperacao
  recebe uma identidade nova e mantem o job original para auditoria.
- O retry nao e automatico e nao pode ser acionado por outro promotor.
- A mudanca produtiva ficou limitada ao lote 5 e ao deploy atomico; nenhum
  registro operacional foi apagado ou reaberto.
- O contexto `deploy-preview` foi configurado com lote 10 durante a validacao;
  a producao foi promovida somente depois do teste com lote 5.
- O segredo foi transferido sem ser gravado no repositorio ou em arquivo local,
  e somente o contexto `deploy-preview` foi atualizado no Netlify.
- Os lotes sinteticos foram enviados exclusivamente aos servicos e destinos de
  homologacao; a producao recebeu somente codigo e configuracao validados.
- A publicacao produtiva nao reiniciou nem removeu visitas. O Netlify manteve a
  versao anterior ativa ate a troca atomica pelo novo deploy.

### Testes realizados
- Aplicativo: `99/99` testes aprovados, incluindo a politica que impede excluir
  a fila e permite continuar trabalhando em outro PDV.
- TypeScript: `tsc --noEmit` aprovado.
- Build Vite de producao concluido; permanece apenas o aviso preexistente de
  bundle principal acima de 500 kB.
- Preview `6a8dfd567016c9f48fdba9a7` confirmou o provedor `google-v1`, manteve a
  sonda interna protegida com `401` sem credencial e usou lote 10.
- O token de `deploy-preview` foi alinhado ao segredo
  `criativa-sync-ingress-secret`; a leitura autenticada do ingresso retornou o
  job de controle `completed` com dois recibos.
- Um lote sintetico com 10 fotos concluiu com 10 recibos. A conclusao foi
  observada entre 243 e 308 segundos, faixa ainda muito proxima do timeout.
- O reenvio com identidade `:RETRY:1` concluiu em ate 222 segundos, retornou 10
  recibos e reutilizou os mesmos 10 IDs de arquivo e a mesma pasta do PDV.
- A deduplicacao foi aprovada; como o lote 10 ficou proximo do timeout, a
  promocao produtiva utilizou o lote 5 validado com margem operacional.
- Um lote adicional de cinco fotos concluiu na homologacao em 32 segundos.
- A base produtiva confirmou que `VISIT-BEAE0D3A` concluiu 8/8, enquanto
  `VISIT-9F78346B` (15 fotos) e `VISIT-62DAA44B` (19 fotos) chegaram a
  `dead_letter` sem recibos. As tres visitas foram criadas entre 15:57:58 e
  15:58:02, confirmando concorrencia de jobs grandes e nao interferencia dos
  testes isolados de homologacao.
- Deploy produtivo `6a8e02c2124360d7e7dc7a86` publicado com lote 5 e
  recuperacao manual idempotente. Health respondeu `200`, o provedor permaneceu
  `google-v1` e rotas de sincronizacao sem sessao continuaram retornando `401`.
- Deploy produtivo final `6a8e0613124360ebc1dc7947` publicou a fila nao
  bloqueante e removeu a exclusao. O bundle publico e o deploy imutavel possuem
  o mesmo SHA-256; `Continuar trabalhando` esta presente e `Limpar minha fila`
  nao existe no JavaScript entregue aos usuarios.

## [2026-08-19] - Migracao produtiva do Make para Google Sync

### Causa
- O saldo do Make chegou a `75 / 16.000` creditos, com risco imediato de
  interromper os envios de campo.
- O fluxo por foto e as confirmacoes do Make continuavam consumindo operacoes,
  mesmo depois da reducao de qualidade e do agrupamento em lotes.

### Solucao aplicada
- Foi implementada a ingestao autenticada em lotes de ate 20 fotos, com corpo
  temporario no Cloud Storage e somente referencias pequenas no Cloud Tasks.
- O worker privado passou a criar e reutilizar
  `INDUSTRIA/DATA/PDV[/DEVOLUCOES]` e a finalizar a visita por upsert de
  `ID_VISITA` na aba `RELATORIO_VISITAS`.
- Foram criados servicos produtivos separados, fila propria e segredos
  distintos para a pasta `FOTOS SISTEMA CRIATIVA` e a planilha
  `Sistema Criativa`.
- A Netlify recebeu `BACKEND_SYNC_PROVIDER`, URL e token do Google somente no
  backend. O corte foi publicado no deploy `6a85cd9390a9e46dc390e106`.
- A funcao em segundo plano passou a aguardar dois segundos entre consultas ao
  Google, evitando esgotar tentativas enquanto um lote ainda esta processando.
- A sonda de homologacao foi mantida desabilitada em producao e corrigida para
  responder `404` quando sua variavel nao existe.
- Foi criado o orcamento mensal `Criativa - Controle mensal R$ 30`, limitado ao
  projeto `make-criativa`, com alertas de gasto real em 25%, 50%, 75%, 90% e
  100%, alem de alerta de previsao em 100%.

### Checklist
- [x] Homologacao completa sem Make: ingresso, staging, Cloud Tasks, worker,
  Drive, devolucoes, Sheets e limpeza do staging.
- [x] Destinos produtivos validados em modo somente leitura.
- [x] Servicos produtivos criados sem receber trafego durante a preparacao.
- [x] Camada compativel publicada primeiro com `provider=make`.
- [x] Frontend produtivo preservado byte a byte durante os deploys do backend.
- [x] Feature flag alterada para `google-v1` somente depois dos gates anteriores.
- [x] Conferir as primeiras visitas reais completas pelos recibos persistidos.
- [x] Configurar orcamento e alertas progressivos de custo no Google Cloud.
- [ ] Manter observacao reforcada de erros e fila durante o primeiro dia.

### Seguranca
- O worker produtivo continua privado e aceita somente a identidade da fila.
- O ingresso publico exige token constante em Secret Manager; chamadas sem
  token e com token invalido retornaram `401`.
- Credenciais OAuth e tokens nao foram gravados no repositorio ou nos logs.
- Nenhuma visita sintetica foi escrita na pasta ou planilha produtiva.
- O Make nao foi desligado nem alterado e permanece como rollback imediato. O
  deploy validado anterior ao corte e `6a85cc51880b7360cf530f8e`.
- O orcamento usa somente notificacoes; nenhum limite automatico de gastos ou
  desligamento de servico foi habilitado.

### Testes realizados
- Aplicativo: `96/96` testes, TypeScript e build aprovados.
- Google Sync: `22/22` testes, build aprovado e `npm audit` sem vulnerabilidades.
- Homologacao ponta a ponta criou foto normal e devolucao, retornou dois
  recibos, finalizou a visita e removeu o staging sem duplicidade no retry.
- Preview Netlify confirmou `google-v1`; a sonda protegida retornou `401` sem
  token, `401` com token invalido e `200` com token valido.
- OAuth produtivo listou seis pastas na raiz e leu
  `RELATORIO_VISITAS!A1:A2` com HTTP `200`, sem escrita.
- Depois do corte, `/api/health` retornou `provider=google-v1`, rotas sem sessao
  continuaram em `401`, a sonda interna retornou `404` e os hashes do HTML,
  service worker, manifesto, JavaScript e CSS permaneceram iguais.
- Cloud Run registrou zero erros nos servicos produtivos. Depois do corte, oito
  lotes com 96 fotos e tres finalizacoes reais foram processados; os 11 jobs
  ficaram `completed`, sem `processing`, `pending` ou `dead_letter`, e a fila
  voltou a zero.
- O Google Cloud confirmou a criacao do orcamento em `make-criativa`, no valor
  de R$ 30,00, exibindo os seis gatilhos configurados e gasto atual de R$ 0,00.
- O Google Auth Platform do projeto `make-criativa` foi conferido com a conta
  proprietaria: OAuth externo com status `Em producao`, usando 1 de 100
  usuarios. O refresh token nao esta sujeito a expiracao semanal de teste.

## [2026-08-19] - Preparacao da migracao Make para Google Cloud

### Causa
- O processamento produtivo ainda depende de operacoes do Make por foto e pode
  repetir lotes quando uma resposta ultrapassa o timeout do backend.
- A migracao precisava comecar sem chamar webhooks, consumir creditos do Make
  ou interferir nas visitas em andamento.

### Solucao aplicada
- Projeto `make-criativa`, conta, faturamento, APIs e credenciais existentes
  foram inventariados em modo somente leitura.
- Cloud Run, Cloud Tasks, Secret Manager, Artifact Registry, Sheets, Firestore
  e Cloud Build foram habilitados para a homologacao.
- Foi criada uma base local isolada com lease, idempotencia, recibo persistido,
  limite de tentativas, `dead_letter` e nomes deterministas de tarefas.
- O desenho usa Cloud Storage para o corpo das fotos e envia ao Cloud Tasks
  somente referencias pequenas, evitando limite de payload e reenvio de base64.
- Foi criada a conta de runtime sem chave JSON e com acesso minimo a Firestore,
  Secret Manager, logs e enfileiramento.
- Firestore, bucket privado, fila limitada, repositorio Docker e recipientes
  vazios de segredos foram criados em `southamerica-east1`.
- O primeiro container permanece local, oferece somente `/health` e responde
  `404` para ingestao, impedindo trafego antes da autenticacao.
- A imagem `health:20260819-1` foi publicada pelo Cloud Build e implantada no
  Cloud Run privado `criativa-sync-homolog`, com escala de zero a uma instancia.
- O bucket temporario recebeu lifecycle de sete dias, mantendo acesso publico
  bloqueado e controle uniforme de acesso.
- O cenario produtivo `Criativa Field Ops - Upload V2` foi exportado e
  conferido em modo somente leitura, sem `Run once`, salvamento ou chamada de
  webhook. A pasta raiz, a aba `RELATORIO_VISITAS` e as rotas individuais e de
  lote foram confirmadas contra a implementacao Google.
- Um cliente OAuth dedicado foi autorizado com somente `drive.file` e
  `spreadsheets`; o refresh token foi gravado diretamente no Secret Manager.
- O worker passou a criar a arvore `INDUSTRIA/DATA/PDV[/DEVOLUCOES]`, enviar
  lotes de ate 20 fotos e fazer upsert por `ID_VISITA`.
- A limpeza do staging foi movida para depois da persistencia do recibo final.
  Uma falha parcial agora preserva todos os objetos necessarios para o retry, e
  falha de limpeza nao transforma um lote ja concluido em erro.
- Foi implantado o servico privado `criativa-sync-worker-homolog`, apontado
  somente para pasta e planilha exclusivas de homologacao.

### Testes realizados
- Projeto Google Cloud e Drive API confirmados pela conta administrativa.
- Operacao de habilitacao das sete APIs concluiu com sucesso.
- Testes locais anti-loop adicionados ao servico isolado.
- Dezessete testes do servico Google aprovados, build TypeScript concluido e
  `npm audit --omit=dev` sem vulnerabilidades.
- A conta de runtime foi confirmada sem chaves gerenciadas pelo usuario.
- Cloud Build `a1184509-8fdc-4c15-88b7-6649d91433c5` terminou com `SUCCESS` em
  52 segundos.
- Acesso anonimo ao Cloud Run retornou `403`; health autenticado retornou `200`
  com `acceptsTraffic=false` e `makeCalled=false`.
- POST autenticado em `/v1/events` retornou `404`, confirmando que a ingestao
  ainda nao foi exposta.
- Lifecycle foi relido no bucket com acao `Delete`, idade sete dias, protecao
  publica `enforced` e uniform bucket-level access ativo.
- Cloud Build `3b28062e-31c2-42fc-9825-4d26c3d9f06e` terminou com `SUCCESS` e
  publicou a imagem do worker pelo digest
  `sha256:6a35beeaae8e3af1828a1f6292a8327be1d0472f0b7ff2e2083702ddf561cccc`.
- O worker retornou `403` anonimo e `/health` autenticado retornou `200`, com
  `role=worker` e `makeCalled=false`.
- Um lote isolado com foto normal e devolucao criou dois arquivos unicos em
  `HOMOLOG INDUSTRIA/19-08-2026/PDV TESTE GOOGLE[/DEVOLUCOES]`.
- A repeticao do mesmo lote retornou o mesmo recibo com HTTP `200`, sem reler o
  staging e sem duplicar os arquivos; os objetos temporarios foram removidos.
- A finalizacao isolada retornou `created`, o retry devolveu o mesmo recibo e
  um novo evento da mesma visita retornou `updated`; a planilha permaneceu com
  uma unica linha de dados.
- O dominio produtivo e `/api/health` continuaram respondendo HTTP `200`, com
  Make V2 ativo no modo `visit-v2`.

### Seguranca
- Make, Netlify, webhooks e aplicativo produtivo nao foram alterados.
- A leitura do Make foi limitada ao blueprint e ao painel; nenhum cenario foi
  executado ou salvo e nenhum credito foi consumido por essa conferencia.
- Client secret e refresh token ficam apenas no Secret Manager e nao foram
  gravados no repositorio, no blueprint ou nos logs da aplicacao.
- A conta de servico nao possui chave JSON gerenciada pelo usuario.
- Nenhuma rota do Netlify aponta para os recursos novos.
- O servico de bootstrap OAuth e sua conta temporaria foram removidos depois
  da autorizacao; o worker permanece privado e com escala maxima de uma
  instancia.
- O teste escreveu somente em pasta e planilha de homologacao. A pasta e a
  planilha produtivas nao receberam dados sinteticos.
- A ingestao e a feature flag do Netlify continuam desligadas; nao houve corte
  de trafego e o rollback operacional permanece sendo o Make.

## [2026-08-18] - Lote otimizado e repeticao por timeout interrompida

### Causa
- Lotes produtivos de 20 fotos consumiam `90` creditos e levavam cerca de um
  minuto, acima do timeout de `45s` do backend.
- Dois processamentos consecutivos foram comparados por assinatura e tinham o
  mesmo `BATCH_ID` e a mesma visita. O Make concluia com `Success`, mas o
  backend encerrava a espera e reenfileirava todo o lote.
- O consumo do cenario produtivo nas ultimas 24 horas subiu de `5.449` para
  `7.488` creditos durante a investigacao.

### Solucao aplicada
- O lote foi temporariamente desligado pelo rollback documentado e publicado
  no deploy `6a84a710d8a336a4e181c5e3`; o envio individual permaneceu funcionando
  sem indisponibilidade.
- Na homologacao, os arquivos passaram a nascer diretamente dentro do PDV e de
  `PDV/DEVOLUCOES`. Os modulos 90 e 91, que moviam cada arquivo depois do
  upload, foram removidos sem retirar a busca idempotente ou a confirmacao HTTP.
- O blueprint produtivo foi gerado preservando integralmente o webhook original,
  reexportado e auditado com 74 modulos, pais diretos e sem os modulos 90 e 91.
- O cenario produtivo permaneceu `Active` e com agendamento
  `Immediately as data arrives` durante a promocao.
- O lote foi reativado com tamanho `10` e timeout de `60s` no deploy final
  `6a84ab1cb1f442e553fc2be6`.

### Testes realizados
- Foto normal em arvore nova: `Success`, 13 creditos; o ID pai informado na
  criacao do arquivo foi exatamente o ID retornado pela pasta do PDV.
- Reenvio da foto normal: `Success` em quatro segundos e 13 creditos; o modulo
  de arquivo usou `GET`, confirmando reutilizacao sem duplicidade.
- Devolucao em arvore nova: 15 creditos; o ID pai do arquivo foi exatamente o
  ID da pasta `DEVOLUCOES`.
- Reenvio da devolucao: `Success` em cinco segundos e 15 creditos, usando `GET`
  para o arquivo existente.
- Lote de 10 imagens, com payload de aproximadamente 1,4 MB: HTTP `200` em
  38,7 segundos, 10 recibos, 10 IDs unicos e um unico PDV. O custo calculado e
  confirmado pelo desenho do cenario e de 40 creditos.
- `npm.cmd test`: 94 testes aprovados; `npm.cmd run lint`: aprovado.
- Pagina, configuracao e health checks do dominio principal e do deploy unico
  retornaram `200`; a sonda interna continuou protegida com `404`.

### Seguranca
- Nenhum login, roteiro, captura ou persistencia de visita foi desligado.
- O modo individual permaneceu ativo durante toda a troca do blueprint.
- Nenhuma credencial, URL de webhook, foto de usuario ou identificador de lote
  foi registrado no codigo ou neste changelog.
- Pendente observar o primeiro lote real de ate 10 fotos depois do deploy final;
  nenhum teste sintetico adicional foi feito no Drive produtivo para evitar
  criar pastas artificiais.

## [2026-08-18] - Lote ativado em producao sem interromper o aplicativo

### Causa
- O cenario produtivo registrou `5.449` creditos nas ultimas 24 horas. A
  auditoria mostrou sequencias de fotos individuais com aproximadamente seis
  creditos por arquivo e intervalos de poucos segundos.
- A fila restante da homologacao continha somente um evento sintetico com
  `ROW_WRITE=false`; ela nao bloqueava a producao e foi ignorada para evitar
  consumo sem beneficio operacional.

### Solucao aplicada
- O blueprint produtivo atual foi exportado antes da alteracao para
  `Criativa Field Ops - Upload V2.blueprint.json`.
- A promocao foi gerada sobre esse backup, preservando integralmente o webhook
  produtivo e a conexao do Google Drive, enquanto incorporou os modulos 92 a 99
  e as rotas individuais com `INDUSTRIA/DATA/PDV/DEVOLUCOES`.
- O cenario `5846231` permaneceu `Active` e com agendamento
  `Immediately as data arrives`; as rotas individuais nao foram removidas.
- O Netlify recebeu `BACKEND_MAKE_PHOTO_BATCH_ENABLED=true`, tamanho 20 e
  timeout de 45 segundos no contexto de producao.
- O deploy atomico `6a849cf9bdb850e15438466e` publicou a nova versao sem
  indisponibilidade observada.

### Testes realizados
- `npm.cmd test`: 94 testes aprovados.
- `npm.cmd run lint`: TypeScript aprovado sem erros.
- `npm.cmd run build`: build de producao aprovado.
- Um lote sintetico com uma foto e `ROW_WRITE=false` respondeu HTTP `200`,
  `PHOTO_BATCH_UPLOADED` e recibo completo; a execucao terminou com `Success`
  em sete segundos e 14 creditos.
- Execucoes individuais de usuarios continuaram terminando com `Success`
  antes, durante e depois do salvamento do blueprint.
- Health checks do dominio principal e do deploy unico retornaram `ok=true`,
  Make V2 ativo e modo `visit-v2`; a sonda interna permaneceu protegida com
  HTTP `404`.
- Os logs das funcoes de sincronizacao nao apresentaram erros apos o deploy.
- A primeira visita real depois da ativacao agrupou sete fotos, percorreu os
  modulos 92 a 97 e terminou com `Success` em 34 segundos e 38 creditos; o
  `VISIT_FINALIZE` seguinte terminou com `Success` e quatro creditos.
- Sete envios individuais custariam aproximadamente 42 creditos somente nas
  fotos. A economia observada no lote real foi de quatro creditos, cerca de
  9,5% nessa etapa; com 20 fotos, o desenho idempotente atual tende a economizar
  aproximadamente 25%, abaixo do prototipo inicial sem idempotencia.

### Seguranca
- O rollback operacional e manter o cenario ativo e alterar somente
  `BACKEND_MAKE_PHOTO_BATCH_ENABLED=false`, seguido de redeploy.
- Nenhuma credencial ou URL de webhook foi registrada no codigo, no changelog
  ou na saida dos testes.
- A proxima otimizacao deve reduzir as quatro operacoes por foto da rota
  idempotente sem retirar o rollback nem interromper a operacao atual.

## [2026-08-18] - Arvore nova do lote validada e testes pausados por limite do Make

### Causa
- A rota de lote pesquisava industria, data e PDV com os modulos 71, 72 e 73,
  mas nao criava os niveis ausentes. A primeira visita de uma arvore nova seguia
  com ID de pasta vazio e falhava no Google Drive.

### Solucao aplicada
- A copia inativa de homologacao recebeu os modulos 92 a 97 para pesquisar ou
  criar, em sequencia, industria, data e PDV com uma unica saida por nivel.
- Os modulos 98 e 99 aplicam o mesmo desenho para a subpasta `DEVOLUCOES`.
- As referencias de busca, upload, movimentacao e comprovantes passaram a usar
  os IDs devolvidos pelos novos modulos.
- O agendamento foi restaurado para `Immediately as data arrives` depois da
  importacao e o blueprint foi salvo e reexportado para conferencia.

### Testes realizados
- Uma arvore sintetica totalmente nova foi enviada com `ROW_WRITE=false`; o
  cliente interrompeu a espera HTTP apos 1.032 ms, mas o Make concluiu a criacao
  da arvore e do arquivo com `Success` em 8 segundos e 14 creditos.
- O mesmo lote foi reenviado e respondeu `200` em 5,5 segundos; o Make concluiu
  com `Success` em 4 segundos e 14 creditos.
- O ID do arquivo na primeira execucao e no reenvio foi exatamente o mesmo,
  confirmando a busca idempotente dentro do PDV criado pelo lote.
- O blueprint salvo contem os modulos 92 a 99 e nao contem mais os antigos
  modulos de pasta 71, 72, 73 e 79 na rota de lote.

### Limite operacional encontrado
- A organizacao atingiu aproximadamente `10.030/10.000` creditos, saldo `-30`;
  o Make informou que os cenarios foram pausados ate 03/09/2026 11:25.
- O teste de devolucao nao foi executado: um unico evento sintetico ficou na fila
  exclusiva da homologacao depois da recusa por `exceeded limits`.
- O cenario de producao continua marcado como `Active`, mas novos processamentos
  dependem da liberacao de creditos pela organizacao.

### Seguranca
- O cenario de producao nao foi editado, executado manualmente ou substituido.
- A homologacao permaneceu `Inactive`; nenhum `VISIT_FINALIZE` ou escrita em
  planilha foi realizado.
- Nenhum novo disparo sera feito enquanto o limite de creditos nao for resolvido.

### Pendente
- Liberar creditos no Make e processar o unico evento de devolucao que esta na
  fila da homologacao.
- Reenviar a devolucao para validar a reutilizacao da subpasta e do arquivo.
- Executar uma visita completa controlada antes de ativar o lote em producao.

## [2026-08-18] - Timeout HTTP real validado no preview Netlify

### Causa testada
- O backend pode encerrar a espera pela resposta do webhook enquanto o Make
  continua processando o lote; nesse caso, a retomada envia novamente o mesmo
  `BATCH_ID` e precisa reutilizar os arquivos ja gravados.

### Solucao aplicada
- O timeout da chamada ao Make passou a aceitar configuracao protegida, mantendo
  45 segundos como padrao e limites entre 500 e 60.000 ms.
- Foi criada uma sonda interna, protegida por flag e token, para executar somente
  no draft de homologacao os modos `timeout` de 1 segundo e `retry` de 45 segundos.
- A carga sintetica usa `ROW_WRITE=false`, duas imagens minimas e a arvore de
  homologacao ja existente `HOMOLOGACAO_LOTE/18-08-2026/PDV TESTE LOTE 20`.

### Validacao
- O draft `timeout-make-homolog` respondeu `200` no health check e rejeitou a
  sonda sem token com `401`.
- A primeira chamada autenticada retornou `504`, `reason=timeout` e
  `errorType=AbortError` com limite interno de 1.000 ms; o Make continuou e
  concluiu a execucao em 9 segundos, com status `Success` e 15 creditos.
- O reenvio do mesmo lote retornou `200` em 9,2 segundos e o Make concluiu em
  8 segundos, novamente com status `Success` e 15 creditos.
- Os dois comprovantes do reenvio conservaram exatamente os IDs de arquivo da
  primeira execucao e o mesmo ID da pasta do PDV, sem evidencia de duplicacao.
- Uma tentativa diagnostica anterior, em uma arvore nova, falhou no modulo 84
  com `File not found`, consumindo 6 creditos e revelando que o caminho de lote
  ainda depende de industria, data e PDV previamente existentes.

### Seguranca
- Nenhum `VISIT_FINALIZE` foi enviado e nenhuma linha foi criada na planilha.
- Foram usadas apenas duas imagens sinteticas de 68 bytes.
- O cenario de homologacao permaneceu inativo e foi executado apenas com
  `Run once`; o cenario de producao nao foi editado nem executado.
- Nenhum deploy de producao foi realizado e a flag de lote continua desligada
  em producao.
- As variaveis temporarias da sonda foram removidas depois do ensaio.

### Pendente
- Fazer o caminho de lote criar ou localizar industria, data e PDV antes do
  Iterator; sem isso, a primeira visita de uma arvore nova nao pode usar lote.
- Executar uma visita completa controlada antes de avaliar a ativacao em
  producao.

## [2026-08-18] - Reenvio apos resposta perdida validado na homologacao do Make

### Causa testada
- Quando o chamador deixa de receber a resposta final do webhook, o mesmo lote
  pode ser reenviado mesmo que o Make ja tenha gravado as fotos no Drive.
- A fila exclusiva da homologacao continha cinco eventos sinteticos com
  `ROW_WRITE=false`; os dois mais recentes eram copias identicas do mesmo lote.

### Solucao aplicada
- As duas copias finais foram processadas em sequencia como primeira tentativa
  sem resposta util e reenvio do mesmo `BATCH_ID`.
- A busca idempotente por nome reutilizou os arquivos existentes e atualizou o
  conteudo sem criar uma segunda linha no Google Drive.

### Validacao
- As execucoes finais de 12:21:33 e 12:22:38 consumiram 15 creditos cada e
  terminaram em 7 e 8 segundos, respectivamente.
- O status `Warning` foi causado apenas pelo modulo de resposta: o Make nao
  consegue devolver a resposta original ao processar manualmente dados antigos
  da fila. Os modulos do Drive concluiram a gravacao normalmente.
- A pesquisa exata no Drive retornou uma unica ocorrencia de
  `HOMOLOG_LOTE_20_01.jpg`, ID `1u-p7dxQ16mkDTKETrnNdypQa8CCfeNlj`, e uma
  unica ocorrencia de `HOMOLOG_IDEMP_V2_FINAL_20260818.jpg`, ID
  `1oJPsmFp7iBHkHOJR8zzMVNZJs-ndzapK`.
- Ambos os arquivos permaneceram em `PDV TESTE LOTE 20`; a fila de homologacao
  foi reduzida de cinco para zero. As cinco execucoes consumiram 75 creditos.

### Seguranca
- Nenhum evento `VISIT_FINALIZE` foi processado e nenhuma linha de teste foi
  criada na planilha operacional.
- O cenario de producao nao foi aberto para edicao, ativado ou executado.
- O cenario de homologacao permaneceu `Inactive` depois da validacao.
- Nenhum deploy, push ou alteracao de variavel no Netlify foi realizado.

### Pendente
- Repetir o teste com timeout HTTP real no preview Netlify para validar tambem
  a retomada do backend, sem promover a flag de lote para producao.

## [2026-08-18] - Lote idempotente validado na homologacao do Make

### Corrigido
- O fluxo em lote passou a localizar cada arquivo por nome dentro da pasta
  final antes de decidir entre obter o arquivo existente ou criar um novo.
- Cada foto agora segue por uma unica saida linear antes do agregador: busca,
  obtencao/criacao, atualizacao do conteudo e garantia explicita da pasta pai.
- Arquivos novos criados na raiz da conta da conexao sao movidos para o PDV ou
  para `DEVOLUCOES` com `addParents` e `removeParents` antes da resposta.

### Validacao
- Lote normal misto, com uma foto existente e uma nova, retornou dois recibos
  e gravou ambos em `HOMOLOGACAO_LOTE/18-08-2026/PDV TESTE LOTE 20`.
- O mesmo lote foi reenviado com os mesmos IDs e retornou os mesmos IDs de
  arquivo; o Drive manteve uma unica linha para cada nome.
- Uma devolucao nova foi gravada em `PDV TESTE LOTE 20/DEVOLUCOES` e o reenvio
  manteve o mesmo arquivo e a mesma pasta, sem duplicacao.
- As quatro execucoes finais terminaram com `Success`: duas de 15 creditos no
  lote normal e duas de 12 creditos em devolucoes, total de 54 creditos.
- Blueprint salvo e reexportado com os modulos de garantia de pasta presentes.
- `npm.cmd test`: 92 testes aprovados; `npm.cmd run lint`: sem erros;
  `npm.cmd run build`: concluido com o aviso conhecido de chunk acima de 500 kB.

### Seguranca
- Foram usadas apenas imagens sinteticas e nenhum evento `VISIT_FINALIZE` foi
  enviado; nenhuma linha de teste foi criada na planilha operacional.
- O cenario de producao nao foi editado, ativado ou executado nesta etapa.
- A homologacao permaneceu inativa com `Immediately as data arrives` e a flag
  `BACKEND_MAKE_PHOTO_BATCH_ENABLED` continua desligada por padrao.
- Nenhum deploy, push ou alteracao de variavel no Netlify foi realizado.

### Pendencias
- Simular timeout real durante um lote e repetir o evento depois da falha.
- Executar preview Netlify e uma visita completa controlada antes de avaliar a
  promocao da funcionalidade para producao.

## [2026-08-18] - Tentativa de idempotencia no lote mantida fora de homologacao

### Verificado
- Exportado backup do blueprint do cenario inativo `Criativa Field Ops - Upload
  V2 - HOMOLOG PDV` antes de qualquer alteracao.
- Gerada variante de blueprint com busca por nome de arquivo dentro do lote e
  roteamento entre foto nova e foto ja enviada.
- O Make rejeitou o desenho porque o agregador do lote nao consegue referenciar
  modulos de upload colocados dentro de um roteador interno por item.

### Seguranca
- A variante idempotente nao foi executada e nao foi promovida para producao.
- O blueprint original foi reimportado, o rascunho local de agendamento foi
  descartado e o cenario permaneceu inativo com `Immediately as data arrives`.
- O cenario de producao nao foi aberto para edicao nem alterado.

### Pendencias
- Redesenhar a idempotencia do lote sem depender de agregador comum apos
  roteador interno, por exemplo com modulo/API que resolva `create` ou
  `existing` em uma unica saida por foto.
- Repetir o mesmo lote depois do novo desenho e validar que todos os recibos
  retornam em uma unica resposta, sem duplicar arquivos.

## [2026-08-18] - Lote de fotos com teto de 20 em homologacao

### Adicionado
- Contrato local `PHOTO_UPLOAD_BATCH` que agrupa no maximo 20 fotos somente
  quando industria, data, PDV e destino final sao iguais.
- Validacao estrita do retorno do Make: o lote so e aceito quando todos os IDs
  de foto possuem comprovante unico com arquivo e URL no Google Drive.
- Chaves `BACKEND_MAKE_PHOTO_BATCH_ENABLED` e
  `BACKEND_MAKE_PHOTO_BATCH_SIZE`; o recurso permanece desligado por padrao.
- Rota de lote no cenario inativo `Criativa Field Ops - Upload V2 - HOMOLOG
  PDV`, com Iterator, upload e agregacao dos comprovantes.

### Validacao
- Lote normal de 20 fotos concluido em 40 segundos, com 20 recibos unicos e
  todos os arquivos na mesma pasta do PDV.
- Execucao de 20 fotos consumiu 27 creditos, contra estimativa de 120 creditos
  no fluxo individual atual, reducao aproximada de 77,5%.
- Lote de tres devolucoes retornou tres recibos unicos na mesma subpasta
  `DEVOLUCOES`, diferente da raiz do PDV, consumindo 11 creditos.
- Testes automatizados do contrato e `tsc --noEmit` aprovados.

### Seguranca
- O cenario de producao permaneceu ativo e nao foi editado; o cenario de
  homologacao permaneceu inativo depois dos testes.
- Nenhum evento `VISIT_FINALIZE` foi enviado e nenhuma linha sintetica foi
  gravada na planilha operacional.
- O sincronizador local preserva o envio individual e so seleciona o lote por
  uma flag explicita, ainda nao configurada no Netlify.

### Pendencias
- Preservar a busca idempotente pelo nome de cada arquivo dentro do lote antes
  de ativar o recurso em producao.
- Simular timeout e repetir o mesmo lote, comprovando que nenhum arquivo e
  duplicado.
- Executar preview Netlify e visita controlada completa antes de qualquer troca
  de webhook ou variavel de producao.

## [2026-08-18] - Homologacao de pastas por PDV e devolucoes no Make

### Alterado
- Criada uma copia inativa do cenario Make de producao para homologar o layout
  `INDUSTRIA/DATA/PDV` sem interromper os usuarios.
- A rota de fotos da copia pesquisa ou cria a pasta do PDV dentro da data da
  industria antes de localizar ou enviar o arquivo.
- Fotos com `ETAPA = TROCAS` usam exclusivamente a subpasta `DEVOLUCOES` dentro
  do PDV; as demais etapas permanecem na raiz do PDV.
- Respostas `PHOTO_UPLOADED` passam a informar tanto a pasta final do arquivo
  quanto a pasta raiz do PDV.

### Seguranca
- O cenario `Criativa Field Ops - Upload V2 - HOMOLOG PDV` permanece inativo e
  usa webhook exclusivo; o cenario e o webhook de producao nao foram alterados.
- A busca pelo nome do arquivo foi preservada nos caminhos de retry para evitar
  uploads duplicados.
- Nenhum evento `VISIT_FINALIZE` de teste foi enviado para nao gravar linha
  sintetica na planilha operacional.
- O webhook de homologacao nao foi registrado em documentacao nem em logs.

### Validacao
- Blueprint recarregado apos o salvamento com 53 modulos e sem referencias
  ausentes ou cruzadas entre rotas.
- Upload normal confirmado em `INDUSTRIA/DATA/PDV`, com `folderId` igual ao
  `pdvFolderId`.
- Upload de troca confirmado em `INDUSTRIA/DATA/PDV/DEVOLUCOES`, com pasta final
  diferente da raiz do PDV.
- Reenvios normal e de devolucao retornaram os mesmos IDs de arquivo, sem criar
  duplicatas.

### Pendencias
- Reconciliar cinco visitas com erro e uma pendente antes de trocar o webhook de
  producao; uma das falhas e de 17/08/2026 e possui 25 fotos.
- Executar uma visita completa controlada, incluindo `VISIT_FINALIZE`, em uma
  janela que permita conferir e remover a linha de teste da planilha.
- Ativar a copia e trocar `BACKEND_MAKE_WEBHOOK_V2_URL` somente depois dessas
  validacoes.

## [2026-08-17] - Observabilidade operacional protegida

### Alterado
- Falhas de sincronizacao passam a gerar logs estruturados com categoria,
  visita, modo e progresso, sem registrar fotos, payload ou webhook.

### Adicionado
- Endpoint supervisor `GET /api/supervisor/operations-health` com integridade
  cadastral, estados de sincronizacao, envios parados e pendencias recentes.
- Sanitizacao de URLs nas mensagens do diagnostico.
- Testes do resumo operacional e da classificacao de risco.
- Auditoria das ultimas 24 horas em `AUDITORIA_LOGS_2026-08-17.md`.

### Corrigido
- Lacuna de observabilidade que fazia falhas salvas na visita nao aparecerem nos
  logs operacionais do Netlify.
- Checklist antigo do cadastro ID `121`, agora concluido.

### Seguranca
- Endpoint exige papel `SUPERVISOR` e nao retorna senha, foto, payload completo
  ou URL de integracao.
- Logs nao incluem resposta do Make nem dados base64.

### Validacao
- `npm.cmd run test`: 90 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: frontend e 17 Functions empacotados com sucesso;
  permanece apenas o aviso conhecido de chunk principal acima de 500 kB.
- Preview `6a83c925244b36c759bbf2a6` validado com pagina e healthcheck em
  HTTP `200`, endpoint sem sessao em `401` e promotor em `403`.
- Producao `6a83c985c21068efcc302a80` validada com os mesmos resultados;
  Google Sheets e Make v2 reportados como ativos.
- Logs das ultimas 24 horas auditados e nenhuma falha `error` ou `fatal`
  encontrada nos dez minutos posteriores ao deploy.

### Pendencias
- Validar o primeiro acesso autenticado ao diagnostico com um supervisor real,
  sem substituir a sessao ativa de nenhum usuario durante a implantacao.

## [2026-08-17] - Cadastro ID 121 e integridade da fonte de lojas

### Alterado
- Vanessa Batista Maciel foi cadastrada como promotora ativa `FIELD_OPS`, ID
  `121`, com usuario exclusivo, regional Vitoria e telefone validado na fonte.
- As oito lojas ja vinculadas ao ID foram preservadas; a loja sem agenda
  continua fora da rota conforme decisao do cliente.

### Adicionado
- Limite operacional `BACKEND_MIN_STORE_COUNT`, com padrao `100`, para rejeitar
  snapshots anormalmente pequenos da base de 154 lojas.
- Testes unitarios da protecao de integridade cadastral.

### Corrigido
- Filtro comum em `CADASTRO_LOJAS` que ocultava 27 responsaveis e fazia o GViz
  entregar apenas 5 das 154 lojas ao backend.
- Roteiro de Vanessa validado com quatro lojas previstas na segunda-feira.

### Seguranca
- ID e usuario foram verificados como unicos antes da criacao.
- A senha provisoria nao foi adicionada ao codigo, documentacao ou historico
  Git; permanece somente na fonte operacional protegida.
- Snapshots incompletos deixam de substituir o ultimo cache cadastral integro.

### Validacao
- `npm.cmd run test`: 88 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: frontend e 16 Functions empacotados com sucesso;
  permanece apenas o aviso conhecido de chunk principal acima de 500 kB.
- Leitura GViz confirmada com 154 lojas e oito vinculos ao ID `121`.
- Login real da Vanessa e rota de segunda-feira validados com quatro lojas; a
  loja sem agenda permaneceu fora do resultado.
- Preview `6a83c1a441e937c9f7f8591b` validado com pagina, healthcheck,
  limite operacional, login e rota em HTTP `200`.
- Producao `6a83c24660509ce8243ce193` validada no dominio principal com os
  mesmos resultados; Google Sheets e Make v2 reportados como ativos.

### Pendencias
- Seis lojas de outros promotores e uma loja de Vanessa permanecem sem agenda,
  conforme a fonte original e a decisao operacional atual.

## [2026-08-17] - Reconciliacao cadastral de rotas e telefones

### Alterado
- Telefones de 26 promotores foram preenchidos a partir de dados consistentes
  das lojas ja atribuidas aos respectivos IDs.
- Sete lojas com responsavel inequivoco receberam o `ROTA_PROMOTOR_ID`
  faltante.
- Oito nomes de responsaveis foram alinhados a grafia exata do cadastro.

### Adicionado
- Auditoria reproduzivel em `AUDITORIA_CADASTRAL_2026-08-17.md`.
- Procedimento de manutencao segura do cadastro no manual tecnico.

### Corrigido
- Rotas de Giovana Silveira Pessoa e Alex Rosa da Silva que estavam cadastradas
  por nome, mas sem o ID necessario para a associacao operacional.
- Divergencias de grafia em rotas que ja possuiam ID valido.

### Seguranca
- Nenhuma credencial, papel, status, visita, foto ou dia de roteiro foi alterado.
- Telefones so foram propagados quando havia uma unica fonte consistente para o
  mesmo promotor; correspondencias aproximadas foram recusadas.

### Validacao
- 31 promotores e 154 lojas relidos da planilha oficial apos a escrita.
- Comparacao integral confirmou exatamente 26 alteracoes em `TELEFONE`, 8 em
  `RESPONSAVEL` e 7 em `ROTA_PROMOTOR_ID`, sem diferencas inesperadas.
- Zero nome divergente para IDs cadastrados e zero ID vazio quando havia
  correspondencia unica com o cadastro.
- `npm.cmd run test`: 85 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: build de producao concluido; permanece somente o aviso
  conhecido de chunk principal acima de 500 kB.
- Producao validada com pagina, healthcheck e configuracao em HTTP `200`;
  Google Sheets e Make v2 reportados como ativos.
- Nenhum deploy Netlify foi necessario, pois nao houve alteracao de runtime e a
  fonte Google Sheets e recarregada automaticamente pelo backend.

### Pendencias
- O ID `121`, presente em oito lojas de Vanessa Batista Maciel, ainda nao
  possui cadastro correspondente em `PROMOTORES`.
- Sete lojas atribuidas permanecem sem dia de atendimento; nenhuma agenda foi
  inferida.

## [2026-08-17] - Status cadastral e roteiro compartilhado

### Alterado
- O cadastro de promotores passa a reconhecer `ATIVO` e `INATIVO`, mantendo
  campos vazios como ativos para compatibilidade com todas as linhas atuais.
- O supervisor exibe totais ativos e inativos e preserva o historico de
  promotores afastados sem inclui-los como offline ou na meta diaria.
- A mesma loja pode ser atribuida a mais de um promotor sem duplicar o PDV.

### Adicionado
- Coluna `STATUS` com dropdown controlado na aba `PROMOTORES`.
- Coluna `ROTA_PROMOTOR_IDS_ADICIONAIS` na aba `CADASTRO_LOJAS`.
- Revalidacao do status cadastral nas sessoes autenticadas.
- Leitura de IDs adicionais separados por virgula, ponto e virgula, barra
  vertical ou quebra de linha.

### Corrigido
- Promotor afastado deixa de precisar ser excluido do cadastro para nao aparecer
  como ativo na gestao.
- Loja compartilhada deixa de exigir uma segunda linha de cadastro.
- Promotores inativos deixam de inflar os indicadores de offline, roteiro e
  visitas pendentes.

### Seguranca
- Login de usuario explicitamente inativo e recusado em HTTP `403` com codigo
  `ACCOUNT_INACTIVE`.
- Sessoes existentes sao revalidadas contra o status cadastral antes de acessar
  endpoints protegidos.
- Nenhuma senha, sessao, visita ou foto foi alterada na planilha.

### Validacao
- `npm run test`: 85 testes aprovados.
- `npm run lint`: concluido sem erros.
- `netlify build`: build Vite e 16 Functions empacotados com sucesso.
- Estrutura nativa das tabelas e dropdown de status verificados pela API do
  Google Sheets.
- Pedro Amorim, ID `69`, marcado como `INATIVO` conforme orientacao operacional
  do cliente; demais cadastros permaneceram sem alteracao de status.
- Preview `6a83b763f3fea9871f0a691c` validado com pagina, healthcheck e
  configuracao em HTTP `200`, painel sem sessao em `401` e login inativo em
  `403 ACCOUNT_INACTIVE`.
- Producao `6a83b814f3fea98a270a66dd` validada com os mesmos resultados, login
  invalido em `401` e logs sem erros novos.

### Pendencias
- Preencher `TELEFONE` nos cadastros que ainda estao vazios para habilitar os
  atalhos de WhatsApp no painel.
- Definir IDs adicionais somente nas lojas efetivamente compartilhadas; a nova
  coluna foi criada vazia para nao alterar roteiros em producao sem autorizacao.

## [2026-08-17] - Painel supervisor por roteiro e indice leve

### Alterado
- A meta diaria do promotor passa a usar as lojas previstas para o dia da
  semana, em vez de usar como denominador apenas as visitas registradas.
- Conclusao considera lojas distintas do roteiro com checkout e sincronizacao
  confirmada; visitas repetidas e fora do roteiro sao exibidas separadamente.
- O card `Em Atividade Hoje` passa a se chamar `Com Roteiro Hoje` e os detalhes
  exibem a relacao concluido/previsto, como `2 / 4`.
- A atualizacao automatica do painel ocorre a cada cinco minutos quando a tela
  esta visivel, com atualizacao adicional ao recuperar rede ou foco.

### Adicionado
- Store `criativa-visit-summaries` com indice sem imagens para consultas do
  supervisor.
- Migracao aditiva e limitada em lotes para visitas antigas ainda sem resumo.
- Contadores de visitas registradas, extras e repetidas no contrato do painel.
- Perfis de rota sinalizados para atribuicoes que referenciam um promotor ainda
  ausente do cadastro, evitando esconder lojas pendentes.

### Corrigido
- Indicadores que sempre aparentavam 100%, como `1 / 1`, mesmo quando o
  promotor possuia outras lojas previstas no dia.
- Carregamento do painel que lia todas as fotos em base64 das visitas completas.
- Filtro de promotores em rota, que antes dependia de ja existir atividade.

### Seguranca
- O indice do supervisor nao armazena fotos, senhas, token de sessao nem a
  resposta completa das integracoes.
- As rotas do supervisor continuam exigindo sessao valida com papel
  `SUPERVISOR`.
- A visita completa e persistida antes do resumo; uma falha no indice nao causa
  perda do registro operacional.

### Validacao
- `npm run test`: 79 testes aprovados.
- `npm run lint`: concluido sem erros.
- `netlify build`: build Vite e 16 Functions empacotados com sucesso.
- Testes adicionados para meta `2 / 4`, lojas extras, repeticoes, atribuicao a
  ID sem cadastro, ausencia de base64 no resumo e migracao com lote maximo de
  quatro registros.
- Preview `6a83b4c2d803dcb25774ce32` validado com pagina, healthcheck e
  configuracao em HTTP `200`; painel sem sessao rejeitado em HTTP `401`.
- Producao `6a83b51c9a578d99ff25e802` validada no dominio principal com pagina,
  healthcheck e configuracao em HTTP `200`; painel sem sessao rejeitado em
  HTTP `401` e integracao Make reportada como ativa.

### Pendencias
- Validar em producao o primeiro carregamento autenticado do painel e confirmar
  a indexacao integral do historico. Essa validacao aguarda um supervisor real
  para nao substituir a sessao ativa de nenhum usuario.
- O status ativo/inativo do cadastro de promotores sera tratado na proxima
  etapa, pois exige definir e importar uma coluna operacional sem excluir dados.

## [2026-08-17] - Estabilidade de sessao e retomada de rede

### Alterado
- Sessoes autenticadas passam a valer por sete dias e sao renovadas
  silenciosamente quando o aplicativo abre, recupera conexao ou volta ao
  primeiro plano.
- A renovacao preserva o mesmo identificador de sessao e a regra de um acesso
  ativo por usuario.
- Consultas `GET` e `HEAD` recebem uma unica nova tentativa em falhas de rede
  ou HTTP `502`, `503` e `504`; operacoes de escrita nunca sao repetidas
  automaticamente.
- A consulta visual da fila passa de cinco para quinze segundos e fica suspensa
  enquanto o aplicativo esta oculto.

### Adicionado
- Endpoint autenticado `POST /api/auth/session` para renovacao segura da
  sessao sem armazenar ou reenviar senha.
- Timeout de 25 segundos para chamadas do frontend, com erro de rede
  identificado separadamente de falha de autorizacao.
- Eventos de retomada para `online`, `pageshow`, foco e retorno de visibilidade.

### Corrigido
- Falha de conexao ou timeout deixa de apagar a sessao e preserva rascunhos,
  fotos e filas locais.
- Sessao substituida por outro aparelho recebe mensagem diferente de sessao
  expirada e permite novo login imediato no aparelho atual.
- A configuracao publica deixa de executar autenticacao opcional sem token,
  removendo alertas falsos dos logs.

### Seguranca
- A renovacao revalida assinatura, validade e sessao ativa no backend antes de
  emitir um novo token.
- Acesso substituido permanece revogado e nao pode sincronizar novos dados.
- Rotas autenticadas e tokens continuam fora do cache do service worker.
- Nenhuma senha, token ou payload operacional foi adicionado aos logs.

### Validacao
- `npm run test`: 75 testes aprovados.
- `npm run lint`: concluido sem erros.
- `netlify build`: build Vite e 16 Functions empacotados com sucesso.
- Preview `6a83a5b287eb115bc8a8fc74` validado com pagina, healthcheck e
  configuracao em HTTP `200`; renovacao sem token e login invalido rejeitados.
- Producao `6a83a6afe764a4896813fb95` validada no dominio principal com pagina,
  healthcheck e configuracao em HTTP `200`, e renovacao sem token em `401`
  com codigo `SESSION_INVALID`.
- Logs posteriores ao deploy sem erro novo; o alerta de token ausente foi
  gerado somente pela chamada controlada de auditoria.

### Pendencias
- Homologar bloqueio prolongado e retomada em um Android e um iPhone reais.
- Sessoes emitidas antes deste deploy ainda podem exigir um novo login ao
  atingir a validade antiga de doze horas; depois disso recebem a nova regra.

## [2026-08-17] - Estabilidade do login com Netlify Blobs

### Corrigido
- O acesso aos stores do Netlify Blobs passa a obter uma credencial atual em
  cada operacao, evitando reutilizar o token interno depois da expiracao.
- Operacoes que recebem especificamente `Token expired` renovam o store e
  fazem uma unica nova tentativa.
- Falhas do storage durante a validacao da sessao deixam de ser registradas
  incorretamente como token malformado.

### Alterado
- A rota de login passa a responder `503` com mensagem estavel quando uma
  dependencia temporariamente indisponivel impede a autenticacao.
- Logs de indisponibilidade informam apenas categoria, tipo do erro e ID da
  requisicao, sem usuario, senha ou token de sessao.

### Seguranca
- A repeticao automatica fica restrita ao erro exato de expiracao do token
  interno do Netlify Blobs e ocorre no maximo uma vez.
- Nenhuma credencial de usuario e incluida nos novos logs.

### Validacao
- Testes automatizados adicionados para renovacao do store, limite de uma
  repeticao e rejeicao de erros nao relacionados.
- `npm run test`: 71 testes aprovados.
- `npm run lint`: concluido sem erros.
- `netlify build`: build e 15 Functions empacotados com sucesso.
- Preview `6a83158d1972b8e2d5cfb169` validado com pagina e healthcheck em HTTP
  `200`, login invalido em `401` e logs sem erros.
- Producao `6a8316282db1af65b6fa3d10` publicada e validada no dominio
  principal com pagina e healthcheck em HTTP `200`, login invalido em `401`
  e logs sem erros de funcao.

## [2026-08-15] - Correcao da tela inicial do promotor

### Alterado
- Promotor sem visita ativa passa a entrar em `Processo da Visita`, mantendo a
  selecao de loja como a primeira acao disponivel nessa tela.
- O titulo do cabecalho do painel inicial passa de `Painel Geral` para
  `Processo da Visita`.

### Corrigido
- Revertido o redirecionamento direto para a lista de lojas feito na entrega
  anterior por interpretacao incorreta do destino solicitado.
- Uma etapa antiga salva sem visita ativa nao desvia o promotor do processo
  inicial.

### Seguranca
- Nenhuma regra de sessao, credencial, integracao ou dado operacional foi
  alterado.

### Validacao
- Teste automatizado atualizado para cobrir o destino `DASHBOARD` sem visita e
  a retomada da etapa salva quando existe visita em andamento.
- `npm.cmd test`: 68 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Preview `6a805e649a55fb84f5b882ed` validado com pagina, healthcheck e bundle
  em HTTP `200`.
- Producao `6a805eb2a3bffedf2ae1216c` publicada; dominio principal e URL
  imutavel servem o bundle `index-DhiciQSD.js` com o titulo correto.

### Pendencias
- Validar o destino visual com um login real apos a publicacao.

## [2026-08-15] - Roteiro de sabado e entrada pela selecao de loja

### Alterado
- A leitura do roteiro passa a considerar `Segunda` a `Sabado` no fuso de
  Brasilia.
- Promotores sem visita ativa entram diretamente na tela de selecao de loja.
- O schema do cache cadastral foi elevado para `8`, forçando a leitura da nova
  coluna sem reutilizar configuracao anterior.

### Adicionado
- Coluna `Sabado` em `Sistema Criativa / CADASTRO_LOJAS!R:R`, preservando os
  dados auxiliares existentes em `S:V`.
- Cobertura automatizada para rota de sabado e navegacao inicial do promotor.

### Corrigido
- Sessao salva sem visita em andamento nao abre mais o painel geral vazio.
- A retomada de uma visita realmente iniciada continua respeitando a etapa
  persistida.

### Seguranca
- Nenhuma credencial, webhook, permissao ou regra de autenticacao foi alterada.
- A nova coluna nasce vazia; apenas lojas explicitamente marcadas com `X`
  aparecem no sabado.

### Validacao
- `npm.cmd test`: 68 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Estrutura da tabela nativa verificada apos a insercao: `Sabado` em `R`,
  `FILIAL` em `S`, `RAZAO_SOCIAL` em `T`, `TELEFONE_PROMOTOR` em `U` e
  `ROTA_PROMOTOR_ID` em `V`.
- Preview `6a805bdc8732af2892d626a7` validado com pagina, healthcheck,
  configuracao e bundle em HTTP `200`.
- Producao `6a805c248732af2892d62823` publicada; dominio principal e URL imutavel
  responderam HTTP `200` e serviram o mesmo bundle `index-C-11r0SA.js`.

### Pendencias
- Marcar com `X` em `CADASTRO_LOJAS!R:R` as lojas que pertencem ao roteiro de
  sabado; nenhuma atribuicao foi presumida automaticamente.
- Realizar uma validacao curta com um promotor que possua rota de sabado.

## [2026-08-14] - Estrutura de pastas por PDV preparada em homologacao

### Alterado
- Eventos de foto passam a informar o nome seguro do PDV e a subpasta logica de
  devolucoes sem alterar o contrato Make 2.1.
- O manifesto passa a priorizar a URL da pasta raiz do PDV no link agregado da
  visita.

### Adicionado
- Campos `PASTA_PDV_NOME`, `PASTA_SUBPASTA_NOME` e `LAYOUT_PASTAS` no evento
  `PHOTO_UPLOAD`.
- Suporte opcional a `pdvFolderId` e `pdvFolderUrl` na confirmacao do Make.
- Instrucoes completas para a estrutura
  `INDUSTRIA/DATA/PDV/DEVOLUCOES` em `CONFIGURACAO_MAKE_ETAPA_B.md`.

### Corrigido
- Nomes de PDV com `/`, `\` ou caracteres de controle nao geram segmentos de
  pasta ambiguos.
- O link da planilha nao fica limitado a `DEVOLUCOES` quando essa for a ultima
  foto confirmada da industria.

### Seguranca
- O contrato permanece retrocompativel e o layout atual do Make continua
  funcionando enquanto ignora os campos adicionais.
- Nenhuma credencial, webhook ou variavel de producao foi alterada.

### Validacao
- `npm.cmd test`: 67 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Validada separacao logica: somente `ETAPA = TROCAS` recebe `DEVOLUCOES`.
- Preview `6a7ee9cc29866ac59ae52b48` publicado; pagina, healthcheck e configuracao
  responderam HTTP `200`.

### Pendencias
- Zerar visitas parcialmente enviadas antes de mudar o roteamento de pastas.
- Atualizar e homologar o cenario Make antes do deploy de producao.

## [2026-08-14] - Correcao do fuso horario das visitas

### Alterado
- O aplicativo passa a registrar check-in, check-out e eventos com um instante
  ISO que informa explicitamente o fuso.
- O backend passa a gerar timestamps de Brasilia com o offset `-03:00`.
- Datas usadas em nomes de pastas e arquivos agora sao calculadas no fuso
  `America/Sao_Paulo`, inclusive perto da virada do dia.

### Adicionado
- Parser compativel com rascunhos e filas antigas que possuem horario local sem
  offset de fuso.
- Testes unitarios para timestamps legados, UTC, com offset e virada do dia em
  Brasilia.

### Corrigido
- Eliminado o deslocamento de tres horas em `HORA_ENTRADA_CHECK-IN` e
  `HORA_SAIDA_CHECK-OUT` na aba `RELATORIO_VISITAS`.
- O calculo de permanencia continua correto quando uma visita antiga sem fuso e
  sincronizada depois da atualizacao.
- O timestamp de configuracao deixou de aplicar o deslocamento de Brasilia duas
  vezes ao ser exibido no aparelho.

### Seguranca
- Nenhuma credencial, webhook ou permissao foi alterada.
- Nenhum registro historico da planilha foi reescrito automaticamente.

### Validacao
- Evidencia em producao: os tres registros existentes exibiam entrada entre
  `07:19` e `07:37`, enquanto `ATUALIZADO_EM` estava entre `10:39` e `10:50`.
- `npm.cmd test`: 66 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Preview `6a7ee6ecf60e7e165f043a74` publicado e validado com HTTP `200`.
- Producao inicial da correcao `6a7ee732adf8c9f426c7d7cc` publicada com
  sucesso.
- Producao final `6a7ee8a4d562b75a976e061e`, alinhada ao commit de merge
  `b9f6cdd`, validada no dominio principal e no deploy imutavel: pagina,
  healthcheck e bundle versionado responderam HTTP `200`.
- `main` e `feat/pwa-1-safe-app-shell` sincronizadas no GitHub sem sobrescrever
  o commit externo de apresentacao e dependencias.

### Pendencias
- Realizar uma visita curta real e conferir os horarios gerados na nova linha de
  `RELATORIO_VISITAS`; nao foi criada visita ficticia na base de producao.
- Os tres registros historicos permanecem com os valores originais para manter
  a trilha de auditoria; qualquer correcao retroativa deve ser autorizada.
- `npm install` reportou 8 vulnerabilidades no inventario (2 baixas e 6 altas);
  corrigir somente apos auditoria de impacto, sem `npm audit fix --force` em
  producao.

## [2026-08-08] - Roteirizacao diaria de lojas e migracao da base

### Alterado
- O backend de homologacao passa a interpretar `Segunda` a `Sexta` e o fuso
  `America/Sao_Paulo` ao listar lojas para o promotor.
- Removido no novo fluxo o fallback regional que poderia liberar lojas sem
  atribuicao direta quando o nome do responsavel nao coincidisse.
- Schema de configuracao elevado para `7`, invalidando caches anteriores sem
  informacao de roteiro.
- `CADASTRO_LOJAS` passou a usar o nome fantasia em `NOME_LOJA` e recebeu os
  responsaveis e dias de roteiro da origem validada.

### Adicionado
- Vinculo opcional e estavel por `ROTA_PROMOTOR_ID`, com compatibilidade por
  nome normalizado quando o ID ainda nao estiver preenchido.
- Quatro testes de dia de Brasilia, atribuicao, ausencia de `X` e visao do
  supervisor.
- Plano auditavel em `MIGRACAO_LOJAS.md`.
- Backup integral `BACKUP_LOJAS_2026-08-08_ANTES_ROTEIRO`.
- Colunas `FILIAL`, `RAZAO_SOCIAL`, `TELEFONE_PROMOTOR` e
  `ROTA_PROMOTOR_ID` em `CADASTRO_LOJAS!R:U`.

### Corrigido
- Comparacao de responsavel passa a ignorar caixa, acentos e espacos quando o
  cadastro ainda depende do nome.
- Supervisor continua vendo todas as lojas, sem filtro de roteiro.

### Seguranca
- IDs atuais das lojas foram definidos como imutaveis no plano de migracao.
- A escrita ocorreu somente depois da reautorizacao Google e da criacao e
  releitura do backup integral.
- Os 154 IDs permaneceram unicos, nenhum CNPJ foi alterado e a loja exclusiva
  do destino foi preservada.
- Producao nao foi publicada.

### Validacao
- Auditoria local somente leitura: 153 linhas de origem e 154 no destino.
- 153 linhas mapeadas e migradas sem ambiguidade; uma linha exclusiva do
  destino foi preservada.
- Verificacao de `CADASTRO_LOJAS!A1:U155` sem divergencias: 154 IDs unicos,
  backup integro, CNPJs preservados, 141 rotas com ID e 12 sem rota ativa.
- `npm.cmd test`: 62 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Preview `6a779addff6f043d434ebced` publicado no alias `pwa-offline`, renovando o
  cache de configuracao do backend depois da migracao.
- `/`, `/api/config` e `/api/health` responderam `200` na homologacao.

### Pendencias
- Resolver o cadastro da promotora Giovana Silveira Pessoa, ausente em
  `PROMOTORES`; as lojas dela nao devem ser entregues a outro usuario.
- Validar 12 lojas sem `X`, que corretamente nao aparecerao em nenhum dia.
- Homologar com usuarios reais antes de promover para producao.

## [2026-08-04] - Concorrencia de login corrigida em homologacao

### Alterado
- O formulario bloqueia usuario, senha e botao enquanto uma autenticacao esta
  em andamento.
- O backend registra somente o motivo tecnico de rejeicoes de sessao para
  diagnostico, sem registrar usuario, senha ou token.

### Adicionado
- Trava imediata por referencia, anterior a nova renderizacao do React, para
  impedir requisicoes duplicadas mesmo em toques muito rapidos.
- Diagnosticos `missing_token`, `expired_token`, `session_replaced` e demais
  causas seguras de `401` nos logs das Functions.

### Corrigido
- Multiplos submits simultaneos deixam de criar sessoes concorrentes nas quais
  uma requisicao podia invalidar o token retornado por outra.

### Seguranca
- A regra de uma unica sessao ativa por usuario foi preservada.
- Nenhuma credencial ou identificador pessoal foi adicionado aos logs.

### Validacao
- Logs Netlify mostraram tres chamadas de `auth-login` em menos de um segundo.
- `npm.cmd test`: 58 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Teste controlado disparou cinco submits simultaneos e confirmou apenas uma
  chamada de login, botao bloqueado e sessao gravada.
- Preview `6a7237b8be8b87210b585d90` publicado no alias `pwa-offline`.

### Pendencias
- Repetir o login com `Philipe.almeida` no aparelho real.
- Promover para producao somente depois da aprovacao da homologacao.

## [2026-08-04] - Compatibilidade offline do iOS em homologacao

### Alterado
- O service worker passa a ser registrado imediatamente ao iniciar o app, sem
  aguardar o carregamento completo da pagina.
- Navegacoes passam a abrir primeiro o app shell versionado ja confirmado no
  cache e atualizam esse shell em segundo plano quando houver internet.

### Adicionado
- Testes para abertura pelo cache, primeiro acesso sem cache, atualizacao segura
  do shell e tipo de conteudo do manifesto.
- Procedimento de homologacao do iPhone sem apagar rascunhos ou filas locais.

### Corrigido
- `manifest.webmanifest` passa a ser servido pelo Netlify como
  `application/manifest+json`, em vez de `application/octet-stream`.
- Removida a janela em que o app podia ser fechado no iOS antes de iniciar a
  preparacao do modo offline.

### Seguranca
- APIs, login, visitas e rotas `/.netlify/functions/*` permanecem fora do cache.
- `skipWaiting` continua proibido para nao trocar a versao durante uma visita.
- Nenhum rascunho, fila ou armazenamento existente foi migrado ou removido.

### Validacao
- `npm.cmd test`: 58 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- CDN confirmou `Content-Type: application/manifest+json; charset=UTF-8`.
- Chromium com armazenamento limpo confirmou worker ativo e cache versionado;
  depois, com rede bloqueada, reabriu a tela `ACESSAR` pelo service worker.
- Preview `6a723461835d8524ff5fc242` publicado no alias `pwa-offline`.

### Pendencias
- Repetir a homologacao no Safari/WebKit de um iPhone real.
- Promover para producao somente depois da aprovacao no aparelho.

## [2026-08-04] - Navegacao dos cards supervisor em homologacao

### Alterado
- Ao selecionar um card, o painel agora leva automaticamente o supervisor ate
  a lista de pessoas correspondente ao indicador.
- Uma busca anterior e limpa ao trocar de card para nao esconder resultados do
  novo recorte.

### Adicionado
- Foco acessivel e aviso dinamico na regiao de resultados do painel.

### Corrigido
- Corrigida a percepcao de que o card apenas recebia uma borda vermelha em
  telas moveis, enquanto a lista filtrada permanecia fora da area visivel.

### Seguranca
- Nenhum contrato de API, dado cadastral, permissao ou regra de acesso foi
  alterado.

### Validacao
- `npm.cmd test`: 54 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Chromium movel `390x844`: card de visitas concluidas rolou de `0` para
  `1450px`, exibiu 1 resultado correto e abriu o popup do promotor.
- Preview `6a722bb8f1995116663f6cbf` publicado no alias `pwa-offline`.

### Pendencias
- Validar o comportamento com o login supervisor e os dados reais do cliente.
- Promover para producao somente depois da aprovacao da homologacao.

## [2026-08-04] - Indicadores diarios e contato supervisor em homologacao

### Alterado
- `Promotores Cadastrados` passa a contar e listar somente linhas atuais da aba
  `PROMOTORES`, sem misturar usuarios historicos.
- `Promotores em Rota` foi substituido por `Em Atividade Hoje`, definido como
  pessoas com ao menos uma visita registrada no dia; nao representa GPS.
- Visitas concluidas, pendentes, tempo medio, curva e totais passam a considerar
  somente o dia atual no fuso `America/Sao_Paulo`.
- Pendencias de sincronizacao continuam abrangendo qualquer data para nao
  ocultar envios antigos e mostram pessoas e quantidade de envios.
- `Visitas em Andamento` foi renomeado para `Envios em Processamento`, refletindo
  o dado que o backend realmente consegue observar.

### Adicionado
- Popup do promotor com ID, login, regional, telefone, indicadores do dia e
  visitas recentes.
- Link direto para WhatsApp quando o telefone cadastrado e valido.
- Suporte aos cabecalhos `TELEFONE`, `CELULAR`, `WHATSAPP` e `CONTATO`.
- Coluna `TELEFONE` criada em `PROMOTORES!G:G`, como texto e integrada a tabela.
- Testes de cadastro versus historico, recortes diarios e telefone brasileiro.

### Corrigido
- O detalhe agora associa visitas por ID ou login, preservando historico quando
  o identificador cadastral muda.
- Cards diarios deixam de exibir acumulados de todos os dias.

### Seguranca
- Telefone e retornado somente pelas rotas autenticadas de supervisor.
- Link externo usa `wa.me`, numero normalizado e `noopener noreferrer`.
- Nenhum campo existente da planilha foi movido ou sobrescrito.

### Validacao
- `npm.cmd test`: 54 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Planilha `Sistema Criativa`, aba `PROMOTORES`, intervalo `F1:G4` relido apos
  a escrita; tabela e filtro confirmados ate a coluna `G`.
- Chromium movel confirmou os cinco recortes de pessoas, popup, WhatsApp,
  visitas recentes e ausencia de overflow.
- Preview `6a722a11d10e8f0c5c342485` publicado no alias `pwa-offline`.

### Pendencias
- Preencher os telefones reais em `PROMOTORES!G2:G`.
- Validar o painel com o login supervisor e dados reais do cliente.
- Promover para producao somente depois da aprovacao da homologacao.

## [2026-08-04] - Sessao supervisor consistente em homologacao

### Alterado
- Respostas das rotas supervisor agora distinguem sessao invalida (`401`) de
  usuario autenticado sem papel supervisor (`403`).
- Ao receber `401` em uma chamada autenticada, o app encerra somente a sessao
  invalida e retorna ao login com uma explicacao objetiva.

### Adicionado
- Politica compartilhada de autorizacao das rotas supervisor.
- Evento interno para comunicar expiracao ou substituicao de sessao ao app.
- Tres testes para sessao ausente, promotor autenticado e supervisor valido.

### Corrigido
- Corrigida a mensagem intermitente `Acesso restrito ao supervisor` quando o
  perfil local ainda era supervisor, mas o token havia expirado ou sido
  invalidado por um novo login.
- O ultimo usuario passa a aparecer preenchido ao retornar ao login.

### Seguranca
- A regra de apenas uma sessao ativa por usuario foi preservada.
- A senha e removida do estado do formulario depois do login bem-sucedido.
- Rascunhos e filas locais nao sao apagados quando a sessao e encerrada.

### Validacao
- `npm.cmd test`: 47 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Chromium controlado com perfil supervisor e token invalido confirmou retorno
  ao login, remocao do token, usuario preenchido, senha vazia e ausencia da
  mensagem incorreta de permissao.
- Preview `6a721d18692cdc15d364884a` publicado no alias `pwa-offline`.

### Pendencias
- Repetir no preview o login do mesmo supervisor em dois aparelhos antes da
  promocao para producao.

## [2026-08-04] - Orientacao vertical das fotos em homologacao

### Alterado
- Novas fotos horizontais passam a ser giradas 90 graus no sentido horario
  antes da marca d'agua e da compressao.
- Fotos que ja chegam em formato retrato preservam sua orientacao.

### Adicionado
- Regra central de layout vertical com dimensoes de desenho independentes das
  dimensoes finais do canvas.
- Testes para imagem horizontal, imagem vertical e sequencia de transformacao
  do canvas.

### Corrigido
- Corrigido o salvamento de novas capturas em formato paisagem quando o padrao
  dos relatorios exige retrato.

### Seguranca
- Resolucao, limite de tamanho, qualidade, marca d'agua e contratos de envio
  nao foram alterados.
- Fotos ja processadas e visitas presentes na fila nao sao regravadas.

### Validacao
- `npm.cmd test`: 44 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Layout horizontal `4032 x 3024` validado com saida vertical `624 x 832`.
- Layout vertical `3024 x 4032` validado sem rotacao adicional.
- Preview `6a72149ece193f00d3302e83` publicado no alias `pwa-offline` com o
  bundle `index-BUNS3CZt.js` confirmado pela URL publica.

### Pendencias
- Validar uma nova captura real no Android e no iPhone antes de promover para
  producao.

## [2026-08-04] - Painel supervisor interativo em homologacao

### Alterado
- Os oito indicadores do painel supervisor passaram a atuar como filtros da
  lista de promotores; selecionar novamente o mesmo card limpa o recorte.
- O painel passou a exibir o indicador selecionado, sua regra, a quantidade de
  promotores no recorte e uma busca por nome, identificador, regiao ou loja.
- O nome visivel da etapa `Check-out` passou a ser `Finalizacao da Visita` e o
  item lateral foi abreviado para `Finalizacao`.

### Adicionado
- Politica testavel para restaurar a tela correta de acordo com o papel da
  sessao.
- Testes de filtros do painel, busca sem acentos e restauracao da navegacao.
- Estado vazio quando nenhum promotor corresponde ao indicador e a busca.

### Corrigido
- O card `Visitas Concluidas` agora mostra `completedVisits`, em vez de contar
  somente promotores cujo ultimo status era concluido.
- Uma sessao restaurada de supervisor volta diretamente para `Gestao de
  Equipe`, sem abrir incorretamente o painel operacional do promotor.
- O rotulo `Promotores Off Line` foi substituido por `Sem Atualizacao Recente`,
  refletindo a regra real de ausencia de atualizacao por 15 minutos.

### Seguranca
- Os filtros sao aplicados apenas aos dados autorizados retornados pelo backend.
- Identificadores tecnicos `CHECKOUT`, `checkOutTime`, `FOTO_CHECKOUT` e os
  contratos existentes com Make e Sheets foram preservados.
- Nenhuma credencial, permissao ou regra de autenticacao foi alterada.

### Validacao
- `npm.cmd test`: 41 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 15 Functions empacotados com sucesso.
- Chromium movel controlado confirmou oito cards, filtro de concluidas, busca
  por regiao, detalhe do promotor, restauracao da sessao e ausencia de overflow.
- Preview `6a72106362a54cb62aa86414` publicado no alias `pwa-offline`.

### Pendencias
- Validar os indicadores com o login supervisor e os dados reais do cliente.
- Promover para producao somente depois da aprovacao da homologacao.
- O build mantem o aviso conhecido de chunk JavaScript acima de `500 KB`.

## [2026-08-04] - PWA-4 em homologacao: liberacao segura apos envio offline

### Alterado
- A tentativa de sincronizacao passa a distinguir falha de rede de erro HTTP,
  autorizacao ou armazenamento local.
- Depois de uma falha de rede, a visita confirmada na fila volta para `Selecao
  de Unidade`, permitindo iniciar outra operacao.

### Adicionado
- Politica central de falha de sincronizacao com status, mensagem e decisao de
  liberar ou preservar a visita atual.
- Atualizacao imediata do indicador da fila quando a tentativa offline termina.
- Dois testes para garantir liberacao em falha de rede e bloqueio em erro HTTP.

### Corrigido
- Corrigido o estado em que `Failed to fetch` mantinha o promotor preso na tela
  de sincronizacao mesmo depois de a visita estar salva no IndexedDB.

### Seguranca
- O reset so acontece depois de `upsertQueuedVisit` e da atualizacao persistida
  do item da fila.
- Falha ao gravar localmente, `401` e demais respostas HTTP nao apagam nem
  liberam o rascunho atual.
- A fila continua isolada por proprietario e preserva o `visitId` idempotente.

### Validacao
- `npm.cmd test`: 35 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 14 Functions empacotados com sucesso.
- Preview `6a71f71882d36e00e8e15a60` publicado no alias `pwa-offline`.
- Chromium offline confirmou uma visita `pending` com proprietario, loja,
  payload e foto de check-out, seguida de retorno a selecao de unidade.
- Reabertura offline confirmou fila pendente e nova operacao disponivel.

### Pendencias
- Repetir duas visitas completas sem rede em um celular real.
- Recuperar a conexao e confirmar o envio integral das duas visitas antes de
  promover para producao.
- O build mantem o aviso conhecido de chunk JavaScript acima de `500 KB`.

## [2026-08-04] - PWA-2 em homologacao: cadastro operacional offline

### Alterado
- A carga inicial do promotor usa a rede como fonte principal e, somente em
  falha de conexao, consulta o cadastro operacional salvo no aparelho.
- O preview passa a usar o alias estavel `pwa-offline`, evitando perder sessao
  e cache a cada novo deploy de homologacao.

### Adicionado
- Cache de lojas e industrias isolado por `user.id`, com versao, proprietario,
  papel, data de gravacao e validade maxima de sete dias.
- Seis testes para chave por usuario, validade, rejeicao de dados indevidos,
  preservacao do cadastro, classificacao de falha e persistencia local.

### Corrigido
- Corrigida a tela `Erro de Conexao` depois que um promotor ja autenticado
  reabria o aplicativo sem internet.

### Seguranca
- O fallback e exclusivo de `FIELD_OPS` e rejeita cache de outro usuario,
  supervisor, data futura ou registro expirado.
- Respostas HTTP e erros de autorizacao nao usam dados locais como alternativa;
  um `401` continua exigindo nova autenticacao.
- Nenhuma senha ou token novo e armazenado no cache operacional.

### Validacao
- `npm.cmd test`: 33 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npx.cmd netlify build`: build e 14 Functions empacotados com sucesso.
- Preview `6a71f453aad1cc00807215bc` publicado no alias `pwa-offline`.
- Contexto Netlify `branch-deploy` confirmado com sessao, Google Sheets, Make
  V2 e modo `visit-v2`; smoke de login retornou `401` sem erro de configuracao.
- Chromium controlado confirmou app shell, sessao local, promotor e loja
  autorizada restaurados com rede bloqueada e sem tela de erro.

### Pendencias
- Repetir o ciclo online/offline com um promotor real no celular.
- Finalizacao de visita totalmente offline pertence a PWA-4 e ainda nao esta
  liberada.
- O build mantem o aviso conhecido de chunk JavaScript acima de `500 KB`.

## [2026-08-04] - PWA-1 em homologacao: app shell offline seguro

### Alterado
- O service worker descobre e armazena os arquivos JS e CSS versionados que o
  Vite referencia no HTML de cada deploy.
- O registro inclui o hash do bundle na URL do worker e ignora caches HTTP ao
  procurar atualizacoes.
- O manifesto passa a declarar identificador estavel e idioma `pt-BR`.

### Adicionado
- Cache separado por versao do bundle, mantendo simultaneamente os arquivos da
  versao ativa e de uma atualizacao em espera.
- Headers Netlify de revalidacao para `sw.js` e `manifest.webmanifest`.
- Quatro testes automatizados para ciclo seguro, rotas sensiveis, politica de
  assets e descoberta dos hashes do Vite.

### Corrigido
- Removido `skipWaiting()`, que poderia trocar o aplicativo durante uma visita.
- Corrigido o app shell incompleto, que nao incluia o JavaScript e CSS do build.
- Ampliada a exclusao de cache para cobrir tambem `/.netlify/functions/*`.
- A limpeza agora remove somente caches antigos do proprio Criativa.
- Corrigido o escopo Netlify de `APP_SESSION_SECRET` e
  `BACKEND_GOOGLE_SHEETS_ID`, que estavam disponiveis em producao, mas ausentes
  no primeiro deploy de homologacao.

### Seguranca
- Login, APIs, Functions e respostas operacionais permanecem sempre fora do
  cache do service worker.
- Atualizacoes usam caches imutaveis separados e so assumem depois que a versao
  anterior deixa de controlar telas abertas.
- O preview reutiliza os mesmos valores seguros de producao para sessao e ID da
  planilha, sem imprimir, regenerar ou colocar segredos no repositorio.

### Validacao
- `npm.cmd test`: 27 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido com sucesso.
- `npx.cmd netlify build`: build e 14 Functions empacotados com sucesso.
- Preview Netlify `6a71f05972b672208276f792` respondeu `200` para app shell,
  manifesto, service worker, CSS e JavaScript.
- Healthcheck do novo preview confirmou sessao, Google Sheets e Make V2
  configurados.
- Smoke test de login com credencial deliberadamente invalida retornou `401`
  por credencial, sem erro de configuracao do backend.
- Chromium controlado confirmou worker `activated`, tela carregada offline e
  sete recursos presentes no cache versionado.
- Simulacao de atualizacao confirmou worker atual em `active`, novo worker em
  `waiting` e caches separados.

### Pendencias
- Validar instalacao e reabertura offline em um Android real.
- Validar instalacao e reabertura offline em um iPhone real.
- Promover para producao somente depois desses dois testes.
- O build mantem o aviso conhecido de chunk JavaScript acima de `500 KB`.

## [2026-08-04] - PWA-0: metodologia segura e baseline offline

### Alterado
- O backlog e o checklist passam a dividir a evolucao instalavel/offline em
  subfases independentes, cada uma com gate de nao regressao.

### Adicionado
- `METODOLOGIA_PWA_OFFLINE.md` com invariantes, protocolo de entrega, matriz de
  testes, migracao aditiva, observabilidade, condicoes de parada e rollback.
- Baseline de referencia para preservar a versao funcional anterior ao trabalho
  offline.

### Corrigido
- Eliminado o risco de iniciar uma alteracao ampla de PWA sem criterios formais
  de aceite, recuperacao e compatibilidade com dados locais existentes.

### Seguranca
- Definido que APIs autenticadas, tokens e login nunca serao armazenados pelo
  cache HTTP do service worker.
- Definidas regras de isolamento por usuario, idempotencia, logs sanitizados e
  revalidacao obrigatoria no backend.

### Validacao
- `npm.cmd test`: 23 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido com sucesso.
- `npx.cmd netlify build`: build e empacotamento de 14 Functions concluidos.
- Tag `pwa-offline-baseline-2026-08-04` criada no commit funcional
  `dde4d53cd045e5197e541ea20b7b366ea8fc5611` e publicada no GitHub.
- Revisao documental confirmou ausencia de mudanca em arquivos de runtime.

### Pendencias
- Iniciar PWA-1 somente depois da conclusao formal de PWA-0.
- O build mantem o aviso conhecido de chunk JavaScript acima de `500 KB`.

## [2026-08-04] - Ajuste: reducao de 35% na resolucao das fotos

### Alterado
- O lado maior padrao das fotos passa de `1280 px` para `832 px`.
- Os fallbacks foram reduzidos proporcionalmente para `749`, `666`, `624`,
  `582` e `520 px`, preservando a proporcao original da captura.

### Adicionado
- Teste de regressao para garantir a reducao linear exata de 35% e os novos
  degraus de resolucao.

### Corrigido
- Reduzido o volume potencial de dados e armazenamento para aparelhos com
  cameras de alta resolucao, sem alterar o formato JPEG ou o carimbo.

### Seguranca
- O alvo de `100 KB` e o teto obrigatorio de `120 KB` continuam ativos.

### Validacao
- `npm.cmd test`: 23 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o aviso conhecido de chunk
  JavaScript acima de 500 KB.

### Pendencias
- Conferir legibilidade do carimbo e dos produtos em uma captura feita por
  iPhone e outra por aparelho Android.

## [2026-08-04] - Correcao: retorno imediato e painel de envios no cabecalho

### Alterado
- Depois que a visita e persistida e o background e aceito, o promotor retorna
  imediatamente para `Selecao de Unidade`, sem aguardar o upload das fotos.
- O reset da visita preserva usuario, industrias e lojas ja carregadas.
- O acompanhamento da fila passa de 15 para 5 segundos enquanto o aplicativo
  esta aberto, alem de atualizar ao recuperar foco ou conexao.

### Adicionado
- Icone de upload no cabecalho com contador de visitas pendentes.
- Modal de status com loja, ID da visita, fotos confirmadas, total, percentual,
  barra de progresso e eventual erro de sincronizacao.
- Botao para atualizar o status sob demanda sem reiniciar o envio.

### Corrigido
- Removida a navegacao incorreta para o painel de progresso depois de iniciar o
  envio em segundo plano.
- O promotor pode iniciar a selecao da proxima loja enquanto o servidor conclui
  a visita anterior.

### Seguranca
- O painel consulta apenas visitas da fila local pertencentes ao usuario atual.
- O percentual vem do manifesto seguro do backend e nao considera uma foto
  enviada ate existir confirmacao persistida do Drive.

### Validacao
- `npm.cmd test`: 23 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece somente o aviso conhecido de chunk
  JavaScript acima de 500 KB.

### Pendencias
- Validar em um aparelho real o retorno imediato com um envio grande em curso e
  conferir a progressao do indicador no cabecalho.

## [2026-08-04] - Correcao: pastas por industria, envio em segundo plano e nome do PDV

### Alterado
- O cenario Make V2 organiza fotos em `INDUSTRIA/DATA_DA_VISITA`, como no fluxo
  operacional anterior, e reutiliza pastas e arquivos existentes.
- Fachada e checkout sao arquivados em cada industria com evidencia na visita.
- A sincronizacao passa a ser iniciada por Netlify Background Function e deixa
  a interface livre depois que a visita completa foi salva no backend.
- A fila local consulta o status do backend e remove automaticamente visitas
  confirmadas como enviadas.

### Adicionado
- Funcao `visit-sync-background` com limite operacional de 100 lotes e duracao
  maxima gerenciada pelo runtime de background do Netlify.
- Contrato Make `2.1` com `PASTA_INDUSTRIA_NOME` e links das pastas por industria
  no fechamento agregado da visita.
- Teste do formato GViz usado pela planilha real.

### Corrigido
- O carimbo da foto e a visita deixam de usar `GRUPO_REDE` como nome do PDV.
  O leitor agora usa o rotulo real `NOME_LOJA`, preservando nomes como
  `EXTRABOM SUPERMERCADOS - JD AMERICA`.
- A primeira linha de promotores retornada pelo GViz deixa de ser descartada.
- Corrigidos tambem os mapeamentos de `REGIONAL_LOJA` e
  `ID_PROMOTOR_RESPONSAVEL`.

### Seguranca
- A funcao de background recebe somente o ID da visita ja persistida e exige a
  mesma autenticacao e regra de acesso do promotor ou supervisor.
- Base64, webhook e credenciais continuam fora da URL e do frontend.
- O cenario legado permanece ativo e nao foi alterado.

### Validacao
- Planilha real conferida: `GRUPO_REDE` na coluna B e `NOME_LOJA` na coluna C.
- Make real: criacao de industria/data, reutilizacao da data, segundo arquivo e
  reenvio idempotente aprovados.
- Preview Netlify `6a71daebf3d78a601bb1fe68`: healthcheck aprovado e rota
  de background respondeu HTTP 202.
- `npm.cmd test`: 23 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build` e `npx.cmd netlify build`: concluidos; permanece apenas o
  aviso conhecido de chunk JavaScript acima de 500 KB.

### Pendencias
- Remover manualmente a industria tecnica `_TESTE_ORGANIZACAO_V2` do Drive
  depois da conferencia visual da hierarquia. Ela nao participa da producao.

## [2026-08-03] - Etapa B concluida: envio integral de fotos

### Alterado
- A producao passa a usar `BACKEND_MAKE_SYNC_MODE=visit-v2` com webhook exclusivo.
- Cada foto e enviada em uma requisicao confirmada pelo Google Drive e a visita
  somente e finalizada depois de todas as confirmacoes.
- A aba `RELATORIO_VISITAS` permanece com uma linha por visita e agora usa
  `ID_VISITA` para criar ou atualizar o mesmo registro.

### Adicionado
- Cenario Make `Criativa Field Ops - Upload V2`, separado do cenario legado.
- Busca idempotente de pasta e arquivo antes do upload.
- Busca da visita na planilha antes de adicionar ou atualizar a linha.
- Manifesto persistente com IDs e links de cada arquivo confirmado.

### Corrigido
- Removida da operacao nova a limitacao que enviava somente a primeira foto de
  cada etapa.
- Reenvios da mesma foto deixam de gerar arquivos duplicados.
- Reenvios da finalizacao deixam de gerar linhas duplicadas na planilha.
- O painel supervisor exibe o total de promotores cadastrados no primeiro
  indicador, sem confundir cadastro com atividade nos ultimos 15 minutos.

### Seguranca
- O webhook V2 foi configurado somente nas variaveis protegidas do Netlify.
- O token administrativo do Make permanece criptografado localmente e ignorado
  pelo Git.
- O cenario legado foi preservado para rollback por variavel, sem edicao ou
  desativacao.

### Validacao
- Teste de contrato: 90 fotos preservadas, incluindo 30 imagens identicas.
- Upload real: HTTP 200 com `PHOTO_UPLOADED`, `fileId` e `folderId`.
- Reenvio real: o mesmo arquivo foi localizado e reutilizado em 4 operacoes.
- Planilha real: primeira finalizacao criou a linha 59 e a segunda atualizou a
  mesma linha pelo `ID_VISITA`; os 30 campos e acentos foram conferidos.
- A linha tecnica criada para validacao foi removida apos a conferencia.
- Preview Netlify `6a713a9188d577e6159d2cd4`: healthcheck com
  `makeV2=true` e `makeSyncMode=visit-v2`.
- `npm.cmd test`: 22 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk
  grande.

### Pendencias
- Remover manualmente do Drive as seis pastas `_TESTE_TECNICO_V2_*`; a conexao
  usada pela auditoria nao possui permissao para excluir arquivos criados pela
  conexao do Make. Elas nao participam do fluxo de producao.

## [2026-08-03] - Correcao emergencial: fotos completas e cadastro no supervisor

### Alterado
- O contrato Make V2 preserva todas as capturas na ordem registrada, inclusive
  quando duas fotos possuem conteudo identico.
- O primeiro indicador do painel supervisor passa a exibir promotores
  cadastrados, em vez de apresentar como "ativos" somente usuarios com visita
  atualizada nos ultimos 15 minutos.

### Adicionado
- Teste de regressao com 90 fotos de uma industria, incluindo 30 capturas
  identicas, garantindo IDs distintos e nenhuma perda por deduplicacao.

### Corrigido
- Removida a deduplicacao por conteudo que poderia descartar uma captura valida
  no envio individual V2.
- Corrigida a interpretacao incorreta de promotor cadastrado como promotor
  online no resumo supervisor.

### Seguranca
- O modo de producao permanece `legacy` ate o webhook V2 ser criado e validado
  no Make; ativar o contrato sem o cenario correspondente interromperia os
  envios existentes.
- Nenhuma credencial foi adicionada ao codigo.

### Validacao
- `npm.cmd test`: 22 testes aprovados, incluindo 90 fotos preservadas.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk
  grande.

### Pendencias
- Configurar e testar o cenario Make V2, definir
  `BACKEND_MAKE_WEBHOOK_V2_URL` e somente entao alterar
  `BACKEND_MAKE_SYNC_MODE` para `visit-v2`.

## [2026-08-03] - Correcao: dados reais do supervisor e diagnostico de fotos

### Alterado
- O painel supervisor passa a associar visitas por ID ou usuario e atualiza os
  dados automaticamente a cada 60 segundos.
- Contas com `ROLE=SUPERVISOR` deixam de ser contadas como promotores de campo.
- O horario de atualizacao do painel passa a considerar a visita mais recente.

### Adicionado
- Promotores historicos continuam visiveis quando possuem visitas, mesmo que o
  acesso provisorio tenha expirado ou sido removido do cadastro atual.
- Contagem unica de fotos no payload geral, nos fluxos por industria e nas
  devolucoes.
- Guia separado para token da API Make, Google OAuth e ativacao do webhook V2.
- Testes automatizados para associacao historica, exclusao de supervisores e
  contagem completa de fotos.

### Corrigido
- Quatorze visitas do antigo usuario provisorio deixam de ficar sem promotor na
  lista do supervisor.
- O detalhe da visita deixa de contar apenas as fotos do formato legado.

### Seguranca
- Nenhuma credencial real foi lida ou adicionada ao repositorio.
- O modo de sincronizacao permaneceu `legacy` porque o webhook V2 ainda nao esta
  configurado; a ativacao prematura bloquearia os envios atuais.
- O token Make deve ser armazenado em cofre de segredos ou gerenciador de
  senhas, nunca no Git, frontend ou planilha.

### Validacao
- Auditoria de 34 visitas reais: 30 enviadas, 3 com erro e 1 pendente; 14 eram
  do usuario provisorio historico.
- Auditoria de fotos: 96 referencias no formato geral, 607 nos fluxos por
  industria e nenhum manifesto V2, confirmando que o V2 nunca foi ativado.
- `npm.cmd test`: 21 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk
  grande.
- Deploy de preview `6a71248ce4aab4cb4506a9ae`: pagina, healthcheck e
  configuracao `200`; painel sem sessao `403`.
- Deploy de producao `6a7124cd2ac43ea1629ff1a5` realizado no Project ID
  `84267a1b-133d-44c9-b5e8-1a3182c19307` da equipe `Criativa`.

### Pendencias
- Criar e validar o cenario Make V2 antes de configurar
  `BACKEND_MAKE_WEBHOOK_V2_URL` e alterar o modo para `visit-v2`.
- Publicar o cliente OAuth Google usado pelo Make como `In production` e
  reautorizar a conexao uma vez para remover a expiracao de sete dias.

## [2026-08-03] - Implantacao: transferencia do Netlify para o cliente

### Alterado
- A propriedade do projeto Netlify foi transferida da equipe `Zylo` para a
  equipe `Criativa` (`philipe-almeida19`).
- A documentacao tecnica passou a registrar equipe, projeto, URL e Project ID
  oficiais de producao.

### Adicionado
- Inventario pre e pos-transferencia de configuracao e persistencia.
- Regra operacional para conferir equipe e Project ID antes de cada deploy.

### Corrigido
- A infraestrutura de producao deixou de depender da equipe pessoal de
  desenvolvimento, mantendo o projeto sob propriedade do cliente.

### Seguranca
- Os valores das oito variaveis de ambiente nao foram exibidos nem gravados no
  repositorio; somente os nomes foram conferidos.
- A transferencia manteve o mesmo Project ID, evitando copia manual de segredos
  e de dados operacionais.
- Nenhum login real foi usado nos smoke tests, preservando as sessoes ativas.

### Validacao
- Baseline antes da transferencia: pagina, healthcheck e configuracao `200`;
  rotas protegidas sem sessao `401`/`403`.
- `npm.cmd test`: 19 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk
  grande.
- Inventario preservado antes e depois: 8 variaveis, 1 cache, 11 sessoes, 33
  visitas e 33 uploads em Netlify Blobs.
- Deploy de preview na equipe `Criativa` `6a70d52fbde11d15bdac3fc0`: pagina,
  healthcheck e configuracao `200`; rotas protegidas `401`/`403`.
- Deploy de producao `6a70d565da2e2ccab6413a53`: Google Sheets, Make e segredo
  de sessao ativos; login inexistente retornou `401`.
- Producao confirmada na equipe `Criativa`, Project ID
  `84267a1b-133d-44c9-b5e8-1a3182c19307` e URL original preservada.

### Pendencias
- Nenhuma pendencia funcional ou de infraestrutura conhecida nesta
  transferencia.

## [2026-08-03] - Correcao: atualizacao de cadastros e perfis

### Alterado
- O cache cadastral do backend passou a ter validade de dois minutos, em vez de
  permanecer valido indefinidamente.
- A leitura do Google Sheets passou a solicitar uma resposta sem cache HTTP.

### Adicionado
- Registro interno de horario do cache, separado do horario exibido no app.
- Testes automatizados para cache valido, expirado, ausente, invalido e futuro.

### Corrigido
- Novos usuarios cadastrados na aba `PROMOTORES` passam a ser reconhecidos apos
  a renovacao automatica do cache.
- Alteracoes de `ROLE` passam a ser carregadas pelo backend sem exigir novo
  deploy ou mudanca manual da versao do cache.

### Seguranca
- Se o Google Sheets estiver temporariamente indisponivel, o ultimo cadastro
  operacional valido continua sendo usado.
- O perfil da sessao ativa nao e alterado silenciosamente; uma mudanca de
  `ROLE` entra em vigor no proximo login.

### Validacao
- Leitura real da aba `PROMOTORES`: 25 cadastros validos, dois supervisores e
  nenhum usuario duplicado.
- `npm.cmd test`: 19 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk
  grande.
- Deploy de preview `6a70d06ac92acc73f0490652`: pagina, healthcheck e
  configuracao responderam `200`; login inexistente retornou `401`.
- Deploy de producao `6a70d0adbde11deffdac411d`: Google Sheets, Make e segredo
  de sessao permaneceram configurados; rotas protegidas sem sessao retornaram
  `401`/`403`.
- O timestamp cadastral de producao mudou de `14:06` para `14:33`, confirmando
  a leitura da planilha e a gravacao do cache schema 4.

### Pendencias
- Nenhuma pendencia funcional conhecida nesta correcao.

## [2026-08-03] - Correcao: cadastro real de promotores e perfis

### Alterado
- O backend passou a ler primeiro a aba real `PROMOTORES` e manteve
  `CADASTRO_PROMOTORES` como fallback legado.
- O mapeamento de ID, nome, usuario, senha, regional e perfil agora usa os
  cabecalhos, sem depender rigidamente da ordem das colunas.
- O cache cadastral passou para o schema 3; se a leitura nova falhar, o cadastro
  operacional anterior continua sendo usado.

### Adicionado
- Coluna `ROLE` na aba `PROMOTORES`, com lista restrita a `FIELD_OPS` e
  `SUPERVISOR`.
- Testes automatizados para o formato atual, perfis, colunas reordenadas, linhas
  incompletas e compatibilidade com o nome antigo da aba.

### Corrigido
- Novos cadastros deixam de depender de um cache criado quando a aba ainda tinha
  outro nome.
- O cabecalho acentuado `USUÁRIO` nao pode mais ser interpretado como um login.

### Seguranca
- Nenhum ID, usuario, senha, regional ou perfil existente foi alterado.
- Cadastros sem `ROLE` continuam como `FIELD_OPS`, preservando as regras antigas
  de supervisor por regional e variavel segura.
- Nao foi realizado login com conta real durante os testes, evitando invalidar
  sessoes ativas pela regra de usuario unico.

### Validacao
- Leitura real da aba `PROMOTORES`: 24 cadastros validos, nenhum usuario
  duplicado e nenhuma linha incompleta.
- Verificacao da planilha apos a escrita: `ROLE` em `F1` e validacao de lista em
  `F2:F990`; demais celulas permaneceram inalteradas.
- `npm.cmd test`: 16 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk
  grande.
- `npx.cmd netlify functions:build --src netlify/functions`: todas as Functions
  compiladas com sucesso.
- Deploy de preview `6a70c9e3bbcb06348c7c84a4`: pagina e configuracao
  publica `200`, lojas sem sessao `401` e painel supervisor `403`.
- Deploy de producao `6a70ca572b15f2aa93b03275`: pagina, healthcheck e
  configuracao `200`; Google Sheets e Make permaneceram configurados.
- O timestamp cadastral de producao foi atualizado para `03/08/2026`,
  confirmando a reconstrucao do cache v3 pela aba real `PROMOTORES`.
- Tentativa de login com os textos do cabecalho `USUÁRIO`/`SENHA` retornou
  `401`, confirmando que o cabecalho nao e mais um cadastro.

### Pendencias
- Definir `ROLE` explicitamente nos supervisores permanentes. As linhas vazias
  permanecem como promotor por compatibilidade.

## [2026-07-28] - Correcao: padronizacao adaptativa das fotos

### Alterado
- O processamento de fotos passou a buscar a maior qualidade JPEG que atende ao
  alvo de 100 KB, em vez de depender apenas de uma porcentagem fixa.
- Fotos complexas agora reduzem progressivamente o lado maior de 1280 ate 800
  pixels somente quando a reducao de qualidade nao for suficiente.
- O arquivo original e lido por URL temporaria, reduzindo o pico de memoria em
  aparelhos com cameras de alta resolucao.

### Adicionado
- Teto tecnico de 120 KB por foto processada.
- Servico isolado de compressao de imagens e testes para seus limites.
- Medicao da amostra real do Drive e projecao para 8.000 fotos por dia no
  diagnostico tecnico.

### Corrigido
- Fotos detalhadas de aparelhos como iPhone nao podem mais chegar ao payload com
  200 a 250 KB apesar da qualidade JPEG configurada.
- A documentacao da Etapa B agora confirma upload individual das fotos e apenas
  uma linha agregada por visita na planilha.

### Seguranca
- Nenhuma credencial, URL de webhook ou regra de autenticacao foi alterada.
- O teto impede que uma foto excepcional aumente sem controle o payload local e
  o consumo da sincronizacao.

### Validacao
- `npm.cmd test`: 12 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk
  grande.
- Smoke test no Chrome com o modulo real: imagem simples em 10.639 bytes a
  1280x960 e imagem de estresse em 95.478 bytes a 800x600, ambas abaixo do teto.
- Deploy de preview `6a68204c06bf269602a4fd5d`: pagina e healthcheck `200`;
  rota de visitas protegida retornou `401`.
- Deploy de producao `6a682090cbecba85ef76e7c3`: pagina, healthcheck e
  configuracao publica `200`; Google Sheets e Make legado permaneceram
  configurados e a rota de visitas sem sessao retornou `401`.

### Pendencias
- Homologar visualmente fotos reais de iPhone e Android nos relatorios antes de
  avaliar qualquer reducao adicional.
- Ativar o contrato Make v2 somente depois do teste real de Drive, planilha,
  idempotencia e uma linha por visita.

## [2026-07-27] - Correcao: isolamento e limpeza da fila por usuario

### Alterado
- A fila local passou a identificar explicitamente o proprietario de cada visita.
- Contagem, popup, reenvio, atualizacao e remocao agora usam apenas a fila do
  usuario autenticado.
- Filas antigas sem `ownerId` usam o ID existente no payload da propria visita;
  itens sem dono identificavel nao sao exibidos a outro usuario.

### Adicionado
- Acao `Limpar minha fila` no popup e na tela de sincronizacao, com confirmacao.
- Regra compartilhada de autorizacao para visitas persistidas no backend.
- Testes automatizados para dois promotores, fila legada e acesso de supervisor.

### Corrigido
- Trocar de usuario no mesmo celular nao mostra nem reenvia a fila do usuario anterior.
- Consultas de fila iniciadas antes da troca de login nao podem reabrir o popup
  para o novo usuario.
- Limpar a fila de um usuario preserva as filas dos demais usuarios do aparelho.
- Promotores nao podem listar, consultar, alterar, sobrescrever ou reenviar
  visitas pertencentes a outro promotor no backend.

### Seguranca
- O backend valida propriedade da visita nas rotas de listagem, status, update,
  upload fracionado, sincronizacao e retry.
- Tentativas de usar um `visitId` de outro usuario retornam visita nao encontrada.
- Supervisores mantem acesso geral para acompanhamento e auditoria.
- Nenhum dado pendente foi apagado automaticamente durante a migracao.

### Validacao
- `npm.cmd test`: 10 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk grande.
- A compilacao isolada das Functions gerou todos os bundles, mas a CLI nao
  encerrou dentro do limite local.
- Deploy de preview `6a680a2469b5e71ea9269ed3`: pagina e healthcheck `200`;
  bundle confirmou o controle de limpeza e cinco rotas protegidas retornaram `401`.
- Deploy de producao `6a680aa2bc233b87dbe0ac61`: pagina e healthcheck `200`,
  Google Sheets e Make configurados e sincronizacao preservada em `legacy`.
- O build das Functions foi validado durante os dois deploys Netlify.

### Pendencias
- Validar em dois logins reais no mesmo celular depois da publicacao.
- A limpeza e local ao aparelho e ao usuario autenticado; registros preservados
  no backend nao sao apagados por essa acao.

## [2026-07-17] - Etapa B: contrato seguro para Drive e linha unica por visita

### Alterado
- O modelo da planilha foi consolidado para uma linha por visita, sem linha por foto.
- As abas vazias `FOTOS_VISITA` e `ANALISES_FOTO` foram renomeadas para
  `MANIFESTOS_VISITA` e `ANALISES_VISITA`, com cabecalhos de resumo por visita.
- Os campos adicionais de `RELATORIO_VISITAS` agora guardam industrias, estoque,
  trocas, contagens, pasta do Drive e status do upload de forma agregada.
- O frontend passou a continuar as chamadas de sincronizacao enquanto o backend
  confirma lotes de fotos, sem alterar o fluxo visual das etapas de campo.

### Adicionado
- Contrato Make v2 com um evento `PHOTO_UPLOAD` por foto e um unico evento
  `VISIT_FINALIZE` por visita.
- IDs deterministicos, nomes de arquivo com hash e manifesto persistente para
  permitir retry sem repetir fotos ja confirmadas.
- `BACKEND_MAKE_WEBHOOK_V2_URL`, isolada do webhook legado.
- Validacao estrita das respostas do Drive e do `UPSERT_BY_ID_VISITA`.
- `CONFIGURACAO_MAKE_ETAPA_B.md` com mapeamentos, respostas e rollback.
- Testes automatizados do contrato v2 e da regra de linha unica.

### Corrigido
- O novo fluxo nao considera mais uma resposta HTTP 200 antecipada como prova de
  que a foto chegou ao Drive.
- O fechamento v2 nao envia base64 e so ocorre depois da confirmacao de todas as fotos.
- Reenvios v2 ignoram fotos ja confirmadas no manifesto e atualizam a mesma linha.

### Seguranca
- O modo `visit-v2` exige um webhook exclusivo e nao reutiliza silenciosamente o legado.
- Producao permanece em `legacy` ate o cenario externo estar configurado e validado.
- Nenhum webhook, token, chave ou credencial foi adicionado ao repositorio ou frontend.

### Validacao
- `npm.cmd test`: 7 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido; permanece apenas o warning conhecido de chunk grande.
- `npx.cmd netlify functions:build --src netlify/functions`: Functions compiladas.
- Teste integrado local com duas industrias e oito fotos: progresso `3/8`, `6/8`
  e `8/8`, oito confirmacoes de foto e exatamente um fechamento.
- Retry apos o sucesso nao emitiu novos eventos, confirmando idempotencia local.
- Cabecalhos das tres abas alteradas foram relidos depois da gravacao.
- Deploy de preview `6a5a23207b3bd562858a378a`: pagina e healthcheck `200`,
  com modo `legacy` e webhook v2 desativado.
- Deploy de producao `6a5a23754840b269b602867f`: pagina e healthcheck `200`.
- Producao confirmou Google Sheets e Make legado configurados,
  `BACKEND_MAKE_SYNC_MODE=legacy` e `makeV2=false`.
- Endpoint de retry em producao rejeitou requisicao sem sessao com `401`.

### Pendencias
- Configurar o novo cenario no Make e posicionar `Webhook response` depois do Drive/Sheets.
- Executar uma visita controlada contra o Google Drive real e comprovar arquivos abrindo.
- Comprovar exatamente uma linha por `ID_VISITA` e um retry sem duplicacao no ambiente real.
- Somente depois dessas validacoes ativar `BACKEND_MAKE_SYNC_MODE=visit-v2`.
- Linhas historicas duplicadas nao foram consolidadas para evitar perda de dados sem
  uma regra de reconciliacao aprovada.

## [2026-07-16] - Etapa A: payload grande e estrutura de relatorios

### Alterado
- Visitas acima de 4 MB passaram a ser persistidas em fragmentos de ate 1,5 MB.
- A sincronizacao passou a usar a visita ja salva no backend, eliminando o segundo envio integral do navegador.
- O payload de relatorio passou a incluir ID por visita/industria, contagens de fotos e estados de analise, revisao e relatorio.
- A identidade salva em novos uploads passa a ser obtida da sessao autenticada, e nao do corpo enviado pelo navegador.

### Adicionado
- Endpoint autenticado `/api/visits/upload` para receber e remontar visitas grandes.
- Verificacao SHA-256 do payload reconstruido antes da persistencia.
- Testes automatizados de divisao UTF-8 e remontagem de payload.
- `DIAGNOSTICO_ENVIO_FOTOS.md` com matriz de testes, causa comprovada e limites operacionais.
- Abas `FOTOS_VISITA`, `ANALISES_FOTO` e `RELATORIOS_INDUSTRIA` na planilha Sistema Criativa.
- Novos campos de referencia na aba `INDUSTRIAS` e de resumo na aba `RELATORIO_VISITAS`.

### Corrigido
- Payloads proximos ou superiores a 6 MB deixam de depender de uma unica requisicao Netlify.
- Visitas com 20 ou 30 fotos deixam de falhar antes de chegar ao backend.
- Uploads grandes corrompidos ou incompletos passam a ser rejeitados antes de salvar a visita.

### Seguranca
- Fragmentos ficam isolados pelo ID do usuario autenticado.
- Upload, finalizacao e retry continuam exigindo sessao valida.
- IDs, quantidade de fragmentos e limite total recebem validacao no backend.
- Nenhum segredo ou webhook foi movido para o frontend.

### Validacao
- Limite publicado reproduzido com corpos de 1 MB, 4 MB, 5 MB, 5,8 MB, 6 MB, 6,2 MB e 7 MB.
- `npm.cmd test`: 3 testes aprovados.
- `npm.cmd run lint`: concluido sem erros.
- `npm.cmd run build`: concluido, mantendo apenas o warning conhecido de chunk grande do Vite.
- Netlify Functions compiladas com sucesso usando `npx.cmd netlify functions:build --src netlify/functions`.
- Teste integrado local com 20 fotos: 6.654.940 bytes, 5 fragmentos e integridade confirmada.
- Teste integrado local com 30 fotos: 9.982.290 bytes, 7 fragmentos e integridade confirmada.
- Deploy de preview `6a592566b5288eca18a7ec54`: pagina e healthcheck retornaram `200`.
- Novo endpoint no preview retornou `401` para fragmento de 1,5 MB sem autenticacao, conforme esperado.
- Deploy de producao `6a59264eee20c2c93be59837` concluido com sucesso.
- Producao validada com pagina `200`, healthcheck `ok=true`, Google Sheets, Make e segredo de sessao configurados.
- Bundle de producao confirmado com a nova rota fracionada e verificacao SHA-256.
- Novo endpoint em producao rejeitou corretamente um fragmento de 1,5 MB sem autenticacao com `401`.
- Novas abas e cabecalhos da planilha relidos apos a gravacao e confirmados.

### Pendencias
- Etapa B: adaptar o Make para enviar cada foto individualmente e gravar `FOTOS_VISITA`.
- Etapa B: preencher `LINK_FOTO_CHECKIN` com a URL retornada pelo Google Drive.
- O Make atual ainda processa somente uma foto principal por etapa; as demais ficam preservadas no backend.
- Os acessos provisorios continuam configurados, mas o healthcheck indica zero acessos validos na data desta entrega; criar ou renovar somente quando houver novo teste autorizado.

## [2026-07-14] - Analise: automacao de relatorios por industria

### Alterado
- Nenhuma funcionalidade, integracao ou dado de producao foi alterado.
- O fluxo de relatorios foi redesenhado a partir da planilha real e do book `VENEZA 70.pdf`.

### Adicionado
- `PROPOSTA_AUTOMACAO_RELATORIOS.md` com diagnostico, modelo de dados, fluxo de IA, revisao humana e geracao automatica de PDF.
- Proposta de manter `RELATORIO_VISITAS` como indice e registrar cada foto e analise em estruturas proprias.

### Corrigido
- Documentado que a IA atual analisa somente a primeira foto de `Depois` e nao usa a referencia cadastrada em `INDUSTRIAS`.
- Documentado que colunas de foto unica nao representam corretamente o limite de ate 30 fotos por etapa.

### Seguranca
- A consulta da planilha foi somente leitura e limitada aos cabecalhos e cinco linhas de amostra.
- Nenhuma credencial, webhook, permissao do Drive ou variavel de ambiente foi alterada.

### Validacao
- Planilha `Sistema Criativa`, aba `RELATORIO_VISITAS`, faixa `A1:AD6`, inspecionada em modo somente leitura.
- Planilha `Sistema Criativa`, aba `INDUSTRIAS`, faixa `A1:Z10`, inspecionada em modo somente leitura.
- As 26 paginas de `VENEZA 70.pdf` foram analisadas para mapear a estrutura do book atual.
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- `git diff --check` concluido sem erros de whitespace; houve apenas o aviso de conversao LF/CRLF do Git no Windows.
- Nenhum deploy de producao foi realizado, pois esta entrega e exclusivamente de arquitetura e documentacao.

### Pendencias
- Aprovar a arquitetura proposta antes de criar abas, alterar o Make, modificar a IA ou gerar o primeiro book automatico.
- Obter catalogos e regras de compliance versionados; o site institucional nao deve ser a unica referencia da IA.

## [2026-07-14] - Correcao: nome completo da loja no carimbo

### Alterado
- O cadastro de lojas deixou de depender exclusivamente da coluna fixa `c[1]`.
- A coluna do nome completo passou a ser localizada pelo cabecalho da aba `CADASTRO_LOJAS`.

### Adicionado
- Reconhecimento de cabecalhos como `NOME_LOJA`, `NOME_DA_LOJA`, `NOME_DO_PDV`, `NOME_PDV`, `PDV` e `LOJA`.
- Fallback para os indices antigos quando a planilha nao tiver cabecalho reconhecido.

### Corrigido
- O carimbo das fotos deixa de usar somente o nome da rede, como `PERIM`, quando a planilha possui o nome completo do PDV, como `Itapoa Supermercado - Mata da Praia`.

### Seguranca
- Nenhuma credencial, webhook ou chave foi alterada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify de producao `6a5635b920e1e2af2f1a9587` concluido com sucesso.
- `/api/health` validado em producao com `ok=true` e integracoes Google Sheets/Make configuradas.

### Pendencias
- Confirmar no aparelho uma nova foto apos a atualizacao do cadastro.

## [2026-07-14] - Correcao: fotos de devolucoes por empresa

### Alterado
- Fotos de `Trocas/Avarias` passaram a manter um indice explicito por industria selecionada.

### Adicionado
- Compatibilidade com o formato anterior de fotos dentro de `industryExecutions`.

### Corrigido
- Alternar entre duas ou mais empresas nao remove mais as fotos registradas na empresa anterior.
- A validacao de devolucoes continua baseada na resposta e nas fotos da empresa correspondente.

### Seguranca
- Nenhuma credencial, webhook ou chave foi alterada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify de producao `6a56203d7b3fd2489830eb02` concluido com sucesso.
- Producao validada com pagina `200` e `/api/health` com `ok=true`.

### Pendencias
- O erro `400 Invalid Value` do Make depende da configuracao do modulo Google Drive e sera corrigido no cenario, conforme orientacao registrada na entrega.

## [2026-07-12] - Correcao: continuidade da visita e limite de 30 fotos

### Alterado
- Rascunho completo da visita, incluindo fotos, migrado de `localStorage` para `IndexedDB`.
- Fila offline de sincronizacao migrada para `IndexedDB`, com migracao automatica de filas antigas.
- Limite de fotos centralizado em 30 para `Antes`, `Estoque`, `Depois` e `Trocas/Avarias`.
- Manuais e checklist atualizados com o funcionamento real da continuidade offline.

### Adicionado
- Persistencia sequencial do rascunho para evitar que gravacoes concorrentes restaurem uma versao antiga.
- Solicitacao de armazenamento persistente ao navegador quando a plataforma oferece esse recurso.
- Vinculo do rascunho ao ID do usuario que iniciou a visita.
- Aviso operacional caso o aparelho nao consiga salvar o progresso local.

### Corrigido
- `Trocas/Avarias` deixou de bloquear novas fotos ao atingir 10 e agora respeita o limite esperado de 30.
- Bloquear a tela, fechar a PWA, sair da conta ou expirar a sessao nao apaga mais uma visita em andamento.
- Apos nova autenticacao do mesmo usuario, o app retoma a etapa exata salva.
- Um login de outro usuario no mesmo aparelho nao herda o rascunho anterior.
- Fotos e payloads grandes deixaram de depender do limite reduzido do `localStorage`.

### Seguranca
- A expiracao de sessao continua exigindo nova autenticacao; somente o rascunho local e preservado.
- O rascunho fica associado ao usuario original para evitar continuidade por outra conta.
- Nenhuma credencial, webhook ou chave foi alterada ou exposta.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- `npx.cmd netlify status` confirmou autenticacao e vinculo ao projeto `criativa-field-ops-574`.
- Deploy de previa `6a545386fd98e0dae3e31f5b` validado com pagina `200`, healthcheck `ok=true` e bundle contendo as stores novas.
- Deploy Netlify de producao `6a5453e16508f4daeeb94ded` concluido com sucesso.
- Producao validada com pagina `200`, manifest PWA `200`, `/api/health` com `ok=true` e bundle correto.
- Busca estatica confirmou que todas as etapas usam `MAX_PHOTOS_PER_SECTION = 30` e nao restou limite de 10 em `Trocas/Avarias`.

### Pendencias
- Validar em celular real a restauracao apos capturar varias fotos, bloquear a tela e encerrar completamente a PWA.
- O armazenamento remoto dedicado das fotos continua como evolucao futura; o ajuste atual protege o rascunho e a fila no aparelho.

## [2026-07-02] - Ajuste: compressao fina das fotos

### Alterado
- Qualidade JPEG das fotos reduzida de `0.68` para `0.62`, mantendo resolucao maxima em `1280px`.

### Adicionado
- Nada.

### Corrigido
- Reduzido levemente o peso das fotos sem alterar carimbo, formato ou fluxo de envio.

### Seguranca
- Nenhuma credencial, webhook ou chave foi alterada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify producao `6a46d0e3b3ae3e2613078aeb` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`.

### Pendencias
- Validar manualmente uma foto nova no aparelho para confirmar peso e legibilidade.

## [2026-07-02] - Ajuste: padrao de fotos e carimbo visual

### Alterado
- As fotos capturadas pelo app passam por processamento unico antes de serem salvas/enviadas.
- Resolucao padrao definida para lado maior de `1280px`, mantendo proporcao original.
- Qualidade JPEG padronizada em `0.68`, equilibrando relatorio visual e reducao de consumo de dados.
- Todas as fotos processadas passam a receber carimbo visual com data/hora de Brasilia e nome da loja atual.
- O carimbo usa texto branco com sombra, inspirado na referencia enviada, sem bloquear a area central da imagem.

### Adicionado
- Funcoes internas para processar foto, aplicar carimbo e quebrar texto longo da loja em ate 3 linhas.
- Tratamento de erro caso o navegador nao consiga ler ou processar a foto.

### Corrigido
- Removida duplicacao de processamento especifica de `Estoque`, que agora usa o mesmo padrao das demais etapas.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O processamento acontece no navegador antes do envio ao backend/Make.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Link Drive informado foi testado: a URL de download direto responde `Content-Type: image/jpeg`, mas a visualizacao `/view` pode exigir login/permissao no Drive.
- Deploy Netlify producao `6a46b7f8913e078c11f755bc` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`.

### Pendencias
- Confirmar no Make/Google Drive se os links gravados na planilha devem usar formato direto de download/visualizacao publica para evitar tela de login.
- Validar manualmente foto nova no aparelho, conferindo carimbo, peso e legibilidade para relatorio.

## [2026-07-02] - Correcao: estoque independente e popup de reenvio

### Alterado
- A etapa `Estoque` deixou de alterar a empresa ativa do fluxo principal (`Antes`, `Depois`, `Trocas`).
- Registros de estoque passam a usar uma selecao propria de empresa, independente da industria em execucao no fluxo principal.
- Estoque deixou de criar/travar fluxo obrigatorio de industria quando a empresa ainda nao foi aberta em `Antes`.
- O popup de envios pendentes agora exibe o botao `Depois` somente depois de uma tentativa de sincronizacao falhar.

### Adicionado
- Estado local separado para a empresa selecionada em `Estoque`.
- Conclusao visual de `Estoque` baseada em qualquer quantidade/foto de estoque salva, sem depender da empresa ativa em `Antes`.

### Corrigido
- Corrigido caso em que preencher `Estoque` de outra industria fazia o app aparentar perder a validacao de `Antes`.
- Corrigido comportamento do popup que permitia adiar antes de tentar sincronizar.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- A sincronizacao continua usando os endpoints autenticados existentes.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify producao `6a46ad3d6425aca6a79992e5` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`.

### Pendencias
- Validar manualmente: salvar `Antes`, registrar `Estoque` de outra industria e confirmar que `Antes` permanece concluido sem exigir fluxo da industria de estoque.

## [2026-07-02] - Ajuste: fila pendente e reset da sincronizacao

### Alterado
- A tela final de sincronizacao agora reseta estado visual sempre que for acessada, evitando manter `Sucesso` de uma operacao anterior.
- Ao abrir o app com envios pendentes na fila local, o sistema exibe um popup perguntando se deseja sincronizar agora ou deixar para depois.
- O popup de fila pendente mostra uma barra de carregamento durante o envio.
- O botao `Depois` fica disponivel desde o inicio do popup para permitir continuar sem internet.
- Se o reenvio falhar, o popup mostra a mensagem de erro e deixa apenas a opcao `Depois`.

### Adicionado
- Sincronizacao da fila local diretamente pelo popup de abertura do app.
- Evento local para atualizar o contador da fila quando a sincronizacao for feita fora da tela final.

### Corrigido
- Corrigido estado visual antigo de sucesso aparecendo ao entrar novamente na tela de sincronizacao.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O popup reutiliza os endpoints autenticados existentes.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify producao `6a46a37b081dcb790a972f53` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`.

### Pendencias
- Validar manualmente em aparelho com uma visita pendente na fila local.

## [2026-07-02] - Correcao: persistencia da validacao entre etapas

### Alterado
- Os cards de `Antes`, `Estoque` e `Depois` passaram a considerar evidencia real da etapa, como foto salva, alem da flag interna de tarefa.
- Ao capturar foto de uma etapa de industria, o app agora marca a tarefa correspondente junto com a foto e recalcula o status da industria.
- O salvamento de `Antes` e `Depois` passou a usar atualizacao funcional para nao sobrescrever flags recentes.

### Adicionado
- Flags derivadas de conclusao para a industria selecionada, reduzindo dependencia de estado intermediario defasado.

### Corrigido
- Corrigido caso em que finalizar `Depois` podia remover a marcacao verde de `Antes`, mesmo com `Antes` ja completo.
- Reduzida a chance de perda visual de validacao ao alternar entre etapas ou receber atualizacoes assincronas de foto/IA.

### Seguranca
- Nenhuma credencial, webhook ou regra sensivel foi alterada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify producao `6a46a1e3c3dd653bc4289541` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`.

### Pendencias
- Validar manualmente no aparelho: salvar `Antes`, salvar `Depois` e confirmar que a marcacao verde de `Antes` permanece.

## [2026-07-02] - Ajuste: cabecalho responsivo

### Alterado
- O cabecalho do app passou a limitar e truncar o nome do promotor/supervisor para evitar vazamento fora do layout.
- Os botoes de atualizar e sair ficaram mais compactos em telas pequenas, mantendo os icones visiveis.

### Adicionado
- Classes responsivas de largura minima, truncamento e reducao de texto no cabecalho.

### Corrigido
- Corrigido overflow visual do nome do promotor no topo do app.

### Seguranca
- Nenhuma credencial, webhook ou regra sensivel foi alterada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify producao `6a46a108514d8e1dc0b6749f` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`.

### Pendencias
- Validar visualmente em aparelho com nome longo de promotor/supervisor.

## [2026-07-02] - Ajustes: Trocas, checkout e sincronizacao

### Alterado
- O card de `Trocas` no progresso da visita passou a usar a regra real de conclusao das empresas abertas, evitando perder a marcacao verde quando o fluxo ja esta completo.
- A tela de `Finalizar Visita` deixou de exibir o horario de check-in para o promotor.
- O indicador do painel principal passou a mostrar apenas `Check-in realizado`, sem horario.
- A tela de `Sincronizar Agora` deixou de exibir o log de auditoria tecnico e passou a mostrar apenas uma barra simples de progresso.
- A mensagem de erro da Make para o promotor ficou operacional, informando que a visita foi salva para reenvio.

### Adicionado
- Tratamento de mensagem para falha `Make retornou HTTP 500: Scenario failed to initialize`, orientando verificacao do cenario ativo/conexoes da Make.

### Corrigido
- Corrigida divergencia visual em que `Trocas` podia aparecer pendente mesmo com o fluxo completo.
- Removida exposicao de horario de check-in no fluxo visivel ao promotor.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O erro da Make continua sendo tratado sem expor URL sensivel no frontend.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy Netlify producao `6a4692ba67c58fbd1bfe4983` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`.

### Pendencias
- Corrigir no Make.com o erro externo `Scenario failed to initialize`, verificando se o webhook esta associado a cenario ativo e se as conexoes/modulos inicializam corretamente.

## [2026-07-02] - Correcao: sincronizacao multiindustria com Make

### Alterado
- A sincronizacao com a Make passou a enviar uma chamada por industria quando a visita tem multiplos fluxos.
- O payload enviado em cada chamada voltou a ser simples, sem array `RELATORIO_VISITAS_LINHAS`.
- As rotas de sincronizacao deixaram de retornar `HTTP 502` para falhas controladas da Make; agora retornam o status da visita com `syncStatus=erro` para o app exibir a causa real e manter reenvio.

### Adicionado
- Transformador `buildTransformedPayloads` para separar a visita em payloads compativeis por industria.
- Metadados `LINHA_INDUSTRIA_INDICE` e `LINHA_INDUSTRIA_TOTAL` no payload enviado.
- Mensagem de erro com o HTTP real retornado pela Make, por exemplo `Make retornou HTTP 500`.

### Corrigido
- Corrigida a exibicao generica de `HTTP 502` no app quando a Make recusa a execucao.
- Reduzido o tamanho e a complexidade de cada chamada enviada ao webhook.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O webhook continua sendo chamado apenas pelo backend.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Retry em producao da visita `VISIT-C9EF2B7B` executado apos o deploy inicial: a Make ainda retornou `Scenario failed to initialize`.
- Deploy Netlify producao `6a466555d65e444d655d6206` concluido com sucesso.
- `/api/health` em producao retornou `ok=true`, com Google Sheets, Make e segredo de sessao configurados.
- Retry em producao da visita `VISIT-C9EF2B7B` retornou HTTP `200` controlado com `syncStatus=erro` e `syncError=Make retornou HTTP 500: Scenario failed to initialize.`.

### Pendencias
- Verificar no Make.com se o webhook esta associado a um cenario ativo e se alguma conexao/modulo do cenario precisa ser reautenticado.
- Reenviar a visita `VISIT-C9EF2B7B` depois da correcao do cenario Make para confirmar aceite final.

## [2026-07-02] - Correcao: conclusao real de multiplas industrias

### Alterado
- A regra de conclusao do fluxo por industria passou a considerar evidencias reais: foto de `Antes`, foto de `Depois` e resposta/foto de `Trocas`.
- O salvamento final de `Trocas` passou a recalcular o status completo de todas as industrias abertas.

### Adicionado
- Validacao de foto obrigatoria quando `Trocas` for respondido como `Sim`.

### Corrigido
- Corrigido caso em que a visita com duas industrias podia aparentar finalizar apenas uma industria no final do fluxo.
- Reduzida dependencia de flags intermediarias que podiam ficar inconsistentes durante troca rapida entre empresas.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- A sincronizacao continua bloqueada ate todos os fluxos ativos estarem completos.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Validar em celular real o fluxo com duas industrias completas na mesma visita.

## [2026-07-02] - Ajuste: retomada de fluxo e sessao unica

### Alterado
- O dashboard passou a listar as empresas iniciadas na visita em vez de exibir apenas `Empresa atual`.
- O app passou a restaurar o usuario salvo da sessao local quando reaberto.
- O login passou a manter o ultimo usuario preenchido sem armazenar senha.
- A autenticacao do backend passou a validar uma sessao ativa unica por usuario.

### Adicionado
- `sessionId` no token de sessao do backend.
- Registro de sessao ativa por usuario no armazenamento seguro do backend.

### Corrigido
- As etapas `Antes` e `Depois` passaram a marcar a empresa como concluida na primeira confirmacao de salvar.
- Se o app fechar durante a visita, o estado local continua sendo retomado ao abrir novamente enquanto a sessao for valida.
- Um novo login com o mesmo usuario invalida o token anterior.

### Seguranca
- Nenhuma senha e salva no navegador.
- Apenas o ultimo nome de usuario fica preservado para facilitar novo acesso.
- O backend bloqueia tokens antigos quando a mesma conta faz novo login.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Usuarios que estavam com sessao antiga antes deste deploy podem precisar entrar novamente.

## [2026-07-02] - Ajuste: Trocas exige resposta de todas as empresas

### Alterado
- A tela `Trocas` agora so permite salvar e continuar quando todas as empresas abertas em `Antes` tiverem resposta registrada.

### Adicionado
- Aviso visual com a lista das empresas que ainda nao responderam `Sim` ou `Nao`.

### Corrigido
- Evitado o salvamento parcial de `Trocas` com apenas uma empresa respondida.
- Ao concluir, o sistema marca `Trocas` em todas as empresas abertas e segue para o dashboard.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O backend continua recebendo o fechamento apenas quando a visita esta de fato completa.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Validar no celular se a mensagem de pendentes fica clara quando houver muitas empresas abertas.

## [2026-07-02] - Ajuste: Trocas lista empresas abertas em Antes

### Alterado
- A tela `Trocas` passou a exibir as empresas que abriram fluxo em `Antes`.
- A resposta `sim/não` agora e aplicada a empresa escolhida na lista da propria tela.

### Adicionado
- Lista visual de empresas abertas em `Antes` dentro da tela `Trocas`.

### Corrigido
- `Trocas` nao depende mais da ultima empresa global selecionada.
- O usuario consegue registrar trocas por empresa, seguindo o mesmo padrao de `Depois`.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O backend continua recebendo apenas dados de empresas realmente abertas.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Validar no celular se a leitura da lista de empresas em `Trocas` fica clara com muitas empresas abertas.

## [2026-07-02] - Ajuste: Depois lista empresas abertas em Antes

### Alterado
- A tela `Depois` passou a exibir apenas as empresas que abriram fluxo em `Antes`.
- O anexo de fotos em `Depois` agora depende da empresa escolhida nessa lista.

### Adicionado
- Lista visual de empresas abertas em `Antes` dentro da tela `Depois`.

### Corrigido
- `Depois` nao depende mais apenas do ultimo valor global de industria selecionada.
- O usuario agora escolhe explicitamente qual empresa deseja finalizar em `Depois`.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O backend continua recebendo apenas execucoes vinculadas a empresas realmente abertas.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Validar em aparelho real se a lista de empresas em `Depois` fica suficientemente clara quando houver muitas empresas abertas.

## [2026-07-02] - Ajuste: botao de voltar nas telas do fluxo

### Alterado
- As telas internas do fluxo passaram a exibir um botao de voltar no estilo do app.
- O botao foi inserido nas etapas de `Check-in`, `Fachada`, `Antes`, `Estoque`, `Depois`, `Trocas`, `Check-out` e `Sincronizacao`.

### Adicionado
- Componente de retorno visual padronizado com seta e estilo discreto do cliente.

### Corrigido
- O usuario agora consegue retornar com mais facilidade entre as telas do fluxo sem depender apenas do menu lateral.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- A navegacao de retorno respeita os destinos internos do fluxo, sem criar atalhos novos de permissao.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Validar no celular se a posicao do botao ficou ergonomica em telas menores.

## [2026-07-02] - Ajuste: estoque com selecao autonoma de empresa

### Alterado
- A etapa `Estoque` passou a permitir selecao de empresa dentro da propria tela, no mesmo padrao das demais etapas.
- O anexo de foto do estoque foi movido para um bloco inferior, igual ao comportamento de `Antes` e `Depois`.

### Adicionado
- Selecionador de empresa dentro de `Estoque`.
- Bloco de anexo de foto abaixo do registro de quantidade.

### Corrigido
- O estoque nao fica mais preso a uma unica empresa vinda do `Antes`.
- O usuario consegue alternar a empresa diretamente no estoque sem depender do fluxo anterior.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O backend continua aceitando apenas dados persistidos por execucao real.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Validar no celular se o bloco de foto do estoque ficou no ponto esperado pelo time de campo.

## [2026-07-02] - Ajuste: trava somente para empresas com fotos

### Alterado
- A trava de check-out passou a considerar apenas empresas que realmente possuem fotos em alguma etapa da execução.
- A simples seleção de uma empresa nao cria mais um fluxo pendente.

### Adicionado
- Remocao automatica de execucoes vazias, sem fotos, ao desfazer a captura.
- Filtro no backend para gerar linhas de relatorio somente para empresas com fotos registradas.

### Corrigido
- Escolher uma empresa por engano, sem tirar foto, nao bloqueia mais o fechamento da visita.
- Apagar todas as fotos de uma empresa remove essa execucao do bloqueio.

### Seguranca
- Nenhuma credencial, webhook ou chave foi exposta.
- O backend continua filtrando o que vai para o relatorio, sem confiar em selecao vazia do frontend.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.

### Pendencias
- Validar no celular se o fluxo apagado desaparece imediatamente da trava do check-out.
- Confirmar no relatorio da Make que execucoes sem fotos deixam de gerar linha.

## [2026-07-02] - Correcao: sessao expirada exibida como sem conexao

### Alterado
- O carregamento inicial passou a diferenciar erro de sessao expirada de erro real de conexao.

### Adicionado
- Nenhum arquivo novo nesta etapa.

### Corrigido
- Quando havia usuario salvo no navegador/PWA, mas o token local estava expirado, o app mostrava mensagem generica de conexao.
- Agora, nesses casos, a sessao local e limpa e o usuario volta para a tela de login.

### Seguranca
- Nenhuma credencial, token ou webhook foi exposto.
- A correcao remove sessoes expiradas do navegador em vez de tentar reutiliza-las.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- URL de producao respondeu `200`.
- `/api/health` retornou `ok=true`.
- `/api/config` retornou industrias e timestamp corretamente.

### Pendencias
- Se o celular ainda mostrar tela antiga, limpar cache/fechar e abrir novamente a PWA para receber o novo bundle.

## [2026-07-01] - Ajuste: multiplas industrias por visita

### Alterado
- A visita de campo passou a aceitar varios fluxos de industria/empresa dentro do mesmo check-in.
- As etapas `Antes`, `Estoque`, `Depois` e `Trocas` passaram a salvar fotos, tarefas, estoque, IA e resposta de trocas por industria selecionada.
- O check-out passou a ser liberado somente quando todas as industrias abertas tiverem `Antes`, `Depois` e `Trocas` concluidos.
- O dashboard passou a exibir resumo de industrias abertas, concluidas e pendentes sem alterar a estrutura visual principal.
- O payload enviado ao backend/Make passou a incluir `RELATORIO_VISITAS_LINHAS`, com uma linha por industria, mantendo campos antigos no topo por compatibilidade.

### Adicionado
- Modelo `IndustryExecution` no estado da visita.
- Campo `industryExecutions` para armazenar os fluxos por industria dentro da mesma visita.
- Trava de seguranca na tela de check-out e na sincronizacao para impedir envio com fluxo de industria pendente.

### Corrigido
- Evitada mistura de fotos, quantidades de estoque, resposta de trocas e resultado de IA entre industrias diferentes.
- Preservada compatibilidade com visitas antigas em andamento que ainda nao possuem `industryExecutions`.

### Seguranca
- Nenhuma credencial, webhook, chave ou regra sensivel foi exposta no frontend.
- A sincronizacao continua passando pelo backend seguro antes de acionar integrações externas.
- A regra de fechamento impede registro parcial de visita com empresas abertas.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande do Vite.
- Deploy de producao `6a459a8c0ab5e9665cbbca2d` concluido com sucesso.
- Producao respondeu `200` na URL principal.
- `/api/health` retornou `ok=true`, com Google Sheets, Make e segredo de sessao configurados.

### Pendencias
- Validar em aparelho real o fluxo com duas industrias na mesma loja.
- Ajustar o cenario Make/planilha para consumir `RELATORIO_VISITAS_LINHAS` e inserir uma linha por industria na aba `RELATORIO_VISITAS`.

## [2026-06-28] - Ajuste: payload para RELATORIO_VISITAS

### Alterado
- O payload enviado para a Make passou a incluir aliases com os nomes exatos das colunas da aba `RELATORIO_VISITAS`.
- A resposta da Make passou a armazenar um trecho do corpo retornado para melhorar auditoria de sincronizacao.

### Adicionado
- Objeto `RELATORIO_VISITAS` no payload transformado, com os campos na ordem/nomenclatura esperada pela planilha.
- Campos `LINK_FOTO_*` como aliases dos campos de foto enviados para a Make.

### Corrigido
- Reduzida a chance de a Make ignorar campos por divergencia de nomes como `HORA_ENTRADA_CHECK_IN` versus `HORA_ENTRADA_CHECK-IN`.

### Seguranca
- Nenhuma chave, webhook ou credencial foi exposta.
- As fotos continuam trafegando pelo backend e pela Make, sem chamada direta do frontend para a planilha.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande.
- Deploy de producao `6a41d6c8cf65a0c6278714d4` concluido com sucesso.
- `/api/health` retornou `ok=true` em producao.
- A aba `RELATORIO_VISITAS` segue com 11 linhas e sem os IDs antigos, pois visitas antigas nao foram reprocessadas.

### Pendencias
- Confirmar se o cenario da Make esta configurado para inserir linha na aba `RELATORIO_VISITAS`.
- Reprocessar visitas antigas somente com decisao explicita, para evitar duplicidade em destinos da Make.

## [2026-06-28] - Operacional: validade dos acessos provisorios

### Alterado
- A validade dos acessos provisorios de `luana.coelho` e `leandro.pinheiro` foi ajustada para 1 semana a partir da data local.

### Adicionado
- Nenhum arquivo novo nesta etapa.

### Corrigido
- Nenhuma correcao funcional nesta etapa.

### Seguranca
- As senhas nao foram alteradas nem gravadas no codigo.
- As variaveis continuam configuradas como secret no Netlify.
- A nova expiracao ficou definida para `2026-07-05T23:59:59-03:00`.

### Validacao
- Deploy de producao `6a41c5e2e986205a51aa573d` concluido com sucesso.
- `/api/health` retornou 1 supervisor provisorio valido e 1 usuario provisorio valido.
- Login de `luana.coelho` retornou `SUPERVISOR` e painel com 25 promotores.
- Login de `leandro.pinheiro` retornou `FIELD_OPS`, 6 lojas e `403` no painel supervisor.

### Pendencias
- Remover os acessos provisorios quando os testes terminarem.

## [2026-06-28] - Ajuste: anexos por industria no fluxo principal

### Alterado
- Na etapa `Antes`, a acao de adicionar fotos agora aparece somente depois da selecao da industria e abaixo do bloco de industria.
- Na etapa `Depois`, a industria vinculada ao `Antes` passou a ser exibida explicitamente antes do anexo de fotos.
- O campo de anexar foto de `Antes` e `Depois` foi padronizado como bloco abaixo do contexto da industria.
- A navegacao para `Depois` passou a validar a industria selecionada no `Antes`.

### Adicionado
- Nenhum arquivo novo nesta etapa.

### Corrigido
- A validacao de salvar `Antes`/`Depois` agora prioriza a ausencia de industria antes da ausencia de foto.

### Seguranca
- Nenhuma credencial, webhook ou chave foi alterada.
- Nenhuma regra de autenticacao ou permissao foi relaxada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande.
- Deploy de producao `6a41c4ffd1fce09a6fbaa9c0` concluido com sucesso.
- `/api/health` retornou `ok=true` em producao.
- Consulta autenticada em `/api/visits` encontrou a visita `VISIT-09A9FA2E` com `syncStatus=enviado` e `makeResponse.ok=true`.

### Pendencias
- Validar visualmente em celular real apos deploy.

## [2026-06-28] - Operacional: promotor provisorio de teste

### Alterado
- O login passou a aceitar usuarios provisorios com papel controlado em `BACKEND_PROVISIONAL_USERS`.
- O diagnostico seguro em `/api/health` passou a indicar tambem se ha usuarios provisorios configurados.
- A rota de lojas passou a aceitar `storeResponsible` vindo da sessao para usuarios provisorios de teste.

### Adicionado
- Suporte a promotor provisorio `FIELD_OPS` sem alterar a planilha operacional.
- Documentacao de `BACKEND_PROVISIONAL_USERS` no `.env.example`, README e manual tecnico.
- Suporte a `storeResponsible` para vincular usuario provisorio a uma rota real sem usar ID de promotor existente.

### Corrigido
- Nenhuma correcao funcional nesta etapa.

### Seguranca
- A senha provisoria continua armazenada apenas como hash SHA-256 no ambiente do backend.
- O papel do usuario provisorio e definido no backend e validado como `FIELD_OPS` ou `SUPERVISOR`.
- O acesso provisorio pode expirar por `expiresAt`.
- O promotor provisorio fica limitado a rota do `storeResponsible` configurado.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande.
- Deploy de producao `6a41c0dc0c3f5951f901f6a3` concluido com sucesso.
- `/api/health` retornou 1 supervisor provisorio valido e 1 usuario provisorio valido.
- Login de `leandro.pinheiro` retornou `FIELD_OPS`, regiao `Vila Velha` e 6 lojas.
- Acesso de `leandro.pinheiro` ao painel supervisor retornou `403`.
- Login de `luana.coelho` continuou retornando `SUPERVISOR` e painel com 25 promotores.

### Pendencias
- Remover o acesso provisorio apos os testes do Leandro Pinheiro.

## [2026-06-28] - Evolucao: PWA instalavel para promotores

### Alterado
- O HTML base recebeu metadados de PWA, idioma `pt-BR`, tema e links para manifest/icones.
- A inicializacao do frontend passou a registrar service worker apenas em build de producao.
- A documentacao passou a explicar instalacao no celular e limites do cache offline.

### Adicionado
- `public/manifest.webmanifest`
- `public/sw.js`
- `public/icons/icon.svg`
- `public/icons/icon-192.png`
- `public/icons/icon-512.png`
- `src/services/registerServiceWorker.ts`

### Corrigido
- Nenhuma correcao funcional nesta etapa.

### Seguranca
- O service worker nao intercepta nem cacheia chamadas `/api/*`.
- O cache da PWA foi limitado a shell e assets estaticos.
- Nenhum segredo ou endpoint sensivel foi adicionado ao frontend.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande.
- Manifest validado como JSON e com `display=standalone`.
- Preview local respondeu `200` para `/`, `/manifest.webmanifest` e `/sw.js`.
- Deploy de producao `6a41bce248c4638d7f4de46b` concluido com sucesso.
- Producao respondeu `200` para `/`, `/manifest.webmanifest`, `/sw.js`, `/icons/icon-192.png` e `/icons/icon-512.png`.
- `/api/health` continuou retornando `ok=true`.
- Login supervisor `luana.coelho` retornou `SUPERVISOR` e painel com 25 promotores.
- Login promotor real retornou `FIELD_OPS`, 6 lojas e `403` no painel supervisor.

### Pendencias
- Validar instalacao em celular real Android e iOS.

## [2026-06-28] - Planejamento: arquitetura alvo segura

### Alterado
- O README passou a referenciar o documento de arquitetura alvo.
- O checklist e o backlog tecnico passaram a registrar a evolucao pos-entrega de forma controlada.

### Adicionado
- `ARQUITETURA_ALVO.md` com a recomendacao de app PWA para promotores, acesso web para supervisor e backend centralizado.
- Ordem segura para proximas implementacoes: PWA, validacao em celular real, fortalecimento de sessao, storage de fotos, banco operacional e relatorios.

### Corrigido
- Nenhuma correcao funcional nesta etapa.

### Seguranca
- A arquitetura alvo reforca backend como camada obrigatoria para autenticacao, permissoes, segredos, sync e auditoria.
- Nenhum segredo, webhook ou chave foi alterado.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande.
- Nenhum arquivo funcional do frontend ou backend foi alterado nesta etapa.

### Pendencias
- Implementar PWA instalavel em uma etapa separada, com validacao em celular real.

## [2026-06-28] - Operacional: supervisor provisorio seguro

### Alterado
- O login passou a consultar supervisores provisorios configurados no backend quando o usuario nao existe no Google Sheets.

### Adicionado
- Suporte a `BACKEND_PROVISIONAL_SUPERVISORS` com lista JSON de supervisores temporarios.
- Documentacao da nova variavel no `.env.example`, README e manual tecnico.
- Diagnostico seguro em `/api/health` indicando apenas se ha supervisor provisorio configurado e quantos registros validos foram carregados.

### Corrigido
- Permitido criar acesso temporario de supervisor sem cadastrar senha fixa no frontend e sem alterar a planilha operacional.
- A leitura de supervisores provisorios passou a aceitar JSON e formato compacto com `|`, evitando falhas de escape ao configurar variaveis pelo CLI no Windows.

### Seguranca
- A senha provisoria fica armazenada apenas como hash SHA-256 no ambiente do backend.
- O acesso provisorio aceita expiracao por `expiresAt` e continua limitado ao papel `SUPERVISOR`.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso, mantendo apenas o warning conhecido de chunk grande.
- Deploy de producao `6a41747a9bc81887d7b6f75d` concluido com sucesso.
- `/api/health` retornou `configured=true` e `validCount=1` para supervisores provisorios.
- Login de `luana.coelho` retornou `SUPERVISOR`.
- Painel supervisor carregou com 25 promotores.
- Login de promotor real retornou `FIELD_OPS`, 6 lojas e `403` no painel supervisor.

### Pendencias
- Remover ou substituir o acesso provisorio quando a Luana for cadastrada oficialmente na planilha.

## [2026-06-28] - Correcao: acesso supervisor configuravel

### Alterado
- A regra de papel do usuario passou a aceitar supervisor por coluna `ROLE`, compatibilidade antiga por regiao `SUPERVISOR` ou variavel `BACKEND_SUPERVISOR_USERS`.
- O cache de cadastro passou a exigir industrias, promotores e lojas antes de ser considerado valido.

### Adicionado
- Variavel `BACKEND_SUPERVISOR_USERS` documentada no `.env.example`, README e manual tecnico.

### Corrigido
- Corrigido o risco de nenhum usuario conseguir acessar o painel supervisor quando a planilha nao possui linha/regiao `SUPERVISOR`.
- Corrigido o risco de cache incompleto de cadastro causar falha de login em producao.

### Seguranca
- Nenhum usuario foi promovido a supervisor em producao sem definicao explicita.
- O painel supervisor continua exigindo sessao autenticada com papel `SUPERVISOR`.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- Deploy de producao `6a4166b10c3f59668101f69c` concluido com sucesso.
- Login de promotor em producao retornou `FIELD_OPS`, 6 lojas e `403` no dashboard supervisor.
- Preview com `BACKEND_SUPERVISOR_USERS=22` retornou `SUPERVISOR` e carregou dashboard com 25 promotores.
- Variaveis temporarias de deploy-preview foram removidas apos o teste.

### Pendencias
- Definir qual usuario real deve ser supervisor em producao e configurar `BACKEND_SUPERVISOR_USERS` ou coluna `ROLE` na planilha.

## [2026-06-28] - Fase 8: entrega final e documentacao

### Alterado
- O README foi atualizado para apontar para a documentacao final.
- O backlog tecnico e o checklist do projeto foram fechados com o status final.
- A entrega ganhou manuais separados para uso operacional e referencia tecnica.

### Adicionado
- `MANUAL_DE_USO.md`
- `MANUAL_TECNICO.md`

### Corrigido
- A explicacao do fluxo deixou de depender apenas de anotacoes internas e passou a existir em documentação final.
- O caminho para localizar dados, filas e fotos ficou documentado de forma explicita.

### Seguranca
- A documentacao passou a reforcar que as chaves continuam fora do frontend.
- O manual tecnico explica o acesso aos registros sem expor segredos.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- Revisao dos fluxos de login, check-in, fotos, sincronizacao, fila local e painel supervisor concluida a partir do codigo.

### Pendencias
- Nenhuma pendencia critica para entrega documental.
- Melhorias futuras podem incluir reducao do bundle e configuracao da chave do Gemini, se o cliente desejar usar IA em producao.

## [2026-06-27] - Fase 7: publicacao e implantacao no Netlify

### Alterado
- O projeto foi publicado em producao no Netlify.
- O frontend continua preservado como Vite + React + TypeScript.
- A documentacao foi ajustada para refletir o host final em producao.

### Adicionado
- `vercel.json` e gateway de compatibilidade para migracao futura, sem impacto visual no app atual.
- Adaptador de storage com suporte a runtime Netlify e fallback alternativo preparado.

### Corrigido
- Resolvido o bloqueio de deploy que existia quando o Netlify estava sem credito.
- Removido o ruido de variavel de teste no contexto de desenvolvimento do Netlify.

### Seguranca
- Segredos permanecem fora do frontend.
- `APP_SESSION_SECRET`, Google Sheets e Make seguem configurados no backend do host.
- A chave de Gemini continua opcional e, sem ela, a IA falha de forma controlada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- `npx.cmd netlify deploy --prod --message "Fase 7 - Criativa Field Ops"` concluido com sucesso.
- Smoke check em `https://criativa-field-ops-574.netlify.app/` retornou `200`.
- Smoke check em `https://criativa-field-ops-574.netlify.app/api/health` retornou `200` com `googleSheets=true`, `make=true`, `sessionSecret=true` e `gemini=false`.
- Smoke check em `https://criativa-field-ops-574.netlify.app/api/config` retornou `200`.

### Pendencias
- `BACKEND_GEMINI_API_KEY` ainda nao esta configurada em producao.
- Fase 8: documentação final, guia de suporte e entrega conclusiva.

## [2026-06-27] - Fase 6: IA e analise de imagem segura

### Alterado
- A analise de imagem passou a receber `visitId` estavel do fluxo do promotor.
- A rota de IA agora persiste o resultado no backend quando a visita existe ou cria um rascunho best-effort quando necessario.
- O frontend continua nao bloqueando o fluxo se a IA falhar.
- O resultado da IA continua sendo refletido no estado local e agora tambem pode ficar salvo na visita do backend.

### Adicionado
- `src/services/visitId.ts`
- Persistencia best-effort de analise em `netlify/functions/ai-analyze.ts`

### Corrigido
- Eliminado o risco de analise depender apenas de estado local sem identidade estável da visita.
- A falha da IA continua sem bloquear o fluxo operacional.
- O backend passou a manter o resultado da analise junto da visita quando possivel.

### Seguranca
- A chave do Gemini permanece apenas no backend.
- O frontend continua sem acesso direto ao modelo ou segredo.
- A rota de IA exige autenticacao e falha de forma controlada se a chave nao estiver configurada.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- Smoke check em `http://127.0.0.1:8890/api/visits` confirmou persistencia de `aiResults` com `AI_SAVED=Bom`.
- Smoke check em `http://127.0.0.1:8890/api/ai/analyze` com chave ausente retornou `AI_ROUTE=503`.

### Pendencias
- Fase 7: preparar implantacao com variaveis e ambiente de hospedagem.
- Validacao manual da IA com chave real do cliente em ambiente autorizado.

## [2026-06-27] - Fase 5: Painel supervisor com dados reais

### Alterado
- O painel supervisor passou a consumir um resumo estruturado real do backend.
- O gráfico do supervisor deixou de usar numeros fixos e agora renderiza series derivadas de visitas reais.
- Os cards do supervisor passaram a usar contagens operacionais vindas das visitas e promotores cadastrados.
- O detalhe do promotor passou a usar métricas reais de execucao, sem texto sintetico.

### Adicionado
- Agregador compartilhado de supervisor em `netlify/functions/_shared/supervisor.ts`.
- Tipos tipados para resumo, timeline e detalhe do supervisor no frontend.

### Corrigido
- Removido o `chartData` fixo do painel.
- Removidas contagens sinteticas de status no componente do supervisor.
- Eliminado o risco de o painel mostrar valores inventados quando o backend nao tinha dados suficientes.

### Seguranca
- Sem novas credenciais ou segredos nesta fase.
- O painel continua protegido por autenticacao de supervisor no backend.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- Smoke check autenticado em `http://127.0.0.1:8889/api/supervisor/dashboard` retornou `PROMOTERS=25`, `TOTAL_VISITS=0`, `PENDING_SYNC=0`, `TIMELINE_POINTS=6`.
- Smoke check autenticado em `http://127.0.0.1:8889/api/supervisor/promoters/:id` retornou `DETAIL_ROUTE=0` e `DETAIL_EFF=0%`.

### Pendencias
- Fase 6: mover e consolidar a analise de imagem para uma camada segura, se ela permanecer no produto.
- Validacao manual do dashboard em ambiente com visitas reais registradas.

## [2026-06-27] - Fase 4: Fluxo de campo completo

### Alterado
- A etapa Antes passou a registrar analise de imagem com resultado persistido no estado local.
- A etapa Antes/Depois passou a bloquear conclusao sem industria selecionada.
- A etapa Estoque passou a exigir industria selecionada e quantidade valida antes de concluir.
- A analise de imagem passou a atualizar estado de carregamento de forma real.

### Adicionado
- Validacao operacional de estoque por industria selecionada.
- Persistencia do resultado de IA no estado da visita.

### Corrigido
- O fluxo de Depois nao permite mais salvar registro sem industria associada.
- O estoque nao pode mais ser concluido com quantidade vazia, negativa ou nao numerica.
- O indicador de analise por imagem agora reflete processamento real.

### Seguranca
- Sem alteracoes novas de credenciais nesta fase.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- `npm.cmd run dev` validado com smoke check local em `200`.

### Pendencias
- Fase 4 ainda pode receber validacao manual em navegador do fluxo completo do promotor.
- Fase 5: painel supervisor com dados reais e sem sinteticos.

## [2026-06-27] - Fase 3: Persistencia e fila de sincronizacao

### Alterado
- O frontend passou a manter uma fila local persistida para visitas nao sincronizadas.
- A tela de sincronizacao ganhou acao de reenviar a fila local pendente.
- O fluxo de sync passou a registrar estados intermediarios da fila local.
- O backend recebeu endpoint dedicado para retry de sincronizacao.
- O backend recebeu endpoint para consulta da fila operacional de sync.

### Adicionado
- `src/services/syncQueue.ts`
- `netlify/functions/_shared/sync.ts`
- `netlify/functions/retry-sync.ts`
- `netlify/functions/sync-queue.ts`

### Corrigido
- A visita nao fica mais dependente apenas do envio imediato para considerar o registro salvo localmente.
- O reenvio manual deixou de reutilizar o caminho de sync normal sem diferenciar retry.
- O estado da fila local agora e atualizado de forma coerente em sucesso e erro.

### Seguranca
- O reenvio passou a acontecer no backend, sem expor webhook ou credencial no navegador.
- A fila local evita perda de visita em caso de falha de rede ou erro temporario.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- `npm.cmd run dev` validado com smoke check local em `200`.
- `npx.cmd --yes netlify dev --target-port 3000 --port 8889 --no-open` validado com smoke check em `200` na raiz e `/api/health`, e `401` em `/api/sync/queue` sem autenticacao.

### Pendencias
- Fase 4: endurecer validacoes do fluxo do promotor ponta a ponta.
- Fase 5: painel supervisor com dados reais e sem sinteticos.

## [2026-06-27] - Fase 2: Backend minimo seguro

### Alterado
- O frontend deixou de consumir Google Sheets, Make e Gemini diretamente.
- A configuracao sensivel passou a ser intermediada por Netlify Functions.
- O painel supervisor agora consulta dados reais do backend.
- O sync passou a registrar e persistir visitas em Netlify Blobs.

### Adicionado
- `netlify.toml`
- `netlify/functions/*`
- `src/services/httpClient.ts`
- `src/services/session.ts`
- `netlify/functions/_shared/*`

### Corrigido
- Removida a dependência de webhook e IA expostos no navegador.
- Removida a validação de login baseada apenas no cliente.
- Removido o consumo direto de Google Sheets pelo frontend.
- Corrigido o fluxo de conexão para apontar ao backend em vez de ao Make.

### Seguranca
- Segredos agora ficam no backend e não no bundle do navegador.
- Login passou a emitir sessão assinada com expiração.
- A exposição da chave da Gemini foi eliminada do frontend.
- O webhook da Make deixou de existir no código cliente.

### Validacao
- `npm.cmd install` concluído com sucesso.
- `npm.cmd run lint` concluído com sucesso.
- `npm.cmd run build` concluído com sucesso.
- `npm.cmd run dev` validado com smoke check local com resposta `200`.
- `npx netlify dev --target-port 3000 --port 8889 --no-open` validado com smoke check em `/api/health` e `/api/config`.

### Pendencias
- Fase 3: fila de reenvio confiável e estratégia de retry manual.
- Fase 3: consolidar persistência operacional completa das visitas e estados.
- Fase 4: endurecer ainda mais as validações do fluxo do promotor.

## [2026-06-27] - Fase 1: Configuracao, variaveis e limpeza de exposicao

### Alterado
- A configuracao sensivel foi centralizada em `src/config/appConfig.ts`.
- O `vite.config.ts` deixou de expor `process.env` para o bundle.
- O titulo do app foi ajustado para `Criativa Field Ops`.
- A documentacao de ambiente foi alinhada com as variaveis reais do projeto.

### Adicionado
- `src/config/appConfig.ts`
- `src/vite-env.d.ts`

### Corrigido
- Removidos valores hardcoded de Google Sheets, Make e Gemini do codigo-fonte.
- Removido o fallback inseguro `admin/admin` do login.
- Substituido o gerador de IDs com `Math.random` por um gerador mais robusto.

### Seguranca
- Segredos nao ficam mais codificados diretamente no frontend.
- A exposicao completa das integracoes ainda depende da Fase 2, quando a camada de backend assumir Google Sheets, Make e Gemini.

### Validacao
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- `npm.cmd run dev` validado com smoke check local com resposta `200`.

### Pendencias
- Fase 2: mover integracoes sensiveis para backend.
- Fase 2: implementar autenticacao e autorizacao seguras.
- Fase 3: persistencia e fila de sincronizacao.

## [2026-06-27] - Fase 0: Auditoria inicial e trava de seguranca

### Alterado
- Nenhuma funcionalidade foi alterada.
- A base foi auditada para mapear fluxo, integracoes, riscos e dependencias.

### Adicionado
- `BACKLOG_TECNICO.md`
- `CHECKLIST_PROJETO.md`
- `CHANGELOG.md`

### Corrigido
- Nenhum bug funcional foi corrigido nesta fase.

### Seguranca
- Registrado o risco de webhook da Make hardcoded no frontend.
- Registrado o risco de `GEMINI_API_KEY` consumida no cliente.
- Registrado o risco de `process.env` exposto no `vite.config.ts`.
- Registrado o risco do fallback `admin/admin`.
- Registrado o risco de dashboard supervisor com dados sinteticos.

### Validacao
- `npm.cmd install` concluido com sucesso.
- `npm.cmd run lint` concluido com sucesso.
- `npm.cmd run build` concluido com sucesso.
- `npm.cmd run dev` validado com smoke check local com resposta `200`.
- O build emitiu warning sobre exposicao de `process.env` e sobre chunk acima de 500 kB.
- O `npm.cmd install` reportou 8 vulnerabilidades no inventario de dependencias.

### Pendencias
- Fase 1: remover segredos e centralizar configuracao.
- Fase 2: criar backend minimo seguro.
- Fase 3: persistencia e fila de sincronizacao.
- Fase 5: substituir dados mockados do painel supervisor por dados reais.
