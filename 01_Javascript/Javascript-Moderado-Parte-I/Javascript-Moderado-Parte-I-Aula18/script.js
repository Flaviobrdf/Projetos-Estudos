const pessoa = {
    nome: "Bruno",
    canal: "CFB Cursos",
    curso: "Javascript",
    aulas: {
        aula01: "Introdução",
        aula02: "Variáveis",
        aula03: "Condicional"
    }
}

const string_pessoa='{"nome":"Bruno","canal":"CFB Cursos", "curso":"Javascript","aulas":{"aula0":"Intodução","aula02":"Variáveis","aula03":"Condicional"}}'

const s_json_pessoa = JSON.stringify(pessoa)//Converte objeto em string JSON
const o_json_pessoa=JSON.parse(string_pessoa)//Converte String Json em objeto

console.log(pessoa)
console.log(s_json_pessoa)