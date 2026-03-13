//Função geradorea tem que usar o function
function* cores(){
    yield 'vermelho'
    yield 'verde'
    yield 'azul'
}

const itc=cores()
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)

function* perguntas(){
    const nome=yield 'Qual seu nome'
    const esporte=yield 'Qual seu esporte favorito'
    return "Seu nome é " + nome +", seu esporte favorito é " + esporte
}

const itp=perguntas()
console.log(itp.next().value)
console.log(itp.next('Flávio').value)
console.log(itp.next('Futebol').value)

function* contador(){
    let i=0
    while(true){
        yield i++
        if(i>5)
            break
    }
}

const itt=contador()
console.log(itt.next().value)
console.log(itt.next().value)
console.log(itt.next().value)

for (let i = 0; i < 11; i++) {
    console.log(itt.next().value);
}
