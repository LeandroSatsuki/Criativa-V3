# Criativa · Regra de entrega

**Toda versão validada deve chegar à `main` de `LeandroSatsuki/Criativa-V3` no GitHub antes de encerrar a tarefa.** Faça o commit, envie e confira o resultado na mesma sessão. Vale em qualquer máquina, inclusive para correções urgentes e ferramentas de publicação. Respeite instruções explícitas do usuário para uma tarefa local ou somente de análise.

## Ao começar

1. Na raiz do projeto, execute `git status -sb`, `git remote get-url origin` e `git fetch origin`. Confirme o repositório e compare o trabalho local com `origin/main`. Preserve as alterações das outras pessoas.
2. Use **uma única branch permanente, `main`**. Com a árvore limpa, entre em `main` e execute `git merge --ff-only origin/main`. Revise eventuais commits locais antes de continuar.
3. Não crie branches por máquina, agente, promotor ou versão. Se houver trabalho antigo em outra branch, identifique o que falta na `main` e integre apenas o que pertence à entrega. Nunca apague branches ou descarte trabalho para resolver divergências.
4. Em tarefas paralelas, escolha um responsável pela integração. Ele reúne o trabalho, executa a validação final e envia a versão. Os demais agentes não fazem pushes independentes.

## Antes de enviar

- Para alterações no aplicativo, execute `npm run lint`, `npm test` e `npm run build` com as dependências do projeto instaladas. Teste o fluxo alterado em ambiente isolado. Para documentação ou regras do Git, confira os links, instruções e padrões de exclusão afetados.
- Inclua o código-fonte, as dependências necessárias para reproduzir a versão, os testes e as instruções de operação que mudaram. Registre mudanças funcionais no `CHANGELOG.md`. Se o aplicativo publicado estiver à frente do Git, reconcilie as diferenças antes de substituir a publicação.
- O repositório é público. Mantenha fora do Git credenciais, arquivos de ambiente reais, convites pessoais, dados de promotores e lojas, fotos, gravações de reuniões e pacotes gerados. Para links individuais de campo, versione o procedimento e os modelos sem dados pessoais. Guarde cada convite em local privado.
- Selecione os arquivos da entrega com `git add --` seguido dos caminhos específicos. Revise `git diff --cached` e execute `git diff --cached --check`. Confira também os arquivos novos e os commits pendentes. Evite inclusão indiscriminada de arquivos.

## Publicar e conferir

1. Na `main`, crie um commit descritivo em português. Confira `git log --oneline origin/main..HEAD` e envie com `git push origin main`. Se outra máquina tiver avançado a branch, busque as mudanças, preserve os dois trabalhos e repita as validações afetadas. Nunca force o envio.
2. Compare `git rev-parse HEAD` com a primeira coluna de `git ls-remote --exit-code origin refs/heads/main`. Os identificadores devem coincidir. Se a outra máquina já avançou de novo, execute `git fetch origin` e confirme que `git merge-base --is-ancestor HEAD origin/main` retorna sucesso.
3. Confira `git status -sb`. Informe o link do commit no GitHub, os testes executados e qualquer trabalho restante. Se o envio falhar, preserve o commit e informe a pendência e a causa. Não declare a versão sincronizada sem conferir o remoto.

## GitHub e Netlify

O envio ao GitHub e a publicação na Netlify são operações separadas. Um endereço individual de campo pode apontar para a operação real. O nome do endereço não determina o destino dos dados nem exige criar uma branch Git.

Quando houver autorização para publicar, use a revisão sincronizada, confira o destino e registre a identificação da publicação junto à revisão. Não altere produção, permissões ou integrações apenas para sincronizar código. Se uma correção urgente já foi aplicada na Netlify, registre o código validado na `main` na mesma sessão.
