const readline = require("readline-sync");

console.log("--- VERIFICAÇÃO DE PALÍNDROMO ---");

let palavraOriginal = readline.question("Digite uma palavra: ").toLowerCase().trim();

palavraOriginal = palavraOriginal.replace(/\s/g, ''); 

if (palavraOriginal.length === 0) {
    console.log("Por favor, digite algo.");
    return;
}

let palavraInvertida = palavraOriginal.split('').reverse().join('');

console.log("\n----------------------------------");
console.log(`Palavra Original: ${palavraOriginal}`);
console.log(`Palavra Invertida: ${palavraInvertida}`);

// 4. Resultado Final (Comparação)
if (palavraOriginal === palavraInvertida) {
    console.log("RESULTADO: É um PALÍNDROMO!");
} else {
    console.log("RESULTADO: NÃO é um palíndromo.");
}