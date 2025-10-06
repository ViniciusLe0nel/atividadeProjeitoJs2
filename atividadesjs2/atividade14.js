const readline = require('readline-sync');

let N= Number(readline.question("Coloque um numero para samor com todos os antessesores dele: "));
let Soma = 0;

for (let i =1; i <=N; i++){
    Soma += i
}
   console.log(`A soma de todos os numeros de 1 ate ${N} é: ${Soma}`);
