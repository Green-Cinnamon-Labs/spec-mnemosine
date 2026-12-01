---
tipo: conceito
ocupa:
  - inferência/eficiência
  - inferência/memória
---

# KV cache

## O que é

Na atenção, cada token passado deixa uma chave (K) e um valor (V) por camada. Em vez de recalcular isso a cada token novo, o modelo guarda: é o KV cache. Ele cresce em linha reta com o tamanho do contexto e mora na memória do acelerador.

## Por que fica aí

- `inferência/eficiência`: troca cálculo por memória.
- `inferência/memória`: é a memória de curto prazo do modelo; o tamanho dele limita quanto contexto cabe.

É onde os dois sentidos de "memória" se encontram: a memória do modelo ocupa memória do hardware. Ver [[Início#Atenção aos homônimos]].

## Vizinhos

- [[Decodificação]]
- [[Largura de banda de memória]]
- [[Memória latente]]: uma tentativa de não carregar o passado inteiro.
- [[RAG]]: memória fora do modelo, recuperada por texto.
