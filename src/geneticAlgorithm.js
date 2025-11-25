// Classe que gerencia o algoritmo genético
class GeneticAlgorithm {
    constructor(populationSize, mutationRate) {
        this.populationSize = populationSize;
        this.mutationRate = mutationRate;
        this.generation = 1;
        this.population = [];
        this.currentDino = 0;
        this.bestScore = 0;
        this.bestFitness = 0;
        this.allTimeBestScore = 0;

        // Criar a população inicial
        for (let i = 0; i < this.populationSize; i++) {
            this.population.push(new DinoAgent());
        }
    }

    // Obtém o dinossauro atual que está jogando
    getCurrentDino() {
        return this.population[this.currentDino];
    }

    // Avança para o próximo dinossauro ou próxima geração
    nextDino() {
        this.currentDino++;

        // Se todos os dinos da geração atual morreram
        if (this.currentDino >= this.populationSize) {
            this.nextGeneration();
            this.currentDino = 0;
        }

        return this.getCurrentDino();
    }

    // Cria a próxima geração através de seleção natural
    nextGeneration() {
        // Calcular fitness de todos os dinos
        let totalFitness = 0;
        for (let dino of this.population) {
            dino.calculateFitness();
            totalFitness += dino.fitness;
        }

        // Encontrar o melhor dino desta geração
        let bestDino = this.population[0];
        for (let dino of this.population) {
            if (dino.score > this.bestScore) {
                this.bestScore = dino.score;
                bestDino = dino;
                console.log(`Melhor dinossauro: ${bestDino}`);
            }
            if (dino.fitness > this.bestFitness) {
                this.bestFitness = dino.fitness;
            }
        }

        if (this.bestScore > this.allTimeBestScore) {
            this.allTimeBestScore = this.bestScore;
        }

        // Criar nova população
        let newPopulation = [];

        // Manter o melhor dino (elitismo)
        newPopulation.push(bestDino.clone());

        // Gerar o resto da população através de seleção e crossover
        for (let i = 1; i < this.populationSize; i++) {
            // Há dois metodos de popular.
            // Vou usar o método de mutação genetica do melhor individuo para gerar os outros individuos.
            let clone = bestDino.clone();
            clone.mutate(this.mutationRate);

            // A de baixo usaria seleção por torneio e crossover, mas decidi usar a mutação do melhor individuo para gerar os outros individuos.
            // Selecionar dois pais usando seleção por torneio
            let parent1 = this.selectParent();
            let parent2 = this.selectParent();

            // Criar filho através de crossover
            let child = parent1.crossover(parent2);

            // Aplicar mutação

            newPopulation.push(child);
            newPopulation.push(clone);
        }

        this.population = newPopulation;
        this.generation++;
        this.bestScore = 0;
        this.bestFitness = 0;
    }

    // Seleção por torneio: escolhe alguns dinos aleatórios e retorna o melhor deles
    selectParent() {
        const tournamentSize = 3;
        let best = this.population[Math.floor(Math.random() * this.population.length)];

        for (let i = 1; i < tournamentSize; i++) {
            let competitor = this.population[Math.floor(Math.random() * this.population.length)];
            if (competitor.fitness > best.fitness) {
                best = competitor;
            }
        }

        return best;
    }

    // Obter estatísticas da geração atual
    getStats() {
        return {
            generation: this.generation,
            currentDino: this.currentDino + 1,
            totalDinos: this.populationSize,
            bestScoreThisGen: this.bestScore,
            allTimeBestScore: this.allTimeBestScore,
            currentScore: this.population[this.currentDino].score
        };
    }

    // Reiniciar o algoritmo
    reset() {
        this.generation = 1;
        this.currentDino = 0;
        this.bestScore = 0;
        this.bestFitness = 0;
        this.population = [];

        for (let i = 0; i < this.populationSize; i++) {
            this.population.push(new DinoAgent());
        }
    }
}
