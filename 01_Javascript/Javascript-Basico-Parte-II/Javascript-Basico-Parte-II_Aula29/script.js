const cursos=['HTML', 'CSS','Jacascrip', 'PHP','React']

//Exemplo 1
console.log("Exemplo 1");
cursos.map ((elemento, indice)=>{
    console.log(indice + " - Curso: " + elemento)
})

//Exemplo 2
let c=cursos.map ((elemento, indice)=>{
    return elemento
})
console.log("Exemplo 2");
console.log(c);

//Exemplo3
const el=document.getElementsByTagName("div")
console.log("Exemplo 3");
console.log(el);


//Exemplo 4
let curso=document.getElementsByTagName("div")
curso=[...curso]
console.log("Exemplo 4");
curso.map ((elemento, indice)=>{
    console.log(elemento.innerHTML);
})

//Exemplo 5
const cursoss=document.getElementsByTagName("div")
const val=Array.prototype.map.call(cursoss,({innerHTML})=>innerHTML)
console.log("Exemplo 5");
console.log(val);

//Exemplo 6
const converterInt=(e)=>parseInt(e)
const dobrar=(e)=>e*2
let num=['1', '2', '3', '4', '5'].map(converterInt)
console.log("Exemplo 6");
console.log(num);