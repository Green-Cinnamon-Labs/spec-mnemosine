---
tipo: projeto
ocupa:
  - arquitetura/memória
  - pós-treino/memória
  - inferência/memória
  - avaliação/memória
---

# Memória latente (lab-latent-memory)

## O que é

O projeto desta linha. Um estado `mₜ` atualizado por um campo vetorial, `mₜ₊₁ = mₜ + Δt·F(mₜ, eₜ; θ)`, injetado nas ativações do modelo para substituir a releitura do histórico inteiro. Repositório: `lab-latent-memory`.

## Por que fica aí

- `arquitetura/memória`: o estado `mₜ` e o campo `F` são uma peça nova no modelo.
- `pós-treino/memória`: `F` é treinado com o modelo-base congelado.
- `inferência/memória`: a memória entra nas ativações na hora de gerar.
- `avaliação/memória`: a Fase 2 é a régua (benchmark de memória e comparação com o contexto completo).

A área é partida: não toca `treino`, porque o modelo-base não é treinado de novo.

## Vizinhos

- [[KV cache]]: o que ele quer evitar carregar inteiro.
- [[RAG]]: a alternativa em texto.
- [[Flow matching]]: o mesmo tipo de matemática, outro uso.
- [[Benchmarks]]
