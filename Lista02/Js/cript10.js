let num1 = parseInt(prompt("Digite o primeiro número:"));
let num2 = parseInt(prompt("Digite o segundo número:"));
let num3 = parseInt(prompt("Digite o terceiro número:"));

let numeros = [num1, num2, num3];

// Ordena o array em ordem crescente
numeros.sort(function(a, b) {
  return a - b;
});

alert("Os números em ordem crescente são: " + numeros.join(", "));
