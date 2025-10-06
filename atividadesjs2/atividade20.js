const readline = require('readline-sync');

let N = Number(readline.question('Digite a quantidade de termos (N, inteiro >= 0): '));

if (!Number.isInteger(N) || N < 0) {
  console.log('Entrada inválida. Digite um inteiro não-negativo.');
  process.exit(1);
}

console.log('\nSequência de Fibonacci: cada número é a soma dos dois anteriores.\n');

let fib = []; 

if (N >= 1) fib.push(0); 
if (N >= 2) fib.push(1); 


for (let i = fib.length; i < N; i++) {

  let proximo = fib[i - 1] + fib[i - 2];
  fib.push(proximo);
} if (N === 0) {
  console.log('Nenhum termo (N = 0).');
} else {
  console.log(`Os ${N} primeiros termos da sequência de Fibonacci:`);
  console.log(fib.join(', '));
}

console.log(); 

