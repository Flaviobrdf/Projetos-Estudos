let n = 0
let max = 100
let pares =0

//TESTE DO BREAK
while (n<max) {
    console.log("Teste break - " + n);
    n++
    if (n > 9) {
        break
    }
}

//TESTE DO CONTINUE
for (let i=n;i<max;i++){
    if(i%2!=0) {
        continue
    }
    pares++
}

console.log("Quantidade de pares: " + pares);
console.log("Fim do programa");

