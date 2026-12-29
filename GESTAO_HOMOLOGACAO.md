# Gestão de cadastros em homologação

Esta implementação atende aos formulários de lojas, promotores e roteiros. A publicação da identidade visual é independente. Antes de substituir o serviço de Gestão, integrar o código da versão atual do portal, inclusive a leitura original de cadastros. Um build desta branch sozinho não reproduz o portal em operação.

## Preparar a base privada

1. Usar uma planilha de teste privada, com proprietário individual e acesso apenas para contas individuais autorizadas. A conta de serviço dedicada precisa de edição somente nessa planilha. Não usar um arquivo público ou o mesmo arquivo das visitas reais durante os testes.
2. Manter as abas INDUSTRIAS, PROMOTORES e CADASTRO_LOJAS. Usar os cabeçalhos definidos em `netlify/functions/_shared/registry.ts`. Preservar IDs numéricos únicos. Em PROMOTORES o campo de ID pode ser a coluna A legada com o título literal de uma vírgula.
3. Criar a aba CADASTROS_LOG com os cabeçalhos exportados por `registryLogHeader` em `registry-sheet.ts` e o intervalo nomeado CRIATIVA_REVISAO apontando para A1 dessa aba. Restringir o acesso à aba de auditoria, que guarda dados cadastrais alterados. Não editar a base por fora durante uma gravação. A revisão coordena os escritores do portal e não detecta uma alteração manual que ocorra entre a leitura e o lote.
4. Definir apenas no servidor as variáveis abaixo. Não colocar chaves no repositório nem nos arquivos do navegador.

| Variável | Valor esperado |
| --- | --- |
| BACKEND_REGISTRY_SHEET_ID | ID da planilha privada. Deve coincidir com BACKEND_GOOGLE_SHEETS_ID do mesmo ambiente. |
| BACKEND_REGISTRY_SERVICE_ACCOUNT | Credencial JSON da conta de serviço dedicada criativa-cadastros. |
| BACKEND_REGISTRY_VERSION_SECRET | Segredo específico para as versões das fichas, de pelo menos 32 caracteres. |
| BACKEND_REGISTRY_EDITOR_IDS | IDs de supervisores autorizados, separados por vírgula. Vazio mantém a consulta. |

## Validar

- Rodar `npm run lint` e `npm test`. Exercitar no Chrome o formulário de uma loja, a alteração de um telefone e a confirmação de um roteiro compartilhado. Reabrir os registros e comparar a escala do promotor com a ficha salva.
- Conferir que uma chamada sem sessão retorna 401, que um promotor recebe 403 e que um supervisor sem autorização de edição fica em consulta. Falha ao verificar a privacidade também bloqueia as gravações.
- Conferir na planilha que o segundo envio do mesmo pedido não duplica o cadastro e que alterações concorrentes na mesma versão geram conflito. Uma senha nova deve ser armazenada somente no formato derivado e nunca deve aparecer na auditoria ou na resposta.
- Confirmar que inativar uma pessoa não apaga o roteiro de outra. Reativar a pessoa não recompõe a escala anterior. A exclusão de lojas está desabilitada.

## Operação e reversão

Para suspender edições, retirar os IDs de BACKEND_REGISTRY_EDITOR_IDS no ambiente correspondente. Manter a leitura autenticada da mesma base, sem voltar a abrir acesso público. A ausência de BACKEND_REGISTRY_SHEET_ID mantém a configuração legada do aplicativo e deixa a nova função de Gestão indisponível. Durante a integração, preservar o caminho anterior de consulta para o ambiente ainda sem configuração privada.

Antes de migrar dados reais, conferir leitores de login, agenda, supervisão e sincronização, testar uma cópia privada com as integrações e prever restauração. Nunca desativar a origem em uso antes de validar a troca de todos os leitores.
