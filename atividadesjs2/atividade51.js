const readline = require("readline-sync");

let N = Number(readline.question("Digite o tamanho da matriz (N): "));

let matriz = [];

for (let i = 0; i < N; i++) {
  let linha = [];
  for (let j = 0; j < N; j++) {
    let valor = Number(readline.question(`Digite o valor para posicao [${i},${j}]: `));
    linha.push(valor);
  }
  matriz.push(linha);
}

console.log("\n--- Matriz Completa ---");
console.table(matriz); 
