const readline = require("readline-sync");

let alunos = [];

function calcularMedia(notas) {
  if (notas.length === 0) return 0;
  let soma = 0;
  for (let n of notas) soma += n;
  return soma / notas.length;
}

let opcao;
do {
  console.log("\n--- Menu de Gestao de Alunos ---");
  console.log("1 - Cadastrar aluno");
  console.log("2 - Inserir nota em aluno");
  console.log("3 - Listar alunos e médias");
  console.log("4 - Exibir aprovados e reprovados");
  console.log("5 - Remover aluno por nome");
  console.log("0 - Sair");

  opcao = readline.question("Escolha uma opção: ");

  if (opcao === "1") {
    let nome = readline.question("Nome do aluno: ");
    alunos.push({ nome: nome, notas: [] });
    console.log("Aluno cadastrado com sucesso!");

  } else if (opcao === "2") {
    let nome = readline.question("Nome do aluno: ");
    let aluno = alunos.find(a => a.nome === nome);
    if (aluno) {
      let nota = Number(readline.question("Digite a nota: "));
      aluno.notas.push(nota);
      console.log("Nota inserida!");
    } else {
      console.log("Aluno não encontrado!");
    }

  } else if (opcao === "3") {
    for (let aluno of alunos) {
      let media = calcularMedia(aluno.notas).toFixed(2);
      console.log(`${aluno.nome} - Média: ${media}`);
    }

  } else if (opcao === "4") {
    for (let aluno of alunos) {
      let media = calcularMedia(aluno.notas);
      if (media >= 7) {
        console.log(`${aluno.nome} - Aprovado  (Média: ${media.toFixed(2)})`);
      } else {
        console.log(`${aluno.nome} - Reprovado  (Média: ${media.toFixed(2)})`);
      }
    }

  } else if (opcao === "5") {
    let nome = readline.question("Nome do aluno a remover: ");
    let indice = alunos.findIndex(a => a.nome === nome);
    if (indice !== -1) {
      alunos.splice(indice, 1);
      console.log("Aluno removido com sucesso!");
    } else {
      console.log("Aluno não encontrado!");
    }
  }

} while (opcao !== "0");

console.log("Sistema encerrado!");
