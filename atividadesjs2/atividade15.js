

const readline = require("readline-sync");

let N = Number(readline.question("Digite um numero inteiro positivo (N) para calcular o fatorial: "));

if (N < 0) {
    console.log("Erro: O fatorial nao e definido para numeros negativos.");
    return;
} if (N === 0) {
    console.log(`O fatorial de 0 (0!) e: 1`);
    return;
} let fatorial = 1;
for (let i = N; i >= 1; i--) { 
    fatorial *= i; 
}

console.log(`O fatorial de ${N} (${N}!) é: ${fatorial}\n`);
console.log('-----------------------------')


