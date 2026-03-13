let animal;
let animalNome;
let respondido;

function qualBichinho(bichinhoEscolha) {
    animal = bichinhoEscolha
    document.getElementById("bichinho").innerHTML = `Que legal, você escolheu ${animal}!`
    window.location.href = '#resposta'
    if (respondido != null) {
        tipoNomeAnimal()
    } else {
        document.getElementById("resposta").innerHTML = "";
    }
}

function nomeBichinho() {
    animalNome = prompt("Digite o nome do seu bichinho:");
    //NÃO EXECUTA SE CLICAR EM CANCELAR NO PROMPT
    if (animalNome === null) {
        return;
    } 

    //Verificr se tem algo escrito na variável para executar os comandos
    if (animalNome != "")  {
        if (animal != null) {
            tipoNomeAnimal()
        } else {                
            respondido = `O seu bichinho se chama ${animalNome}. Selecione qual das imagens ele representa, estamos muito curiosos em saber qual é! 😃`
            document.getElementById("resposta").innerHTML = respondido
        }
        window.location.href = '#resposta'
    }
}

function tipoNomeAnimal() {
    const string = animal.split(' ')[0]; //recebe a variável e pega somente a primeira palavra
    const ultimaLetra = string.charAt(string.length - 1); // armazena a última letra da variável para que possa ser verificado se o nome é masculino ou feminino e então atribuir a frase correta.
    if (ultimaLetra == "a"){
        document.getElementById("resposta").innerHTML =
        `A sua ${animal} se chama ${animalNome}! Esse nome é animal!`;  
    } else {
        document.getElementById("resposta").innerHTML =
        `O seu ${animal} se chama ${animalNome}! Esse nome é animal!`;  
    }
    window.location.href = '#resposta'
    respondido = null;
}
