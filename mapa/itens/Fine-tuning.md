---
tipo: conceito
ocupa:
  - pós-treino/especialização
  - pós-treino/eficiência
---

# Fine-tuning

## O que é

Continuar o treino de um modelo pronto com dados de uma tarefa. Treinar todos os pesos é caro; o **LoRA** congela o modelo e treina só duas matrizes pequenas somadas aos pesos. O **QLoRA** faz o mesmo sobre um modelo [[Quantização|quantizado]].

## Por que fica aí

- `pós-treino/especialização`: o objetivo é o modelo ficar bom numa coisa específica.
- `pós-treino/eficiência`: LoRA e QLoRA existem para isso caber numa GPU comum.

## Vizinhos

- [[Unsloth]]: ferramenta para fazer isso rápido.
- [[Destilação]]: outra forma de pós-treino.
- [[Pesos abertos]]: só dá para fazer fine-tuning de quem tem os pesos.
