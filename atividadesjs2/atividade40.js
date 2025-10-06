const readline = require("readline-sync");

let listaCompras = [];
let item = "";

console.log("--- LISTA DE COMPRAS INTERATIVA ---");
console.log("Digite 'sair' quando terminar de adicionar os itens.");

while (item.toLowerCase() !== "sair") {
    
    item = readline.question("Adicionar item (ou 'sair'): ").trim(); 

    if (item.toLowerCase() === "sair") {
        break;
    }

    if (item !== "") { 
        listaCompras.push(item);
        console.log(`[+] Item "${item}" adicionado.`);
    } else {
        console.log("Por favor, digite um item ou 'sair'.");
    }
}

console.log("\n=========================================");
console.log("SUA LISTA DE COMPRAS FINALIZADA");

if (listaCompras.length > 0) {
    console.log(`Total de itens: ${listaCompras.length}`);
    
    listaCompras.forEach((nome, index) => {
        console.log(`- ${index + 1}. ${nome}`);
    });
} else {
    console.log("A lista de compras esta vazia.");
}
console.log("=========================================");
