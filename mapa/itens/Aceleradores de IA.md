---
tipo: hardware
ocupa:
  - hardware/eficiência
  - hardware/capacidade
---

# Aceleradores de IA

## O que é

Chips feitos para as contas de redes neurais: GPUs (NVIDIA, AMD), TPUs (Google), Trainium (AWS). Três números importam: **cálculo** (operações por segundo), **largura de banda de memória** (bytes por segundo) e **capacidade de memória** (quanto cabe).

## Por que fica aí

- `hardware/eficiência`: o mesmo modelo, mais barato e mais rápido.
- `hardware/capacidade`: mais cálculo e mais memória permitem treinar modelos maiores.

## Variações

- **Treino** pede muito cálculo e muita memória.
- **Geração de tokens** pede, sobretudo, largura de banda. Por isso surgem chips só para decodificar, com SRAM no lugar de HBM: a SRAM fica dentro do chip, é muito mais rápida e cabe muito menos. Ver [[Decodificação]].

## Vizinhos

- [[Largura de banda de memória]]
- [[Decodificação]]
- [[Ergo]]: roda em Trainium3 com o Trainium3SR (chip de decodificação com SRAM), segundo o post.

## Fontes

- [[2026-12-01 Bezos - Ergo]]
