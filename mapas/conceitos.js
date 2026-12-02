// Dados do mapa. Para acrescentar algo novo:
//   1. um item em `nos`  (id único, nome, ano, raia, desc curta; meu: true se já estudei; aprox: true se o ano é aproximado)
//   2. uma ou mais linhas em `ligacoes`  ([de, para] ou [de, para, "salto"] para um traço tracejado)
// Os anos abaixo vêm da memória do autor do mapa: conferir na fonte primária antes de citar.
window.DADOS = {
  raias: [
    { id: "arq", nome: "Redes e arquitetura", cor: "#7aa2ff" },
    { id: "mem", nome: "Memória", cor: "#c58bff" },
    { id: "dad", nome: "Dados e treino", cor: "#f5b942" },
    { id: "pos", nome: "Pós-treino", cor: "#ff9f6b" },
    { id: "efi", nome: "Eficiência", cor: "#3fcf9f" },
    { id: "hw", nome: "Hardware", cor: "#ff7a8a" },
    { id: "sis", nome: "Sistema e agentes", cor: "#5ad1e6" },
    { id: "ava", nome: "Avaliação", cor: "#a3d977" },
    { id: "eco", nome: "Pesos abertos", cor: "#d98bd0" }
  ],
  nos: [
    // Redes e arquitetura
    { id: "perceptron", nome: "Perceptron", ano: 1958, raia: "arq", desc: "Um neurônio que aprende" },
    { id: "backprop", nome: "Backpropagation", ano: 1986, raia: "arq", desc: "Treina redes de várias camadas" },
    { id: "moe", nome: "Mixture of experts", ano: 1991, raia: "arq", desc: "Vários especialistas, um escolhe", meu: true },
    { id: "lstm", nome: "LSTM", ano: 1997, raia: "arq", desc: "Recorrente que guarda o passado" },
    { id: "lenet", nome: "CNN (LeNet)", ano: 1998, raia: "arq", desc: "Rede convolucional para imagens" },
    { id: "alexnet", nome: "AlexNet", ano: 2012, raia: "arq", desc: "Rede profunda vence, na GPU" },
    { id: "attention", nome: "Atenção", ano: 2014, raia: "arq", desc: "Olhar só o que importa na frase" },
    { id: "transformer", nome: "Transformer", ano: 2017, raia: "arq", desc: "Atenção no lugar da recorrência" },
    { id: "sparsemoe", nome: "MoE esparso", ano: 2017, raia: "arq", desc: "MoE em escala, poucos ativos" },
    { id: "bert", nome: "BERT", ano: 2018, raia: "arq", desc: "Pré-treino bidirecional" },
    { id: "ddpm", nome: "Difusão (DDPM)", ano: 2020, raia: "arq", desc: "Gera imagem tirando ruído" },
    { id: "flowm", nome: "Flow matching", ano: 2022, raia: "arq", desc: "Gera seguindo um campo de fluxo", meu: true },

    // Memória
    { id: "ntm", nome: "Neural Turing Machine", ano: 2014, raia: "mem", desc: "Rede com memória externa" },
    { id: "memnet", nome: "Memory Networks", ano: 2015, raia: "mem", desc: "Memória externa treinável" },
    { id: "latent", nome: "Memória latente", ano: 2026, raia: "mem", desc: "Estado no lugar do histórico", meu: true },

    // Dados e treino
    { id: "imagenet", nome: "ImageNet", ano: 2009, raia: "dad", desc: "Milhões de imagens rotuladas" },
    { id: "word2vec", nome: "word2vec", ano: 2013, raia: "dad", desc: "Palavras viram vetores" },
    { id: "scaling", nome: "Leis de escala", ano: 2020, raia: "dad", desc: "Mais escala, melhor modelo" },
    { id: "chinchilla", nome: "Chinchilla", ano: 2022, raia: "dad", desc: "Dados e parâmetros na medida" },

    // Pós-treino
    { id: "rlhf", nome: "RLHF", ano: 2017, raia: "pos", desc: "Aprender com preferência humana" },
    { id: "finetune", nome: "Fine-tuning", ano: 2018, raia: "pos", desc: "Adaptar um modelo pronto", meu: true },
    { id: "lora", nome: "LoRA", ano: 2021, raia: "pos", desc: "Ajustar poucos pesos extras" },
    { id: "instructgpt", nome: "InstructGPT", ano: 2022, raia: "pos", desc: "Modelo que segue instruções" },
    { id: "qlora", nome: "QLoRA", ano: 2023, raia: "pos", desc: "LoRA sobre modelo quantizado" },
    { id: "unsloth", nome: "Unsloth", ano: 2023, raia: "pos", desc: "Fine-tuning mais barato", meu: true },

    // Eficiência
    { id: "poda", nome: "Poda", ano: 1989, raia: "efi", desc: "Tirar pesos que não fazem falta", meu: true },
    { id: "decod", nome: "Decodificação", ano: 2014, aprox: true, raia: "efi", desc: "Escolher o próximo token", meu: true },
    { id: "destil", nome: "Destilação", ano: 2015, raia: "efi", desc: "Aluno pequeno imita o grande", meu: true },
    { id: "quant", nome: "Quantização", ano: 2015, raia: "efi", desc: "Números menores, menos memória", meu: true },
    { id: "kv", nome: "KV cache", ano: 2018, aprox: true, raia: "efi", desc: "Não recalcular o passado", meu: true },
    { id: "specdec", nome: "Decod. especulativa", ano: 2022, raia: "efi", desc: "Rascunhar e conferir em lote" },
    { id: "int8", nome: "LLM.int8()", ano: 2022, raia: "efi", desc: "8 bits em LLMs grandes" },
    { id: "flash", nome: "FlashAttention", ano: 2022, raia: "efi", desc: "Atenção sem estourar a memória" },
    { id: "wanda", nome: "Wanda", ano: 2023, raia: "efi", desc: "Podar LLM sem retreinar", meu: true },
    { id: "paged", nome: "PagedAttention", ano: 2023, raia: "efi", desc: "KV cache em páginas (vLLM)" },
    { id: "mla", nome: "Atenção latente (MLA)", ano: 2024, raia: "efi", desc: "KV cache em espaço latente" },

    // Hardware
    { id: "wall", nome: "Largura de banda de memória", ano: 1995, raia: "hw", desc: "A memória não acompanha o chip", meu: true },
    { id: "gpu", nome: "Aceleradores de IA", ano: 2007, raia: "hw", desc: "GPU vira máquina de treinar", meu: true },
    { id: "tpu", nome: "TPU", ano: 2016, raia: "hw", desc: "Chip do Google para redes" },

    // Sistema e agentes
    { id: "rag", nome: "RAG", ano: 2020, raia: "sis", desc: "Buscar texto em vez de decorar", meu: true },
    { id: "cot", nome: "Chain-of-thought", ano: 2022, raia: "sis", desc: "Raciocinar passo a passo" },
    { id: "react", nome: "ReAct", ano: 2022, raia: "sis", desc: "Raciocinar e agir em ciclo" },
    { id: "tools", nome: "Chamada de funções", ano: 2023, raia: "sis", desc: "O modelo chama ferramentas" },
    { id: "mcp", nome: "MCP", ano: 2024, raia: "sis", desc: "Protocolo de ferramentas" },
    { id: "harness", nome: "Harness", ano: 2025, aprox: true, raia: "sis", desc: "O laço do agente em volta", meu: true },
    { id: "skills", nome: "Skills", ano: 2025, aprox: true, raia: "sis", desc: "Instruções sob demanda", meu: true },

    // Avaliação
    { id: "mnist", nome: "MNIST", ano: 1998, raia: "ava", desc: "Dígitos escritos à mão" },
    { id: "bench", nome: "Benchmarks", ano: 2009, raia: "ava", desc: "Uma régua comum (ImageNet)", meu: true },
    { id: "glue", nome: "GLUE", ano: 2018, raia: "ava", desc: "Régua de compreensão de texto" },
    { id: "mmlu", nome: "MMLU", ano: 2020, raia: "ava", desc: "Conhecimento em 57 áreas" },

    // Pesos abertos
    { id: "gpt2", nome: "GPT-2", ano: 2019, raia: "eco", desc: "Pesos liberados aos poucos" },
    { id: "open", nome: "Pesos abertos", ano: 2023, raia: "eco", desc: "Modelos com pesos publicados", meu: true },
    { id: "ergo", nome: "Ergo", ano: 2026, raia: "eco", desc: "Modelo aberto da Amazon", meu: true }
  ],
  ligacoes: [
    ["perceptron", "backprop"],
    ["backprop", "moe"], ["backprop", "lstm"], ["backprop", "lenet"], ["backprop", "poda"],
    ["backprop", "destil"], ["backprop", "ddpm"], ["backprop", "finetune"],
    ["lstm", "attention"], ["lstm", "ntm"], ["lstm", "decod"],
    ["ntm", "memnet"],
    ["attention", "transformer"],
    ["moe", "sparsemoe"],
    ["transformer", "bert"], ["transformer", "kv"], ["transformer", "scaling"],
    ["transformer", "rag"], ["transformer", "cot"], ["transformer", "gpt2"],
    ["scaling", "chinchilla"],
    ["finetune", "lora"], ["lora", "qlora"], ["qlora", "unsloth"],
    ["finetune", "instructgpt"], ["rlhf", "instructgpt"],
    ["poda", "quant"], ["poda", "wanda"],
    ["quant", "int8"],
    ["decod", "specdec"],
    ["kv", "paged"], ["kv", "mla"],
    ["mla", "latent"],
    ["flowm", "latent", "salto"],
    ["bench", "latent", "salto"],
    ["ddpm", "flowm"],
    ["wall", "gpu"], ["wall", "flash"], ["gpu", "alexnet"], ["gpu", "tpu"],
    ["imagenet", "alexnet"], ["imagenet", "bench"],
    ["bench", "glue"], ["glue", "mmlu"],
    ["cot", "react"], ["react", "tools"], ["tools", "mcp"],
    ["react", "harness"], ["mcp", "harness"], ["harness", "skills"],
    ["gpt2", "open"], ["open", "ergo"]
  ]
};
