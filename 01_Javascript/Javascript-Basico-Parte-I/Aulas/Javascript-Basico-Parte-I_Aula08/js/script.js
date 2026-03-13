"use strict"

let n1,n2,n3,n4
n1=10
n2=5
n3=15
n4=2

console.log("Número 1: " + n1);
console.log("Número 2: " + n2);
console.log("Número 3: " + n3);
console.log("Número 4: " + n4);

console.log("Número 1 é maior que número 2 e número 1 é maior que número 3: ")
console.log((n1>n2) && (n1>n3))

console.log("Número 1 é maior que número 2 e número 1 é menor que número 3: ")
console.log((n1>n2) && (n1<n3))

console.log("Número 1 é menor que número 2 ou número 1 é menor que número 3: ")
console.log((n1<n2) || (n1<n3))

console.log("Número 2 é menor que número 4 ou número 4 é maior que número 3: ")
console.log((n2<n4) || (n4>n3))

console.log("Número 2 não é menor que número 4 ou número 4 é maior que número 3: ")
console.log(!(n2<n4) || (n4>n3))


