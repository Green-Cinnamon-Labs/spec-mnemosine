# Como trabalho nesta linha

O método é o mesmo da linha Hefesto ([`spec-hefesto/WORKFLOW.md`](https://github.com/Green-Cinnamon-Labs/spec-hefesto/blob/main/WORKFLOW.md)). Aqui fica só o que muda.

## Papéis

- **Eu escrevo o código e o livro.** Código, aqui, é o `lab-latent-memory`, os scripts em `mapa/scripts/` e os blocos `dataviewjs` do mapa. O Claude não edita nem commita nada disso.
- **O Claude guia.** Nas práticas, por versão: "o que está assim hoje → mude para → por quê (1 a 3 linhas)", e como conferir. Nas leituras, ajuda a ler e a checar as fontes.
- O Claude pode escrever e commitar a documentação do hub (README, WORKFLOW) e as notas do mapa (`mapa/itens/`, `mapa/fontes/`, `mapa/modelos/`, `mapa/eixos/`).

## O mapa

[`mapa/`](mapa/) é um cofre do Obsidian para me localizar na IA antes de mergulhar. Cada assunto é uma nota em `itens/` que diz, em `ocupa`, as células `camada/problema` que ocupa. As regras estão em [`mapa/Início.md`](mapa/Início.md).

Todo link que eu ler entra no mapa na hora: uma nota em `fontes/`, cada afirmação localizada num item que já existe ou num item novo. O Claude propõe onde cada coisa fica; eu decido. Mudar um eixo é decisão minha.

## Três tipos de issue

Todas ficam neste hub e no [board](https://github.com/orgs/Green-Cinnamon-Labs/projects/12), com Linha = Mnemósine. O título começa pelo tipo.

- **`[leitura]`**: um artigo, post ou documentação lido a fundo. Fecha com a nota em `mapa/fontes/` preenchida e com um comentário meu, com a minha leitura.
- **`[prática]`**: código que roda, em versões (v0 ingênua até vN), como nas outras linhas.
- **`[hub]`**: arrumação do repositório.

## Livro

[`book/`](book/), ainda vazio. O formato e as partes se decidem quando o eixo da linha fechar. O livro não tem código do projeto: o lado executável fica nas práticas.

## GitHub Flow

1. Uma branch por issue de prática: `<tipo>/<n>-<resumo>`, por exemplo `feat/10-grade-dataviewjs`.
2. Um commit por versão, e um comentário na issue por versão.
3. PR em inglês, merge sem squash.
4. Leituras, notas do mapa e arrumação podem ir direto na `main`.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/), em inglês, com `Refs #N`. Sem referência ao Claude: nada de `Co-Authored-By` nem de rodapé "Generated with Claude Code".

## Repositórios

Ficam todos lado a lado em `C:\Projetos\gclabs\`, e o workspace é o [`mnemosine.code-workspace`](mnemosine.code-workspace). As configurações do editor ficam no workspace, porque a `.vscode/` está no `.gitignore`.

| Pasta | O que é |
| --- | --- |
| `spec-mnemosine` | este hub: o mapa, o livro, as issues e este fluxo |
| `lab-latent-memory` | o laboratório de memória latente |

Quando surgir um repositório novo da linha:

1. Clone ao lado dos outros, em `C:\Projetos\gclabs\`.
2. Acrescente a pasta em `folders` no workspace, uma linha nesta tabela e o bloqueio em `.claude/settings.json`.
3. As issues continuam neste hub, com o repositório no título (`[prática][<repo>] ...`), e os commits do repositório novo usam `Refs Green-Cinnamon-Labs/spec-mnemosine#N`.
