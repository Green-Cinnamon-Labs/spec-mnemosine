---
tipo: método
ocupa:
  - arquitetura/eficiência
  - treino/eficiência
---

# Flow matching

## O que é

Uma forma de treinar modelos generativos (imagem, áudio, vídeo). O modelo aprende um **campo vetorial** que empurra ruído até virar um dado, passo a passo. Comparado à difusão, treina sem simular o caminho e pode usar trajetórias mais retas, que pedem menos passos para gerar.

## Por que fica aí

- `arquitetura/eficiência`: é um objetivo de treino; trajetórias retas geram com menos passos.
- `treino/eficiência`: o treino dispensa simular a trajetória inteira.

## Vizinhos

- [[Memória latente]]: parente matemático. Os dois aprendem um campo vetorial F e integram passos `x + Δt·F`. Aqui o campo leva ruído a dados; lá, leva a memória de um estado ao próximo.

## Fontes

- [[Meta - Flow matching guide]]
