const readline = require("readline-sync");

let n = Number(readline.question("Quantos numeros voce quer digitar? "));

let numeros = [];

for (let i = 0; i < n; i++) {
    let num = Number(readline.question(`Digite o ${i+1} numero: `));
    numeros.push(num);
}

console.log("\nLista de numeros digitados: ", numeros);

let maior = numeros[0];
let menor = numeros[0];

for (let num of numeros) {
    if (num > maior) {
        maior = num;
    }
    if (num < menor) {
        menor = num;
    }
}

console.log(`Maior numero: ${maior}`);
console.log(`Menor numero: ${menor}`);


