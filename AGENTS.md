# Instruções de Catálogo Nerdium Labs

A interface Vite fica em `src/` e os arquivos estáticos em `public/`. Verifique links, imagens do catálogo e navegação depois de alterar uma página ou produto.

Consulte o README para preparar o checkout e executar as verificações.

Use npm ci e npm run build. Não inclua informações privadas em arquivos, issues ou revisões públicas.

## Trabalho com vários agentes

- Use a raiz Git do checkout atual, inclusive na nuvem. Caminhos de uma máquina específica são referências locais. Confira a branch, o commit de base e o estado do Git. Preserve alterações de terceiros.
- Leia a tarefa e o histórico no PR ou no quadro do projeto. Identifique responsável, escopo e critério de aceite. Use uma branch por tarefa e um checkout isolado por agente que escreve. Combine a divisão antes de editar arquivos em comum.
- Ao revisar, confira o diff do commit indicado sem editar a branch do autor. Informe riscos por gravidade, arquivo, linha e teste que reproduz o problema. Se o commit mudar, revise a diferença.
- Use dados fictícios e ambientes de teste. Não versione credenciais, dados pessoais ou saídas sensíveis. Respeite as autorizações do projeto para commits, publicação, gastos e mudanças de dados.
- Na entrega, registre no PR ou na resposta a branch, o commit, o que mudou, os comandos executados, os resultados, o que ficou sem teste e a próxima ação. Grave o trabalho autorizado no Git antes de trocar de ambiente. Não presuma que outro agente vê esta conversa.
