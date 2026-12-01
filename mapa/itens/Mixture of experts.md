---
tipo: conceito
ocupa:
  - arquitetura/capacidade
  - arquitetura/eficiência
---

# Mixture of experts (MoE)

## O que é

Em vez de uma rede densa onde todo parâmetro trabalha em todo token, o modelo tem vários "especialistas", e um roteador escolhe poucos para cada token. Daí os dois números: **parâmetros totais** (tudo o que existe) e **parâmetros ativos** (o que trabalha num token).

## Por que fica aí

- `arquitetura/capacidade`: mais parâmetros totais guardam mais conhecimento.
- `arquitetura/eficiência`: o custo de cálculo por token segue os parâmetros ativos, não os totais.

O preço: todos os especialistas precisam estar na memória do hardware, mesmo os que não trabalham. Isso empurra o problema para [[Largura de banda de memória]].

## Vizinhos

- [[Ergo]]: 1,1 trilhão de parâmetros totais, 55 bilhões ativos por token (5%).
- [[Aceleradores de IA]]: onde os especialistas ficam guardados.

## Fontes

- [[2026-12-01 Bezos - Ergo]]
