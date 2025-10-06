const readline = require("readline-sync");

let N = Number(readline.question("Digite um numero inteiro positivo: "));

if (N > 0) {
  for (let i = 1; i <= N; i++) {
    console.log(`Número ${i}: este é o ${i}º número da sequência até ${N}.`);
  }
} else {
  console.log("Número inválido! Digite apenas inteiros positivos.");
}
