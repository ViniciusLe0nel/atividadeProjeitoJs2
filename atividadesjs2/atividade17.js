const readline = require("readline-sync");

let base = Number(readline.question("Digite a base: "));
let expoente = Number(readline.question("Digite o expoente: "));

let resultado = 1;

for(let i=0; i< expoente; i ++){
    resultado *= base;
}

console.log(`${base} ^ ${resultado} = ${resultado}`)

console.log('-------------------------------')


