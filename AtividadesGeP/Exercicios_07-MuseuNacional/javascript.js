var ingressosDisp = 7;


function ingressos() {
    var qtdingressos = document.getElementById('qtding').value;

    var dtDigitada = new Date (document.getElementById('data').value);
    var dtDataAtual = new Date();


    if (dtDigitada >= dtDataAtual)
        if (ingressosDisp <= 0) {
            alert("ingressos esgotados.")
        }
        else if (qtdingressos > ingressosDisp) {
            if (ingressosDisp == 1) {
            alert("Há apenas: " + ingressosDisp + " ingresso disponível.")
        }
            else {
                alert("Há apenas: " + ingressosDisp + " ingressos disponíveis.")
            }
        }
        else {
            ingressosDisp = ingressosDisp - qtdingressos;
            alert("Seus ingressos foram reservados. Ingressos disponíveis: " + ingressosDisp)
        }
    else {
        alert("Ingressos disponíveis apenas para data posterior a: " + dtDataAtual + ". Escolha uma data válida.") 
    }

}