let codigo = parseInt(prompt("Digite o código do produto (1, 2 ou 3):"));
let quantidade = parseInt(prompt("Digite a quantidade comprada:"));

let preco;

if (codigo === 1) {
  preco = 10.00; // preço do produto 1
} else if (codigo === 2) {
  preco = 15.50; // preço do produto 2
} else if (codigo === 3) {
  preco = 7.30; // preço do produto 3
} else {
  alert("Código de produto inválido!");
}

if (preco) {
  let total = preco * quantidade;
  alert("O valor total a ser pago é: R$ " + total.toFixed(2));
}
