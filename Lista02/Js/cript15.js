let nome = prompt("Digite o nome do aluno:");
let nota = parseFloat(prompt("Digite a nota do aluno:"));

if (nota >= 7) {
  alert(nome + " está aprovado(a) na disciplina.");
} else {
  alert(nome + " está em recuperação.");
}
