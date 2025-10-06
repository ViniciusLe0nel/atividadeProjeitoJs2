const readline = require("readline-sync");

let n = Number(readline.question("Quantos numeros voce quer digitar? "));

let numeros = [];

for (let i = 0; i < n; i++) {
    let num = Number(readline.question(`Digite o ${i+1} numero: `));
    numeros.push(num);
}

console.log("\nLista normal: ", numeros);

console.log("Lista invertida: ");
for (let i = numeros.length - 1; i >= 0; i--) {
    console.log(numeros[i]);
}
console.log('----------------------------------')



