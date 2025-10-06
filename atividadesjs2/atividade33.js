const readline = require("readline-sync");

let lista = []; 
let produto, preco;

while (true) {
    produto = readline.question("Digite o nome do produto (ou 'fim' para encerrar): ");

    if (produto.toLowerCase() === "fim") {
        break; 
    }
    preco = Number(readline.question(`Digite o valor de ${produto}: R$ `));

    lista.push({ nome: produto, preco: preco });
}

if (lista.length === 0) {
    console.log("Nenhum produto cadastrado.");
} else {
    
    let total = 0;
    for (let item of lista) {
        total += item.preco;
    }

    console.log("\n=== NOTA FISCAL ===");
    for (let item of lista) {
        console.log(`${item.nome} - R$ ${item.preco.toFixed(2)}`);
    }
    console.log(`\nTotal da compra: R$ ${total.toFixed(2)}`);

    let pagamento = readline.question("\nForma de pagamento (dinheiro / cartao / pix): ").toLowerCase();
    let valorFinal = total;

    if (pagamento === "dinheiro") {
        valorFinal = total * 0.9; // desconto de 10%
        console.log("Pagamento em dinheiro: 10% de desconto aplicado.");
    } else if (pagamento === "cartao") {
        let parcela = readline.question("Pagamento parcelado? (sim/nao): ").toLowerCase();
        if (parcela === "sim") {
            valorFinal = total * 1.05; // taxa de 5%
            console.log("Pagamento no cartao parcelado: taxa de 5% aplicada.");
        }
    } else if (pagamento === "pix") {
        console.log("Pagamento via Pix: sem descontos ou taxas.");
    } else {
        console.log("Forma de pagamento inválida. Considerado valor total sem alterações.");
    }

    console.log(`\nValor final a pagar: R$ ${valorFinal.toFixed(2)}`);
    console.log("=== FIM DA COMPRA ===");
}


