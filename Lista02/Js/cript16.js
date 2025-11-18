let quantidade = parseInt(prompt("Digite o número de maçãs compradas:"));

let preco;

if (quantidade < 12) {
  preco = 0.50; // preço por maçã se menos de 12
} else {
  preco = 0.40; // preço por maçã se 12 ou mais
}

let total = quantidade * preco;

alert("O valor total a ser pago é: R$ " + total.toFixed(2));
