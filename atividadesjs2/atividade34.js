const readline = require("readline-sync");

let listaNomes = [];

console.log("--- CADASTRO DE 5 NOMES ---");

for (let i = 0; i < 5; i++) {
   
    let nome = readline.question(`Digite o nome # ${i + 1}: `).trim();
    
    listaNomes.push(nome);
}

console.log("Cadastro de nomes finalizado.");
console.log("Nomes cadastrados na ordem de digitacao:");

console.log(listaNomes.join(", "));