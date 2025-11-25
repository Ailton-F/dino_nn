// Variáveis globais
let ga; // Algoritmo genético
let isTraining = false;
let frameCount = 0;
let speed = 1; // Velocidade de simulação

// Configurações
const POPULATION_SIZE = 50;
const MUTATION_RATE = 0.1;

document.addEventListener('DOMContentLoaded', () => {
    console.log('Document is ready!');

    // Inicializar o algoritmo genético
    ga = new GeneticAlgorithm(POPULATION_SIZE, MUTATION_RATE);

    // Configurar os botões
    setupButtons();

    // Iniciar o jogo
    if (typeof Runner !== 'undefined' && Runner.instance_) {
        Runner.instance_.play();
    }
});

function setupButtons() {
    const startBtn = document.getElementById('startTraining');
    const stopBtn = document.getElementById('stopTraining');
    const resetBtn = document.getElementById('resetTraining');
    const speedSlider = document.getElementById('speedSlider');

    if (startBtn) {
        startBtn.addEventListener('click', startTraining);
    }

    if (stopBtn) {
        stopBtn.addEventListener('click', stopTraining);
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', resetTraining);
    }

    if (speedSlider) {
        speedSlider.addEventListener('input', (e) => {
            speed = parseInt(e.target.value);
            document.getElementById('speedValue').textContent = speed + 'x';
        });
    }
}

function startTraining() {
    isTraining = true;
    console.log('Treinamento iniciado!');

    // Garantir que o jogo está rodando
    if (Runner.instance_ && !Runner.instance_.playing) {
        Runner.instance_.play();
        Runner.instance_.tRex.startJump(0);
    }

    // Iniciar o loop de treinamento
    requestAnimationFrame(gameLoop);
}

function stopTraining() {
    isTraining = false;
    console.log('Treinamento pausado!');
}

function resetTraining() {
    isTraining = false;
    ga.reset();

    if (Runner.instance_) {
        Runner.instance_.restart();
    }

    updateStats();
    console.log('Treinamento resetado!');
}

function gameLoop() {
    if (!isTraining) return;

    if (Runner.instance_.crashed) {
        handleDeath();
    }

    // Executar múltiplos frames baseado na velocidade
    if (Runner.instance_ && Runner.instance_.playing) {
        think();
    }

    // Atualizar estatísticas periodicamente
    frameCount++;
    if (frameCount % 10 === 0) {
        updateStats();
    }

    // Continuar o loop
    requestAnimationFrame(gameLoop);
}

function think() {
    if (!Runner.instance_ || !Runner.instance_.playing) return;

    const currentDino = ga.getCurrentDino();
    const tRex = Runner.instance_.tRex;
    const obstacles = Runner.instance_.horizon.obstacles;

    // --- RECOMPENSA POR SOBREVIVÊNCIA ---
    currentDino.score += 0.1;

    // --- RECOMPENSA POR PASSAR OBSTÁCULOS ---
    obstacles.forEach(obstacle => {
        // Verifica se o dinossauro acabou de passar do obstáculo e se o obstáculo ainda não foi pontuado.
        if (!obstacle.scored && obstacle.xPos + obstacle.width < tRex.xPos) {
            currentDino.score += 25; // Recompensa grande e única
            obstacle.scored = true; // Marca como pontuado para não recompensar de novo
        }
    });

    // --- LÓGICA DA REDE NEURAL ---
    const inputs = getGameInputs();

    // Penalizar ações desnecessárias se não houver obstáculo à vista
    if (inputs.distance > 900) { // Usando > 900 como margem para "nenhum obstáculo"
        const decision = currentDino.think(inputs, false).decision || currentDino.think(inputs, false);
        if (decision.jump || decision.duck) {
            currentDino.score -= 2.0; // Punição AUMENTADA por pular ou abaixar no vazio
        }
        // Nenhuma ação de pulo ou desvio é executada se o caminho estiver livre
        updateNNVisualization(inputs, null, { straight: true });
        return;
    }

    // Tomar a decisão com base nos inputs
    const agentOutput = currentDino.think(inputs, true);
    const decision = agentOutput.decision;

    // Executar a ação
    if (decision.jump && !tRex.jumping && !tRex.ducking) {
        tRex.startJump(Runner.instance_.currentSpeed);
    } else if (!decision.jump && tRex.jumping) {
        tRex.stopJump(Runner.instance_.currentSpeed);
    }

    if (decision.duck && !tRex.jumping) {
        if (!tRex.ducking) tRex.setDuck(true);
    } else if (tRex.ducking) {
        tRex.setDuck(false);
    }

    // Atualizar a visualização da rede neural
    updateNNVisualization(agentOutput.inputs, agentOutput.hidden, decision);
}

function updateNNVisualization(inputs, hidden, decision) {
    // Limpar classes ativas anteriores
    for (let i = 0; i < 4; i++) document.getElementById(`nn-input-${i}`)?.classList.remove('active');
    for (let i = 0; i < 8; i++) document.getElementById(`nn-hidden-${i}`)?.classList.remove('active');
    for (let i = 0; i < 3; i++) document.getElementById(`nn-output-${i}`)?.classList.remove('active');

    // Ativar neurônios de entrada que têm valor
    if (inputs) {
        const inputValues = Object.values(inputs);
        for (let i = 0; i < inputValues.length; i++) {
            if (inputValues[i] > 0) {
                document.getElementById(`nn-input-${i}`)?.classList.add('active');
            }
        }
    }

    // Ativar neurônios da camada oculta
    if (hidden) {
        for (let i = 0; i < hidden.length; i++) {
            if (hidden[i] > 0.5) { // Limiar de ativação
                document.getElementById(`nn-hidden-${i}`)?.classList.add('active');
            }
        }
    }

    // Ativar neurônio de saída da decisão tomada
    if (decision) {
        if (decision.jump) document.getElementById('nn-output-0')?.classList.add('active');
        else if (decision.duck) document.getElementById('nn-output-1')?.classList.add('active');
        else if (decision.straight) document.getElementById('nn-output-2')?.classList.add('active');
    }
}

function getGameInputs() {
    const tRex = Runner.instance_.tRex;
    const obstacles = Runner.instance_.horizon.obstacles;

    let distance = 1000;
    let obstacleHeight = 0;
    let obstacleWidth = 0;
    let obstacleType = '';

    // Encontrar o próximo obstáculo
    const nextObstacle = obstacles.find(o => o.xPos > tRex.xPos);

    if (nextObstacle) {
        distance = nextObstacle.xPos - tRex.xPos - tRex.config.WIDTH;
        obstacleHeight = nextObstacle.yPos;
        obstacleWidth = nextObstacle.width;
        obstacleType = nextObstacle.typeConfig.type;
    }

    data = {
        distance: distance,
        obstacleHeight: obstacleHeight,
        obstacleWidth: obstacleWidth,
        speed: Runner.instance_.currentSpeed,
        dinoY: tRex.yPos
    }

    return data;
}

function handleDeath() {
    const deadDino = ga.getCurrentDino();
    deadDino.alive = false;

    // Grande penalidade por morrer
    deadDino.score -= 50;

    console.clear();
    console.log(`Dino ${ga.currentDino + 1} morreu! Score final: ${deadDino.score.toFixed(2)}`);

    // Exibir resumo da geração no console
    logGenerationSummary();

    // Reiniciar o jogo
    Runner.instance_.restart();

    // Próximo dino
    ga.nextDino();

    console.log(`Próximo Dino: ${ga.currentDino + 1}/${ga.populationSize}`);
}

function logGenerationSummary() {
    console.log(`--- Geração ${ga.generation} Resumo ---`);
    let scores = ga.population.map((dino, index) => `Dino ${index + 1}: ${dino.score.toFixed(2)}`);
    console.log(scores.join(' | '));
    console.log(`Melhor Score da Geração: ${ga.bestScore.toFixed(2)}`);
    
}




function updateStats() {
    const stats = ga.getStats();

    // Atualizar elementos da interface
    const genElement = document.getElementById('generation');
    const dinoElement = document.getElementById('currentDino');
    const bestElement = document.getElementById('bestScore');
    const currentElement = document.getElementById('currentScore');

    if (genElement) genElement.textContent = stats.generation;
    if (dinoElement) dinoElement.textContent = `${stats.currentDino}/${stats.totalDinos}`;
    if (bestElement) bestElement.textContent = Math.round(stats.allTimeBestScore);
    if (currentElement) currentElement.textContent = Math.round(stats.currentScore);
}

// Referências úteis (mantidas como comentário)
// Velocidade: Runner.instance_.currentSpeed
// Pontuação: Runner.instance_.distanceMeter.highScore
// Estado (morto/vivo): Runner.instance_.crashed
// Distância percorrida: Runner.instance_.distanceRan
// Reiniciar o jogo: Runner.instance_.restart()
// Iniciar o jogo: Runner.instance_.play()
// Pausar o jogo: Runner.instance_.stop()
// Obter o dino: Runner.instance_.tRex
// Obter os obstáculos: Runner.instance_.horizon.obstacles
// Altura atual do dino: Runner.instance_.tRex.yPos