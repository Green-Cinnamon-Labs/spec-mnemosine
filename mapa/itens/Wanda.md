---
tipo: método
ocupa:
  - inferência/eficiência
---

# Wanda

## O que é

Método de [[Poda]] para LLMs (Sun et al., 2023; código em locuslab/wanda). Mede a importância de cada peso pelo seu tamanho multiplicado pelo tamanho da ativação que passa por ele, e corta os menores. Não precisa retreinar o modelo.

## Por que fica aí

- `inferência/eficiência`: aplica-se a um modelo pronto, para rodá-lo mais barato.

## Vizinhos

- [[Poda]]

## Fontes

- [[locuslab - wanda]]
