const readline = require("readline-sync");

let minutos = Number(readline.question("Digite os minutos: "));
let segundos = Number(readline.question("Digite os segundos: "));

let totalSegundos = minutos * 60 + segundos;

console.log("\nContagem regressiva iniciada:");

while (totalSegundos >= 0) {
  let min = Math.floor(totalSegundos / 60);
  let seg = totalSegundos % 60;

  let minStr = min.toString().padStart(2, "0");
  let segStr = seg.toString().padStart(2, "0");

  console.log(`${minStr}:${segStr}`);
  totalSegundos--;
}

console.log("Tempo esgotado!");
