# Camadas

Onde, na vida de um modelo, a coisa mexe. Do metal para cima:

| Valor em `ocupa` | O que cobre |
| --- | --- |
| `hardware` | chips, memória física, rede, data center |
| `dados` | o que entra no treino: coleta, limpeza, dados sintéticos |
| `arquitetura` | a forma do modelo e o objetivo que ele aprende |
| `treino` | o pré-treino em escala, do zero |
| `pós-treino` | adaptar um modelo pronto: fine-tuning, RLHF, destilação |
| `inferência` | rodar o modelo: gerar tokens, servir, comprimir para rodar |
| `sistema` | o que se constrói em volta: prompt, RAG, ferramentas, agentes |
| `avaliação` | medir: benchmarks, evals |

`hardware` e `avaliação` entraram depois do primeiro rascunho: o post do [[Ergo]] não cabia sem elas.
