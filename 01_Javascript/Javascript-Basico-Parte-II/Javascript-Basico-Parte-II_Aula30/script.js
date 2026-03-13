//Exemplo 1
function aluno(nome, nota) {
    this.nome=nome
    this.nota=nota
    console.log(nome)
    console.log(nota)
}
aluno ("Flavio",100)

//Exemplo 2
function aluno2(nome, nota){
    this.nome=nome
    this.nota=nota
    this.dados_anonimo=function(){
        setTimeout(()=>{
            console.log(this.nome);
            console.log(this.nota);
        }, 1000)
    }
}

const al2= new aluno2 ("Flavio 2",200)
al2.dados_anonimo()