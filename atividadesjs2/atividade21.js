const readline = require("readline-sync");

let N = Number(readline.question("Digite um numero inteiro positivo: "));

let divisores = [];

for (let i = 1; i <= N; i++) {
  if (N % i === 0) { 
    divisores.push(i);
  }
}
console.log(`Divisores de ${N}: ${divisores.join(", ")}`);

if (divisores.length === 2) {
  console.log(`${N} É primo `);
} else {
  console.log(`${N} Não é primo `);
}

console.log('--------------------')