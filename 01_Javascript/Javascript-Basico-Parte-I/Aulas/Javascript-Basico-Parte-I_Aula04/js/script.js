"use strict"

function testeVar(){
    if(true){
        var testVar01 = "Declaração var";
        console.log("Dentro do escopo (dentro do if): "+ testVar01);
    }
    console.log("Fora do escopo (fora do if): "+ testVar01);
}
//testeVar()

function testeLet(){
    if(true){
        let testLet01 = "Declaração let";
        console.log("Dentro do escopo (dentro do if): "+ testLet01);
    }
    console.log("Fora do escopo (fora do if): "+ testLet01);
}
//testeLet()

function testeConst(){
    if(true){
        const testCont01 = "Declaração const";
        console.log("Variváel const: "+ testCont01);
        testCont01 = "Alterar"   
    }
}

//testeConst()


