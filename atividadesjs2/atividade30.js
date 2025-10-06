const readline = require("readline-sync");

let somaTotal = 0;

let valorProduto = 1; 

console.log("--- REGISTRO DE COMPRAS ---");
console.log("Digite 0 quando terminar para ver o total.");

while (valorProduto !== 0) {
    
    valorProduto = Number(readline.question("Digite o valor do produto (ou 0 para fechar a conta): ").trim());

    if (valorProduto !== 0) {
        somaTotal += valorProduto; 
        console.log(`[+] Produto de R$ ${valorProduto.toFixed(2)} adicionado. Total parcial: R$ ${somaTotal.toFixed(2)}`);
    }
}

console.log("\n-----------------------------------------");
console.log("Fechamento da compra:");
console.log(`O valor total da compra e: R$ ${somaTotal.toFixed(2)}`);
console.log("Programa encerrado.");