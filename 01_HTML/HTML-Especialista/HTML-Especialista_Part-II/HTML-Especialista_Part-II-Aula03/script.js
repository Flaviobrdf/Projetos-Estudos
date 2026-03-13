var i=0;
var txt="G&P Treinamento";
var vel=10;

function digitacao() {
    if (i < txt.length) {
        document.getElementById("texto").innerHTML += txt.charAt(i);
        i++;
        vel = Math.floor(Math.random() * 500);
        setTimeout(digitacao, vel);
    }
}
