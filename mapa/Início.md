# Mapa da IA

Um mapa para se **localizar** antes de mergulhar. Não é uma trilha de estudo: ele responde "onde isto fica e com o que conversa", não "o que estudar primeiro".

## Os dois eixos

- **Camada**: onde, na vida de um modelo, a coisa mexe. Ver [[Camadas]].
- **Problema**: o que ela tenta resolver. Ver [[Problemas]].

Cada célula é um par `camada/problema`. Um item **ocupa uma área**: o conjunto de células onde ele atua. A área pode ser partida (ocupa `dados` e `pós-treino`, mas não o meio).

## Tipos de nota

| Pasta | O que é | Ocupa células? |
| --- | --- | --- |
| `itens/` | conceito, método, ferramenta, hardware, projeto | sim, em `ocupa` |
| `modelos/` | um modelo concreto (Ergo, SmolLM2...) | não; aponta para o que usa, em `usa` |
| `fontes/` | um link lido: post, artigo, doc, repo | não; aponta para os itens que toca |

Um item sem `ocupa` fica **fora da grade**. Se muitos itens se acumularem ali, os eixos precisam mudar.

## Como manter

Todo link lido entra no mapa na hora:

1. Cria uma nota em `fontes/` (modelo: [[templates/Fonte]]).
2. Quebra o link nas afirmações que ele faz e localiza cada uma: em um item que já existe, ou em um item novo (modelo: [[templates/Item]]).
3. Liga a fonte aos itens.

Exemplo completo: [[2026-12-01 Bezos - Ergo]].

## Atenção aos homônimos

"Memória" tem dois sentidos na IA:

- **memória do modelo**: lembrar contexto, histórico, conhecimento. É a coluna `memória`.
- **memória do hardware**: HBM, SRAM, largura de banda. Fica em `hardware/eficiência` e `inferência/eficiência`.

Os dois sentidos se encontram no [[KV cache]].

## Vistas

- [[Grade]]: as células ocupadas, por camada e por problema (precisa do plugin Dataview).
- A vista de grafo do Obsidian mostra as ligações.
