// Teste 1
function soma(p1) {
    console.log(p1);
}
soma("Flavio")
soma(2024)
soma(2.1)

// Teste 2
function soma2(p1, p2) {
    console.log(`${p1} ${p2}`);
}
soma2("Flavio","Santana")
soma2(2024, 2025)
soma2(2.1, 3.5)

// Teste 3
function soma3(p1, p2) {
    console.log(p1+p2);
}
soma3(13, 17)

// Teste 4 - Retornar a Soma
function soma4(p1, p2) {
    return p1+p2
}
console.log(soma4(13,17));

// Teste 5
let valor=0
console.log("Valor inicial: " + valor);
function add(v){
    return valor+v
}
valor=add(10)
console.log("Novo valor: " + valor);
valor=add(10)
console.log("Novo valor adicionado 10: " + valor);

valor = 0

//Teste Extra
function add(v){
    valor+=v
}
console.log(valor);
add(5)
console.log(valor);
add(10)
console.log(valor);
