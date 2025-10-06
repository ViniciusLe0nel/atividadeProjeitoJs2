const readline = require("readline-sync");

let nomes = [];
let nome = "";

console.log("--- CADASTRO DE NOMES ---");
console.log("Digite 'sair' a qualquer momento para finalizar o cadastro.");

while (nome.toLowerCase() !== "sair") {
    
    nome = readline.question("Digite um nome para cadastrar: ").trim(); 

    if (nome.toLowerCase() === "sair") {
        break; 
    }

    if (nome !== "") {
        nomes.push(nome);
        console.log(`[+] Nome "${nome}" cadastrado com sucesso!`);
    } else {
        console.log("Por favor, digite um nome ou 'sair'.");
    }
}

console.log("\n-----------------------------------------");
console.log("Cadastro finalizado.");

if (nomes.length > 0) {
    console.log(`Total de nomes cadastrados: ${nomes.length}`);
    console.log("Lista completa: " + nomes.join(", "));
} else {
    console.log("Nenhum nome foi cadastrado.");
}

console.log('-----------------------------')
