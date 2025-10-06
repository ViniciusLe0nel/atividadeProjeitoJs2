const readline = require("readline-sync");

let somaTotal = 0;

let numero = 1; 

console.log("--- SOMADOR CONTÍNUO ---");
console.log("O programa continuará somando os números até que você digite 0.");

while (numero !== 0) {
    
    numero = Number(readline.question("Digite um numero (ou 0 para encerrar): ").trim());

    if (numero !== 0) {
        somaTotal += numero; 
    }
}

console.log("\n--------------------------");
console.log(`Soma total de todos os números digitados: ${somaTotal}`);
console.log("Programa encerrado.");





