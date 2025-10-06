const readline = require("readline-sync");

let nota;

console.log("--- VALIDAÇÃO DE NOTA ---");

do {
  
    nota = Number(readline.question("Por favor, digite uma nota valida (entre 0 e 10): ").trim());

    if (nota < 0 || nota > 10) {
        console.log("Valor invalido! A nota precisa estar entre 0 e 10.");
    }

} while (nota < 0 || nota > 10);

console.log("\n-----------------------------------------");
console.log(`Sucesso! A nota valida digitada foi: ${nota}`);
console.log("O programa pode continuar com a nota...");