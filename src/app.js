const nn = new NeuralNetwork(3, 5, 2);
console.log('Neural Network created:', nn);

document.addEventListener('DOMContentLoaded', () => {
    console.log('Document is ready!');
});

const showScoreBtn = document.getElementById('showScore')
showScoreBtn.addEventListener('click', () => {
//    console(Runner.instance_.distanceMeter.highScore);
    console.log(Runner.instance_.distanceMeter.getActualDistance(Runner.instance_.distanceRan));
});

// Descobrir como faço para saber se o dino morreu


// Velociddade: Runner.instance_.currentSpeed
// Pontuação: Runner.instance_.distanceMeter.highScore
// Estado (morto/vivo): Runner.instance_.crashed
// Distância percorrida: Runner.instance_.distanceRan ou Runner.instance_.distanceMeter.getActualDistance(Runner.instance_.distanceRan)
// Reiniciar o jogo: Runner.instance_.restart()
// Iniciar o jogo: Runner.instance_.play()
// Pausar o jogo: Runner.instance_.stop()
// Obter o dino: Runner.instance_.tRex
// Obter os obstáculos: Runner.instance_.horizon.obstacles
// Distancia do dino ao próximo obstáculo: Runner.instance_.horizon.obstacles[0].xPos - Runner.instance_.tRex.xPos
// Altura do próximo obstáculo: Runner.instance_.horizon.obstacles[0].yPos
// Tipo do próximo obstáculo: Runner.instance_.horizon.obstacles[0].typeConfig.type
// Altura atual do dino: Runner.instance_.tRex.yPos