const p_array=document.querySelector("#array")
const btnVerificar=document.querySelector("#btnVerificar")
const resultado=document.querySelector("#resultado")

const elementos_array = [16,12,11,17,13,18];
p_array.innerHTML = "["+elementos_array+"]";

btnVerificar.addEventListener("click", (evt) => {
    const ret = elementos_array.some((e, i) => {
        if(e<18){
            resultado.innerHTML="Array não conforme: "+i
        }

        return e >= 18;
    });
    if(ret){
        resultado.innerHTML="OK"
    }
    //console.log(ret);
});
