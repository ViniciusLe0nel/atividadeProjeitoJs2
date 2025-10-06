const readline = require("readline-sync");

let numeros = [];
let quantidade = Number(readline.question("Quantos numeros deseja inserir? "));

for (let i = 0; i < quantidade; i++) {
  let n = Number(readline.question(`Digite o numero ${i+1}: `));
  numeros.push(n);
}

console.log("\nLista original:", numeros);

for (let i = 0; i < numeros.length - 1; i++) {
  for (let j = 0; j < numeros.length - 1 - i; j++) {
    if (numeros[j] > numeros[j + 1]) {
      
      let temp = numeros[j];
      numeros[j] = numeros[j + 1];
      numeros[j + 1] = temp;
    }
  }
}

console.log("Lista ordenada:", numeros);

console.log('----------------------------')