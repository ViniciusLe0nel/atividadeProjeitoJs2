const readline = require("readline-sync");

let estoque = [];

let opcao;
do {
  console.log("\n--- Controle de Estoque ---");
  console.log("1 - Registrar entrada de produto");
  console.log("2 - Registrar saída de produto");
  console.log("3 - Listar estoque");
  console.log("0 - Sair");

  opcao = readline.question("Escolha uma opção: ");

  if (opcao === "1") {
    let nome = readline.question("Nome do produto: ");
    let qtd = Number(readline.question("Quantidade a adicionar: "));

    let item = estoque.find(p => p.produto === nome);
    if (item) {
      item.quantidade += qtd;
    } else {
      estoque.push({ produto: nome, quantidade: qtd });
    }
    console.log("Entrada registrada com sucesso!");

  } else if (opcao === "2") {
    let nome = readline.question("Nome do produto: ");
    let qtd = Number(readline.question("Quantidade a retirar: "));

    let item = estoque.find(p => p.produto === nome);
    if (item) {
      if (item.quantidade >= qtd) {
        item.quantidade -= qtd;
        console.log("Saída registrada!");
      } else {
        console.log("Estoque insuficiente!");
      }
    } else {
      console.log("Produto não encontrado!");
    }

  } else if (opcao === "3") {
    console.log("\n--- Estoque Atual ---");
    for (let p of estoque) {
      console.log(`${p.produto} - Quantidade: ${p.quantidade}`);
    }
    if (estoque.length === 0) {
      console.log("Estoque vazio.");
    }
  }

} while (opcao !== "0");

console.log("Sistema encerrado!");
