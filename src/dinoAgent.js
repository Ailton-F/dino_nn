// Classe que representa cada dinossauro (agente) com sua rede neural
class DinoAgent {
    constructor(brain) {
        // Se receber uma rede neural, usa ela, senão cria uma nova
        if (brain) {
            this.brain = brain;
        } else {
            // Inputs: distância ao obstáculo, altura do obstáculo, velocidade do jogo, altura do dino
            // Hidden: 8 neurônios
            // Outputs: pular, abaixar
            this.brain = new NeuralNetwork(4, 8, 2);
        }

        this.score = 0;
        this.fitness = 0;
        this.alive = true;
    }

    // Decide se deve pular ou abaixar baseado nas entradas
    think(inputs) {
        // Normalizar os inputs para valores entre 0 e 1
        let normalizedInputs = [
            inputs.distance / 1000,  // Distância normalizada
            inputs.obstacleHeight / 100,  // Altura normalizada
            inputs.speed / 20,  // Velocidade normalizada
            inputs.dinoY / 100  // Altura do dino normalizada
        ];

        // Obter a decisão da rede neural
        let output = this.brain.feedForward(normalizedInputs);

        // output[0] = probabilidade de pular
        // output[1] = probabilidade de abaixar

        return {
            jump: output[0] > 0.5,
            duck: output[1] > 0.5
        };
    }

    // Calcular fitness baseado no score
    calculateFitness() {
        this.fitness = this.score * this.score;
    }

    // Criar um clone deste dino
    clone() {
        return new DinoAgent(this.brain.clone());
    }

    // Criar um filho através do crossover com outro dino
    crossover(partner) {
        let childBrain = this.brain.crossover(partner.brain);
        return new DinoAgent(childBrain);
    }

    // Aplicar mutação
    mutate(mutationRate) {
        this.brain.mutate(mutationRate);
    }
}
