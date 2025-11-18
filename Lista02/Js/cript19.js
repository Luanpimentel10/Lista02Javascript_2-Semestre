let idade = parseInt(prompt("Digite sua idade:"));

if (idade < 16) {
  alert("Você não pode votar.");
} else if (idade >= 16 && idade < 18) {
  alert("O voto é facultativo para você.");
} else if (idade >= 18 && idade <= 70) {
  alert("O voto é obrigatório para você.");
} else {
  alert("O voto é facultativo para você.");
}
