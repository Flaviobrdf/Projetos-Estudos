
let num=[10,20,30,40,50]

console.log("imprime a quantidade de elementos"); 
for(let i=0; i<num.length;i++){
    console.log(i);
}

console.log("imprime os elementos");
for(let i=0; i<num.length;i++){
    console.log(num[i]);
}

console.log("FOR IN - Usado para pegar as posições");
for (n in num) {
    console.log(n);
}

console.log("FOR OF - Usado para pegar os elementos");
for (n of num) {
    console.log(n);
}


const objs=document.getElementsByTagName("p");

console.log("FOR OF");
for(o of objs) {
    console.log(o);
}

console.log("FOR IN");
for(o in objs) {
    console.log(o);
}

console.log("Trocando Textos");
for(o of objs) {
   // console.log(o.innerHTML="Novo Texto");
}

console.log("Imprimir Textos");
for(o in objs) {
   // console.log(objs[o].innerHTML);
}


