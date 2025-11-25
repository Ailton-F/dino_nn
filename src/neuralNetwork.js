class NeuralNetwork {
    constructor(inputNodes, hiddenNodes, outputNodes) {
        // Define o tamanho de cada camada
        this.inputNodes = inputNodes; // Camada de entrada
        this.hiddenNodes = hiddenNodes; // Camada oculta (processamento)
        this.outputNodes = outputNodes; // Camada de saída

        //Criar matrizes de pesos aleatórios
        // Pesos entre input -> hidden
        this.weightsIH = this.createRandomMatrix(this.hiddenNodes, this.inputNodes);

        // Pesos entre hidden -> output
        this.weightsHO = this.createRandomMatrix(this.outputNodes, this.hiddenNodes);

        // Bias para cada camada
        this.biasH = this.createRandomMatrix(this.hiddenNodes, 1);
        this.biasO = this.createRandomMatrix(this.outputNodes, 1);
    }

    // Função para criar uma matriz com valores aleatórios
    createRandomMatrix(rows, cols) {
        let matrix = [];
        for (let i = 0; i < rows; i++) {
            matrix[i] = [];
            for (let j = 0; j < cols; j++) {
                matrix[i][j] = Math.random() * 2 - 1; // Valores entre -1 e 1
            }
        }
        return matrix;
    }

    // Função principal FEEDFORWARD
    feedForward(inputArray, returnHidden = false) {
        // Converter o array de entrada em uma matriz coluna
        let inputs = this.arrayToMatrix(inputArray);

        // Calcular a camada oculta
        // hidden = sigmoid(weightsIH * inputs + biasH)
        let hidden = this.matrixMultiply(this.weightsIH, inputs);
        hidden = this.matrixAdd(hidden, this.biasH);
        hidden = this.applyActivationFunction(hidden, (x)=> this.sigmoid(x));

        // Calcular a camada de saída
        // output = sigmoid(weightsHO * hidden + biasO)
        let output = this.matrixMultiply(this.weightsHO, hidden);
        output = this.matrixAdd(output, this.biasO);
        output = this.applyActivationFunction(output, (x)=> this.sigmoid(x));

        if (returnHidden) {
            return {
                output: this.matrixToArray(output),
                hidden: this.matrixToArray(hidden)
            };
        }

        // Converter a matriz de saída de volta para um array
        return this.matrixToArray(output);
    }

    sigmoid(x){
        return 1 / (1 + Math.exp(-x));
    }

    // Funções auxiliares para operações de matriz
    arrayToMatrix(arr) {
        let matrix = [];
        for (let i = 0; i < arr.length; i++) {
            matrix[i] = [arr[i]];
        }
        return matrix;
    }

    matrixToArray(matrix) {
        let arr = [];
        for (let i = 0; i < matrix.length; i++) {
            arr.push(matrix[i][0]);
        }
        return arr;
    }

    // Multiplica duas matrizes
    matrixMultiply(a, b) {
        if(a[0].length !== b.length){
            throw new Error("Matrizes incompatíveis para multiplicação, a matriz A deve ter o mesmo número de colunas que a matriz B tem de linhas.");
        }

        let result = [];
        for (let i = 0; i < a.length; i++) {
            result[i] = [];
            for (let j = 0; j < b[0].length; j++) {
                let sum = 0;
                for (let k = 0; k < a[0].length; k++) {
                    sum += a[i][k] * b[k][j];
                }
                result[i][j] = sum;
            }
        }
        return result;
    }

    // Adiciona duas matrizes
    matrixAdd(a, b) {
        if(a.length !== b.length || a[0].length !== b[0].length){
            throw new Error("Matrizes incompatíveis para adição, ambas as matrizes devem ter o mesmo tamanho.");
        }

        let result = [];
        for (let i = 0; i < a.length; i++) {
            result[i] = [];
            for (let j = 0; j < a[0].length; j++) {
                result[i][j] = a[i][j] + b[i][j];
            }
        }
        return result;
    }

    // Aplica a função de ativação sigmoid a cada elemento da matriz
    applyActivationFunction(matrix, func) {
        let result = [];
        for (let i = 0; i < matrix.length; i++) {
            result[i] = [];
            for (let j = 0; j < matrix[0].length; j++) {
                result[i][j] = func(matrix[i][j]);
            }
        }
        return result;
    }

    // Funções para algoritmo genético


    // Clone para reprodução
    clone(){
        let clone = new NeuralNetwork(this.inputNodes, this.hiddenNodes, this.outputNodes);

        // Clonar pesos e biases
        clone.weightsIH = this.copyMatrix(this.weightsIH);
        clone.weightsHO = this.copyMatrix(this.weightsHO);
        clone.biasH = this.copyMatrix(this.biasH);
        clone.biasO = this.copyMatrix(this.biasO);
        return clone;
    }

    //Copy matrix
    copyMatrix(matrix) {
        let copy = [];
        for (let i = 0; i < matrix.length; i++) {
            copy[i] = [];
            for (let j = 0; j < matrix[0].length; j++) {
                copy[i][j] = matrix[i][j];
            }
        }
        return copy;
    }


    // Mutação
    mutate(rate) {
        const mutateValue = (val) => {
            if (Math.random() < rate) {
                return val + (Math.random() * 2 - 1) * 0.1; // Pequena alteração
            }
            return val;
        }

        this.weightsIH = this.applyActivationFunction(this.weightsIH, (x) => mutateValue(x));
        this.weightsHO = this.applyActivationFunction(this.weightsHO, (x) => mutateValue(x));
        this.biasH = this.applyActivationFunction(this.biasH, (x) => mutateValue(x));
        this.biasO = this.applyActivationFunction(this.biasO, (x) => mutateValue(x));
    }

    crossover(partner) {
        // Filho que irá receber as características genéticas dos pais
        let child = new NeuralNetwork(this.inputNodes, this.hiddenNodes, this.outputNodes);

        child.weightsIH = this.crossoverMatrix(this.weightsIH, partner.weightsIH);
        child.weightsHO = this.crossoverMatrix(this.weightsHO, partner.weightsHO);
        child.biasH = this.crossoverMatrix(this.biasH, partner.biasH);
        child.biasO = this.crossoverMatrix(this.biasO, partner.biasO);

        return child;
    }

    crossoverMatrix(a, b) {
        let result = [];
        for(let i = 0; i < a.length; i++) {
            result[i] = [];
            for(let j = 0; j < a[0].length; j++) {
                // Escolhe aleatoriamente o gene de um dos pais
                result[i][j] = Math.random() < 0.5 ? a[i][j] : b[i][j];
            }
        }
        return result;
    }
}