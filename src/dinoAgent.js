// Classe que representa cada dinossauro (agente) com sua rede neural
class DinoAgent {
    constructor(brain) {
        // Se receber uma rede neural, usa ela, senão cria uma nova
        if (brain) {
            this.brain = brain;
        } else {
            // Inputs: distância ao obstáculo, altura do obstáculo, velocidade do jogo, altura do dino
            // Hidden: 4 neurônios
            // Outputs: pular, abaixar, ir reto
            this.brain = new NeuralNetwork(4, 4, 3);
        }

        this.score = 0;
        this.fitness = 0;
        this.alive = true;
        this.finalOutput = [];
    }

    // Decide se deve pular, abaixar ou ir reto baseado nas entradas
    think(inputs, returnHidden = false) {
        // Normalizar os inputs para valores entre 0 e 1
        let normalizedInputs = [
            inputs.distance / 1000,  // Distância normalizada
            inputs.obstacleHeight / 100,  // Altura normalizada
            inputs.speed / 20,  // Velocidade normalizada
            inputs.dinoY / 100  // Altura do dino normalizada
        ];

        // Obter a decisão da rede neural
        const brainOutput = this.brain.feedForward(normalizedInputs, returnHidden);
        this.finalOutput = returnHidden ? brainOutput.output : brainOutput;

        console.log(brainOutput);
        if (returnHidden) {
            const output = brainOutput.output;
            const maxIndex = output.indexOf(Math.max(...output));
            return {
                decision: {
                    jump: maxIndex === 0,
                    duck: maxIndex === 1,
                    straight: maxIndex === 2
                },
                hidden: brainOutput.hidden,
                inputs: normalizedInputs
            };
        }

        const output = brainOutput;
        const maxIndex = output.indexOf(Math.max(...output));

        return {
            jump: maxIndex === 0,
            duck: maxIndex === 1,
            straight: maxIndex === 2
        };
    }

    // Calcular fitness baseado no score
    calculateFitness() {
        // Usamos uma função exponencial para que scores negativos não zerem o fitness
        // e para recompensar exponencialmente scores mais altos.
        // O score é normalizado para evitar números excessivamente grandes.
        this.fitness = Math.exp(this.score / 100);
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
