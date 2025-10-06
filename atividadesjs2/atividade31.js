const readline = require('readline-sync');

let numero = Number(readline.question("Digite o numero inicial da contagem regressiva: "));

console.log("\nContagem regressiva:");

while (numero >= 0) {
    console.log(numero);
    numero--; 
}

console.log("Fim da contagem! ");
