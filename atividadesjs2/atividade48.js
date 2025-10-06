const readline = require("readline-sync");

let funcionarios = [];
let continuar;

do {
  let nome = readline.question("Nome do funcionario: ");
  let cargo = readline.question("Cargo: ");
  let salario = Number(readline.question("Salario: "));

  funcionarios.push({ nome, cargo, salario });

  continuar = readline.question("Deseja cadastrar outro funcionario? (sim/nao): ");
} while (continuar.toLowerCase() === "sim");

console.log("\n--- Lista de Funcionarios ---");
for (let f of funcionarios) {
  console.log(`Nome: ${f.nome} | Cargo: ${f.cargo} | Salário: R$ ${f.salario.toFixed(2)}`);
}

let soma = 0;
for (let f of funcionarios) {
  soma += f.salario;
}

let media = soma / funcionarios.length;
console.log(`\nMedia salarial da empresa: R$ ${media.toFixed(2)}`);
