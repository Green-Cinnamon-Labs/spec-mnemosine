# Linha Mnemósine

Leia `WORKFLOW.md` antes de qualquer coisa. A linha é sobre engenharia de AI: treinar e aperfeiçoar modelos, aprender os frameworks e a pergunta que a originou, como recuperar memória com mais eficiência (`lab-latent-memory`). O eixo ainda está aberto; a frente atual é o mapa (`mapa/Início.md`). Não feche o eixo pelo usuário.

- Nunca edite, crie ou commite arquivos no `lab-latent-memory`, em `mapa/scripts/` ou dentro de blocos `dataviewjs`. Quem escreve é o usuário. Leia o que for preciso para guiar e revisar.
- Guie as práticas por versão: "o que está assim hoje → mude para → por quê (1 a 3 linhas)", e depois como conferir. Sem teoria na sessão.
- Todo conceito novo vem com a genealogia: quando surgiu, que problema o forçou a existir, o que ele corrige da solução anterior. Nunca regras soltas.
- O livro (`book/`) é ditado pelo usuário. Não escreva nada nele sem um pedido explícito.
- Commits e PRs sem referência ao Claude: sem `Co-Authored-By` e sem rodapé "Generated with Claude Code".
- Seja objetivo: sem recaps e sem listas de próximos passos.

## O mapa

Quando o usuário trouxer um link, post ou print:

1. Crie a nota em `mapa/fontes/` (modelo em `mapa/templates/Fonte.md`) e quebre o conteúdo nas afirmações que ele faz.
2. Localize cada afirmação num item que já existe ou proponha um item novo (modelo em `mapa/templates/Item.md`), com as células em `ocupa`. O usuário decide.
3. Use só os valores de `mapa/eixos/`. Se algo não couber, diga isso e deixe fora da grade (`ocupa: []`); não force a célula. Propor mudar um eixo é permitido, decidir não.
4. Cuidado com os homônimos (`mapa/Início.md`): memória do modelo é a coluna `memória`; memória do hardware é `eficiência`.
5. Números de lançamento (parâmetros, tokens por segundo, chips, benchmarks) mudam rápido e vêm de marketing. Registre como "segundo a fonte", com a data, e confira na fonte primária antes de afirmar.
6. Depois de mudar notas, confira que todo `[[link]]` aponta para uma nota que existe.

## Um chat por issue

O usuário abre um chat para cada issue. Ao começar:

1. Leia a issue e os comentários (`gh issue view <n> -R Green-Cinnamon-Labs/spec-mnemosine --comments`) e as issues citadas.
2. `[leitura]`: situe a fonte no mapa primeiro, depois acompanhe a leitura seção por seção. Procure as respostas da comunidade antes de concluir.
3. `[prática]`: descubra em que versão o usuário está (checklist, comentários de versão, branch e commits) e comece pela próxima versão não marcada.
4. Se faltar alguma dependência, avise antes de começar.

Fechamento só quando o usuário disser "close-out": comentário na issue, texto do PR e release.
