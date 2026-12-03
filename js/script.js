
console.log("JavaScript da Style Up está funcionando!");


const nomeEmpresa = "Style Up";
let anoFundacao = 2026;
let anoAtual = new Date().getFullYear();
let orcamentoGratis = true;

console.log(typeof nomeEmpresa);


let anosMercado = AnoAtual - anoFundacao;
console.log("Anos de mercado:", anosMercado);

let valorServico = 120;
let precoPix = valorServico - (valorServico * 0.10);
console.log("Preço com desconto no Pix:", precoPix);

let clienteVip = false;
let ganhaBrinde = valorServico >= 100 || clienteVip;
console.log("Ganha brinde:", ganhaBrinde);


let hora = new Date().getHours();
let saudacao;

if (hora < 12) {
    saudacao = "Bom dia";
} else if (hora < 18) {
    saudacao = "Boa tarde";
} else {
    saudacao = "Boa noite";
}

console.log(saudacao);

if (hora >= 9 && hora < 18) {
    console.log("A loja está ABERTA");
} else {
    console.log("A loja está FECHADA");
}


let diaSemana = new Date().getDay();
let promocao;

switch (diaSemana) {
    case 1:
        promocao = "Segunda: 10% de desconto em camisetas.";
        break;
    case 3:
        promocao = "Quarta: promoção em acessórios.";
        break;
    case 5:
        promocao = "Sexta: desconto especial no Pix.";
        break;
    default:
        promocao = "Confira nossas novidades na Style Up!";
}

console.log("Promoção:", promocao);


alert(saudacao + "! Bem-vindo à " + nomeEmpresa + ". " + promocao);