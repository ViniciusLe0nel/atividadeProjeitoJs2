const readline = require("readline-sync");

let notas = [];
let notaAtual = 0;
let somaTotal = 0;

console.log("--- CÁLCULO DE MÉDIA DE TURMA ---");
console.log("Digite as notas. Digite -1 quando terminar.");

do {
    notaAtual = Number(readline.question("Digite uma nota (ou -1 para finalizar): ").trim());

    if (notaAtual >= 0 && notaAtual <= 10) {
        notas.push(notaAtual);
        console.log(`[+] Nota ${notaAtual.toFixed(1)} adicionada.`);
    } else if (notaAtual !== -1) {
        console.log("Nota invalida. Digite um valor entre 0 e 10.");
    }

} while (notaAtual !== -1);

if (notas.length === 0) {
    console.log("Nenhuma nota inserida. Programa encerrado.");
    return; 
}
for (let i = 0; i < notas.length; i++) {
    somaTotal += notas[i];
}

const media = somaTotal / notas.length;

console.log(`Total de notas inseridas: ${notas.length}`);
console.log(`Média da turma: ${media.toFixed(2)}`);

console.log("\nNotas que ficaram acima da media:");

let notasAcima = 0;
for (let i = 0; i < notas.length; i++) {
    
    if (notas[i] > media) {
        console.log(`> ${notas[i].toFixed(2)}`);
        notasAcima++;
    }
}

if (notasAcima === 0) {
    console.log("Nenhuma nota ficou acima da media.");
}

console.log('----------------------------')
