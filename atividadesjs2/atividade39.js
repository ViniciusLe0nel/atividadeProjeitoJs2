const readline = require("readline-sync");

let numeros = [];
const QUANTIDADE_NUMEROS = 10;

console.log("--- LEITURA DE NÚMEROS ---");

for (let i = 0; i < QUANTIDADE_NUMEROS; i++) {
   
    let num = Number(readline.question(`Digite o numero #${i + 1}: `).trim());
    numeros.push(num);
}

console.log("\n--- CONTAGEM DE OCORRÊNCIAS ---");
let numeroBusca = Number(readline.question("Qual numero voce deseja contar na lista? ").trim());

let ocorrencias = 0; 

for (let i = 0; i < numeros.length; i++) {
    
    if (numeros[i] === numeroBusca) {
        ocorrencias++; 
    }
}
console.log(`Lista lida: [${numeros.join(', ')}]`);
console.log(`O numero ${numeroBusca} apareceu ${ocorrencias} vez(es) na lista.`);
