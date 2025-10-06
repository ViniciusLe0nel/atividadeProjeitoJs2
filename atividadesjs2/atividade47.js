const readline = require("readline-sync");

let filaDeAtendimento = [];
let opcao = "";

console.log("--- SIMULAÇÃO DE FILA ---");

do {
    console.log("ESTADO ATUAL DA FILA: ", filaDeAtendimento.join(" -> ") || "[VAZIA]");
    console.log("==============================");
    console.log("1 - Entrar na Fila");
    console.log("2 - Chamar o Próximo (Atender)");
    console.log("0 - Sair");

    opcao = readline.question("Escolha uma opção: ").trim();

    switch(opcao) {
        case "1": 
            let novoNome = readline.question("Digite o nome para entrar na fila: ").trim();
            if (novoNome) {
        
                filaDeAtendimento.push(novoNome); 
                console.log(`\n[+] ${novoNome} entrou na fila.`);
            } else {
                console.log("\n[!] Nome inválido.");
            }
            break;

        case "2": 
            if (filaDeAtendimento.length > 0) {
               
                let atendido = filaDeAtendimento.shift(); 
                console.log(`\n[<--] Chamando o proximo: **${atendido}**`);
                console.log(`[!] ${atendido} foi atendido(a) e saiu da fila.`);
            } else {
                console.log("\n[X] A fila está vazia. Não há quem atender.");
            }
            break;
            
        case "0":
            console.log("\nSaindo do sistema de simulação de fila. Até mais!");
            break;

        default:
            console.log("\nOpção inválida! Tente novamente.");
    }

} while (opcao !== "0");