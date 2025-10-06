const readline = require("readline-sync");

let vendas = [];
let continuar;

do {
  let valor = Number(readline.question("Digite o valor da venda (R$): "));
  vendas.push(valor);

  continuar = readline.question("Deseja adicionar outra venda? (sim/nao): ");
} while (continuar.toLowerCase() === "sim");

let total = 0;
for (let v of vendas) {
  total += v;
}

let maior = Math.max(...vendas);
let menor = Math.min(...vendas);

console.log("\n--- Relatório de Vendas ---");
console.log("Vendas registradas: ", vendas.join(", "));
console.log(`Total vendido: R$ ${total.toFixed(2)}`);
console.log(`Maior venda: R$ ${maior.toFixed(2)}`);
console.log(`Menor venda: R$ ${menor.toFixed(2)}`);
