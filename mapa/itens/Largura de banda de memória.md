---
tipo: conceito
ocupa:
  - hardware/eficiência
  - inferência/eficiência
---

# Largura de banda de memória

## O que é

Quantos bytes por segundo o chip consegue tirar da sua memória e levar até onde a conta acontece. Para gerar **cada** token, o modelo precisa ler todos os pesos ativos e o [[KV cache]]. A conta em si é pequena; ler é que demora. Por isso a geração de tokens é limitada pela banda, não pelo cálculo.

## Por que fica aí

- `hardware/eficiência`: é uma propriedade do chip (HBM, SRAM).
- `inferência/eficiência`: é ela que decide quantos tokens por segundo saem.

Cuidado: é "memória" no sentido de hardware, não a coluna `memória`. Ver [[Início#Atenção aos homônimos]].

## Vizinhos

- [[Decodificação]]: onde a banda vira gargalo.
- [[Quantização]]: pesos menores, menos bytes para ler, mais tokens por segundo.
- [[Mixture of experts]]: lê só os especialistas ativos, mas precisa guardar todos.
- [[Aceleradores de IA]]

## Fontes

- [[2026-12-01 Bezos - Ergo]]: o Trainium4 promete 5x a banda do Trainium3.
