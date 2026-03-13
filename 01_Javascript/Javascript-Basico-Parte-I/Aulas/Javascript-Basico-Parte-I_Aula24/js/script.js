//EXEMPLO 1
function soma (...valores) {
    let tam=valores.length
    let res=0
    for (let i=0; i<tam; i++) {
        res+=valores[i]
    }
    return res
}
console.log("Exemplo 1: " + soma(10,5,2,8));

//EXEMPLO 2
function soma (...valores) {
    let tam=valores.length
    let res=0
    for (let v of valores) {
        res+=v
    }
    return res
}
console.log("Exemplo 2: " + soma(10,5,2,8));

