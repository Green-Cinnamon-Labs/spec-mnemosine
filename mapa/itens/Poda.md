---
tipo: conceito
ocupa:
  - inferência/eficiência
---

# Poda (pruning)

## O que é

Zerar os pesos que pouco importam, deixando o modelo esparso. A questão toda é decidir quais pesos importam.

## Por que fica aí

- `inferência/eficiência`: modelo menor e mais barato de rodar.

## Vizinhos

- [[Wanda]]: um critério de poda que dispensa retreino.
- [[Quantização]]: encolhe pela precisão; a poda encolhe pela quantidade.
- [[Destilação]]: encolhe treinando outro modelo.
