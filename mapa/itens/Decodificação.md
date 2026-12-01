---
tipo: conceito
ocupa:
  - inferência/eficiência
---

# Decodificação

## O que é

A inferência de um LLM tem duas fases:

- **prefill**: lê o prompt inteiro de uma vez, em paralelo. Limitado pelo cálculo.
- **decode**: gera a resposta um token por vez, cada um dependendo do anterior. Limitado pela [[Largura de banda de memória]].

A métrica da decodificação é **tokens de saída por segundo**.

## Por que fica aí

- `inferência/eficiência`: é o custo de rodar, não de treinar.

## Vizinhos

- [[KV cache]]: evita refazer o passado a cada token.
- [[Aceleradores de IA]]: há chips dedicados só a esta fase.
- [[Quantização]]

## Fontes

- [[2026-12-01 Bezos - Ergo]]: 2.200 tokens de saída por segundo, segundo o post.
