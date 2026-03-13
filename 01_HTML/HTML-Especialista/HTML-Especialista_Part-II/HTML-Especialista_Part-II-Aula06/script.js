var canvas=document.getElementById("desenho1")
var ctx = canvas.getContext("2d")

var px=50
var py=50

ctx.moveTo(0,0)
ctx.lineTo(250,250)
ctx.lineTo(400,250)
ctx.lineTo(400,100)

ctx.moveTo(250,250)
ctx.lineTo(200,300)

ctx.stroke()

// ctx.fillStyle="#00F"
// ctx.rect(px,py,100,100)
// ctx.fill()

// //Apaga uma área
// ctx.clearRect(50,50,50,50)
