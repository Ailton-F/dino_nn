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
    for (let i = 0; i < speed; i++) {
        if (Runner.instance_ && Runner.instance_.playing) {
            think();
        }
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

    // Obter informações do jogo
    const inputs = getGameInputs();

    // Se não há obstáculos visíveis, não fazer nada
    if (inputs.distance === 1000) {
        return;
    }

    // Pensar e tomar decisão
    const decision = currentDino.think(inputs);

    // Executar a ação
    if (decision.jump && Runner.instance_.tRex.jumping === false &&
        Runner.instance_.tRex.ducking === false) {
        // Simular tecla de espaço para pular
        Runner.instance_.tRex.startJump(Runner.instance_.currentSpeed);
    }

    if (decision.duck && !Runner.instance_.tRex.jumping) {
        // Simular tecla para abaixar
        if (!Runner.instance_.tRex.ducking) {
            Runner.instance_.tRex.setDuck(true);
        }
    } else if (Runner.instance_.tRex.ducking) {
        // Levantar se não deve mais abaixar
        Runner.instance_.tRex.setDuck(false);
    }

    // Atualizar score
    currentDino.score = Runner.instance_.distanceMeter.getActualDistance(Runner.instance_.distanceRan);
}

function getGameInputs() {
    const tRex = Runner.instance_.tRex;
    const obstacles = Runner.instance_.horizon.obstacles;

    let distance = 1000; // Distância padrão grande
    let obstacleHeight = 0;

    // Encontrar o próximo obstáculo
    if (obstacles.length > 0) {
        for (let obstacle of obstacles) {
            if (obstacle.xPos > tRex.xPos) {
                distance = obstacle.xPos - tRex.xPos;
                obstacleHeight = obstacle.yPos;
                break;
            }
        }
    }

    return {
        distance: distance,
        obstacleHeight: obstacleHeight,
        speed: Runner.instance_.currentSpeed,
        dinoY: tRex.yPos
    };
}

function handleDeath() {
    const currentDino = ga.getCurrentDino();
    currentDino.alive = false;

    console.log(`Dino ${ga.currentDino + 1} morreu com score: ${currentDino.score}`);

    // Reiniciar o jogo
    Runner.instance_.restart();

    // Próximo dino
    ga.nextDino();

    console.log(`Geração: ${ga.generation}, Dino: ${ga.currentDino + 1}/${ga.populationSize}`);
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
    if (bestElement) bestElement.textContent = stats.allTimeBestScore;
    if (currentElement) currentElement.textContent = stats.currentScore;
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