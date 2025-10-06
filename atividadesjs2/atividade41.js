const readline = require("readline-sync");

let n = Number(readline.question("Quantos elementos cada vetor vai ter? "));

let vetor1 = [];
let vetor2 = [];
let vetor3 = [];

for (let i = 0; i < n; i++) {
    let num = Number(readline.question(`Digite o ${i+1}º numero do vetor 1: `));
    vetor1.push(num);
}

for (let i = 0; i < n; i++) {
    let num = Number(readline.question(`Digite o ${i+1}º numero do vetor 2: `));
    vetor2.push(num);
}

for (let i = 0; i < n; i++) {
    vetor3.push(vetor1[i]); 
    vetor3.push(vetor2[i]); 
}

console.log("\nVetor 1:", vetor1);
console.log("Vetor 2:", vetor2);
console.log("Vetor Intercalado:", vetor3);
