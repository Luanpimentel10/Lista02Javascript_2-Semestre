let salarioMinimo = parseFloat(prompt("Digite o valor do salário mínimo:"));
let salarioFuncionario = parseFloat(prompt("Digite o salário do funcionário:"));

let quantidadeSalarios = salarioFuncionario / salarioMinimo;

alert("O funcionário recebe " + quantidadeSalarios.toFixed(2) + " salários mínimos.");
