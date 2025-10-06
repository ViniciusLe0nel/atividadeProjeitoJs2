const readline = require("readline-sync");

let agenda = [];
let opcao;

do {
  console.log("\n--- Agenda Telefônica ---");
  console.log("1 - Cadastrar contato");
  console.log("2 - Buscar contato por nome");
  console.log("3 - Listar todos os contatos");
  console.log("0 - Sair");

  opcao = readline.question("Escolha uma opcao: ");

  if (opcao === "1") {
    let nome = readline.question("Digite o nome: ");
    let telefone = readline.question("Digite o telefone: ");
    agenda.push({ nome, telefone });
    console.log("Contato adicionado com sucesso!");

  } else if (opcao === "2") {
    let busca = readline.question("Digite o nome a buscar: ");
    let encontrado = agenda.find(c => c.nome.toLowerCase() === busca.toLowerCase());

    if (encontrado) {
      console.log(`Encontrado: ${encontrado.nome} - ${encontrado.telefone}`);
    } else {
      console.log("Contato não encontrado.");
    }

  } else if (opcao === "3") {
    console.log("\n--- Contatos Cadastrados ---");
    for (let contato of agenda) {
      console.log(`${contato.nome} - ${contato.telefone}`);
    }
  }

} while (opcao !== "0");

console.log("Agenda encerrada!");
