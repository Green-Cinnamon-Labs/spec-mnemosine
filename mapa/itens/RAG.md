---
tipo: conceito
ocupa:
  - sistema/memória
---

# RAG (retrieval-augmented generation)

## O que é

Antes de responder, buscar documentos relevantes e colocá-los no prompt. A memória fica fora do modelo, em texto, e é recuperada por busca.

## Por que fica aí

- `sistema/memória`: é memória externa, sem mexer no modelo.

## Vizinhos

- [[KV cache]]: a memória de dentro, que o RAG enche.
- [[Memória latente]]: a aposta oposta, de guardar o passado num estado compacto em vez de texto.
- [[Skills]]
