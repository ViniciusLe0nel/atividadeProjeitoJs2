
const readline = require('readline-sync');

let nun = Number(readline.question("Coloque um numero de 1 a 10: "));

if (nun >= 1 && nun <= 10) {
  for (let contador = 0; contador <= 10; contador++) {
    console.log(`${nun} X ${contador} = ${nun * contador}`);
  }
} else {
  console.log("Número inválido! Digite um valor entre 1 e 10.\n");
}

console.log('-----------------')