/* 1- Uma empreendedora vende bolo d epote por 12,00 cada.
O custo de produção por unidade é R$ 5,50.
Seela vendeu 30 unidades, calcule:
O lucro por unidade 
O lucro total
*/

const valorBoloPote = 12.0;
const custoProd = 5.50;
let = quantidadeVendida = 30;

const lucroUnidade = valorBoloPote - custoProd;
const lucroTotal = valorBoloPote * quantidadeVendida;

console.log("Calculando o Lucro");
console.log("Lucro Unidade: R$ " + lucroUnidade);
console.log("Lucro Total: R$ " + lucroTotal + "\n");


/* 2- Uma confeiteira vende um bolo por 150,00.
Um cliente recebeu 10% de desconto.
Calcule
O Valor do desconto
 O valor final do bolo
*/

const valorBolo = 150.0;
let descontoBolo = 10;

const valorDesconto = (valorBolo * descontoBolo) / 100;
const valorFinalBolo = valorBolo - valorDesconto;

console.log("Calculando o Desconto");
console.log("Valor Desconto: R$ " + valorDesconto);
console.log("Valor Final: R$ " + valorFinalBolo + "\n");


/*  3- Uma estilista vendeu u vestido por R$ 800,00
  Ela recebeu 15% de comissão sobre a venda 
  Calcule o valor da comissão e exiba o resultado usando interpolação*/


  const valorTotal = 800;
  const comissao= 15;
  const resultado = (valorTotal * comissao) / 100;
  console.log(`O valor da comissão R$ ${resultado}`);

  /* 4- Um psicologo cobra R$ 120,00 por sessão
  No mes ele realizou 40 sessões.
  Calcule o faturamento mensal e exiba o rtesultado por concatenação*/

  const valorSessao = 120;
  const totalsessoes = 40;
  const faturamentomensal = valorSessao * totalsessoes;
  console.log("O valor do faturamento mensal é R$ " + faturamentomensal + " reais");

