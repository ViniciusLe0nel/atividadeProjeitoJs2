
const readline = require('readline-sync');

let limite = Number(readline.question("Digite o numero limite: "));

let numero = 1;

console.log("\nSequência Crescente até o limite:");

while (numero <= limite) { 
    console.log(numero);
    numero++; 
}

console.log("Fim da sequência!");




