let idade = parseInt(prompt("Digite sua idade:"));
let sexo = prompt("Digite seu sexo (M para masculino ou F para feminino):").toUpperCase();

if ((sexo === "M" && idade >= 65) || (sexo === "F" && idade >= 60)) {
  alert("Você pode se aposentar.");
} else if (sexo === "M" && idade < 65) {
  alert("Você ainda não pode se aposentar. Homens precisam ter pelo menos 65 anos.");
} else if (sexo === "F" && idade < 60) {
  alert("Você ainda não pode se aposentar. Mulheres precisam ter pelo menos 60 anos.");
} else {
  alert("Sexo inválido. Digite M ou F.");
}
