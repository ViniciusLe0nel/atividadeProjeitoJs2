const readline = require("readline-sync");

let cadastroPessoas = [];
let continuar = "s"; 
let contador = 1;

console.log("--- CADASTRO DE PESSOAS ---");
console.log("Responda 's' para continuar ou qualquer outra coisa para finalizar.");

while (continuar.toLowerCase() === "s") {
    
    console.log(`\n--- Cadastro #${contador} ---`);
    
  
    let nome = readline.question("Digite o nome da pessoa: ").trim();
    let idade = Number(readline.question("Digite a idade da pessoa: "));

    let pessoa = {
        nome: nome,
        idade: idade
    };

    cadastroPessoas.push(pessoa);
    console.log(`[+] Pessoa ${nome} cadastrada com sucesso!`);
    
    continuar = readline.question("Deseja cadastrar outra pessoa? (s/n): ").trim();
    contador++;
}
console.log("CADASTRO FINALIZADO");

if (cadastroPessoas.length > 0) {
    console.log(`Total de pessoas cadastradas: ${cadastroPessoas.length}\n`);

    cadastroPessoas.forEach((pessoa, index) => {
        console.log(`Pessoa ${index + 1}:`);
        console.log(`  Nome: ${pessoa.nome}`);
        console.log(`  Idade: ${pessoa.idade} anos`);
    });
} else {
    console.log("Nenhuma pessoa foi cadastrada.");
}

