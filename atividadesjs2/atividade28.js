const readline = require("readline-sync");

let senha = "";
let senhaValida = false;

function temPeloMenos6Caracteres(s) {
    return s.length >= 6;
}
function contemNumero(s) {
    return /[0-9]/.test(s); 
}
function contemLetra(s) {
    return /[a-zA-Z]/.test(s);
}

console.log("--- CRIAÇÃO DE SENHA ---");
console.log("Regras:Conter 6+ caracteres, 1+ número, 1+ letra.");

do {
    senha = readline.question("Digite uma nova senha: ").trim();
    senhaValida = true; 
    
    console.log("\nVerificando regras...");

    if (!temPeloMenos6Caracteres(senha)) {
        console.log("ERRO: A senha deve ter pelo menos 6 caracteres.");
        senhaValida = false;
    }
    if (!contemNumero(senha)) {
        console.log("ERRO: A senha deve conter pelo menos 1 número.");
        senhaValida = false;
    }
    if (!contemLetra(senha)) {
        console.log("ERRO: A senha deve conter pelo menos 1 letra.");
        senhaValida = false;
    }

    if (senhaValida) {
        console.log("\nSENHA VÁLIDA!");
    } else {
        console.log("Tente novamente...");
    }

} while (!senhaValida);

console.log(`Parabéns! Sua senha é: ${senha}`);
console.log("Cadastro concluído.");