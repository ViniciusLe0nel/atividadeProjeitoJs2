const readline = require('readline-sync');

const numeroSecreto = Math.floor(Math.random() * 50) + 1;

let tentativa;
let tentativas = 0;

console.log("=== Jogo da Adivinhação ===");
console.log("Tente adivinhar o número entre 1 e 50!");

while (true) {
    tentativa = Number(readline.question("Digite seu palpite: "));
    tentativas++;

    if (tentativa === numeroSecreto) {
        console.log(`🎉 Parabéns! Você acertou em ${tentativas} tentativas.`);
        break; 
    } else if (tentativa < numeroSecreto) {
        console.log("O número secreto é maior 🔼");
    } else {
        console.log("O número secreto é menor 🔽");
    }
}

console.log('PARABENS ACABOU!!!!!!!!!!!!!!!!!')
