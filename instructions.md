# Instruções para Uso

## Arquivos Criados

Foram criados os seguintes arquivos para implementar a rede neural:

1. **src/dinoAgent.js** - Classe que representa cada dinossauro com sua rede neural
2. **src/geneticAlgorithm.js** - Gerencia a população e evolução
3. **src/app.js** - Lógica principal do treinamento (ATUALIZADO)
4. **src/neuralNetwork.js** - Rede neural (BUG CORRIGIDO)
5. **src/interface.html** - Nova interface com painel de controle completo

## Como Usar

### Opção 1: Usando a interface completa (RECOMENDADO)

1. Abra o arquivo **src/interface.html** no navegador
2. Você verá uma interface moderna com:
   - Painel de estatísticas (Geração, Dino Atual, Melhor Score, Score Atual)
   - Botões de controle (Iniciar, Pausar, Reiniciar)
   - Controle de velocidade da simulação (1x até 10x)
3. Clique em "Iniciar Treinamento" e observe os dinossauros aprendendo!

### Opção 2: Modificar o index.html existente

Para usar o index.html existente, você precisa adicionar os seguintes elementos HTML antes do fechamento do body:

```html
<!-- Adicionar antes de </body> -->
<div style="position: fixed; top: 10px; right: 10px; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <h3>Controle de Treinamento</h3>
    <div>Geração: <span id="generation">1</span></div>
    <div>Dino: <span id="currentDino">0/50</span></div>
    <div>Melhor Score: <span id="bestScore">0</span></div>
    <div>Score Atual: <span id="currentScore">0</span></div>
    <br>
    <button id="startTraining">Iniciar</button>
    <button id="stopTraining">Pausar</button>
    <button id="resetTraining">Reiniciar</button>
    <br><br>
    <label>Velocidade: <input type="range" id="speedSlider" min="1" max="10" value="1"></label>
    <span id="speedValue">1x</span>
</div>

<!-- Adicionar os scripts na ordem correta -->
<script src="src/neuralNetwork.js"></script>
<script src="src/dinoAgent.js"></script>
<script src="src/geneticAlgorithm.js"></script>
<script src="src/app.js"></script>
```

## Correções Realizadas

### 1. Bug Corrigido em neuralNetwork.js
O método `crossoverMatrix` não estava retornando o resultado. Isso foi corrigido adicionando `return result;` no final do método.

### 2. Arquitetura da Rede Neural

A rede neural foi configurada com:
- **4 inputs:** distância ao obstáculo, altura do obstáculo, velocidade, altura do dino
- **8 neurônios na camada oculta**
- **2 outputs:** decisão de pular e decisão de abaixar

### 3. Algoritmo Genético

Implementado com:
- **População:** 50 dinossauros
- **Taxa de mutação:** 10%
- **Elitismo:** O melhor sempre sobrevive
- **Seleção por torneio:** Para escolher os pais

## Como Funciona

1. **Inicialização:** 50 dinossauros são criados com redes neurais aleatórias
2. **Jogo:** Cada dinossauro joga até morrer
3. **Avaliação:** O score é usado para calcular o fitness
4. **Seleção:** Os melhores dinossauros são selecionados
5. **Reprodução:** Novos dinossauros são criados através de crossover
6. **Mutação:** Pequenas alterações aleatórias são aplicadas
7. **Nova Geração:** O processo recomeça

## Dicas para Melhor Treinamento

1. **Aumente a velocidade:** Use 5x ou 10x para acelerar o treinamento
2. **Seja paciente:** As primeiras gerações serão ruins, mas melhoram rapidamente
3. **Observe os padrões:** Após 20-30 gerações, você verá comportamentos interessantes
4. **Experimente:** Modifique os parâmetros e veja como afeta o aprendizado

## Estatísticas Importantes

- **Geração:** Mostra qual geração está sendo treinada
- **Dino Atual:** Qual dinossauro da população está jogando
- **Melhor Score:** Melhor pontuação de TODOS os tempos
- **Score Atual:** Pontuação do dinossauro que está jogando agora

## Próximos Passos (Melhorias Futuras)

1. Adicionar salvamento do melhor cérebro no localStorage
2. Implementar gráficos de evolução
3. Visualizar a rede neural em tempo real
4. Adicionar mais inputs (múltiplos obstáculos)
5. Implementar uma camada neural profunda

Divirta-se assistindo os dinossauros aprenderem a jogar!
