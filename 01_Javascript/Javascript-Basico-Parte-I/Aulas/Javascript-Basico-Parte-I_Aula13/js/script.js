"use strict"

let n1 =[10,20,30]
let n2 =[11,22,33,44,55]
let n3

//Exemplo 01
const jogador1={nome:"Flavio", energia:100,vidas:3,magia:150}
const jogador2={nome:"Flavio", energia:100,vidas:3,velocidade:80}
const jogador3={...jogador1,...jogador2}

console.log(jogador3);

//Exemplo 02
const soma=(v1,v2,v3)=>{
    return v1+v2+v3
}
let valores=[1,5,4,10]
//Teste 01
console.log(soma(...valores));


//Exemplo 03
const objs1=[...document.getElementsByTagName("p")]

console.log(objs1);
