const readline = require("readline-sync");

let turma = [];
let continuar = "s"; 

console.log("--- CADASTRO E RELATÓRIO DE ALUNOS ---");

while (continuar.toLowerCase() === "s") {
    
    console.log("\n-------------------------------------");
    
    let nome = readline.question("Nome do aluno: ").trim();
    let nota1 = Number(readline.question("Digite a Nota 1: ").trim());
    let nota2 = Number(readline.question("Digite a Nota 2: ").trim());

    let media = (nota1 + nota2) / 2;

    let aluno = {
        nome: nome,
        nota1: nota1.toFixed(1),
        nota2: nota2.toFixed(1),
        media: media.toFixed(2)
    };

    turma.push(aluno);
    console.log(`[+] Aluno(a) ${nome} cadastrado com media: ${aluno.media}`);
    
    continuar = readline.question("Deseja cadastrar outro aluno? (s/n): ").trim();
}

console.log("RELATÓRIO: ALUNOS APROVADOS (MÉDIA >= 7.0)");

let aprovados = 0;

if (turma.length === 0) {
    console.log("Nenhum aluno foi cadastrado.");
} else {
    
    turma.forEach((aluno) => {
       
        if (Number(aluno.media) >= 7.0) {
            console.log(`- Nome: ${aluno.nome}`);
            console.log(`  Média: ${aluno.media}`);
            aprovados++;
        }
    });

    if (aprovados === 0) {
        console.log("Nenhum aluno atingiu a média 7.0 ou superior.");
    }
}

console.log("\nProcesso finalizado.");