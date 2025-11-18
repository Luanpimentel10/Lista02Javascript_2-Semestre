let nome = prompt("Digite o nome do aluno:");
let turno = prompt("Digite o turno do aluno (M para Matutino ou V para Vespertino):").toUpperCase();

if (turno === "M") {
  alert("Bom dia, " + nome + "!");
} else if (turno === "V") {
  alert("Boa tarde, " + nome + "!");
} else {
  alert("Turno inválido. Digite M ou V.");
}
