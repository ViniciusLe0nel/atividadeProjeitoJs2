const readline = require('readline-sync');

let opcao;

do {
  console.log("\n--- MENU ---");
  console.log("1 – Mostrar mensagem");
  console.log("2 – Mostrar hora");
  console.log("0 – Sair");

  opcao = readline.question("Escolha uma opcao: ").trim(); 

  switch(opcao) {
    case "1":
      console.log("AIIII Q DILIÇA ");
      break;
    case "2":
      let hora = new Date();
      console.log("Hora atual: " + hora.toLocaleTimeString());
      break;
    case "0":
      console.log("Saindo do programa...");
      break;
    default:
      console.log("Opcao invalida! Tente novamente.");
  }

} while (opcao !== "0");