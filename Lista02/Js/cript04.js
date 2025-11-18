let idade = parseInt(prompt("Digite a sua idade:"));

if (idade < 0) {
  alert("Idade inválida.");
} else if (idade <= 12) {
  alert("Você é uma criança.");
} else if (idade <= 17) {
  alert("Você é um adolescente.");
} else if (idade <= 59) {
  alert("Você é um adulto.");
} else {
  alert("Você é um idoso.");
}