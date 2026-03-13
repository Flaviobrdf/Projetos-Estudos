let salario = 1000

while (salario < 5000) {
  salario += 1000;

  console.log("O salário ainda é R$" + salario);
}

let aumento = 500;

do {
  console.log("O aumento é de R$ " + aumento);
  aumento += 100;
  console.log("O novo salário é de R$ " + (salario + aumento));
} while (aumento < 500)