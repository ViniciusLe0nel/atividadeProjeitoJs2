const readline = require("readline-sync");

let senha = "7100";
let tentativa = "";
let tentativas = 3 ; 

while (tentativa !== senha && tentativas > 0) {
    tentativa = readline.question("Digite a senha: ");
    tentativas --; 


if (tentativa === senha){ //
    console.log('acesso liberado');
    break;
} else if (tentativas > 0){
    console.log(`senha incorreta!! voce ainda tem ${tentativas} tentativas(s)`);
} else{
    console.log("acesso bloqueado")
}

}

console.log("-----------------------");