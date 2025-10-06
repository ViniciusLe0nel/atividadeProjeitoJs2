const readline = require("readline-sync");

let quantidade = Number(readline.question("Quantos números você deseja digitar? "));

let numeros = [];
let soma = 0;

for (let i = 0; i < quantidade; i++) {
  let numero = Number(readline.question(`Digite o numero ${i + 1}: `));
  numeros.push(numero);
  soma += numero;
}

let media = soma / quantidade;

console.log("Numeros digitados:", numeros);
console.log(`Media: ${media.toFixed(2)}`);
