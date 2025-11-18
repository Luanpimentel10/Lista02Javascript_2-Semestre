let mes = prompt("Digite o nome de um mês:").toLowerCase(); // converte para minúsculas

let dias;

if (mes === "janeiro" || mes === "março" || mes === "maio" || mes === "julho" || mes === "agosto" || mes === "outubro" || mes === "dezembro") {
  dias = 31;
} else if (mes === "abril" || mes === "junho" || mes === "setembro" || mes === "novembro") {
  dias = 30;
} else if (mes === "fevereiro") {
  dias = 28; // ignorando anos bissextos
} else {
  alert("Mês inválido!");
}

if (dias) {
  alert("O mês de " + mes + " tem " + dias + " dias.");
}
