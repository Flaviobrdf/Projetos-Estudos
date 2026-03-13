var canvas=document.getElementById("desenho1")
var ctx = canvas.getContext("2d")

var px=50
var py=50

ctx.fillStyle="#00F"
ctx.rect(px,py,100,100)
ctx.fill()

//Apaga uma área
ctx.clearRect(50,50,50,50)
