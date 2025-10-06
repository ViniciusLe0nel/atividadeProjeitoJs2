const readline = require('readline-sync');

let totalAlunos = Number(readline.question("Quantos alunos serao cadastrados? "));

let lista = [];

for (let i = 0; i < totalAlunos; i++) {
    let nome = readline.question(`Insira o nome do aluno ${i+1}: `);
    
    let notas = [];
    for (let j = 0; j < 3; j++) {
        let nota = Number(readline.question(`Insira a nota ${j+1} de ${nome}: `));
        // Validar nota
        while (nota < 0 || nota > 10) {
            nota = Number(readline.question(`Valor invalido! Insira a nota ${j+1} de ${nome} (0-10): `));
        }
        notas.push(nota);
    }

    // 
    let soma = notas.reduce((a, b) => a + b, 0);
    let media = soma / 3;

    
    let situacao;
    if (media >= 7) {
        situacao = "Aprovado";
    } else if (media >= 5) {
        situacao = "Recuperação";
    } else {
        situacao = "Reprovado";
    }

    
    lista.push({nome, media: media.toFixed(2), situacao});
}

console.log("\n--- Relatório Final ---\n");
for (let aluno of lista) {
    console.log(`Aluno: ${aluno.nome}`);
    console.log(`Média: ${aluno.media}`);
    console.log(`Situação: ${aluno.situacao}\n`);
}

