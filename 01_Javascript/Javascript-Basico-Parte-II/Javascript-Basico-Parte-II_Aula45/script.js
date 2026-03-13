const caixaCursos = document.querySelector("#caixaCursos")
const btn_c = [...document.querySelectorAll(".curso")]
const c1_2 = document.querySelector("#c1_2")
const cursos = ["HTML", "CSS", "Javascript", "PHP", "React", "MySQL", "ReactNative"]
const btnCursoSelecionado = document.getElementById("btnCursoSelecionado")
const btnRemoveSelecionado = document.getElementById("btnRemoverCurso")

cursos.map((el, chave) => {
    const novoElemento = document.createElement("div")
    novoElemento.setAttribute("id", "c" + chave)
    novoElemento.setAttribute("class", "curso c1")
    novoElemento.innerHTML = el

    const comandos = document.createElement("div")
    novoElemento.setAttribute("class", "comandos")

    const rb = document.createElement("input")
    rb.setAttribute("type", "radio")
    rb.setAttribute("name", "rb_cursos")

    comandos.appendChild(rb)
    novoElemento.appendChild(comandos)
    caixaCursos.appendChild(novoElemento)
})

const radioSelecionado = () => {
    const todosRadios = [...document.querySelectorAll("input[type=radio]")]
    let radioSelecionado = todosRadios.filter((ele, ind, arr) => {
        return ele.checked
    })
    return radioSelecionado[0]
}

btnCursoSelecionado.addEventListener("click", (evt) => {
    const rs = radioSelecionado()
    //const cursoSelecionado=radioSelecionado.parentNode.previousSibiling.textContent
    //const txtCurso=document.getElementById("nomeCurso")
    if (rs != undefined) {
        const cursoSelecionado = rs.parentNode.parentNode.firstChild.textContent
        alert("Curso slecionado: " + cursoSelecionado)
    } else {
        alert("Selecione um curso")
    }

    //console.log(cursoSelecionado);
})

btnRemoverCurso.addEventListener("click", (evt) => {
    const rs = radioSelecionado()
    if (rs != undefined) {
        const cursoSelecionado = rs.parentNode.parentNode
        cursoSelecionado.remove()
    } else {
        alert("Selecione um curso")
    }

    //const cursoSelecionado=radioSelecionado.parentNode.previousSibiling.textContent
    //const txtCurso=document.getElementById("nomeCurso")
    //alert("Curso slecionado: " + cursoSelecionado)
    //console.log(cursoSelecionado);
})