const readline = require('readline-sync');

let N = Number(readline.question("digite um numero: "));
let par = [];
let impar= [];

for(let i = 1; i<= N ; i++){
    if(i % 2 === 0){
        par.push(i);
    } else {
      impar.push(i);  
    }
}
    
console.log("Numeros pares: "+ par);
console.log("Numeros impares: "+ impar);

console.log('----------------------------------');


