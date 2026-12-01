# Grade

Precisa do plugin comunitário **Dataview**. Sem ele, os blocos abaixo aparecem como código.

## Por célula

```dataview
TABLE WITHOUT ID celula AS "Célula", unique(rows.file.link) AS "Itens"
FROM "itens"
FLATTEN ocupa AS c
GROUP BY c AS celula
SORT celula ASC
```

## Por camada

```dataview
TABLE WITHOUT ID camada AS "Camada", unique(rows.file.link) AS "Itens"
FROM "itens"
FLATTEN ocupa AS c
FLATTEN split(c, "/")[0] AS camada
GROUP BY camada
```

## Por problema

```dataview
TABLE WITHOUT ID problema AS "Problema", unique(rows.file.link) AS "Itens"
FROM "itens"
FLATTEN ocupa AS c
FLATTEN split(c, "/")[1] AS problema
GROUP BY problema
```

## Fora da grade

```dataview
LIST FROM "itens"
WHERE length(default(ocupa, list())) = 0
```

## Modelos

```dataview
TABLE WITHOUT ID file.link AS "Modelo", usa AS "Usa"
FROM "modelos"
```

## Fontes

```dataview
TABLE WITHOUT ID file.link AS "Fonte", data AS "Data", lida AS "Lida"
FROM "fontes"
SORT data DESC
```

## Células fora dos eixos

Erros de digitação em `ocupa` aparecem aqui.

```dataview
TABLE WITHOUT ID file.link AS "Item", c AS "Célula"
FROM "itens"
FLATTEN ocupa AS c
WHERE !contains(list("hardware", "dados", "arquitetura", "treino", "pós-treino", "inferência", "sistema", "avaliação"), split(c, "/")[0]) OR !contains(list("capacidade", "eficiência", "especialização", "memória", "confiabilidade"), split(c, "/")[1])
```
