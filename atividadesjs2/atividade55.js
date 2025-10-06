const readline = require("readline-sync");

let alunos = [];
let opcao;

do {
  console.log("\n--- Sistema Academico ---");
  console.log("1 - Cadastrar aluno");
  console.log("2 - Inserir nota");
  console.log("3 - Calcular media e situação");
  console.log("4 - Gerar relatorios");
  console.log("5 - Editar aluno");
  console.log("6 - Remover aluno");
  console.log("0 - Sair");

  opcao = readline.question("Escolha uma opção: ");

  if (opcao === "1") {
    let nome = readline.question("Nome do aluno: ");
    if (alunos.find(a => a.nome.toLowerCase() === nome.toLowerCase())) {
      console.log("Aluno ja cadastrado!");
    } else {
      alunos.push({ nome, notas: [] });
      console.log("Aluno cadastrado com sucesso!");
    }

  } else if (opcao === "2") {
    let nome = readline.question("Aluno para inserir nota: ");
    let aluno = alunos.find(a => a.nome.toLowerCase() === nome.toLowerCase());

    if (!aluno) {
      console.log("Aluno não encontrado!");
    } else {
      let nota = Number(readline.question("Insira a nota (0 a 10): "));
      if (nota >= 0 && nota <= 10) {
        aluno.notas.push(nota);
        console.log("Nota adicionada!");
      } else {
        console.log("Nota invalida!");
      }
    }

  } else if (opcao === "3") {
    for (let aluno of alunos) {
      let media = aluno.notas.length > 0 ? aluno.notas.reduce((a,b)=>a+b)/aluno.notas.length : 0;
      let situacao = media >= 7 ? "Aprovado" : media >= 5 ? "Recuperação" : "Reprovado";
      console.log(`${aluno.nome} - Média: ${media.toFixed(2)} - Situação: ${situacao}`);
    }

  } else if (opcao === "4") {
    let aprovados = [];
    let recuperacao = [];
    let reprovados = [];
    let melhorAluno = null;
    let maiorMedia = -1;

    for (let aluno of alunos) {
      let media = aluno.notas.length > 0 ? aluno.notas.reduce((a,b)=>a+b)/aluno.notas.length : 0;
      if (media >= 7) aprovados.push(aluno.nome);
      else if (media >= 5) recuperacao.push(aluno.nome);
      else reprovados.push(aluno.nome);

      if (media > maiorMedia) {
        maiorMedia = media;
        melhorAluno = aluno.nome;
      }
    }

    console.log("\n--- Relatórios ---");
    console.log("Aprovados:", aprovados.join(", ") || "Nenhum");
    console.log("Recuperação:", recuperacao.join(", ") || "Nenhum");
    console.log("Reprovados:", reprovados.join(", ") || "Nenhum");
    console.log("Melhor aluno:", melhorAluno || "Nenhum");

  } else if (opcao === "5") {
    let nome = readline.question("Aluno a editar: ");
    let aluno = alunos.find(a => a.nome.toLowerCase() === nome.toLowerCase());
    if (!aluno) {
      console.log("Aluno não encontrado!");
    } else {
      let novoNome = readline.question("Novo nome: ");
      aluno.nome = novoNome;
      console.log("Aluno atualizado!");
    }

  } else if (opcao === "6") {
    let nome = readline.question("Aluno a remover: ");
    let index = alunos.findIndex(a => a.nome.toLowerCase() === nome.toLowerCase());
    if (index === -1) {
      console.log("Aluno não encontrado!");
    } else {
      alunos.splice(index, 1);
      console.log("Aluno removido!");
    }

  } else if (opcao !== "0") {
    console.log("Opção inválida!");
  }

} while (opcao !== "0");

console.log("Sistema encerrado!");
