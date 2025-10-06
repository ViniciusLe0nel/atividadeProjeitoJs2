const readline = require("readline-sync");

let nomes = [];
let nome;

while (true) {
    nome = readline.question("Digite um nome (ou 'fim' para encerrar): ");
    
    if (nome.toLowerCase() === "fim") {
        break;
    }

    nomes.push(nome); 
}

console.log("\nLista de nomes cadastrados:");
console.log(nomes.join(", ")); 

let busca = readline.question("\nDigite um nome para buscar: ");

if (nomes.includes(busca)) {
    console.log(`${busca} foi encontrado na lista!`);
} else {
    console.log(`${busca} não está na lista.`);
}
