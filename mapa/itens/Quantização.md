---
tipo: conceito
ocupa:
  - inferência/eficiência
  - pós-treino/eficiência
---

# Quantização

## O que é

Guardar os pesos com menos bits (de 16 para 8 ou 4). O modelo ocupa menos memória e, como há menos bytes para ler, gera tokens mais rápido. Perde um pouco de qualidade.

## Por que fica aí

- `inferência/eficiência`: o uso mais comum, para rodar modelos grandes em hardware menor.
- `pós-treino/eficiência`: o QLoRA faz fine-tuning sobre um modelo quantizado.

## Vizinhos

- [[Poda]]: a outra forma de encolher um modelo.
- [[Largura de banda de memória]]
- [[Fine-tuning]]: o QLoRA.
- [[Unsloth]]
