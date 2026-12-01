---
tipo: conceito
ocupa:
  - dados/eficiência
  - pós-treino/eficiência
---

# Destilação

## O que é

Um modelo grande (professor) gera respostas, e um modelo pequeno (aluno) aprende a imitá-las.

## Por que fica aí

- `dados/eficiência`: o professor fabrica os dados de treino.
- `pós-treino/eficiência`: o aluno aprende com eles e sai mais barato de rodar.

A área é partida: ocupa `dados` e `pós-treino`, mas não `arquitetura` nem `treino`.

## Vizinhos

- [[Fine-tuning]]
- [[Poda]]
- [[Quantização]]
