---
tipo: fonte
data: 2026-12-01
url:
lida: true
---

# Bezos: Ergo, o modelo aberto da Amazon (fio de 4 posts no X)

Guardado a partir de um print; falta o link do post.

## O que diz

| Afirmação | Itens |
| --- | --- |
| Ergo é um modelo aberto da Amazon | [[Ergo]], [[Pesos abertos]] |
| *Mixture of experts* de 1,1 trilhão de parâmetros, 55 bilhões ativos por token | [[Mixture of experts]] |
| Dá para fazer fine-tuning, modificar e usar em produto comercial | [[Pesos abertos]], [[Fine-tuning]] |
| Roda no seu hardware ou no Bedrock | [[Pesos abertos]] |
| É #1 ou #2 em benchmarks entre os modelos abertos | [[Benchmarks]] |
| Em Trainium3 com o Trainium3SR, um chip de decodificação com SRAM, gera 2.200 tokens de saída por segundo | [[Aceleradores de IA]], [[Decodificação]], [[Largura de banda de memória]] |
| Trainium4: 10x o cálculo, 5x a largura de banda e 2x a capacidade de memória do Trainium3 | [[Aceleradores de IA]], [[Largura de banda de memória]] |

## Como ler este post no mapa

O post parece ser sobre um modelo, mas metade dele é sobre **hardware**: a Amazon vende chips, e o Ergo é a vitrine. Por isso a camada `hardware` entrou na grade.

O fio que liga tudo: um MoE de 1,1 trilhão precisa guardar todos os especialistas na memória do chip, e gerar cada token é ler pesos dessa memória. Logo, a velocidade depende da [[Largura de banda de memória]], e um chip de decodificação com SRAM ataca exatamente isso.

## O que ficou de fora

- O mercado: modelo aberto americano contra os abertos chineses, e a Amazon contra NVIDIA nos chips. A grade não tem eixo para isso (ver [[Pesos abertos]]).
