//Exemplo 1
const f=function (...valores) {
    let res=0
    for (v of valores){
        res+=v
    }
    return res
}
var exemplo01 = (f(10,5))
var elementoEx01 = document.getElementById("exemplo01")
elementoEx01.textContent = "Resultado: " + exemplo01


//EXEMPLO 2
//Quando a gente usa função construtora, tem que ser com F maiúsculo
const g=new Function ("v1","v2","v3","return v1+v2+v3")
var exemplo02 = (g(10,5,15))
var elementoEx02 = document.getElementById("exemplo02")
elementoEx02.textContent = "Resultado: " + exemplo02

