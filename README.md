# 🦖 Dino AI - Rede Neural com Algoritmo Genético

Implementação de uma rede neural que aprende a jogar o jogo do dinossauro do Chrome usando algoritmo genético.

## 📋 Descrição

Este projeto utiliza uma rede neural artificial combinada com um algoritmo genético para treinar dinossauros virtuais a jogar o famoso jogo offline do Google Chrome. Cada dinossauro tem seu próprio "cérebro" (rede neural) que evolui ao longo das gerações.

## 🧠 Como Funciona

### Rede Neural
- **Camada de Entrada (4 neurônios):**
  - Distância até o próximo obstáculo
  - Altura do próximo obstáculo
  - Velocidade atual do jogo
  - Posição vertical do dinossauro

- **Camada Oculta:** 8 neurônios com função de ativação sigmoid

- **Camada de Saída (2 neurônios):**
  - Neurônio 1: Decisão de pular
  - Neurônio 2: Decisão de abaixar

### Algoritmo Genético

1. **População Inicial:** 50 dinossauros com pesos aleatórios
2. **Seleção:** Os dinossauros jogam e acumulam pontos (fitness)
3. **Reprodução:**
   - O melhor dinossauro sempre sobrevive (elitismo)
   - Os outros são criados através de crossover entre os melhores pais
   - Seleção por torneio para escolher os pais
4. **Mutação:** Taxa de 10% para introduzir variação genética
5. **Nova Geração:** Repete o processo

## 🚀 Como Usar

1. Abra o arquivo `index.html` no seu navegador
2. Clique em "▶ Iniciar Treinamento" para começar
3. Acompanhe as estatísticas:
   - **Geração:** Número da geração atual
   - **Dino Atual:** Qual dinossauro está jogando
   - **Melhor Score:** Melhor pontuação de todos os tempos
   - **Score Atual:** Pontuação do dinossauro atual

### Controles

- **▶ Iniciar Treinamento:** Começa o treinamento automático
- **⏸ Pausar Treinamento:** Pausa o treinamento
- **🔄 Reiniciar:** Reinicia todo o processo (nova população)
- **Velocidade:** Ajusta a velocidade da simulação (1x a 10x)

## 📁 Estrutura do Projeto

```
dino_nn/
├── index.html              # Página principal do jogo
├── src/
│   ├── neuralNetwork.js    # Implementação da rede neural
│   ├── dinoAgent.js        # Classe do agente (dinossauro com rede neural)
│   ├── geneticAlgorithm.js # Implementação do algoritmo genético
│   ├── app.js              # Lógica principal do treinamento
│   ├── dino.min.js         # Jogo do dinossauro (minificado)
│   ├── dino.js             # Jogo do dinossauro (código fonte)
│   └── interface.html      # Interface alternativa com painel de controle
└── README.md               # Este arquivo
```

## 🔧 Arquitetura Técnica

### NeuralNetwork (neuralNetwork.js)
- Implementação de rede neural feedforward
- Funções de multiplicação e adição de matrizes
- Função de ativação sigmoid
- Métodos para clonagem, crossover e mutação

### DinoAgent (dinoAgent.js)
- Encapsula a rede neural
- Método `think()` para tomar decisões
- Armazena score e fitness
- Métodos para reprodução genética

### GeneticAlgorithm (geneticAlgorithm.js)
- Gerencia a população de dinossauros
- Implementa seleção por torneio
- Controla as gerações
- Calcula estatísticas

### App (app.js)
- Loop principal do jogo
- Integração com o jogo do dinossauro
- Coleta de inputs do ambiente
- Execução de ações (pular/abaixar)
- Atualização da interface

## 📊 Resultados Esperados

- **Gerações 1-5:** Dinossauros geralmente morrem rapidamente, comportamento aleatório
- **Gerações 5-20:** Começam a aprender a pular obstáculos básicos
- **Gerações 20-50:** Melhor timing nos pulos, maior sobrevivência
- **Gerações 50+:** Estratégias refinadas, scores muito altos

## 🎯 Parâmetros Ajustáveis

No arquivo `app.js`, você pode modificar:

```javascript
const POPULATION_SIZE = 50;  // Tamanho da população
const MUTATION_RATE = 0.1;   // Taxa de mutação (10%)
```

Na classe `DinoAgent`, você pode ajustar a arquitetura da rede:

```javascript
this.brain = new NeuralNetwork(4, 8, 2);
// (inputs, hidden, outputs)
```

## 🧪 Experimentos Sugeridos

1. **Aumentar a população:** Tente com 100 ou 200 dinossauros
2. **Ajustar taxa de mutação:** Teste com 0.05 ou 0.2
3. **Modificar a rede neural:** Adicione mais neurônios na camada oculta
4. **Adicionar mais camadas:** Implemente uma rede neural profunda
5. **Novos inputs:** Adicione informações sobre múltiplos obstáculos

## 📚 Conceitos Aprendidos

- Redes Neurais Artificiais
- Algoritmos Genéticos
- Aprendizado por Reforço
- Seleção Natural Artificial
- Crossover e Mutação
- Normalização de Dados

## 🤝 Contribuindo

Sinta-se livre para experimentar e melhorar o código! Algumas ideias:

- Implementar salvamento/carregamento de melhores cérebros
- Adicionar gráficos de evolução
- Implementar diferentes estratégias de seleção
- Adicionar visualização da rede neural em tempo real

## 📝 Sobre o Jogo Original

T-Rex Runner é um Easter Egg no Google Chrome que aparece quando você perde a conexão com a internet. [Aqui](https://www.blog.google/products/chrome/chrome-dino/) está a origem deste jogo.

O jogo do dino foi extraído do [código fonte](https://cs.chromium.org/chromium/src/components/neterror/resources/offline.js) do Chromium no commit `24d8c44`

---

**Desenvolvido com ❤️ para aprender sobre IA e Machine Learning**
